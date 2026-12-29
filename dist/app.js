var d0=0,mf=1,p0=2;var zc=1,m0=2,Di=3,di=0,an=1,at=2;var fi=0,In=1,mn=2,gf=3,xf=4,g0=5,Fs=100,x0=101,v0=102,vf=103,yf=104,y0=200,_0=201,M0=202,b0=203,fh=204,dh=205,w0=206,S0=207,E0=208,T0=209,A0=210,R0=211,C0=212,P0=213,L0=214,I0=0,D0=1,N0=2,ac=3,U0=4,F0=5,B0=6,O0=7,ip=0,z0=1,H0=2,hs=0,Vh=1,Wh=2,Xh=3,Qo=4,k0=5,qh=6,_f="attached",G0="detached",sp=300,Or=301,zr=302,ko=303,ph=304,Hc=306,Dn=1e3,dn=1001,Go=1002,zt=1003,cc=1004;var Fo=1005;var bt=1006,Yh=1007;var Fi=1008;var us=1009,V0=1010,W0=1011,Kh=1012,rp=1013,cs=1014,zn=1015,kt=1016,op=1017,ap=1018,zs=1020,X0=1021,Tn=1023,q0=1024,Y0=1025,Hs=1026,Hr=1027,K0=1028,cp=1029,j0=1030,lp=1031,hp=1033,Il=33776,Dl=33777,Nl=33778,Ul=33779,Mf=35840,bf=35841,wf=35842,Sf=35843,up=36196,Ef=37492,Tf=37496,Af=37808,Rf=37809,Cf=37810,Pf=37811,Lf=37812,If=37813,Df=37814,Nf=37815,Uf=37816,Ff=37817,Bf=37818,Of=37819,zf=37820,Hf=37821,Fl=36492,kf=36494,Gf=36495,Z0=36283,Vf=36284,Wf=36285,Xf=36286;var kr=2300,Gs=2301,Bl=2302,qf=2400,Yf=2401,Kf=2402,J0=2500;var fp=0,kc=1,$o=2,dp=3e3,ks=3001,Q0=3200,$0=3201,pp=0,eg=1,pn="",dt="srgb",Wt="srgb-linear",jh="display-p3",Gc="display-p3-linear",lc="linear",Et="srgb",hc="rec709",uc="p3";var dr=7680;var jf=519,tg=512,ng=513,ig=514,mp=515,sg=516,rg=517,og=518,ag=519,mh=35044,bn=35048;var Zf="300 es",gh=1035,Ui=2e3,fc=2001,fs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jf=1234567,Bo=Math.PI/180,Gr=180/Math.PI;function ii(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function fn(s,e,t){return Math.max(e,Math.min(t,s))}function Zh(s,e){return(s%e+e)%e}function cg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function lg(s,e,t){return s!==e?(t-s)/(e-s):0}function Oo(s,e,t){return(1-t)*s+t*e}function hg(s,e,t,n){return Oo(s,e,1-Math.exp(-t*n))}function ug(s,e=1){return e-Math.abs(Zh(s,e*2)-e)}function fg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function dg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function pg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function mg(s,e){return s+Math.random()*(e-s)}function gg(s){return s*(.5-Math.random())}function xg(s){s!==void 0&&(Jf=s);let e=Jf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vg(s){return s*Bo}function yg(s){return s*Gr}function xh(s){return(s&s-1)===0&&s!==0}function _g(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function dc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Mg(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ui(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var gp={DEG2RAD:Bo,RAD2DEG:Gr,generateUUID:ii,clamp:fn,euclideanModulo:Zh,mapLinear:cg,inverseLerp:lg,lerp:Oo,damp:hg,pingpong:ug,smoothstep:fg,smootherstep:dg,randInt:pg,randFloat:mg,randFloatSpread:gg,seededRandom:xg,degToRad:vg,radToDeg:yg,isPowerOfTwo:xh,ceilPowerOfTwo:_g,floorPowerOfTwo:dc,setQuaternionFromProperEuler:Mg,normalize:Mt,denormalize:ui},me=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],v=i[4],b=i[7],A=i[2],w=i[5],E=i[8];return r[0]=o*x+a*y+c*A,r[3]=o*m+a*v+c*w,r[6]=o*p+a*b+c*E,r[1]=l*x+h*y+u*A,r[4]=l*m+h*v+u*w,r[7]=l*p+h*b+u*E,r[2]=f*x+d*y+g*A,r[5]=f*m+d*v+g*w,r[8]=f*p+d*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new Je;function xp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Vo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bg(){let s=Vo("canvas");return s.style.display="block",s}var Qf={};function zo(s){s in Qf||(Qf[s]=!0,console.warn(s))}var $f=new Je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ed=new Je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Pa={[Wt]:{transfer:lc,primaries:hc,toReference:s=>s,fromReference:s=>s},[dt]:{transfer:Et,primaries:hc,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Gc]:{transfer:lc,primaries:uc,toReference:s=>s.applyMatrix3(ed),fromReference:s=>s.applyMatrix3($f)},[jh]:{transfer:Et,primaries:uc,toReference:s=>s.convertSRGBToLinear().applyMatrix3(ed),fromReference:s=>s.applyMatrix3($f).convertLinearToSRGB()}},wg=new Set([Wt,Gc]),ut={enabled:!0,_workingColorSpace:Wt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!wg.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Pa[e].toReference,i=Pa[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Pa[s].primaries},getTransfer:function(s){return s===pn?lc:Pa[s].transfer}};function Fr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zl(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var pr,pc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{pr===void 0&&(pr=Vo("canvas")),pr.width=e.width,pr.height=e.height;let n=pr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=pr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Fr(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fr(t[n]/255)*255):t[n]=Fr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sg=0,mc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=ii(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Hl(i[o].image)):r.push(Hl(i[o]))}else r=Hl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Eg=0,Yt=class s extends fs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=dn,i=dn,r=bt,o=Fi,a=Tn,c=us,l=s.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=ii(),this.name="",this.source=new mc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(zo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ks?dt:pn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dn:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dn:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return zo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===dt?ks:dp}set encoding(e){zo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ks?dt:pn}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=sp;Yt.DEFAULT_ANISOTROPY=1;var pt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(d+1)/2,A=(p+1)/2,w=(h+f)/4,E=(u+x)/4,S=(g+m)/4;return v>b&&v>A?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=w/n,r=E/n):b>A?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=S/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=E/r,i=S/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vh=class extends fs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(zo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ks?dt:pn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Yt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new mc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends vh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gc=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yh=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),w=Math.atan2(A,p*y);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let b=a*y;if(c=c*m+f*b,l=l*m+d*b,h=h*m+g*b,u=u*m+x*b,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new L,td=new An,qn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),Ia.subVectors(this.max,To),mr.subVectors(e.a,To),gr.subVectors(e.b,To),xr.subVectors(e.c,To),is.subVectors(gr,mr),ss.subVectors(xr,gr),Ls.subVectors(mr,xr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ls.z,Ls.y,is.z,0,-is.x,ss.z,0,-ss.x,Ls.z,0,-Ls.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ls.y,Ls.x,0];return!Gl(t,mr,gr,xr,Ia)||(t=[1,0,0,0,1,0,0,0,1],!Gl(t,mr,gr,xr,Ia))?!1:(Da.crossVectors(is,ss),t=[Da.x,Da.y,Da.z],Gl(t,mr,gr,xr,Ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ai=[new L,new L,new L,new L,new L,new L,new L,new L],$n=new L,La=new qn,mr=new L,gr=new L,xr=new L,is=new L,ss=new L,Ls=new L,To=new L,Ia=new L,Da=new L,Is=new L;function Gl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Is.fromArray(s,r);let a=i.x*Math.abs(Is.x)+i.y*Math.abs(Is.y)+i.z*Math.abs(Is.z),c=e.dot(Is),l=t.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Tg=new qn,Ao=new L,Vl=new L,Ot=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ao,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Vl)),this.expandByPoint(Ao.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new L,Wl=new L,Na=new L,rs=new L,Xl=new L,Ua=new L,ql=new L,Vr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Wl.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(Wl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Na),a=rs.dot(this.direction),c=-rs.dot(Na),l=rs.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Wl).addScaledVector(Na,f),d}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),i=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,i,r){Xl.subVectors(t,e),Ua.subVectors(n,e),ql.crossVectors(Xl,Ua);let o=this.direction.dot(ql),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,e);let c=a*this.direction.dot(Ua.crossVectors(rs,Ua));if(c<0)return null;let l=a*this.direction.dot(Xl.cross(rs));if(l<0||c+l>o)return null;let h=-a*rs.dot(ql);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ag,e,Rg)}lookAt(e,t,n){let i=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),os.crossVectors(n,Bn),os.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),os.crossVectors(n,Bn)),os.normalize(),Fa.crossVectors(Bn,os),i[0]=os.x,i[4]=Fa.x,i[8]=Bn.x,i[1]=os.y,i[5]=Fa.y,i[9]=Bn.y,i[2]=os.z,i[6]=Fa.z,i[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],b=n[11],A=n[15],w=i[0],E=i[4],S=i[8],_=i[12],M=i[1],P=i[5],F=i[9],U=i[13],T=i[2],C=i[6],I=i[10],B=i[14],z=i[3],O=i[7],W=i[11],Y=i[15];return r[0]=o*w+a*M+c*T+l*z,r[4]=o*E+a*P+c*C+l*O,r[8]=o*S+a*F+c*I+l*W,r[12]=o*_+a*U+c*B+l*Y,r[1]=h*w+u*M+f*T+d*z,r[5]=h*E+u*P+f*C+d*O,r[9]=h*S+u*F+f*I+d*W,r[13]=h*_+u*U+f*B+d*Y,r[2]=g*w+x*M+m*T+p*z,r[6]=g*E+x*P+m*C+p*O,r[10]=g*S+x*F+m*I+p*W,r[14]=g*_+x*U+m*B+p*Y,r[3]=y*w+v*M+b*T+A*z,r[7]=y*E+v*P+b*C+A*O,r[11]=y*S+v*F+b*I+A*W,r[15]=y*_+v*U+b*B+A*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,v=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,b=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,A=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,w=t*y+n*v+i*b+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=y*E,e[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*p-n*f*p)*E,e[2]=(a*m*r-x*c*r+x*i*l-n*m*l-a*i*p+n*c*p)*E,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*E,e[4]=v*E,e[5]=(h*m*r-g*f*r+g*i*d-t*m*d-h*i*p+t*f*p)*E,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*E,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*E,e[8]=b*E,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*E,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*E,e[12]=A*E,e[13]=(h*x*i-g*u*i+g*n*f-t*x*f-h*n*m+t*u*m)*E,e[14]=(g*a*i-o*x*i-g*n*c+t*x*c+o*n*m-t*a*m)*E,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=c*l,v=c*h,b=c*u,A=n.x,w=n.y,E=n.z;return i[0]=(1-(x+p))*A,i[1]=(d+b)*A,i[2]=(g-v)*A,i[3]=0,i[4]=(d-b)*w,i[5]=(1-(f+p))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+v)*E,i[9]=(m-y)*E,i[10]=(1-(f+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=vr.set(i[0],i[1],i[2]).length(),o=vr.set(i[4],i[5],i[6]).length(),a=vr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ei.copy(this);let l=1/r,h=1/o,u=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ui){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,g;if(a===Ui)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===fc)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ui){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*l,d=(n+i)*h,g,x;if(a===Ui)g=(o+r)*u,x=-2*u;else if(a===fc)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new L,ei=new ve,Ag=new L(0,0,0),Rg=new L(1,1,1),os=new L,Fa=new L,Bn=new L,nd=new ve,id=new An,Vs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(fn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return id.setFromEuler(this),this.setFromQuaternion(id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vs.DEFAULT_ORDER="XYZ";var xc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cg=0,sd=new L,yr=new An,Ci=new ve,Ba=new L,Ro=new L,Pg=new L,Lg=new An,rd=new L(1,0,0),od=new L(0,1,0),ad=new L(0,0,1),Ig={type:"added"},Dg={type:"removed"},Dt=class s extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Vs,n=new An,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new Je}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(od,e)}rotateZ(e){return this.rotateOnAxis(ad,e)}translateOnAxis(e,t){return sd.copy(e).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(od,e)}translateZ(e){return this.translateOnAxis(ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ba.copy(e):Ba.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Ro,Ba,this.up):Ci.lookAt(Ba,Ro,this.up),this.quaternion.setFromRotationMatrix(Ci),i&&(Ci.extractRotation(i.matrixWorld),yr.setFromRotationMatrix(Ci),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Ig)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,Pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,Lg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Dt.DEFAULT_UP=new L(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new L,Pi=new L,Yl=new L,Li=new L,_r=new L,Mr=new L,cd=new L,Kl=new L,jl=new L,Zl=new L,Oa=!1,Os=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ti.subVectors(e,t),i.cross(ti);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ti.subVectors(i,t),Pi.subVectors(n,t),Yl.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Pi),c=ti.dot(Yl),l=Pi.dot(Pi),h=Pi.dot(Yl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getUV(e,t,n,i,r,o,a,c){return Oa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oa=!0),this.getInterpolation(e,t,n,i,r,o,a,c)}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Li.x),c.addScaledVector(o,Li.y),c.addScaledVector(a,Li.z),c)}static isFrontFacing(e,t,n,i){return ti.subVectors(n,t),Pi.subVectors(e,t),ti.cross(Pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ti.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Oa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oa=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;_r.subVectors(i,n),Mr.subVectors(r,n),Kl.subVectors(e,n);let c=_r.dot(Kl),l=Mr.dot(Kl);if(c<=0&&l<=0)return t.copy(n);jl.subVectors(e,i);let h=_r.dot(jl),u=Mr.dot(jl);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(_r,o);Zl.subVectors(e,r);let d=_r.dot(Zl),g=Mr.dot(Zl);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Mr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return cd.subVectors(r,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(cd,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(_r,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},za={h:0,s:0,l:0};function Jl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var de=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=Zh(e,1),t=fn(t,0,1),n=fn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jl(o,r,e+1/3),this.g=Jl(o,r,e),this.b=Jl(o,r,e-1/3)}return ut.toWorkingColorSpace(this,i),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=vp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}copyLinearToSRGB(e){return this.r=zl(e.r),this.g=zl(e.g),this.b=zl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return ut.fromWorkingColorSpace(Mn.copy(this),e),Math.round(fn(Mn.r*255,0,255))*65536+Math.round(fn(Mn.g*255,0,255))*256+Math.round(fn(Mn.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(Mn.copy(this),t);let n=Mn.r,i=Mn.g,r=Mn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=dt){ut.fromWorkingColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,i=Mn.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(za);let n=Oo(as.h,za.h,t),i=Oo(as.s,za.s,t),r=Oo(as.l,za.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new de;de.NAMES=vp;var Ng=0,Rn=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=In,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=dh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=ac,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==In&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fh&&(n.blendSrc=this.blendSrc),this.blendDst!==dh&&(n.blendDst=this.blendDst),this.blendEquation!==Fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ac&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nt=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ni=Ug();function Ug(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Fg(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=fn(s,-65504,65504),Ni.floatView[0]=s;let e=Ni.uint32View[0],t=e>>23&511;return Ni.baseTable[t]+((e&8388607)>>Ni.shiftTable[t])}function Bg(s){let e=s>>10;return Ni.uint32View[0]=Ni.mantissaTable[Ni.offsetTable[e]+(s&1023)]+Ni.exponentTable[e],Ni.floatView[0]}var ea={toHalfFloat:Fg,fromHalfFloat:Bg},qt=new L,Ha=new me,Le=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mh&&(e.usage=this.usage),e}};var vc=class extends Le{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yc=class extends Le{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ye=class extends Le{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Og=0,Xn=new ve,Ql=new Dt,br=new L,On=new qn,Co=new qn,on=new L,He=class s extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xp(e)?yc:vc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ye(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(On.min,Co.min),On.expandByPoint(on),on.addVectors(On.max,Co.max),On.expandByPoint(on)):(On.expandByPoint(Co.min),On.expandByPoint(Co.max))}On.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(br.fromBufferAttribute(e,l),on.add(br)),i=Math.max(i,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let M=0;M<a;M++)l[M]=new L,h[M]=new L;let u=new L,f=new L,d=new L,g=new me,x=new me,m=new me,p=new L,y=new L;function v(M,P,F){u.fromArray(i,M*3),f.fromArray(i,P*3),d.fromArray(i,F*3),g.fromArray(o,M*2),x.fromArray(o,P*2),m.fromArray(o,F*2),f.sub(u),d.sub(u),x.sub(g),m.sub(g);let U=1/(x.x*m.y-m.x*x.y);isFinite(U)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-x.y).multiplyScalar(U),y.copy(d).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(U),l[M].add(p),l[P].add(p),l[F].add(p),h[M].add(y),h[P].add(y),h[F].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let M=0,P=b.length;M<P;++M){let F=b[M],U=F.start,T=F.count;for(let C=U,I=U+T;C<I;C+=3)v(n[C+0],n[C+1],n[C+2])}let A=new L,w=new L,E=new L,S=new L;function _(M){E.fromArray(r,M*3),S.copy(E);let P=l[M];A.copy(P),A.sub(E.multiplyScalar(E.dot(P))).normalize(),w.crossVectors(S,P);let U=w.dot(h[M])<0?-1:1;c[M*4]=A.x,c[M*4+1]=A.y,c[M*4+2]=A.z,c[M*4+3]=U}for(let M=0,P=b.length;M<P;++M){let F=b[M],U=F.start,T=F.count;for(let C=U,I=U+T;C<I;C+=3)_(n[C+0]),_(n[C+1]),_(n[C+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Le(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ld=new ve,Ds=new Vr,ka=new Ot,hd=new L,wr=new L,Sr=new L,Er=new L,$l=new L,Ga=new L,Va=new me,Wa=new me,Xa=new me,ud=new L,fd=new L,dd=new L,qa=new L,Ya=new L,Ae=class extends Dt{constructor(e=new He,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ga.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&($l.fromBufferAttribute(u,e),o?Ga.addScaledVector($l,h):Ga.addScaledVector($l.sub(t),h))}t.add(Ga)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(ka.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(ka,hd)===null||Ds.origin.distanceToSquared(hd)>(e.far-e.near)**2))&&(ld.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(ld),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,A=v;b<A;b+=3){let w=a.getX(b),E=a.getX(b+1),S=a.getX(b+2);i=Ka(this,p,e,n,l,h,u,w,E,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);i=Ka(this,o,e,n,l,h,u,y,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,A=v;b<A;b+=3){let w=b,E=b+1,S=b+2;i=Ka(this,p,e,n,l,h,u,w,E,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,b=m+2;i=Ka(this,o,e,n,l,h,u,y,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function zg(s,e,t,n,i,r,o,a){let c;if(e.side===an?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===di,a),c===null)return null;Ya.copy(a),Ya.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Ya);return l<t.near||l>t.far?null:{distance:l,point:Ya.clone(),object:s}}function Ka(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,wr),s.getVertexPosition(c,Sr),s.getVertexPosition(l,Er);let h=zg(s,e,t,n,wr,Sr,Er,qa);if(h){i&&(Va.fromBufferAttribute(i,a),Wa.fromBufferAttribute(i,c),Xa.fromBufferAttribute(i,l),h.uv=Os.getInterpolation(qa,wr,Sr,Er,Va,Wa,Xa,new me)),r&&(Va.fromBufferAttribute(r,a),Wa.fromBufferAttribute(r,c),Xa.fromBufferAttribute(r,l),h.uv1=Os.getInterpolation(qa,wr,Sr,Er,Va,Wa,Xa,new me),h.uv2=h.uv1),o&&(ud.fromBufferAttribute(o,a),fd.fromBufferAttribute(o,c),dd.fromBufferAttribute(o,l),h.normal=Os.getInterpolation(qa,wr,Sr,Er,ud,fd,dd,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new L,materialIndex:0};Os.getNormal(wr,Sr,Er,u.normal),h.face=u}return h}var si=class s extends He{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function g(x,m,p,y,v,b,A,w,E,S,_){let M=b/E,P=A/S,F=b/2,U=A/2,T=w/2,C=E+1,I=S+1,B=0,z=0,O=new L;for(let W=0;W<I;W++){let Y=W*P-U;for(let X=0;X<C;X++){let H=X*M-F;O[x]=H*y,O[m]=Y*v,O[p]=T,l.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[p]=w>0?1:-1,h.push(O.x,O.y,O.z),u.push(X/E),u.push(1-W/S),B+=1}}for(let W=0;W<S;W++)for(let Y=0;Y<E;Y++){let X=f+Y+C*W,H=f+Y+C*(W+1),q=f+(Y+1)+C*(W+1),Z=f+(Y+1)+C*W;c.push(X,H,Z),c.push(H,q,Z),z+=6}a.addGroup(d,z,_),d+=z,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function En(s){let e={};for(let t=0;t<s.length;t++){let n=Wr(s[t]);for(let i in n)e[i]=n[i]}return e}function Hg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function yp(s){return s.getRenderTarget()===null?s.outputColorSpace:ut.workingColorSpace}var jn={clone:Wr,merge:En},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ct=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=Hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_c=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ht=class extends _c{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tr=-90,Ar=1,Wo=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ht(Tr,Ar,e,t);i.layers=this.layers,this.add(i);let r=new Ht(Tr,Ar,e,t);r.layers=this.layers,this.add(r);let o=new Ht(Tr,Ar,e,t);o.layers=this.layers,this.add(o);let a=new Ht(Tr,Ar,e,t);a.layers=this.layers,this.add(a);let c=new Ht(Tr,Ar,e,t);c.layers=this.layers,this.add(c);let l=new Ht(Tr,Ar,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Mc=class extends Yt{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Or,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xo=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(zo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ks?dt:pn),this.texture=new Mc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new si(5,5,5),r=new ct({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:fi});r.uniforms.tEquirect.value=t;let o=new Ae(i,r),a=t.minFilter;return t.minFilter===Fi&&(t.minFilter=bt),new Wo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},eh=new L,Vg=new L,Wg=new Je,ni=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=eh.subVectors(n,t).cross(Vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(eh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wg.getNormalMatrix(e),i=this.coplanarPoint(eh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ns=new Ot,ja=new L,qo=class{constructor(e=new ni,t=new ni,n=new ni,i=new ni,r=new ni,o=new ni){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ui){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],x=i[10],m=i[11],p=i[12],y=i[13],v=i[14],b=i[15];if(n[0].setComponents(c-r,f-l,m-d,b-p).normalize(),n[1].setComponents(c+r,f+l,m+d,b+p).normalize(),n[2].setComponents(c+o,f+h,m+g,b+y).normalize(),n[3].setComponents(c-o,f-h,m-g,b-y).normalize(),n[4].setComponents(c-a,f-u,m-x,b-v).normalize(),t===Ui)n[5].setComponents(c+a,f+u,m+x,b+v).normalize();else if(t===fc)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){return Ns.center.set(0,0,0),Ns.radius=.7071067811865476,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ja.x=i.normal.x>0?e.max.x:e.min.x,ja.y=i.normal.y>0?e.max.y:e.min.y,ja.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _p(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Xg(s,e){let t=e.isWebGL2,n=new WeakMap;function i(l,h){let u=l.array,f=l.usage,d=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,f),l.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,l),d.count===-1&&g.length===0&&s.bufferSubData(u,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(t?s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,i(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var jt=class s extends He{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<l;v++){let b=v*u-r;g.push(b,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,b=y+l*(p+1),A=y+1+l*(p+1),w=y+1+l*p;d.push(v,b,w),d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,Kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,$g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ex=`#ifdef USE_BATCHING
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
#endif`,tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rx=`#ifdef USE_IRIDESCENCE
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
#endif`,ox=`#ifdef USE_BUMPMAP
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,px=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,mx=`#define PI 3.141592653589793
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
} // validated`,gx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",wx=`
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
}`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ox=`uniform bool receiveShadow;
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
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wx=`PhysicalMaterial material;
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
#endif`,Xx=`struct PhysicalMaterial {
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
}`,qx=`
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Qx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ov=`#ifdef USE_MORPHNORMALS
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
#endif`,av=`#ifdef USE_MORPHTARGETS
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
#endif`,cv=`#ifdef USE_MORPHTARGETS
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
#endif`,lv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pv=`#ifdef USE_NORMALMAP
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
#endif`,mv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pv=`float getShadowMask() {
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
}`,Lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iv=`#ifdef USE_SKINNING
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
#endif`,Dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nv=`#ifdef USE_SKINNING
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
#endif`,Uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qv=`uniform sampler2D t2D;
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`#include <common>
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
}`,Qv=`#if DEPTH_PACKING == 3200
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
}`,$v=`#define DISTANCE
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
}`,ey=`#define DISTANCE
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ny=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`uniform float scale;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,oy=`uniform vec3 diffuse;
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
}`,ay=`#define LAMBERT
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
}`,cy=`#define LAMBERT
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
}`,ly=`#define MATCAP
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
}`,hy=`#define MATCAP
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
}`,uy=`#define NORMAL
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
}`,fy=`#define NORMAL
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
}`,dy=`#define PHONG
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
}`,py=`#define PHONG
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
}`,my=`#define STANDARD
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
}`,gy=`#define STANDARD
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
}`,xy=`#define TOON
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
}`,vy=`#define TOON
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
}`,yy=`uniform float size;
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
}`,_y=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,by=`uniform vec3 color;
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
}`,wy=`uniform float rotation;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:qg,alphahash_pars_fragment:Yg,alphamap_fragment:Kg,alphamap_pars_fragment:jg,alphatest_fragment:Zg,alphatest_pars_fragment:Jg,aomap_fragment:Qg,aomap_pars_fragment:$g,batching_pars_vertex:ex,batching_vertex:tx,begin_vertex:nx,beginnormal_vertex:ix,bsdfs:sx,iridescence_fragment:rx,bumpmap_pars_fragment:ox,clipping_planes_fragment:ax,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:lx,clipping_planes_vertex:hx,color_fragment:ux,color_pars_fragment:fx,color_pars_vertex:dx,color_vertex:px,common:mx,cube_uv_reflection_fragment:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:vx,displacementmap_vertex:yx,emissivemap_fragment:_x,emissivemap_pars_fragment:Mx,colorspace_fragment:bx,colorspace_pars_fragment:wx,envmap_fragment:Sx,envmap_common_pars_fragment:Ex,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:zx,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Px,fog_fragment:Lx,fog_pars_fragment:Ix,gradientmap_pars_fragment:Dx,lightmap_fragment:Nx,lightmap_pars_fragment:Ux,lights_lambert_fragment:Fx,lights_lambert_pars_fragment:Bx,lights_pars_begin:Ox,lights_toon_fragment:Hx,lights_toon_pars_fragment:kx,lights_phong_fragment:Gx,lights_phong_pars_fragment:Vx,lights_physical_fragment:Wx,lights_physical_pars_fragment:Xx,lights_fragment_begin:qx,lights_fragment_maps:Yx,lights_fragment_end:Kx,logdepthbuf_fragment:jx,logdepthbuf_pars_fragment:Zx,logdepthbuf_pars_vertex:Jx,logdepthbuf_vertex:Qx,map_fragment:$x,map_pars_fragment:ev,map_particle_fragment:tv,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphcolor_vertex:rv,morphnormal_vertex:ov,morphtarget_pars_vertex:av,morphtarget_vertex:cv,normal_fragment_begin:lv,normal_fragment_maps:hv,normal_pars_fragment:uv,normal_pars_vertex:fv,normal_vertex:dv,normalmap_pars_fragment:pv,clearcoat_normal_fragment_begin:mv,clearcoat_normal_fragment_maps:gv,clearcoat_pars_fragment:xv,iridescence_pars_fragment:vv,opaque_fragment:yv,packing:_v,premultiplied_alpha_fragment:Mv,project_vertex:bv,dithering_fragment:wv,dithering_pars_fragment:Sv,roughnessmap_fragment:Ev,roughnessmap_pars_fragment:Tv,shadowmap_pars_fragment:Av,shadowmap_pars_vertex:Rv,shadowmap_vertex:Cv,shadowmask_pars_fragment:Pv,skinbase_vertex:Lv,skinning_pars_vertex:Iv,skinning_vertex:Dv,skinnormal_vertex:Nv,specularmap_fragment:Uv,specularmap_pars_fragment:Fv,tonemapping_fragment:Bv,tonemapping_pars_fragment:Ov,transmission_fragment:zv,transmission_pars_fragment:Hv,uv_pars_fragment:kv,uv_pars_vertex:Gv,uv_vertex:Vv,worldpos_vertex:Wv,background_vert:Xv,background_frag:qv,backgroundCube_vert:Yv,backgroundCube_frag:Kv,cube_vert:jv,cube_frag:Zv,depth_vert:Jv,depth_frag:Qv,distanceRGBA_vert:$v,distanceRGBA_frag:ey,equirect_vert:ty,equirect_frag:ny,linedashed_vert:iy,linedashed_frag:sy,meshbasic_vert:ry,meshbasic_frag:oy,meshlambert_vert:ay,meshlambert_frag:cy,meshmatcap_vert:ly,meshmatcap_frag:hy,meshnormal_vert:uy,meshnormal_frag:fy,meshphong_vert:dy,meshphong_frag:py,meshphysical_vert:my,meshphysical_frag:gy,meshtoon_vert:xy,meshtoon_frag:vy,points_vert:yy,points_frag:_y,shadow_vert:My,shadow_frag:by,sprite_vert:wy,sprite_frag:Sy},xe={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},hi={basic:{uniforms:En([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:En([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new de(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:En([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:En([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:En([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new de(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:En([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:En([xe.points,xe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:En([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:En([xe.common,xe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:En([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:En([xe.sprite,xe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:En([xe.common,xe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:En([xe.lights,xe.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};hi.physical={uniforms:En([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Za={r:0,b:0,g:0};function Ey(s,e,t,n,i,r,o){let a=new de(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(m,p){let y=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?t:e).get(v)),v===null?x(a,c):v&&v.isColor&&(x(v,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Hc)?(h===void 0&&(h=new Ae(new si(1,1,1),new ct({name:"BackgroundCubeMaterial",uniforms:Wr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ut.getTransfer(v.colorSpace)!==Et,(u!==v||f!==v.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ae(new jt(2,2),new ct({name:"BackgroundMaterial",uniforms:Wr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=ut.getTransfer(v.colorSpace)!==Et,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,p){m.getRGB(Za,yp(s)),n.buffers.color.setClear(Za.r,Za.g,Za.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(a,c)},render:g}}function Ty(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(T,C,I,B,z){let O=!1;if(o){let W=x(B,I,C);l!==W&&(l=W,d(l.object)),O=p(T,B,I,z),O&&y(T,B,I,z)}else{let W=C.wireframe===!0;(l.geometry!==B.id||l.program!==I.id||l.wireframe!==W)&&(l.geometry=B.id,l.program=I.id,l.wireframe=W,O=!0)}z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(O||h)&&(h=!1,S(T,C,I,B),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(T){return n.isWebGL2?s.bindVertexArray(T):r.bindVertexArrayOES(T)}function g(T){return n.isWebGL2?s.deleteVertexArray(T):r.deleteVertexArrayOES(T)}function x(T,C,I){let B=I.wireframe===!0,z=a[T.id];z===void 0&&(z={},a[T.id]=z);let O=z[C.id];O===void 0&&(O={},z[C.id]=O);let W=O[B];return W===void 0&&(W=m(f()),O[B]=W),W}function m(T){let C=[],I=[],B=[];for(let z=0;z<i;z++)C[z]=0,I[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:B,object:T,attributes:{},index:null}}function p(T,C,I,B){let z=l.attributes,O=C.attributes,W=0,Y=I.getAttributes();for(let X in Y)if(Y[X].location>=0){let q=z[X],Z=O[X];if(Z===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),q===void 0||q.attribute!==Z||Z&&q.data!==Z.data)return!0;W++}return l.attributesNum!==W||l.index!==B}function y(T,C,I,B){let z={},O=C.attributes,W=0,Y=I.getAttributes();for(let X in Y)if(Y[X].location>=0){let q=O[X];q===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(q=T.instanceColor));let Z={};Z.attribute=q,q&&q.data&&(Z.data=q.data),z[X]=Z,W++}l.attributes=z,l.attributesNum=W,l.index=B}function v(){let T=l.newAttributes;for(let C=0,I=T.length;C<I;C++)T[C]=0}function b(T){A(T,0)}function A(T,C){let I=l.newAttributes,B=l.enabledAttributes,z=l.attributeDivisors;I[T]=1,B[T]===0&&(s.enableVertexAttribArray(T),B[T]=1),z[T]!==C&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](T,C),z[T]=C)}function w(){let T=l.newAttributes,C=l.enabledAttributes;for(let I=0,B=C.length;I<B;I++)C[I]!==T[I]&&(s.disableVertexAttribArray(I),C[I]=0)}function E(T,C,I,B,z,O,W){W===!0?s.vertexAttribIPointer(T,C,I,z,O):s.vertexAttribPointer(T,C,I,B,z,O)}function S(T,C,I,B){if(n.isWebGL2===!1&&(T.isInstancedMesh||B.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let z=B.attributes,O=I.getAttributes(),W=C.defaultAttributeValues;for(let Y in O){let X=O[Y];if(X.location>=0){let H=z[Y];if(H===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(H=T.instanceColor)),H!==void 0){let q=H.normalized,Z=H.itemSize,te=t.get(H);if(te===void 0)continue;let Q=te.buffer,he=te.type,ie=te.bytesPerElement,ce=n.isWebGL2===!0&&(he===s.INT||he===s.UNSIGNED_INT||H.gpuType===rp);if(H.isInterleavedBufferAttribute){let Te=H.data,k=Te.stride,be=H.offset;if(Te.isInstancedInterleavedBuffer){for(let se=0;se<X.locationSize;se++)A(X.location+se,Te.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let se=0;se<X.locationSize;se++)b(X.location+se);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let se=0;se<X.locationSize;se++)E(X.location+se,Z/X.locationSize,he,q,k*ie,(be+Z/X.locationSize*se)*ie,ce)}else{if(H.isInstancedBufferAttribute){for(let Te=0;Te<X.locationSize;Te++)A(X.location+Te,H.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Te=0;Te<X.locationSize;Te++)b(X.location+Te);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let Te=0;Te<X.locationSize;Te++)E(X.location+Te,Z/X.locationSize,he,q,Z*ie,Z/X.locationSize*Te*ie,ce)}}else if(W!==void 0){let q=W[Y];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(X.location,q);break;case 3:s.vertexAttrib3fv(X.location,q);break;case 4:s.vertexAttrib4fv(X.location,q);break;default:s.vertexAttrib1fv(X.location,q)}}}}w()}function _(){F();for(let T in a){let C=a[T];for(let I in C){let B=C[I];for(let z in B)g(B[z].object),delete B[z];delete C[I]}delete a[T]}}function M(T){if(a[T.id]===void 0)return;let C=a[T.id];for(let I in C){let B=C[I];for(let z in B)g(B[z].object),delete B[z];delete C[I]}delete a[T.id]}function P(T){for(let C in a){let I=a[C];if(I[T.id]===void 0)continue;let B=I[T.id];for(let z in B)g(B[z].object),delete B[z];delete I[T.id]}}function F(){U(),h=!0,l!==c&&(l=c,d(l.object))}function U(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:F,resetDefaultState:U,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:b,disableUnusedAttributes:w}}function Ay(s,e,t,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,f){if(f===0)return;let d,g;if(i)d=s,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),t.update(u,r,f)}function l(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Ry(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,b=o||e.has("OES_texture_float"),A=v&&b,w=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:A,maxSamples:w}}function Cy(s){let e=this,t=null,n=0,i=!1,r=!1,o=new ni,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,v=y*4,b=p.clippingState||null;c.value=b,b=h(g,f,v,d);for(let A=0;A!==v;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,b=d;v!==x;++v,b+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Py(s){let e=new WeakMap;function t(o,a){return a===ko?o.mapping=Or:a===ph&&(o.mapping=zr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ko||a===ph)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Xo(c.height/2);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ds=class extends _c{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nr=4,pd=[.125,.215,.35,.446,.526,.582],Bs=20,th=new ds,md=new de,nh=null,ih=0,sh=0,Us=(1+Math.sqrt(5))/2,Rr=1/Us,gd=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Us,Rr),new L(0,Us,-Rr),new L(Rr,0,Us),new L(-Rr,0,Us),new L(Us,Rr,0),new L(-Us,Rr,0)],Bi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nh,ih,sh),e.scissorTest=!1,Ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Or||e.mapping===zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:kt,format:Tn,colorSpace:Wt,depthBuffer:!1},i=xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ly(r)),this._blurMaterial=Iy(r,e,t)}return i}_compileMaterial(e){let t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,th)}_sceneToCubeUV(e,t,n,i){let a=new Ht(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(md),h.toneMapping=hs,h.autoClear=!1;let d=new Nt({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new Ae(new si,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(md),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;Ja(i,y*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Or||e.mapping===zr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ja(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,th)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=gd[(i-1)%gd.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ae(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Bs;m>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bs}`);let p=[],y=0;for(let E=0;E<Bs;++E){let S=E/x,_=Math.exp(-S*S/2);p.push(_),E===0?y+=_:E<m&&(y+=2*_)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let b=this._sizeLods[i],A=3*b*(i>v-Nr?i-v+Nr:0),w=4*(this._cubeSize-b);Ja(t,A,w,3*b,2*b),c.setRenderTarget(t),c.render(u,th)}};function Ly(s){let e=[],t=[],n=[],i=s,r=s-Nr+1+pd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Nr?c=pd[o-s+Nr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),v=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,S=w>2?0:-1,_=[E,S,0,E+2/3,S,0,E+2/3,S+1,0,E,S,0,E+2/3,S+1,0,E,S+1,0];y.set(_,x*g*w),v.set(f,m*g*w);let M=[w,w,w,w,w,w];b.set(M,p*g*w)}let A=new He;A.setAttribute("position",new Le(y,x)),A.setAttribute("uv",new Le(v,m)),A.setAttribute("faceIndex",new Le(b,p)),e.push(A),i>Nr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xd(s,e,t){let n=new Kt(s,e,t);return n.texture.mapping=Hc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ja(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Iy(s,e,t){let n=new Float32Array(Bs),i=new L(0,1,0);return new ct({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function vd(){return new ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function yd(){return new ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Jh(){return`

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
	`}function Dy(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ko||c===ph,h=c===Or||c===zr;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Bi(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new Bi(s));let f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ny(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Uy(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],s.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,b=y.length;v<b;v+=3){let A=y[v+0],w=y[v+1],E=y[v+2];f.push(A,w,w,E,E,A)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let A=v+0,w=v+1,E=v+2;f.push(A,w,w,E,E,A)}}else return;let m=new(xp(f)?yc:vc)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Fy(s,e,t,n){let i=n.isWebGL2,r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function h(d,g){s.drawElements(r,g,a,d*c),t.update(g,r,1)}function u(d,g,x){if(x===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,d*c,x),t.update(g,r,x)}function f(d,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(d[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,d,0,x);let p=0;for(let y=0;y<x;y++)p+=g[y];t.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function By(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Oy(s,e){return s[0]-e[0]}function zy(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Hy(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new pt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,x=r.get(h);if(x===void 0||x.count!==g){let T=function(){F.dispose(),r.delete(h),h.removeEventListener("dispose",T)};x!==void 0&&x.texture.dispose();let y=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],S=0;y===!0&&(S=1),v===!0&&(S=2),b===!0&&(S=3);let _=h.attributes.position.count*S,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let P=new Float32Array(_*M*4*g),F=new gc(P,_,M,g);F.type=zn,F.needsUpdate=!0;let U=S*4;for(let C=0;C<g;C++){let I=A[C],B=w[C],z=E[C],O=_*M*4*C;for(let W=0;W<I.count;W++){let Y=W*U;y===!0&&(o.fromBufferAttribute(I,W),P[O+Y+0]=o.x,P[O+Y+1]=o.y,P[O+Y+2]=o.z,P[O+Y+3]=0),v===!0&&(o.fromBufferAttribute(B,W),P[O+Y+4]=o.x,P[O+Y+5]=o.y,P[O+Y+6]=o.z,P[O+Y+7]=0),b===!0&&(o.fromBufferAttribute(z,W),P[O+Y+8]=o.x,P[O+Y+9]=o.y,P[O+Y+10]=o.z,P[O+Y+11]=z.itemSize===4?o.w:1)}}x={count:g,texture:F,size:new me(_,M)},r.set(h,x),h.addEventListener("dispose",T)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let v=0;v<d;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<d;v++){let b=g[v];b[0]=v,b[1]=f[v]}g.sort(zy);for(let v=0;v<8;v++)v<d&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(Oy);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let b=a[v],A=b[0],w=b[1];A!==Number.MAX_SAFE_INTEGER&&w?(x&&h.getAttribute("morphTarget"+v)!==x[A]&&h.setAttribute("morphTarget"+v,x[A]),m&&h.getAttribute("morphNormal"+v)!==m[A]&&h.setAttribute("morphNormal"+v,m[A]),i[v]=w,p+=w):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function ky(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var bc=class extends Yt{constructor(e,t,n,i,r,o,a,c,l,h){if(h=h!==void 0?h:Hs,h!==Hs&&h!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hs&&(n=cs),n===void 0&&h===Hr&&(n=zs),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:zt,this.minFilter=c!==void 0?c:zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mp=new Yt,bp=new bc(1,1);bp.compareFunction=mp;var wp=new gc,Sp=new yh,Ep=new Mc,_d=[],Md=[],bd=new Float32Array(16),wd=new Float32Array(9),Sd=new Float32Array(4);function Qr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=_d[i];if(r===void 0&&(r=new Float32Array(i),_d[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function $t(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Vc(s,e){let t=Md[e];t===void 0&&(t=new Int32Array(e),Md[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Gy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2fv(this.addr,e),$t(t,e)}}function Wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;s.uniform3fv(this.addr,e),$t(t,e)}}function Xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4fv(this.addr,e),$t(t,e)}}function qy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Qt(t,n))return;Sd.set(n),s.uniformMatrix2fv(this.addr,!1,Sd),$t(t,n)}}function Yy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Qt(t,n))return;wd.set(n),s.uniformMatrix3fv(this.addr,!1,wd),$t(t,n)}}function Ky(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Qt(t,n))return;bd.set(n),s.uniformMatrix4fv(this.addr,!1,bd),$t(t,n)}}function jy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2iv(this.addr,e),$t(t,e)}}function Jy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3iv(this.addr,e),$t(t,e)}}function Qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4iv(this.addr,e),$t(t,e)}}function $y(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function e_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2uiv(this.addr,e),$t(t,e)}}function t_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3uiv(this.addr,e),$t(t,e)}}function n_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4uiv(this.addr,e),$t(t,e)}}function i_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?bp:Mp;t.setTexture2D(e||r,i)}function s_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Sp,i)}function r_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ep,i)}function o_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||wp,i)}function a_(s){switch(s){case 5126:return Gy;case 35664:return Vy;case 35665:return Wy;case 35666:return Xy;case 35674:return qy;case 35675:return Yy;case 35676:return Ky;case 5124:case 35670:return jy;case 35667:case 35671:return Zy;case 35668:case 35672:return Jy;case 35669:case 35673:return Qy;case 5125:return $y;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return o_}}function c_(s,e){s.uniform1fv(this.addr,e)}function l_(s,e){let t=Qr(e,this.size,2);s.uniform2fv(this.addr,t)}function h_(s,e){let t=Qr(e,this.size,3);s.uniform3fv(this.addr,t)}function u_(s,e){let t=Qr(e,this.size,4);s.uniform4fv(this.addr,t)}function f_(s,e){let t=Qr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function d_(s,e){let t=Qr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function p_(s,e){let t=Qr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function m_(s,e){s.uniform1iv(this.addr,e)}function g_(s,e){s.uniform2iv(this.addr,e)}function x_(s,e){s.uniform3iv(this.addr,e)}function v_(s,e){s.uniform4iv(this.addr,e)}function y_(s,e){s.uniform1uiv(this.addr,e)}function __(s,e){s.uniform2uiv(this.addr,e)}function M_(s,e){s.uniform3uiv(this.addr,e)}function b_(s,e){s.uniform4uiv(this.addr,e)}function w_(s,e,t){let n=this.cache,i=e.length,r=Vc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Mp,r[o])}function S_(s,e,t){let n=this.cache,i=e.length,r=Vc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Sp,r[o])}function E_(s,e,t){let n=this.cache,i=e.length,r=Vc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Ep,r[o])}function T_(s,e,t){let n=this.cache,i=e.length,r=Vc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||wp,r[o])}function A_(s){switch(s){case 5126:return c_;case 35664:return l_;case 35665:return h_;case 35666:return u_;case 35674:return f_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return __;case 36295:return M_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return T_}}var _h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a_(t.type)}},Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A_(t.type)}},bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},rh=/(\w+)(\])?(\[|\.)?/g;function Ed(s,e){s.seq.push(e),s.map[e.id]=e}function R_(s,e,t){let n=s.name,i=n.length;for(rh.lastIndex=0;;){let r=rh.exec(n),o=rh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Ed(t,l===void 0?new _h(a,s,e):new Mh(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new bh(a),Ed(t,u)),t=u}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);R_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Td(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var C_=37297,P_=0;function L_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function I_(s){let e=ut.getPrimaries(ut.workingColorSpace),t=ut.getPrimaries(s),n;switch(e===t?n="":e===uc&&t===hc?n="LinearDisplayP3ToLinearSRGB":e===hc&&t===uc&&(n="LinearSRGBToLinearDisplayP3"),s){case Wt:case Gc:return[n,"LinearTransferOETF"];case dt:case jh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Ad(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+L_(s.getShaderSource(e),o)}else return i}function D_(s,e){let t=I_(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function N_(s,e){let t;switch(e){case Vh:t="Linear";break;case Wh:t="Reinhard";break;case Xh:t="OptimizedCineon";break;case Qo:t="ACESFilmic";break;case qh:t="AgX";break;case k0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function U_(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ur).join(`
`)}function F_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ur).join(`
`)}function B_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function O_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ur(s){return s!==""}function Rd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(s){return s.replace(z_,k_)}var H_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function k_(s,e){let t=et[e];if(t===void 0){let n=H_.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wh(t)}var G_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(s){return s.replace(G_,V_)}function V_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ld(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function W_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===zc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===m0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function X_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Or:case zr:e="ENVMAP_TYPE_CUBE";break;case Hc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function q_(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===zr&&(e="ENVMAP_MODE_REFRACTION"),e}function Y_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ip:e="ENVMAP_BLENDING_MULTIPLY";break;case z0:e="ENVMAP_BLENDING_MIX";break;case H0:e="ENVMAP_BLENDING_ADD";break}return e}function K_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function j_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=W_(t),l=X_(t),h=q_(t),u=Y_(t),f=K_(t),d=t.isWebGL2?"":U_(t),g=F_(t),x=B_(r),m=i.createProgram(),p,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ur).join(`
`),p.length>0&&(p+=`
`),y=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ur).join(`
`),y.length>0&&(y+=`
`)):(p=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),y=[d,Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?et.tonemapping_pars_fragment:"",t.toneMapping!==hs?N_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,D_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ur).join(`
`)),o=wh(o),o=Rd(o,t),o=Cd(o,t),a=wh(a),a=Rd(a,t),a=Cd(a,t),o=Pd(o),a=Pd(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Zf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=v+p+o,A=v+y+a,w=Td(i,i.VERTEX_SHADER,b),E=Td(i,i.FRAGMENT_SHADER,A);i.attachShader(m,w),i.attachShader(m,E),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function S(F){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(m).trim(),T=i.getShaderInfoLog(w).trim(),C=i.getShaderInfoLog(E).trim(),I=!0,B=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(I=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,w,E);else{let z=Ad(i,w,"vertex"),O=Ad(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+U+`
`+z+`
`+O)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(T===""||C==="")&&(B=!1);B&&(F.diagnostics={runnable:I,programLog:U,vertexShader:{log:T,prefix:p},fragmentShader:{log:C,prefix:y}})}i.deleteShader(w),i.deleteShader(E),_=new Br(i,m),M=O_(i,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(m,C_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=E,this}var Z_=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eh(e),t.set(e,n)),n}},Eh=class{constructor(e){this.id=Z_++,this.code=e,this.usedTimes=0}};function J_(s,e,t,n,i,r,o){let a=new xc,c=new Sh,l=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return _===0?"uv":`uv${_}`}function m(_,M,P,F,U){let T=F.fog,C=U.geometry,I=_.isMeshStandardMaterial?F.environment:null,B=(_.isMeshStandardMaterial?t:e).get(_.envMap||I),z=B&&B.mapping===Hc?B.image.height:null,O=g[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let W=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Y=W!==void 0?W.length:0,X=0;C.morphAttributes.position!==void 0&&(X=1),C.morphAttributes.normal!==void 0&&(X=2),C.morphAttributes.color!==void 0&&(X=3);let H,q,Z,te;if(O){let Zt=hi[O];H=Zt.vertexShader,q=Zt.fragmentShader}else H=_.vertexShader,q=_.fragmentShader,c.update(_),Z=c.getVertexShaderID(_),te=c.getFragmentShaderID(_);let Q=s.getRenderTarget(),he=U.isInstancedMesh===!0,ie=U.isBatchedMesh===!0,ce=!!_.map,Te=!!_.matcap,k=!!B,be=!!_.aoMap,se=!!_.lightMap,we=!!_.bumpMap,ue=!!_.normalMap,Ve=!!_.displacementMap,Oe=!!_.emissiveMap,N=!!_.metalnessMap,R=!!_.roughnessMap,K=_.anisotropy>0,oe=_.clearcoat>0,ne=_.iridescence>0,re=_.sheen>0,Re=_.transmission>0,ge=K&&!!_.anisotropyMap,Se=oe&&!!_.clearcoatMap,Ne=oe&&!!_.clearcoatNormalMap,qe=oe&&!!_.clearcoatRoughnessMap,ae=ne&&!!_.iridescenceMap,gt=ne&&!!_.iridescenceThicknessMap,nt=re&&!!_.sheenColorMap,We=re&&!!_.sheenRoughnessMap,De=!!_.specularMap,Ce=!!_.specularColorMap,Ye=!!_.specularIntensityMap,mt=Re&&!!_.transmissionMap,Ct=Re&&!!_.thicknessMap,Ke=!!_.gradientMap,fe=!!_.alphaMap,G=_.alphaTest>0,_e=!!_.alphaHash,Me=!!_.extensions,ze=!!C.attributes.uv1,Ue=!!C.attributes.uv2,rt=!!C.attributes.uv3,yt=hs;return _.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(yt=s.toneMapping),{isWebGL2:h,shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:H,fragmentShader:q,defines:_.defines,customVertexShaderID:Z,customFragmentShaderID:te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ie,instancing:he,instancingColor:he&&U.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Wt,map:ce,matcap:Te,envMap:k,envMapMode:k&&B.mapping,envMapCubeUVHeight:z,aoMap:be,lightMap:se,bumpMap:we,normalMap:ue,displacementMap:f&&Ve,emissiveMap:Oe,normalMapObjectSpace:ue&&_.normalMapType===eg,normalMapTangentSpace:ue&&_.normalMapType===pp,metalnessMap:N,roughnessMap:R,anisotropy:K,anisotropyMap:ge,clearcoat:oe,clearcoatMap:Se,clearcoatNormalMap:Ne,clearcoatRoughnessMap:qe,iridescence:ne,iridescenceMap:ae,iridescenceThicknessMap:gt,sheen:re,sheenColorMap:nt,sheenRoughnessMap:We,specularMap:De,specularColorMap:Ce,specularIntensityMap:Ye,transmission:Re,transmissionMap:mt,thicknessMap:Ct,gradientMap:Ke,opaque:_.transparent===!1&&_.blending===In,alphaMap:fe,alphaTest:G,alphaHash:_e,combine:_.combine,mapUv:ce&&x(_.map.channel),aoMapUv:be&&x(_.aoMap.channel),lightMapUv:se&&x(_.lightMap.channel),bumpMapUv:we&&x(_.bumpMap.channel),normalMapUv:ue&&x(_.normalMap.channel),displacementMapUv:Ve&&x(_.displacementMap.channel),emissiveMapUv:Oe&&x(_.emissiveMap.channel),metalnessMapUv:N&&x(_.metalnessMap.channel),roughnessMapUv:R&&x(_.roughnessMap.channel),anisotropyMapUv:ge&&x(_.anisotropyMap.channel),clearcoatMapUv:Se&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:We&&x(_.sheenRoughnessMap.channel),specularMapUv:De&&x(_.specularMap.channel),specularColorMapUv:Ce&&x(_.specularColorMap.channel),specularIntensityMapUv:Ye&&x(_.specularIntensityMap.channel),transmissionMapUv:mt&&x(_.transmissionMap.channel),thicknessMapUv:Ct&&x(_.thicknessMap.channel),alphaMapUv:fe&&x(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ue||K),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,vertexUv1s:ze,vertexUv2s:Ue,vertexUv3s:rt,pointsUvs:U.isPoints===!0&&!!C.attributes.uv&&(ce||fe),fog:!!T,useFog:_.fog===!0,fogExp2:T&&T.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:U.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:X,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:yt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:ce&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===Et,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===at,flipSided:_.side===an,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:Me&&_.extensions.derivatives===!0,extensionFragDepth:Me&&_.extensions.fragDepth===!0,extensionDrawBuffers:Me&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:Me&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Me&&_.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(y(M,_),v(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function y(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function v(_,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),_.push(a.mask)}function b(_){let M=g[_.type],P;if(M){let F=hi[M];P=jn.clone(F.uniforms)}else P=_.uniforms;return P}function A(_,M){let P;for(let F=0,U=l.length;F<U;F++){let T=l[F];if(T.cacheKey===M){P=T,++P.usedTimes;break}}return P===void 0&&(P=new j_(s,M,_,r),l.push(P)),P}function w(_){if(--_.usedTimes===0){let M=l.indexOf(_);l[M]=l[l.length-1],l.pop(),_.destroy()}}function E(_){c.remove(_)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:S}}function Q_(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function $_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Id(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Dd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||$_),n.length>1&&n.sort(f||Id),i.length>1&&i.sort(f||Id)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function eM(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Dd,s.set(n,[o])):i>=r.length?(o=new Dd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function tM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new de};break;case"SpotLight":t={position:new L,direction:new L,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new de,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new de,groundColor:new de};break;case"RectAreaLight":t={color:new de,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function nM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var iM=0;function sM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function rM(s,e){let t=new tM,n=nM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let r=new L,o=new ve,a=new ve;function c(h,u){let f=0,d=0,g=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let x=0,m=0,p=0,y=0,v=0,b=0,A=0,w=0,E=0,S=0,_=0;h.sort(sM);let M=u===!0?Math.PI:1;for(let F=0,U=h.length;F<U;F++){let T=h[F],C=T.color,I=T.intensity,B=T.distance,z=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)f+=C.r*I*M,d+=C.g*I*M,g+=C.b*I*M;else if(T.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(T.sh.coefficients[O],I);_++}else if(T.isDirectionalLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity*M),T.castShadow){let W=T.shadow,Y=n.get(T);Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.directionalShadow[x]=Y,i.directionalShadowMap[x]=z,i.directionalShadowMatrix[x]=T.shadow.matrix,b++}i.directional[x]=O,x++}else if(T.isSpotLight){let O=t.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(C).multiplyScalar(I*M),O.distance=B,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,i.spot[p]=O;let W=T.shadow;if(T.map&&(i.spotLightMap[E]=T.map,E++,W.updateMatrices(T),T.castShadow&&S++),i.spotLightMatrix[p]=W.matrix,T.castShadow){let Y=n.get(T);Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=z,w++}p++}else if(T.isRectAreaLight){let O=t.get(T);O.color.copy(C).multiplyScalar(I),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),i.rectArea[y]=O,y++}else if(T.isPointLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity*M),O.distance=T.distance,O.decay=T.decay,T.castShadow){let W=T.shadow,Y=n.get(T);Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,Y.shadowCameraNear=W.camera.near,Y.shadowCameraFar=W.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=T.shadow.matrix,A++}i.point[m]=O,m++}else if(T.isHemisphereLight){let O=t.get(T);O.skyColor.copy(T.color).multiplyScalar(I*M),O.groundColor.copy(T.groundColor).multiplyScalar(I*M),i.hemi[v]=O,v++}}y>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=g;let P=i.hash;(P.directionalLength!==x||P.pointLength!==m||P.spotLength!==p||P.rectAreaLength!==y||P.hemiLength!==v||P.numDirectionalShadows!==b||P.numPointShadows!==A||P.numSpotShadows!==w||P.numSpotMaps!==E||P.numLightProbes!==_)&&(i.directional.length=x,i.spot.length=p,i.rectArea.length=y,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=w+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=_,P.directionalLength=x,P.pointLength=m,P.spotLength=p,P.rectAreaLength=y,P.hemiLength=v,P.numDirectionalShadows=b,P.numPointShadows=A,P.numSpotShadows=w,P.numSpotMaps=E,P.numLightProbes=_,i.version=iM++)}function l(h,u){let f=0,d=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let y=0,v=h.length;y<v;y++){let b=h[y];if(b.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),f++}else if(b.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),a.identity(),o.copy(b.matrixWorld),o.premultiply(p),a.extractRotation(o),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:i}}function Nd(s,e){let t=new rM(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function c(u){t.setup(n,u)}function l(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function oM(s,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),c;return a===void 0?(c=new Nd(s,e),t.set(r,[c])):o>=a.length?(c=new Nd(s,e),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:n,dispose:i}}var Th=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ah=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},aM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cM=`uniform sampler2D shadow_pass;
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
}`;function lM(s,e,t){let n=new qo,i=new me,r=new me,o=new pt,a=new Th({depthPacking:$0}),c=new Ah,l={},h=t.maxTextureSize,u={[di]:an,[an]:di,[at]:at},f=new ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:aM,fragmentShader:cM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zc;let p=this.type;this.render=function(w,E,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let _=s.getRenderTarget(),M=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),F=s.state;F.setBlending(fi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=p!==Di&&this.type===Di,T=p===Di&&this.type!==Di;for(let C=0,I=w.length;C<I;C++){let B=w[C],z=B.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let O=z.getFrameExtents();if(i.multiply(O),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/O.x),i.x=r.x*O.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/O.y),i.y=r.y*O.y,z.mapSize.y=r.y)),z.map===null||U===!0||T===!0){let Y=this.type!==Di?{minFilter:zt,magFilter:zt}:{};z.map!==null&&z.map.dispose(),z.map=new Kt(i.x,i.y,Y),z.map.texture.name=B.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let W=z.getViewportCount();for(let Y=0;Y<W;Y++){let X=z.getViewport(Y);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),F.viewport(o),z.updateMatrices(B,Y),n=z.getFrustum(),b(E,S,z.camera,B,this.type)}z.isPointLightShadow!==!0&&this.type===Di&&y(z,S),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(_,M,P)};function y(w,E){let S=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Kt(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,S,d,x,null)}function v(w,E,S,_){let M=null,P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=S.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let F=M.uuid,U=E.uuid,T=l[F];T===void 0&&(T={},l[F]=T);let C=T[U];C===void 0&&(C=M.clone(),T[U]=C,E.addEventListener("dispose",A)),M=C}if(M.visible=E.visible,M.wireframe=E.wireframe,_===Di?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=s.properties.get(M);F.light=S}return M}function b(w,E,S,_,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Di)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let U=e.update(w),T=w.material;if(Array.isArray(T)){let C=U.groups;for(let I=0,B=C.length;I<B;I++){let z=C[I],O=T[z.materialIndex];if(O&&O.visible){let W=v(w,O,_,M);w.onBeforeShadow(s,w,E,S,U,W,z),s.renderBufferDirect(S,null,U,W,w,z),w.onAfterShadow(s,w,E,S,U,W,z)}}}else if(T.visible){let C=v(w,T,_,M);w.onBeforeShadow(s,w,E,S,U,C,null),s.renderBufferDirect(S,null,U,C,w,null),w.onAfterShadow(s,w,E,S,U,C,null)}}let F=w.children;for(let U=0,T=F.length;U<T;U++)b(F[U],E,S,_,M)}function A(w){w.target.removeEventListener("dispose",A);for(let S in l){let _=l[S],M=w.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}function hM(s,e,t){let n=t.isWebGL2;function i(){let G=!1,_e=new pt,Me=null,ze=new pt(0,0,0,0);return{setMask:function(Ue){Me!==Ue&&!G&&(s.colorMask(Ue,Ue,Ue,Ue),Me=Ue)},setLocked:function(Ue){G=Ue},setClear:function(Ue,rt,yt,Xt,Zt){Zt===!0&&(Ue*=Xt,rt*=Xt,yt*=Xt),_e.set(Ue,rt,yt,Xt),ze.equals(_e)===!1&&(s.clearColor(Ue,rt,yt,Xt),ze.copy(_e))},reset:function(){G=!1,Me=null,ze.set(-1,0,0,0)}}}function r(){let G=!1,_e=null,Me=null,ze=null;return{setTest:function(Ue){Ue?ie(s.DEPTH_TEST):ce(s.DEPTH_TEST)},setMask:function(Ue){_e!==Ue&&!G&&(s.depthMask(Ue),_e=Ue)},setFunc:function(Ue){if(Me!==Ue){switch(Ue){case I0:s.depthFunc(s.NEVER);break;case D0:s.depthFunc(s.ALWAYS);break;case N0:s.depthFunc(s.LESS);break;case ac:s.depthFunc(s.LEQUAL);break;case U0:s.depthFunc(s.EQUAL);break;case F0:s.depthFunc(s.GEQUAL);break;case B0:s.depthFunc(s.GREATER);break;case O0:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=Ue}},setLocked:function(Ue){G=Ue},setClear:function(Ue){ze!==Ue&&(s.clearDepth(Ue),ze=Ue)},reset:function(){G=!1,_e=null,Me=null,ze=null}}}function o(){let G=!1,_e=null,Me=null,ze=null,Ue=null,rt=null,yt=null,Xt=null,Zt=null;return{setTest:function(vt){G||(vt?ie(s.STENCIL_TEST):ce(s.STENCIL_TEST))},setMask:function(vt){_e!==vt&&!G&&(s.stencilMask(vt),_e=vt)},setFunc:function(vt,Jt,Un){(Me!==vt||ze!==Jt||Ue!==Un)&&(s.stencilFunc(vt,Jt,Un),Me=vt,ze=Jt,Ue=Un)},setOp:function(vt,Jt,Un){(rt!==vt||yt!==Jt||Xt!==Un)&&(s.stencilOp(vt,Jt,Un),rt=vt,yt=Jt,Xt=Un)},setLocked:function(vt){G=vt},setClear:function(vt){Zt!==vt&&(s.clearStencil(vt),Zt=vt)},reset:function(){G=!1,_e=null,Me=null,ze=null,Ue=null,rt=null,yt=null,Xt=null,Zt=null}}}let a=new i,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,x=[],m=null,p=!1,y=null,v=null,b=null,A=null,w=null,E=null,S=null,_=new de(0,0,0),M=0,P=!1,F=null,U=null,T=null,C=null,I=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,O=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=O>=1):W.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=O>=2);let Y=null,X={},H=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),Z=new pt().fromArray(H),te=new pt().fromArray(q);function Q(G,_e,Me,ze){let Ue=new Uint8Array(4),rt=s.createTexture();s.bindTexture(G,rt),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let yt=0;yt<Me;yt++)n&&(G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY)?s.texImage3D(_e,0,s.RGBA,1,1,ze,0,s.RGBA,s.UNSIGNED_BYTE,Ue):s.texImage2D(_e+yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ue);return rt}let he={};he[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),he[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(he[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),he[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ie(s.DEPTH_TEST),c.setFunc(ac),Oe(!1),N(mf),ie(s.CULL_FACE),ue(fi);function ie(G){f[G]!==!0&&(s.enable(G),f[G]=!0)}function ce(G){f[G]!==!1&&(s.disable(G),f[G]=!1)}function Te(G,_e){return d[G]!==_e?(s.bindFramebuffer(G,_e),d[G]=_e,n&&(G===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=_e),G===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=_e)),!0):!1}function k(G,_e){let Me=x,ze=!1;if(G)if(Me=g.get(_e),Me===void 0&&(Me=[],g.set(_e,Me)),G.isWebGLMultipleRenderTargets){let Ue=G.texture;if(Me.length!==Ue.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let rt=0,yt=Ue.length;rt<yt;rt++)Me[rt]=s.COLOR_ATTACHMENT0+rt;Me.length=Ue.length,ze=!0}}else Me[0]!==s.COLOR_ATTACHMENT0&&(Me[0]=s.COLOR_ATTACHMENT0,ze=!0);else Me[0]!==s.BACK&&(Me[0]=s.BACK,ze=!0);ze&&(t.isWebGL2?s.drawBuffers(Me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Me))}function be(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let se={[Fs]:s.FUNC_ADD,[x0]:s.FUNC_SUBTRACT,[v0]:s.FUNC_REVERSE_SUBTRACT};if(n)se[vf]=s.MIN,se[yf]=s.MAX;else{let G=e.get("EXT_blend_minmax");G!==null&&(se[vf]=G.MIN_EXT,se[yf]=G.MAX_EXT)}let we={[y0]:s.ZERO,[_0]:s.ONE,[M0]:s.SRC_COLOR,[fh]:s.SRC_ALPHA,[A0]:s.SRC_ALPHA_SATURATE,[E0]:s.DST_COLOR,[w0]:s.DST_ALPHA,[b0]:s.ONE_MINUS_SRC_COLOR,[dh]:s.ONE_MINUS_SRC_ALPHA,[T0]:s.ONE_MINUS_DST_COLOR,[S0]:s.ONE_MINUS_DST_ALPHA,[R0]:s.CONSTANT_COLOR,[C0]:s.ONE_MINUS_CONSTANT_COLOR,[P0]:s.CONSTANT_ALPHA,[L0]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(G,_e,Me,ze,Ue,rt,yt,Xt,Zt,vt){if(G===fi){p===!0&&(ce(s.BLEND),p=!1);return}if(p===!1&&(ie(s.BLEND),p=!0),G!==g0){if(G!==y||vt!==P){if((v!==Fs||w!==Fs)&&(s.blendEquation(s.FUNC_ADD),v=Fs,w=Fs),vt)switch(G){case In:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mn:s.blendFunc(s.ONE,s.ONE);break;case gf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case In:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case gf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,A=null,E=null,S=null,_.set(0,0,0),M=0,y=G,P=vt}return}Ue=Ue||_e,rt=rt||Me,yt=yt||ze,(_e!==v||Ue!==w)&&(s.blendEquationSeparate(se[_e],se[Ue]),v=_e,w=Ue),(Me!==b||ze!==A||rt!==E||yt!==S)&&(s.blendFuncSeparate(we[Me],we[ze],we[rt],we[yt]),b=Me,A=ze,E=rt,S=yt),(Xt.equals(_)===!1||Zt!==M)&&(s.blendColor(Xt.r,Xt.g,Xt.b,Zt),_.copy(Xt),M=Zt),y=G,P=!1}function Ve(G,_e){G.side===at?ce(s.CULL_FACE):ie(s.CULL_FACE);let Me=G.side===an;_e&&(Me=!Me),Oe(Me),G.blending===In&&G.transparent===!1?ue(fi):ue(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),a.setMask(G.colorWrite);let ze=G.stencilWrite;l.setTest(ze),ze&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),K(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(G){F!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),F=G)}function N(G){G!==d0?(ie(s.CULL_FACE),G!==U&&(G===mf?s.cullFace(s.BACK):G===p0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ce(s.CULL_FACE),U=G}function R(G){G!==T&&(z&&s.lineWidth(G),T=G)}function K(G,_e,Me){G?(ie(s.POLYGON_OFFSET_FILL),(C!==_e||I!==Me)&&(s.polygonOffset(_e,Me),C=_e,I=Me)):ce(s.POLYGON_OFFSET_FILL)}function oe(G){G?ie(s.SCISSOR_TEST):ce(s.SCISSOR_TEST)}function ne(G){G===void 0&&(G=s.TEXTURE0+B-1),Y!==G&&(s.activeTexture(G),Y=G)}function re(G,_e,Me){Me===void 0&&(Y===null?Me=s.TEXTURE0+B-1:Me=Y);let ze=X[Me];ze===void 0&&(ze={type:void 0,texture:void 0},X[Me]=ze),(ze.type!==G||ze.texture!==_e)&&(Y!==Me&&(s.activeTexture(Me),Y=Me),s.bindTexture(G,_e||he[G]),ze.type=G,ze.texture=_e)}function Re(){let G=X[Y];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ge(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Se(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ye(G){Z.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Z.copy(G))}function mt(G){te.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),te.copy(G))}function Ct(G,_e){let Me=u.get(_e);Me===void 0&&(Me=new WeakMap,u.set(_e,Me));let ze=Me.get(G);ze===void 0&&(ze=s.getUniformBlockIndex(_e,G.name),Me.set(G,ze))}function Ke(G,_e){let ze=u.get(_e).get(G);h.get(_e)!==ze&&(s.uniformBlockBinding(_e,ze,G.__bindingPointIndex),h.set(_e,ze))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},Y=null,X={},d={},g=new WeakMap,x=[],m=null,p=!1,y=null,v=null,b=null,A=null,w=null,E=null,S=null,_=new de(0,0,0),M=0,P=!1,F=null,U=null,T=null,C=null,I=null,Z.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ie,disable:ce,bindFramebuffer:Te,drawBuffers:k,useProgram:be,setBlending:ue,setMaterial:Ve,setFlipSided:Oe,setCullFace:N,setLineWidth:R,setPolygonOffset:K,setScissorTest:oe,activeTexture:ne,bindTexture:re,unbindTexture:Re,compressedTexImage2D:ge,compressedTexImage3D:Se,texImage2D:De,texImage3D:Ce,updateUBOMapping:Ct,uniformBlockBinding:Ke,texStorage2D:nt,texStorage3D:We,texSubImage2D:Ne,texSubImage3D:qe,compressedTexSubImage2D:ae,compressedTexSubImage3D:gt,scissor:Ye,viewport:mt,reset:fe}}function uM(s,e,t,n,i,r,o){let a=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,R){return d?new OffscreenCanvas(N,R):Vo("canvas")}function x(N,R,K,oe){let ne=1;if((N.width>oe||N.height>oe)&&(ne=oe/Math.max(N.width,N.height)),ne<1||R===!0)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap){let re=R?dc:Math.floor,Re=re(ne*N.width),ge=re(ne*N.height);u===void 0&&(u=g(Re,ge));let Se=K?g(Re,ge):u;return Se.width=Re,Se.height=ge,Se.getContext("2d").drawImage(N,0,0,Re,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+Re+"x"+ge+")."),Se}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),N;return N}function m(N){return xh(N.width)&&xh(N.height)}function p(N){return a?!1:N.wrapS!==dn||N.wrapT!==dn||N.minFilter!==zt&&N.minFilter!==bt}function y(N,R){return N.generateMipmaps&&R&&N.minFilter!==zt&&N.minFilter!==bt}function v(N){s.generateMipmap(N)}function b(N,R,K,oe,ne=!1){if(a===!1)return R;if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let re=R;if(R===s.RED&&(K===s.FLOAT&&(re=s.R32F),K===s.HALF_FLOAT&&(re=s.R16F),K===s.UNSIGNED_BYTE&&(re=s.R8)),R===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(re=s.R8UI),K===s.UNSIGNED_SHORT&&(re=s.R16UI),K===s.UNSIGNED_INT&&(re=s.R32UI),K===s.BYTE&&(re=s.R8I),K===s.SHORT&&(re=s.R16I),K===s.INT&&(re=s.R32I)),R===s.RG&&(K===s.FLOAT&&(re=s.RG32F),K===s.HALF_FLOAT&&(re=s.RG16F),K===s.UNSIGNED_BYTE&&(re=s.RG8)),R===s.RGBA){let Re=ne?lc:ut.getTransfer(oe);K===s.FLOAT&&(re=s.RGBA32F),K===s.HALF_FLOAT&&(re=s.RGBA16F),K===s.UNSIGNED_BYTE&&(re=Re===Et?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(re=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(re=s.RGB5_A1)}return(re===s.R16F||re===s.R32F||re===s.RG16F||re===s.RG32F||re===s.RGBA16F||re===s.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function A(N,R,K){return y(N,K)===!0||N.isFramebufferTexture&&N.minFilter!==zt&&N.minFilter!==bt?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function w(N){return N===zt||N===cc||N===Fo?s.NEAREST:s.LINEAR}function E(N){let R=N.target;R.removeEventListener("dispose",E),_(R),R.isVideoTexture&&h.delete(R)}function S(N){let R=N.target;R.removeEventListener("dispose",S),P(R)}function _(N){let R=n.get(N);if(R.__webglInit===void 0)return;let K=N.source,oe=f.get(K);if(oe){let ne=oe[R.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(N),Object.keys(oe).length===0&&f.delete(K)}n.remove(N)}function M(N){let R=n.get(N);s.deleteTexture(R.__webglTexture);let K=N.source,oe=f.get(K);delete oe[R.__cacheKey],o.memory.textures--}function P(N){let R=N.texture,K=n.get(N),oe=n.get(R);if(oe.__webglTexture!==void 0&&(s.deleteTexture(oe.__webglTexture),o.memory.textures--),N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(K.__webglFramebuffer[ne]))for(let re=0;re<K.__webglFramebuffer[ne].length;re++)s.deleteFramebuffer(K.__webglFramebuffer[ne][re]);else s.deleteFramebuffer(K.__webglFramebuffer[ne]);K.__webglDepthbuffer&&s.deleteRenderbuffer(K.__webglDepthbuffer[ne])}else{if(Array.isArray(K.__webglFramebuffer))for(let ne=0;ne<K.__webglFramebuffer.length;ne++)s.deleteFramebuffer(K.__webglFramebuffer[ne]);else s.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&s.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&s.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let ne=0;ne<K.__webglColorRenderbuffer.length;ne++)K.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(K.__webglColorRenderbuffer[ne]);K.__webglDepthRenderbuffer&&s.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(N.isWebGLMultipleRenderTargets)for(let ne=0,re=R.length;ne<re;ne++){let Re=n.get(R[ne]);Re.__webglTexture&&(s.deleteTexture(Re.__webglTexture),o.memory.textures--),n.remove(R[ne])}n.remove(R),n.remove(N)}let F=0;function U(){F=0}function T(){let N=F;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),F+=1,N}function C(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function I(N,R){let K=n.get(N);if(N.isVideoTexture&&Ve(N),N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){let oe=N.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(K,N,R);return}}t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+R)}function B(N,R){let K=n.get(N);if(N.version>0&&K.__version!==N.version){Z(K,N,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+R)}function z(N,R){let K=n.get(N);if(N.version>0&&K.__version!==N.version){Z(K,N,R);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+R)}function O(N,R){let K=n.get(N);if(N.version>0&&K.__version!==N.version){te(K,N,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+R)}let W={[Dn]:s.REPEAT,[dn]:s.CLAMP_TO_EDGE,[Go]:s.MIRRORED_REPEAT},Y={[zt]:s.NEAREST,[cc]:s.NEAREST_MIPMAP_NEAREST,[Fo]:s.NEAREST_MIPMAP_LINEAR,[bt]:s.LINEAR,[Yh]:s.LINEAR_MIPMAP_NEAREST,[Fi]:s.LINEAR_MIPMAP_LINEAR},X={[tg]:s.NEVER,[ag]:s.ALWAYS,[ng]:s.LESS,[mp]:s.LEQUAL,[ig]:s.EQUAL,[og]:s.GEQUAL,[sg]:s.GREATER,[rg]:s.NOTEQUAL};function H(N,R,K){if(K?(s.texParameteri(N,s.TEXTURE_WRAP_S,W[R.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,W[R.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,W[R.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,Y[R.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,Y[R.minFilter])):(s.texParameteri(N,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(N,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(R.wrapS!==dn||R.wrapT!==dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(N,s.TEXTURE_MAG_FILTER,w(R.magFilter)),s.texParameteri(N,s.TEXTURE_MIN_FILTER,w(R.minFilter)),R.minFilter!==zt&&R.minFilter!==bt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),R.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,X[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let oe=e.get("EXT_texture_filter_anisotropic");if(R.magFilter===zt||R.minFilter!==Fo&&R.minFilter!==Fi||R.type===zn&&e.has("OES_texture_float_linear")===!1||a===!1&&R.type===kt&&e.has("OES_texture_half_float_linear")===!1)return;(R.anisotropy>1||n.get(R).__currentAnisotropy)&&(s.texParameterf(N,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy)}}function q(N,R){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",E));let oe=R.source,ne=f.get(oe);ne===void 0&&(ne={},f.set(oe,ne));let re=C(R);if(re!==N.__cacheKey){ne[re]===void 0&&(ne[re]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ne[re].usedTimes++;let Re=ne[N.__cacheKey];Re!==void 0&&(ne[N.__cacheKey].usedTimes--,Re.usedTimes===0&&M(R)),N.__cacheKey=re,N.__webglTexture=ne[re].texture}return K}function Z(N,R,K){let oe=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(oe=s.TEXTURE_3D);let ne=q(N,R),re=R.source;t.bindTexture(oe,N.__webglTexture,s.TEXTURE0+K);let Re=n.get(re);if(re.version!==Re.__version||ne===!0){t.activeTexture(s.TEXTURE0+K);let ge=ut.getPrimaries(ut.workingColorSpace),Se=R.colorSpace===pn?null:ut.getPrimaries(R.colorSpace),Ne=R.colorSpace===pn||ge===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let qe=p(R)&&m(R.image)===!1,ae=x(R.image,qe,!1,i.maxTextureSize);ae=Oe(R,ae);let gt=m(ae)||a,nt=r.convert(R.format,R.colorSpace),We=r.convert(R.type),De=b(R.internalFormat,nt,We,R.colorSpace,R.isVideoTexture);H(oe,R,gt);let Ce,Ye=R.mipmaps,mt=a&&R.isVideoTexture!==!0&&De!==up,Ct=Re.__version===void 0||ne===!0,Ke=A(R,ae,gt);if(R.isDepthTexture)De=s.DEPTH_COMPONENT,a?R.type===zn?De=s.DEPTH_COMPONENT32F:R.type===cs?De=s.DEPTH_COMPONENT24:R.type===zs?De=s.DEPTH24_STENCIL8:De=s.DEPTH_COMPONENT16:R.type===zn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),R.format===Hs&&De===s.DEPTH_COMPONENT&&R.type!==Kh&&R.type!==cs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),R.type=cs,We=r.convert(R.type)),R.format===Hr&&De===s.DEPTH_COMPONENT&&(De=s.DEPTH_STENCIL,R.type!==zs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),R.type=zs,We=r.convert(R.type))),Ct&&(mt?t.texStorage2D(s.TEXTURE_2D,1,De,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,De,ae.width,ae.height,0,nt,We,null));else if(R.isDataTexture)if(Ye.length>0&&gt){mt&&Ct&&t.texStorage2D(s.TEXTURE_2D,Ke,De,Ye[0].width,Ye[0].height);for(let fe=0,G=Ye.length;fe<G;fe++)Ce=Ye[fe],mt?t.texSubImage2D(s.TEXTURE_2D,fe,0,0,Ce.width,Ce.height,nt,We,Ce.data):t.texImage2D(s.TEXTURE_2D,fe,De,Ce.width,Ce.height,0,nt,We,Ce.data);R.generateMipmaps=!1}else mt?(Ct&&t.texStorage2D(s.TEXTURE_2D,Ke,De,ae.width,ae.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae.width,ae.height,nt,We,ae.data)):t.texImage2D(s.TEXTURE_2D,0,De,ae.width,ae.height,0,nt,We,ae.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){mt&&Ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,De,Ye[0].width,Ye[0].height,ae.depth);for(let fe=0,G=Ye.length;fe<G;fe++)Ce=Ye[fe],R.format!==Tn?nt!==null?mt?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,Ce.width,Ce.height,ae.depth,nt,Ce.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,De,Ce.width,Ce.height,ae.depth,0,Ce.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,Ce.width,Ce.height,ae.depth,nt,We,Ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,De,Ce.width,Ce.height,ae.depth,0,nt,We,Ce.data)}else{mt&&Ct&&t.texStorage2D(s.TEXTURE_2D,Ke,De,Ye[0].width,Ye[0].height);for(let fe=0,G=Ye.length;fe<G;fe++)Ce=Ye[fe],R.format!==Tn?nt!==null?mt?t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,Ce.width,Ce.height,nt,Ce.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,De,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?t.texSubImage2D(s.TEXTURE_2D,fe,0,0,Ce.width,Ce.height,nt,We,Ce.data):t.texImage2D(s.TEXTURE_2D,fe,De,Ce.width,Ce.height,0,nt,We,Ce.data)}else if(R.isDataArrayTexture)mt?(Ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,De,ae.width,ae.height,ae.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,nt,We,ae.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,ae.width,ae.height,ae.depth,0,nt,We,ae.data);else if(R.isData3DTexture)mt?(Ct&&t.texStorage3D(s.TEXTURE_3D,Ke,De,ae.width,ae.height,ae.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,nt,We,ae.data)):t.texImage3D(s.TEXTURE_3D,0,De,ae.width,ae.height,ae.depth,0,nt,We,ae.data);else if(R.isFramebufferTexture){if(Ct)if(mt)t.texStorage2D(s.TEXTURE_2D,Ke,De,ae.width,ae.height);else{let fe=ae.width,G=ae.height;for(let _e=0;_e<Ke;_e++)t.texImage2D(s.TEXTURE_2D,_e,De,fe,G,0,nt,We,null),fe>>=1,G>>=1}}else if(Ye.length>0&&gt){mt&&Ct&&t.texStorage2D(s.TEXTURE_2D,Ke,De,Ye[0].width,Ye[0].height);for(let fe=0,G=Ye.length;fe<G;fe++)Ce=Ye[fe],mt?t.texSubImage2D(s.TEXTURE_2D,fe,0,0,nt,We,Ce):t.texImage2D(s.TEXTURE_2D,fe,De,nt,We,Ce);R.generateMipmaps=!1}else mt?(Ct&&t.texStorage2D(s.TEXTURE_2D,Ke,De,ae.width,ae.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,nt,We,ae)):t.texImage2D(s.TEXTURE_2D,0,De,nt,We,ae);y(R,gt)&&v(oe),Re.__version=re.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function te(N,R,K){if(R.image.length!==6)return;let oe=q(N,R),ne=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+K);let re=n.get(ne);if(ne.version!==re.__version||oe===!0){t.activeTexture(s.TEXTURE0+K);let Re=ut.getPrimaries(ut.workingColorSpace),ge=R.colorSpace===pn?null:ut.getPrimaries(R.colorSpace),Se=R.colorSpace===pn||Re===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ne=R.isCompressedTexture||R.image[0].isCompressedTexture,qe=R.image[0]&&R.image[0].isDataTexture,ae=[];for(let fe=0;fe<6;fe++)!Ne&&!qe?ae[fe]=x(R.image[fe],!1,!0,i.maxCubemapSize):ae[fe]=qe?R.image[fe].image:R.image[fe],ae[fe]=Oe(R,ae[fe]);let gt=ae[0],nt=m(gt)||a,We=r.convert(R.format,R.colorSpace),De=r.convert(R.type),Ce=b(R.internalFormat,We,De,R.colorSpace),Ye=a&&R.isVideoTexture!==!0,mt=re.__version===void 0||oe===!0,Ct=A(R,gt,nt);H(s.TEXTURE_CUBE_MAP,R,nt);let Ke;if(Ne){Ye&&mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Ce,gt.width,gt.height);for(let fe=0;fe<6;fe++){Ke=ae[fe].mipmaps;for(let G=0;G<Ke.length;G++){let _e=Ke[G];R.format!==Tn?We!==null?Ye?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,0,0,_e.width,_e.height,We,_e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,Ce,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,0,0,_e.width,_e.height,We,De,_e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,Ce,_e.width,_e.height,0,We,De,_e.data)}}}else{Ke=R.mipmaps,Ye&&mt&&(Ke.length>0&&Ct++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Ce,ae[0].width,ae[0].height));for(let fe=0;fe<6;fe++)if(qe){Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ae[fe].width,ae[fe].height,We,De,ae[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ce,ae[fe].width,ae[fe].height,0,We,De,ae[fe].data);for(let G=0;G<Ke.length;G++){let Me=Ke[G].image[fe].image;Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,0,0,Me.width,Me.height,We,De,Me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,Ce,Me.width,Me.height,0,We,De,Me.data)}}else{Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,We,De,ae[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ce,We,De,ae[fe]);for(let G=0;G<Ke.length;G++){let _e=Ke[G];Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,0,0,We,De,_e.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,Ce,We,De,_e.image[fe])}}}y(R,nt)&&v(s.TEXTURE_CUBE_MAP),re.__version=ne.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Q(N,R,K,oe,ne,re){let Re=r.convert(K.format,K.colorSpace),ge=r.convert(K.type),Se=b(K.internalFormat,Re,ge,K.colorSpace);if(!n.get(R).__hasExternalTextures){let qe=Math.max(1,R.width>>re),ae=Math.max(1,R.height>>re);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,re,Se,qe,ae,R.depth,0,Re,ge,null):t.texImage2D(ne,re,Se,qe,ae,0,Re,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),ue(R)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,ne,n.get(K).__webglTexture,0,we(R)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,ne,n.get(K).__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(N,R,K){if(s.bindRenderbuffer(s.RENDERBUFFER,N),R.depthBuffer&&!R.stencilBuffer){let oe=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(K||ue(R)){let ne=R.depthTexture;ne&&ne.isDepthTexture&&(ne.type===zn?oe=s.DEPTH_COMPONENT32F:ne.type===cs&&(oe=s.DEPTH_COMPONENT24));let re=we(R);ue(R)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,oe,R.width,R.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,re,oe,R.width,R.height)}else s.renderbufferStorage(s.RENDERBUFFER,oe,R.width,R.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,N)}else if(R.depthBuffer&&R.stencilBuffer){let oe=we(R);K&&ue(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,s.DEPTH24_STENCIL8,R.width,R.height):ue(R)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,s.DEPTH24_STENCIL8,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,N)}else{let oe=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let ne=0;ne<oe.length;ne++){let re=oe[ne],Re=r.convert(re.format,re.colorSpace),ge=r.convert(re.type),Se=b(re.internalFormat,Re,ge,re.colorSpace),Ne=we(R);K&&ue(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,Se,R.width,R.height):ue(R)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,Se,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Se,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ie(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),I(R.depthTexture,0);let oe=n.get(R.depthTexture).__webglTexture,ne=we(R);if(R.depthTexture.format===Hs)ue(R)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(R.depthTexture.format===Hr)ue(R)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function ce(N){let R=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");ie(R.__webglFramebuffer,N)}else if(K){R.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[oe]),R.__webglDepthbuffer[oe]=s.createRenderbuffer(),he(R.__webglDepthbuffer[oe],N,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer=s.createRenderbuffer(),he(R.__webglDepthbuffer,N,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(N,R,K){let oe=n.get(N);R!==void 0&&Q(oe.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&ce(N)}function k(N){let R=N.texture,K=n.get(N),oe=n.get(R);N.addEventListener("dispose",S),N.isWebGLMultipleRenderTargets!==!0&&(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=R.version,o.memory.textures++);let ne=N.isWebGLCubeRenderTarget===!0,re=N.isWebGLMultipleRenderTargets===!0,Re=m(N)||a;if(ne){K.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(a&&R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer[ge]=[];for(let Se=0;Se<R.mipmaps.length;Se++)K.__webglFramebuffer[ge][Se]=s.createFramebuffer()}else K.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(a&&R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer=[];for(let ge=0;ge<R.mipmaps.length;ge++)K.__webglFramebuffer[ge]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(re)if(i.drawBuffers){let ge=N.texture;for(let Se=0,Ne=ge.length;Se<Ne;Se++){let qe=n.get(ge[Se]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&N.samples>0&&ue(N)===!1){let ge=re?R:[R];K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Se=0;Se<ge.length;Se++){let Ne=ge[Se];K.__webglColorRenderbuffer[Se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[Se]);let qe=r.convert(Ne.format,Ne.colorSpace),ae=r.convert(Ne.type),gt=b(Ne.internalFormat,qe,ae,Ne.colorSpace,N.isXRRenderTarget===!0),nt=we(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,gt,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,K.__webglColorRenderbuffer[Se])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),he(K.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),H(s.TEXTURE_CUBE_MAP,R,Re);for(let ge=0;ge<6;ge++)if(a&&R.mipmaps&&R.mipmaps.length>0)for(let Se=0;Se<R.mipmaps.length;Se++)Q(K.__webglFramebuffer[ge][Se],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se);else Q(K.__webglFramebuffer[ge],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);y(R,Re)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){let ge=N.texture;for(let Se=0,Ne=ge.length;Se<Ne;Se++){let qe=ge[Se],ae=n.get(qe);t.bindTexture(s.TEXTURE_2D,ae.__webglTexture),H(s.TEXTURE_2D,qe,Re),Q(K.__webglFramebuffer,N,qe,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,0),y(qe,Re)&&v(s.TEXTURE_2D)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(a?ge=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ge,oe.__webglTexture),H(ge,R,Re),a&&R.mipmaps&&R.mipmaps.length>0)for(let Se=0;Se<R.mipmaps.length;Se++)Q(K.__webglFramebuffer[Se],N,R,s.COLOR_ATTACHMENT0,ge,Se);else Q(K.__webglFramebuffer,N,R,s.COLOR_ATTACHMENT0,ge,0);y(R,Re)&&v(ge),t.unbindTexture()}N.depthBuffer&&ce(N)}function be(N){let R=m(N)||a,K=N.isWebGLMultipleRenderTargets===!0?N.texture:[N.texture];for(let oe=0,ne=K.length;oe<ne;oe++){let re=K[oe];if(y(re,R)){let Re=N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ge=n.get(re).__webglTexture;t.bindTexture(Re,ge),v(Re),t.unbindTexture()}}}function se(N){if(a&&N.samples>0&&ue(N)===!1){let R=N.isWebGLMultipleRenderTargets?N.texture:[N.texture],K=N.width,oe=N.height,ne=s.COLOR_BUFFER_BIT,re=[],Re=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=n.get(N),Se=N.isWebGLMultipleRenderTargets===!0;if(Se)for(let Ne=0;Ne<R.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ne=0;Ne<R.length;Ne++){re.push(s.COLOR_ATTACHMENT0+Ne),N.depthBuffer&&re.push(Re);let qe=ge.__ignoreDepthValues!==void 0?ge.__ignoreDepthValues:!1;if(qe===!1&&(N.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),Se&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ge.__webglColorRenderbuffer[Ne]),qe===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Re]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Re])),Se){let ae=n.get(R[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ae,0)}s.blitFramebuffer(0,0,K,oe,0,0,K,oe,ne,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,re)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Se)for(let Ne=0;Ne<R.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,ge.__webglColorRenderbuffer[Ne]);let qe=n.get(R[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}}function we(N){return Math.min(i.maxSamples,N.samples)}function ue(N){let R=n.get(N);return a&&N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ve(N){let R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function Oe(N,R){let K=N.colorSpace,oe=N.format,ne=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||N.format===gh||K!==Wt&&K!==pn&&(ut.getTransfer(K)===Et?a===!1?e.has("EXT_sRGB")===!0&&oe===Tn?(N.format=gh,N.minFilter=bt,N.generateMipmaps=!1):R=pc.sRGBToLinear(R):(oe!==Tn||ne!==us)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),R}this.allocateTextureUnit=T,this.resetTextureUnits=U,this.setTexture2D=I,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=Te,this.setupRenderTarget=k,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ue}function fM(s,e,t){let n=t.isWebGL2;function i(r,o=pn){let a,c=ut.getTransfer(o);if(r===us)return s.UNSIGNED_BYTE;if(r===op)return s.UNSIGNED_SHORT_4_4_4_4;if(r===ap)return s.UNSIGNED_SHORT_5_5_5_1;if(r===V0)return s.BYTE;if(r===W0)return s.SHORT;if(r===Kh)return s.UNSIGNED_SHORT;if(r===rp)return s.INT;if(r===cs)return s.UNSIGNED_INT;if(r===zn)return s.FLOAT;if(r===kt)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===X0)return s.ALPHA;if(r===Tn)return s.RGBA;if(r===q0)return s.LUMINANCE;if(r===Y0)return s.LUMINANCE_ALPHA;if(r===Hs)return s.DEPTH_COMPONENT;if(r===Hr)return s.DEPTH_STENCIL;if(r===gh)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===K0)return s.RED;if(r===cp)return s.RED_INTEGER;if(r===j0)return s.RG;if(r===lp)return s.RG_INTEGER;if(r===hp)return s.RGBA_INTEGER;if(r===Il||r===Dl||r===Nl||r===Ul)if(c===Et)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Il)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Dl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Nl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ul)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Il)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Dl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Nl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ul)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Mf||r===bf||r===wf||r===Sf)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Mf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===wf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Sf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===up)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ef||r===Tf)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ef)return c===Et?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Tf)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Af||r===Rf||r===Cf||r===Pf||r===Lf||r===If||r===Df||r===Nf||r===Uf||r===Ff||r===Bf||r===Of||r===zf||r===Hf)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Af)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rf)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Cf)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Pf)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Lf)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===If)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Df)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Nf)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Uf)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ff)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Bf)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Of)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zf)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hf)return c===Et?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Fl||r===kf||r===Gf)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Fl)return c===Et?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===kf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Z0||r===Vf||r===Wf||r===Xf)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Fl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Vf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===zs?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Rh=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},wt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dM={type:"move"},Ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dM)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ch=class extends fs{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=t.getContextAttributes(),m=null,p=null,y=[],v=[],b=new me,A=null,w=new Ht;w.layers.enable(1),w.viewport=new pt;let E=new Ht;E.layers.enable(2),E.viewport=new pt;let S=[w,E],_=new Rh;_.layers.enable(1),_.layers.enable(2);let M=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let q=y[H];return q===void 0&&(q=new Ho,y[H]=q),q.getTargetRaySpace()},this.getControllerGrip=function(H){let q=y[H];return q===void 0&&(q=new Ho,y[H]=q),q.getGripSpace()},this.getHand=function(H){let q=y[H];return q===void 0&&(q=new Ho,y[H]=q),q.getHandSpace()};function F(H){let q=v.indexOf(H.inputSource);if(q===-1)return;let Z=y[q];Z!==void 0&&(Z.update(H.inputSource,H.frame,l||o),Z.dispatchEvent({type:H.type,data:H.inputSource}))}function U(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",T);for(let H=0;H<y.length;H++){let q=v[H];q!==null&&(v[H]=null,y[H].disconnect(q))}M=null,P=null,e.setRenderTarget(m),d=null,f=null,u=null,i=null,p=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",U),i.addEventListener("inputsourceschange",T),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let q={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,q),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Kt(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:us,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let q=null,Z=null,te=null;x.depth&&(te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=x.stencil?Hr:Hs,Z=x.stencil?zs:cs);let Q={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Q),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new Kt(f.textureWidth,f.textureHeight,{format:Tn,type:us,depthTexture:new bc(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let he=e.properties.get(p);he.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),X.setContext(i),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function T(H){for(let q=0;q<H.removed.length;q++){let Z=H.removed[q],te=v.indexOf(Z);te>=0&&(v[te]=null,y[te].disconnect(Z))}for(let q=0;q<H.added.length;q++){let Z=H.added[q],te=v.indexOf(Z);if(te===-1){for(let he=0;he<y.length;he++)if(he>=v.length){v.push(Z),te=he;break}else if(v[he]===null){v[he]=Z,te=he;break}if(te===-1)break}let Q=y[te];Q&&Q.connect(Z)}}let C=new L,I=new L;function B(H,q,Z){C.setFromMatrixPosition(q.matrixWorld),I.setFromMatrixPosition(Z.matrixWorld);let te=C.distanceTo(I),Q=q.projectionMatrix.elements,he=Z.projectionMatrix.elements,ie=Q[14]/(Q[10]-1),ce=Q[14]/(Q[10]+1),Te=(Q[9]+1)/Q[5],k=(Q[9]-1)/Q[5],be=(Q[8]-1)/Q[0],se=(he[8]+1)/he[0],we=ie*be,ue=ie*se,Ve=te/(-be+se),Oe=Ve*-be;q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Oe),H.translateZ(Ve),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();let N=ie+Ve,R=ce+Ve,K=we-Oe,oe=ue+(te-Oe),ne=Te*ce/R*N,re=k*ce/R*N;H.projectionMatrix.makePerspective(K,oe,ne,re,N,R),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function z(H,q){q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;_.near=E.near=w.near=H.near,_.far=E.far=w.far=H.far,(M!==_.near||P!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,P=_.far);let q=H.parent,Z=_.cameras;z(_,q);for(let te=0;te<Z.length;te++)z(Z[te],q);Z.length===2?B(_,w,E):_.projectionMatrix.copy(w.projectionMatrix),O(H,_,q)};function O(H,q,Z){Z===null?H.matrix.copy(q.matrixWorld):(H.matrix.copy(Z.matrixWorld),H.matrix.invert(),H.matrix.multiply(q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Gr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)};let W=null;function Y(H,q){if(h=q.getViewerPose(l||o),g=q,h!==null){let Z=h.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let te=!1;Z.length!==_.cameras.length&&(_.cameras.length=0,te=!0);for(let Q=0;Q<Z.length;Q++){let he=Z[Q],ie=null;if(d!==null)ie=d.getViewport(he);else{let Te=u.getViewSubImage(f,he);ie=Te.viewport,Q===0&&(e.setRenderTargetTextures(p,Te.colorTexture,f.ignoreDepthValues?void 0:Te.depthStencilTexture),e.setRenderTarget(p))}let ce=S[Q];ce===void 0&&(ce=new Ht,ce.layers.enable(Q),ce.viewport=new pt,S[Q]=ce),ce.matrix.fromArray(he.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(he.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ie.x,ie.y,ie.width,ie.height),Q===0&&(_.matrix.copy(ce.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),te===!0&&_.cameras.push(ce)}}for(let Z=0;Z<y.length;Z++){let te=v[Z],Q=y[Z];te!==null&&Q!==void 0&&Q.update(te,q,l||o)}W&&W(H,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let X=new _p;X.setAnimationLoop(Y),this.setAnimationLoop=function(H){W=H},this.dispose=function(){}}};function pM(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yp(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let v=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mM(s,e,t,n){let i={},r={},o=[],a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,v){let b=v.program;n.uniformBlockBinding(y,b)}function l(y,v){let b=i[y.id];b===void 0&&(g(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function h(y){let v=u();y.__bindingPointIndex=v;let b=s.createBuffer(),A=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,A,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=i[y.id],b=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let w=0,E=b.length;w<E;w++){let S=Array.isArray(b[w])?b[w]:[b[w]];for(let _=0,M=S.length;_<M;_++){let P=S[_];if(d(P,w,_,A)===!0){let F=P.__offset,U=Array.isArray(P.value)?P.value:[P.value],T=0;for(let C=0;C<U.length;C++){let I=U[C],B=x(I);typeof I=="number"||typeof I=="boolean"?(P.__data[0]=I,s.bufferSubData(s.UNIFORM_BUFFER,F+T,P.__data)):I.isMatrix3?(P.__data[0]=I.elements[0],P.__data[1]=I.elements[1],P.__data[2]=I.elements[2],P.__data[3]=0,P.__data[4]=I.elements[3],P.__data[5]=I.elements[4],P.__data[6]=I.elements[5],P.__data[7]=0,P.__data[8]=I.elements[6],P.__data[9]=I.elements[7],P.__data[10]=I.elements[8],P.__data[11]=0):(I.toArray(P.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,v,b,A){let w=y.value,E=v+"_"+b;if(A[E]===void 0)return typeof w=="number"||typeof w=="boolean"?A[E]=w:A[E]=w.clone(),!0;{let S=A[E];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return A[E]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function g(y){let v=y.uniforms,b=0,A=16;for(let E=0,S=v.length;E<S;E++){let _=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,P=_.length;M<P;M++){let F=_[M],U=Array.isArray(F.value)?F.value:[F.value];for(let T=0,C=U.length;T<C;T++){let I=U[T],B=x(I),z=b%A;z!==0&&A-z<B.boundary&&(b+=A-z),F.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=B.storage}}}let w=b%A;return w>0&&(b+=A-w),y.__size=b,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Yo=class{constructor(e={}){let{canvas:t=bg(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dt,this._useLegacyLights=!1,this.toneMapping=hs,this.toneMappingExposure=1;let v=this,b=!1,A=0,w=0,E=null,S=-1,_=null,M=new pt,P=new pt,F=null,U=new de(0),T=0,C=t.width,I=t.height,B=1,z=null,O=null,W=new pt(0,0,C,I),Y=new pt(0,0,C,I),X=!1,H=new qo,q=!1,Z=!1,te=null,Q=new ve,he=new me,ie=new L,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Te(){return E===null?B:1}let k=n;function be(D,j){for(let $=0;$<D.length;$++){let ee=D[$],J=t.getContext(ee,j);if(J!==null)return J}return null}try{let D={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",G,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){let j=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&j.shift(),k=be(j,D),k===null)throw be(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let se,we,ue,Ve,Oe,N,R,K,oe,ne,re,Re,ge,Se,Ne,qe,ae,gt,nt,We,De,Ce,Ye,mt;function Ct(){se=new Ny(k),we=new Ry(k,se,e),se.init(we),Ce=new fM(k,se,we),ue=new hM(k,se,we),Ve=new By(k),Oe=new Q_,N=new uM(k,se,ue,Oe,we,Ce,Ve),R=new Py(v),K=new Dy(v),oe=new Xg(k,we),Ye=new Ty(k,se,oe,we),ne=new Uy(k,oe,Ve,Ye),re=new ky(k,ne,oe,Ve),nt=new Hy(k,we,N),qe=new Cy(Oe),Re=new J_(v,R,K,se,we,Ye,qe),ge=new pM(v,Oe),Se=new eM,Ne=new oM(se,we),gt=new Ey(v,R,K,ue,re,f,c),ae=new lM(v,re,we),mt=new mM(k,Ve,we,ue),We=new Ay(k,se,Ve,we),De=new Fy(k,se,Ve,we),Ve.programs=Re.programs,v.capabilities=we,v.extensions=se,v.properties=Oe,v.renderLists=Se,v.shadowMap=ae,v.state=ue,v.info=Ve}Ct();let Ke=new Ch(v,k);this.xr=Ke,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let D=se.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=se.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(D){D!==void 0&&(B=D,this.setSize(C,I,!1))},this.getSize=function(D){return D.set(C,I)},this.setSize=function(D,j,$=!0){if(Ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=D,I=j,t.width=Math.floor(D*B),t.height=Math.floor(j*B),$===!0&&(t.style.width=D+"px",t.style.height=j+"px"),this.setViewport(0,0,D,j)},this.getDrawingBufferSize=function(D){return D.set(C*B,I*B).floor()},this.setDrawingBufferSize=function(D,j,$){C=D,I=j,B=$,t.width=Math.floor(D*$),t.height=Math.floor(j*$),this.setViewport(0,0,D,j)},this.getCurrentViewport=function(D){return D.copy(M)},this.getViewport=function(D){return D.copy(W)},this.setViewport=function(D,j,$,ee){D.isVector4?W.set(D.x,D.y,D.z,D.w):W.set(D,j,$,ee),ue.viewport(M.copy(W).multiplyScalar(B).floor())},this.getScissor=function(D){return D.copy(Y)},this.setScissor=function(D,j,$,ee){D.isVector4?Y.set(D.x,D.y,D.z,D.w):Y.set(D,j,$,ee),ue.scissor(P.copy(Y).multiplyScalar(B).floor())},this.getScissorTest=function(){return X},this.setScissorTest=function(D){ue.setScissorTest(X=D)},this.setOpaqueSort=function(D){z=D},this.setTransparentSort=function(D){O=D},this.getClearColor=function(D){return D.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor.apply(gt,arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha.apply(gt,arguments)},this.clear=function(D=!0,j=!0,$=!0){let ee=0;if(D){let J=!1;if(E!==null){let Ee=E.texture.format;J=Ee===hp||Ee===lp||Ee===cp}if(J){let Ee=E.texture.type,Pe=Ee===us||Ee===cs||Ee===Kh||Ee===zs||Ee===op||Ee===ap,Fe=gt.getClearColor(),Ge=gt.getClearAlpha(),Ze=Fe.r,je=Fe.g,Xe=Fe.b;Pe?(d[0]=Ze,d[1]=je,d[2]=Xe,d[3]=Ge,k.clearBufferuiv(k.COLOR,0,d)):(g[0]=Ze,g[1]=je,g[2]=Xe,g[3]=Ge,k.clearBufferiv(k.COLOR,0,g))}else ee|=k.COLOR_BUFFER_BIT}j&&(ee|=k.DEPTH_BUFFER_BIT),$&&(ee|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Se.dispose(),Ne.dispose(),Oe.dispose(),R.dispose(),K.dispose(),re.dispose(),Ye.dispose(),mt.dispose(),Re.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",Zt),Ke.removeEventListener("sessionend",vt),te&&(te.dispose(),te=null),Jt.stop()};function fe(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let D=Ve.autoReset,j=ae.enabled,$=ae.autoUpdate,ee=ae.needsUpdate,J=ae.type;Ct(),Ve.autoReset=D,ae.enabled=j,ae.autoUpdate=$,ae.needsUpdate=ee,ae.type=J}function _e(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Me(D){let j=D.target;j.removeEventListener("dispose",Me),ze(j)}function ze(D){Ue(D),Oe.remove(D)}function Ue(D){let j=Oe.get(D).programs;j!==void 0&&(j.forEach(function($){Re.releaseProgram($)}),D.isShaderMaterial&&Re.releaseShaderCache(D))}this.renderBufferDirect=function(D,j,$,ee,J,Ee){j===null&&(j=ce);let Pe=J.isMesh&&J.matrixWorld.determinant()<0,Fe=Al(D,j,$,ee,J);ue.setMaterial(ee,Pe);let Ge=$.index,Ze=1;if(ee.wireframe===!0){if(Ge=ne.getWireframeAttribute($),Ge===void 0)return;Ze=2}let je=$.drawRange,Xe=$.attributes.position,_t=je.start*Ze,vn=(je.start+je.count)*Ze;Ee!==null&&(_t=Math.max(_t,Ee.start*Ze),vn=Math.min(vn,(Ee.start+Ee.count)*Ze)),Ge!==null?(_t=Math.max(_t,0),vn=Math.min(vn,Ge.count)):Xe!=null&&(_t=Math.max(_t,0),vn=Math.min(vn,Xe.count));let Vt=vn-_t;if(Vt<0||Vt===1/0)return;Ye.setup(J,ee,Fe,$,Ge);let yn,Pt=We;if(Ge!==null&&(yn=oe.get(Ge),Pt=De,Pt.setIndex(yn)),J.isMesh)ee.wireframe===!0?(ue.setLineWidth(ee.wireframeLinewidth*Te()),Pt.setMode(k.LINES)):Pt.setMode(k.TRIANGLES);else if(J.isLine){let $e=ee.linewidth;$e===void 0&&($e=1),ue.setLineWidth($e*Te()),J.isLineSegments?Pt.setMode(k.LINES):J.isLineLoop?Pt.setMode(k.LINE_LOOP):Pt.setMode(k.LINE_STRIP)}else J.isPoints?Pt.setMode(k.POINTS):J.isSprite&&Pt.setMode(k.TRIANGLES);if(J.isBatchedMesh)Pt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)Pt.renderInstances(_t,Vt,J.count);else if($.isInstancedBufferGeometry){let $e=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,vo=Math.min($.instanceCount,$e);Pt.renderInstances(_t,Vt,vo)}else Pt.render(_t,Vt)};function rt(D,j,$){D.transparent===!0&&D.side===at&&D.forceSinglePass===!1?(D.side=an,D.needsUpdate=!0,Si(D,j,$),D.side=di,D.needsUpdate=!0,Si(D,j,$),D.side=at):Si(D,j,$)}this.compile=function(D,j,$=null){$===null&&($=D),m=Ne.get($),m.init(),y.push(m),$.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),D!==$&&D.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights(v._useLegacyLights);let ee=new Set;return D.traverse(function(J){let Ee=J.material;if(Ee)if(Array.isArray(Ee))for(let Pe=0;Pe<Ee.length;Pe++){let Fe=Ee[Pe];rt(Fe,$,J),ee.add(Fe)}else rt(Ee,$,J),ee.add(Ee)}),y.pop(),m=null,ee},this.compileAsync=function(D,j,$=null){let ee=this.compile(D,j,$);return new Promise(J=>{function Ee(){if(ee.forEach(function(Pe){Oe.get(Pe).currentProgram.isReady()&&ee.delete(Pe)}),ee.size===0){J(D);return}setTimeout(Ee,10)}se.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let yt=null;function Xt(D){yt&&yt(D)}function Zt(){Jt.stop()}function vt(){Jt.start()}let Jt=new _p;Jt.setAnimationLoop(Xt),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(D){yt=D,Ke.setAnimationLoop(D),D===null?Jt.stop():Jt.start()},Ke.addEventListener("sessionstart",Zt),Ke.addEventListener("sessionend",vt),this.render=function(D,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(j),j=Ke.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,j,E),m=Ne.get(D,y.length),m.init(),y.push(m),Q.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H.setFromProjectionMatrix(Q),Z=this.localClippingEnabled,q=qe.init(this.clippingPlanes,Z),x=Se.get(D,p.length),x.init(),p.push(x),Un(D,j,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(z,O),this.info.render.frame++,q===!0&&qe.beginShadows();let $=m.state.shadowsArray;if(ae.render($,D,j),q===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),gt.render(x,D),m.setupLights(v._useLegacyLights),j.isArrayCamera){let ee=j.cameras;for(let J=0,Ee=ee.length;J<Ee;J++){let Pe=ee[J];cr(x,D,Pe,Pe.viewport)}}else cr(x,D,j);E!==null&&(N.updateMultisampleRenderTarget(E),N.updateRenderTargetMipmap(E)),D.isScene===!0&&D.onAfterRender(v,D,j),Ye.resetDefaultState(),S=-1,_=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Un(D,j,$,ee){if(D.visible===!1)return;if(D.layers.test(j.layers)){if(D.isGroup)$=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(j);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||H.intersectsSprite(D)){ee&&ie.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Q);let Pe=re.update(D),Fe=D.material;Fe.visible&&x.push(D,Pe,Fe,$,ie.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||H.intersectsObject(D))){let Pe=re.update(D),Fe=D.material;if(ee&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ie.copy(D.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ie.copy(Pe.boundingSphere.center)),ie.applyMatrix4(D.matrixWorld).applyMatrix4(Q)),Array.isArray(Fe)){let Ge=Pe.groups;for(let Ze=0,je=Ge.length;Ze<je;Ze++){let Xe=Ge[Ze],_t=Fe[Xe.materialIndex];_t&&_t.visible&&x.push(D,Pe,_t,$,ie.z,Xe)}}else Fe.visible&&x.push(D,Pe,Fe,$,ie.z,null)}}let Ee=D.children;for(let Pe=0,Fe=Ee.length;Pe<Fe;Pe++)Un(Ee[Pe],j,$,ee)}function cr(D,j,$,ee){let J=D.opaque,Ee=D.transmissive,Pe=D.transparent;m.setupLightsView($),q===!0&&qe.setGlobalState(v.clippingPlanes,$),Ee.length>0&&lr(J,Ee,j,$),ee&&ue.viewport(M.copy(ee)),J.length>0&&li(J,j,$),Ee.length>0&&li(Ee,j,$),Pe.length>0&&li(Pe,j,$),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function lr(D,j,$,ee){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let Ee=we.isWebGL2;te===null&&(te=new Kt(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")?kt:us,minFilter:Fi,samples:Ee?4:0})),v.getDrawingBufferSize(he),Ee?te.setSize(he.x,he.y):te.setSize(dc(he.x),dc(he.y));let Pe=v.getRenderTarget();v.setRenderTarget(te),v.getClearColor(U),T=v.getClearAlpha(),T<1&&v.setClearColor(16777215,.5),v.clear();let Fe=v.toneMapping;v.toneMapping=hs,li(D,$,ee),N.updateMultisampleRenderTarget(te),N.updateRenderTargetMipmap(te);let Ge=!1;for(let Ze=0,je=j.length;Ze<je;Ze++){let Xe=j[Ze],_t=Xe.object,vn=Xe.geometry,Vt=Xe.material,yn=Xe.group;if(Vt.side===at&&_t.layers.test(ee.layers)){let Pt=Vt.side;Vt.side=an,Vt.needsUpdate=!0,Ji(_t,$,ee,vn,Vt,yn),Vt.side=Pt,Vt.needsUpdate=!0,Ge=!0}}Ge===!0&&(N.updateMultisampleRenderTarget(te),N.updateRenderTargetMipmap(te)),v.setRenderTarget(Pe),v.setClearColor(U,T),v.toneMapping=Fe}function li(D,j,$){let ee=j.isScene===!0?j.overrideMaterial:null;for(let J=0,Ee=D.length;J<Ee;J++){let Pe=D[J],Fe=Pe.object,Ge=Pe.geometry,Ze=ee===null?Pe.material:ee,je=Pe.group;Fe.layers.test($.layers)&&Ji(Fe,j,$,Ge,Ze,je)}}function Ji(D,j,$,ee,J,Ee){D.onBeforeRender(v,j,$,ee,J,Ee),D.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),J.onBeforeRender(v,j,$,ee,D,Ee),J.transparent===!0&&J.side===at&&J.forceSinglePass===!1?(J.side=an,J.needsUpdate=!0,v.renderBufferDirect($,j,ee,J,D,Ee),J.side=di,J.needsUpdate=!0,v.renderBufferDirect($,j,ee,J,D,Ee),J.side=at):v.renderBufferDirect($,j,ee,J,D,Ee),D.onAfterRender(v,j,$,ee,J,Ee)}function Si(D,j,$){j.isScene!==!0&&(j=ce);let ee=Oe.get(D),J=m.state.lights,Ee=m.state.shadowsArray,Pe=J.state.version,Fe=Re.getParameters(D,J.state,Ee,j,$),Ge=Re.getProgramCacheKey(Fe),Ze=ee.programs;ee.environment=D.isMeshStandardMaterial?j.environment:null,ee.fog=j.fog,ee.envMap=(D.isMeshStandardMaterial?K:R).get(D.envMap||ee.environment),Ze===void 0&&(D.addEventListener("dispose",Me),Ze=new Map,ee.programs=Ze);let je=Ze.get(Ge);if(je!==void 0){if(ee.currentProgram===je&&ee.lightsStateVersion===Pe)return go(D,Fe),je}else Fe.uniforms=Re.getUniforms(D),D.onBuild($,Fe,v),D.onBeforeCompile(Fe,v),je=Re.acquireProgram(Fe,Ge),Ze.set(Ge,je),ee.uniforms=Fe.uniforms;let Xe=ee.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Xe.clippingPlanes=qe.uniform),go(D,Fe),ee.needsLights=xo(D),ee.lightsStateVersion=Pe,ee.needsLights&&(Xe.ambientLightColor.value=J.state.ambient,Xe.lightProbe.value=J.state.probe,Xe.directionalLights.value=J.state.directional,Xe.directionalLightShadows.value=J.state.directionalShadow,Xe.spotLights.value=J.state.spot,Xe.spotLightShadows.value=J.state.spotShadow,Xe.rectAreaLights.value=J.state.rectArea,Xe.ltc_1.value=J.state.rectAreaLTC1,Xe.ltc_2.value=J.state.rectAreaLTC2,Xe.pointLights.value=J.state.point,Xe.pointLightShadows.value=J.state.pointShadow,Xe.hemisphereLights.value=J.state.hemi,Xe.directionalShadowMap.value=J.state.directionalShadowMap,Xe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xe.spotShadowMap.value=J.state.spotShadowMap,Xe.spotLightMatrix.value=J.state.spotLightMatrix,Xe.spotLightMap.value=J.state.spotLightMap,Xe.pointShadowMap.value=J.state.pointShadowMap,Xe.pointShadowMatrix.value=J.state.pointShadowMatrix),ee.currentProgram=je,ee.uniformsList=null,je}function mo(D){if(D.uniformsList===null){let j=D.currentProgram.getUniforms();D.uniformsList=Br.seqWithValue(j.seq,D.uniforms)}return D.uniformsList}function go(D,j){let $=Oe.get(D);$.outputColorSpace=j.outputColorSpace,$.batching=j.batching,$.instancing=j.instancing,$.instancingColor=j.instancingColor,$.skinning=j.skinning,$.morphTargets=j.morphTargets,$.morphNormals=j.morphNormals,$.morphColors=j.morphColors,$.morphTargetsCount=j.morphTargetsCount,$.numClippingPlanes=j.numClippingPlanes,$.numIntersection=j.numClipIntersection,$.vertexAlphas=j.vertexAlphas,$.vertexTangents=j.vertexTangents,$.toneMapping=j.toneMapping}function Al(D,j,$,ee,J){j.isScene!==!0&&(j=ce),N.resetTextureUnits();let Ee=j.fog,Pe=ee.isMeshStandardMaterial?j.environment:null,Fe=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Wt,Ge=(ee.isMeshStandardMaterial?K:R).get(ee.envMap||Pe),Ze=ee.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,je=!!$.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Xe=!!$.morphAttributes.position,_t=!!$.morphAttributes.normal,vn=!!$.morphAttributes.color,Vt=hs;ee.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Vt=v.toneMapping);let yn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pt=yn!==void 0?yn.length:0,$e=Oe.get(ee),vo=m.state.lights;if(q===!0&&(Z===!0||D!==_)){let Ln=D===_&&ee.id===S;qe.setState(ee,D,Ln)}let Lt=!1;ee.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==vo.state.version||$e.outputColorSpace!==Fe||J.isBatchedMesh&&$e.batching===!1||!J.isBatchedMesh&&$e.batching===!0||J.isInstancedMesh&&$e.instancing===!1||!J.isInstancedMesh&&$e.instancing===!0||J.isSkinnedMesh&&$e.skinning===!1||!J.isSkinnedMesh&&$e.skinning===!0||J.isInstancedMesh&&$e.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$e.instancingColor===!1&&J.instanceColor!==null||$e.envMap!==Ge||ee.fog===!0&&$e.fog!==Ee||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==qe.numPlanes||$e.numIntersection!==qe.numIntersection)||$e.vertexAlphas!==Ze||$e.vertexTangents!==je||$e.morphTargets!==Xe||$e.morphNormals!==_t||$e.morphColors!==vn||$e.toneMapping!==Vt||we.isWebGL2===!0&&$e.morphTargetsCount!==Pt)&&(Lt=!0):(Lt=!0,$e.__version=ee.version);let Wn=$e.currentProgram;Lt===!0&&(Wn=Si(ee,j,J));let yo=!1,Qi=!1,hr=!1,ot=Wn.getUniforms(),Ei=$e.uniforms;if(ue.useProgram(Wn.program)&&(yo=!0,Qi=!0,hr=!0),ee.id!==S&&(S=ee.id,Qi=!0),yo||_!==D){ot.setValue(k,"projectionMatrix",D.projectionMatrix),ot.setValue(k,"viewMatrix",D.matrixWorldInverse);let Ln=ot.map.cameraPosition;Ln!==void 0&&Ln.setValue(k,ie.setFromMatrixPosition(D.matrixWorld)),we.logarithmicDepthBuffer&&ot.setValue(k,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&ot.setValue(k,"isOrthographic",D.isOrthographicCamera===!0),_!==D&&(_=D,Qi=!0,hr=!0)}if(J.isSkinnedMesh){ot.setOptional(k,J,"bindMatrix"),ot.setOptional(k,J,"bindMatrixInverse");let Ln=J.skeleton;Ln&&(we.floatVertexTextures?(Ln.boneTexture===null&&Ln.computeBoneTexture(),ot.setValue(k,"boneTexture",Ln.boneTexture,N)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}J.isBatchedMesh&&(ot.setOptional(k,J,"batchingTexture"),ot.setValue(k,"batchingTexture",J._matricesTexture,N));let _o=$.morphAttributes;if((_o.position!==void 0||_o.normal!==void 0||_o.color!==void 0&&we.isWebGL2===!0)&&nt.update(J,$,Wn),(Qi||$e.receiveShadow!==J.receiveShadow)&&($e.receiveShadow=J.receiveShadow,ot.setValue(k,"receiveShadow",J.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Ei.envMap.value=Ge,Ei.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),Qi&&(ot.setValue(k,"toneMappingExposure",v.toneMappingExposure),$e.needsLights&&Rl(Ei,hr),Ee&&ee.fog===!0&&ge.refreshFogUniforms(Ei,Ee),ge.refreshMaterialUniforms(Ei,ee,B,I,te),Br.upload(k,mo($e),Ei,N)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Br.upload(k,mo($e),Ei,N),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&ot.setValue(k,"center",J.center),ot.setValue(k,"modelViewMatrix",J.modelViewMatrix),ot.setValue(k,"normalMatrix",J.normalMatrix),ot.setValue(k,"modelMatrix",J.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Ln=ee.uniformsGroups;for(let Mo=0,_a=Ln.length;Mo<_a;Mo++)if(we.isWebGL2){let bo=Ln[Mo];mt.update(bo,Wn),mt.bind(bo,Wn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wn}function Rl(D,j){D.ambientLightColor.needsUpdate=j,D.lightProbe.needsUpdate=j,D.directionalLights.needsUpdate=j,D.directionalLightShadows.needsUpdate=j,D.pointLights.needsUpdate=j,D.pointLightShadows.needsUpdate=j,D.spotLights.needsUpdate=j,D.spotLightShadows.needsUpdate=j,D.rectAreaLights.needsUpdate=j,D.hemisphereLights.needsUpdate=j}function xo(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(D,j,$){Oe.get(D.texture).__webglTexture=j,Oe.get(D.depthTexture).__webglTexture=$;let ee=Oe.get(D);ee.__hasExternalTextures=!0,ee.__hasExternalTextures&&(ee.__autoAllocateDepthBuffer=$===void 0,ee.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(D,j){let $=Oe.get(D);$.__webglFramebuffer=j,$.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(D,j=0,$=0){E=D,A=j,w=$;let ee=!0,J=null,Ee=!1,Pe=!1;if(D){let Ge=Oe.get(D);Ge.__useDefaultFramebuffer!==void 0?(ue.bindFramebuffer(k.FRAMEBUFFER,null),ee=!1):Ge.__webglFramebuffer===void 0?N.setupRenderTarget(D):Ge.__hasExternalTextures&&N.rebindTextures(D,Oe.get(D.texture).__webglTexture,Oe.get(D.depthTexture).__webglTexture);let Ze=D.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Pe=!0);let je=Oe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(je[j])?J=je[j][$]:J=je[j],Ee=!0):we.isWebGL2&&D.samples>0&&N.useMultisampledRTT(D)===!1?J=Oe.get(D).__webglMultisampledFramebuffer:Array.isArray(je)?J=je[$]:J=je,M.copy(D.viewport),P.copy(D.scissor),F=D.scissorTest}else M.copy(W).multiplyScalar(B).floor(),P.copy(Y).multiplyScalar(B).floor(),F=X;if(ue.bindFramebuffer(k.FRAMEBUFFER,J)&&we.drawBuffers&&ee&&ue.drawBuffers(D,J),ue.viewport(M),ue.scissor(P),ue.setScissorTest(F),Ee){let Ge=Oe.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ge.__webglTexture,$)}else if(Pe){let Ge=Oe.get(D.texture),Ze=j||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ge.__webglTexture,$||0,Ze)}S=-1},this.readRenderTargetPixels=function(D,j,$,ee,J,Ee,Pe){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Oe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe){ue.bindFramebuffer(k.FRAMEBUFFER,Fe);try{let Ge=D.texture,Ze=Ge.format,je=Ge.type;if(Ze!==Tn&&Ce.convert(Ze)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Xe=je===kt&&(se.has("EXT_color_buffer_half_float")||we.isWebGL2&&se.has("EXT_color_buffer_float"));if(je!==us&&Ce.convert(je)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(je===zn&&(we.isWebGL2||se.has("OES_texture_float")||se.has("WEBGL_color_buffer_float")))&&!Xe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=D.width-ee&&$>=0&&$<=D.height-J&&k.readPixels(j,$,ee,J,Ce.convert(Ze),Ce.convert(je),Ee)}finally{let Ge=E!==null?Oe.get(E).__webglFramebuffer:null;ue.bindFramebuffer(k.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(D,j,$=0){let ee=Math.pow(2,-$),J=Math.floor(j.image.width*ee),Ee=Math.floor(j.image.height*ee);N.setTexture2D(j,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,D.x,D.y,J,Ee),ue.unbindTexture()},this.copyTextureToTexture=function(D,j,$,ee=0){let J=j.image.width,Ee=j.image.height,Pe=Ce.convert($.format),Fe=Ce.convert($.type);N.setTexture2D($,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment),j.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ee,D.x,D.y,J,Ee,Pe,Fe,j.image.data):j.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ee,D.x,D.y,j.mipmaps[0].width,j.mipmaps[0].height,Pe,j.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,ee,D.x,D.y,Pe,Fe,j.image),ee===0&&$.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),ue.unbindTexture()},this.copyTextureToTexture3D=function(D,j,$,ee,J=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ee=D.max.x-D.min.x+1,Pe=D.max.y-D.min.y+1,Fe=D.max.z-D.min.z+1,Ge=Ce.convert(ee.format),Ze=Ce.convert(ee.type),je;if(ee.isData3DTexture)N.setTexture3D(ee,0),je=k.TEXTURE_3D;else if(ee.isDataArrayTexture||ee.isCompressedArrayTexture)N.setTexture2DArray(ee,0),je=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ee.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,ee.unpackAlignment);let Xe=k.getParameter(k.UNPACK_ROW_LENGTH),_t=k.getParameter(k.UNPACK_IMAGE_HEIGHT),vn=k.getParameter(k.UNPACK_SKIP_PIXELS),Vt=k.getParameter(k.UNPACK_SKIP_ROWS),yn=k.getParameter(k.UNPACK_SKIP_IMAGES),Pt=$.isCompressedTexture?$.mipmaps[J]:$.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,Pt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,D.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,D.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,D.min.z),$.isDataTexture||$.isData3DTexture?k.texSubImage3D(je,J,j.x,j.y,j.z,Ee,Pe,Fe,Ge,Ze,Pt.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(je,J,j.x,j.y,j.z,Ee,Pe,Fe,Ge,Pt.data)):k.texSubImage3D(je,J,j.x,j.y,j.z,Ee,Pe,Fe,Ge,Ze,Pt),k.pixelStorei(k.UNPACK_ROW_LENGTH,Xe),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_t),k.pixelStorei(k.UNPACK_SKIP_PIXELS,vn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Vt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,yn),J===0&&ee.generateMipmaps&&k.generateMipmap(je),ue.unbindTexture()},this.initTexture=function(D){D.isCubeTexture?N.setTextureCube(D,0):D.isData3DTexture?N.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?N.setTexture2DArray(D,0):N.setTexture2D(D,0),ue.unbindTexture()},this.resetState=function(){A=0,w=0,E=null,ue.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===jh?"display-p3":"srgb",t.unpackColorSpace=ut.workingColorSpace===Gc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===dt?ks:dp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ks?dt:Wt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ph=class extends Yo{};Ph.prototype.isWebGL1Renderer=!0;var wc=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new de(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ps=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new L,Ws=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Le(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oi=class extends Rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cr,Po=new L,Pr=new L,Lr=new L,Ir=new me,Lo=new me,Tp=new ve,Qa=new L,Io=new L,$a=new L,Ud=new me,oh=new me,Fd=new me,ms=class extends Dt{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new He;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xr(t,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new Ws(n,3,0,!1)),Cr.setAttribute("uv",new Ws(n,2,3,!1))}this.geometry=Cr,this.material=e,this.center=new me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pr.setFromMatrixScale(this.matrixWorld),Tp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pr.multiplyScalar(-Lr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;ec(Qa.set(-.5,-.5,0),Lr,o,Pr,i,r),ec(Io.set(.5,-.5,0),Lr,o,Pr,i,r),ec($a.set(.5,.5,0),Lr,o,Pr,i,r),Ud.set(0,0),oh.set(1,0),Fd.set(1,1);let a=e.ray.intersectTriangle(Qa,Io,$a,!1,Po);if(a===null&&(ec(Io.set(-.5,.5,0),Lr,o,Pr,i,r),oh.set(0,1),a=e.ray.intersectTriangle(Qa,$a,Io,!1,Po),a===null))return;let c=e.ray.origin.distanceTo(Po);c<e.near||c>e.far||t.push({distance:c,point:Po.clone(),uv:Os.getInterpolation(Po,Qa,Io,$a,Ud,oh,Fd,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ec(s,e,t,n,i,r){Ir.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Lo.x=r*Ir.x-i*Ir.y,Lo.y=i*Ir.x+r*Ir.y):Lo.copy(Ir),s.copy(e),s.x+=Lo.x,s.y+=Lo.y,s.applyMatrix4(Tp)}var Bd=new L,Od=new pt,zd=new pt,gM=new L,Hd=new ve,tc=new L,ah=new Ot,kd=new ve,ch=new Vr,Sc=class extends Ae{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_f,this.bindMatrix=new ve,this.bindMatrixInverse=new ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tc),this.boundingBox.expandByPoint(tc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ot),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tc),this.boundingSphere.expandByPoint(tc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ah.copy(this.boundingSphere),ah.applyMatrix4(i),e.ray.intersectsSphere(ah)!==!1&&(kd.copy(i).invert(),ch.copy(e.ray).applyMatrix4(kd),!(this.boundingBox!==null&&ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ch)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_f?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===G0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Od.fromBufferAttribute(i.attributes.skinIndex,e),zd.fromBufferAttribute(i.attributes.skinWeight,e),Bd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=zd.getComponent(r);if(o!==0){let a=Od.getComponent(r);Hd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(gM.copy(Bd).applyMatrix4(Hd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Ko=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ec=class extends Yt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=zt,h=zt,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gd=new ve,xM=new ve,Tc=class s{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:xM;Gd.multiplyMatrices(a,t[r]),Gd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ec(t,e,e,Tn,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ko),this.bones.push(o),this.boneInverses.push(new ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},en=class extends Le{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new ve,Vd=new ve,nc=[],Wd=new qn,vM=new ve,Do=new Ae,No=new Ot,gs=class extends Ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new en(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),Wd.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ot),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),No.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(No)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(n),e.ray.intersectsSphere(No)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Dr),Vd.multiplyMatrices(n,Dr),Do.matrixWorld=Vd,Do.raycast(e,nc);for(let o=0,a=nc.length;o<a;o++){let c=nc[o];c.instanceId=r,c.object=this,t.push(c)}nc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new en(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var jo=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xd=new L,qd=new L,Yd=new ve,lh=new Vr,ic=new Ot,qr=class extends Dt{constructor(e=new He,t=new jo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Xd.fromBufferAttribute(t,i-1),qd.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Xd.distanceTo(qd);e.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(i),ic.radius+=r,e.ray.intersectsSphere(ic)===!1)return;Yd.copy(i).invert(),lh.copy(e.ray).applyMatrix4(Yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new L,h=new L,u=new L,f=new L,d=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let v=p,b=y-1;v<b;v+=d){let A=g.getX(v),w=g.getX(v+1);if(l.fromBufferAttribute(m,A),h.fromBufferAttribute(m,w),lh.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(f);S<e.near||S>e.far||t.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let v=p,b=y-1;v<b;v+=d){if(l.fromBufferAttribute(m,v),h.fromBufferAttribute(m,v+1),lh.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Kd=new L,jd=new L,Ac=class extends qr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Kd.fromBufferAttribute(t,i),jd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Kd.distanceTo(jd);e.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Rc=class extends qr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xs=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zd=new ve,Lh=new Vr,sc=new Ot,rc=new L,Yr=class extends Dt{constructor(e=new He,t=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(i),sc.radius+=r,e.ray.intersectsSphere(sc)===!1)return;Zd.copy(i).invert(),Lh.copy(e.ray).applyMatrix4(Zd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);rc.fromBufferAttribute(u,m),Jd(rc,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)rc.fromBufferAttribute(u,g),Jd(rc,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jd(s,e,t,n,i,r,o){let a=Lh.distanceSqToPoint(s);if(a<t){let c=new L;Lh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}var cn=class extends Yt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cc=class s extends He{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,h=new me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(a,3)),this.setAttribute("uv",new ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zi=class s extends He{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(d,2));function y(){let b=new L,A=new L,w=0,E=(t-e)/n;for(let S=0;S<=r;S++){let _=[],M=S/r,P=M*(t-e)+e;for(let F=0;F<=i;F++){let U=F/i,T=U*c+a,C=Math.sin(T),I=Math.cos(T);A.x=P*C,A.y=-M*n+m,A.z=P*I,u.push(A.x,A.y,A.z),b.set(C,E,I).normalize(),f.push(b.x,b.y,b.z),d.push(U,1-M),_.push(g++)}x.push(_)}for(let S=0;S<i;S++)for(let _=0;_<r;_++){let M=x[_][S],P=x[_+1][S],F=x[_+1][S+1],U=x[_][S+1];h.push(M,P,U),h.push(P,F,U),w+=6}l.addGroup(p,w,0),p+=w}function v(b){let A=g,w=new me,E=new L,S=0,_=b===!0?e:t,M=b===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let F=0;F<=i;F++){let T=F/i*c+a,C=Math.cos(T),I=Math.sin(T);E.x=_*I,E.y=m*M,E.z=_*C,u.push(E.x,E.y,E.z),f.push(0,M,0),w.x=C*.5+.5,w.y=I*.5*M+.5,d.push(w.x,w.y),g++}for(let F=0;F<i;F++){let U=A+F,T=P+F;b===!0?h.push(T,T+1,U):h.push(T+1,T,U),S+=3}l.addGroup(p,S,b===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ih=class s extends He{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new L,b=new L,A=new L;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],b),d(t[w+2],A),c(v,b,A,y)}function c(y,v,b,A){let w=A+1,E=[];for(let S=0;S<=w;S++){E[S]=[];let _=y.clone().lerp(b,S/w),M=v.clone().lerp(b,S/w),P=w-S;for(let F=0;F<=P;F++)F===0&&S===w?E[S][F]=_:E[S][F]=_.clone().lerp(M,F/P)}for(let S=0;S<w;S++)for(let _=0;_<2*(w-S)-1;_++){let M=Math.floor(_/2);_%2===0?(f(E[S][M+1]),f(E[S+1][M]),f(E[S][M])):(f(E[S][M+1]),f(E[S+1][M+1]),f(E[S+1][M]))}}function l(y){let v=new L;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(y),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let y=new L;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let b=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;o.push(b,1-A)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],b=o[y+2],A=o[y+4],w=Math.max(v,b,A),E=Math.min(v,b,A);w>.9&&E<.1&&(v<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let b=y*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function g(){let y=new L,v=new L,b=new L,A=new L,w=new me,E=new me,S=new me;for(let _=0,M=0;_<r.length;_+=9,M+=6){y.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),b.set(r[_+6],r[_+7],r[_+8]),w.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),A.copy(y).add(v).add(b).divideScalar(3);let P=m(A);x(w,M+0,y,P),x(E,M+2,v,P),x(S,M+4,b,P)}}function x(y,v,b,A){A<0&&y.x===1&&(o[v]=y.x-1),b.x===0&&b.z===0&&(o[v]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Pc=class s extends Ih{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Lc=class s extends He{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(i+w*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+w*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+b,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=h[p][y+1],b=h[p][y],A=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(v,b,w),(p!==n-1||c<Math.PI)&&d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ic=class extends Rn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new de(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Dc=class extends ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},it=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pp,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function oc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function yM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function _M(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Qd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Ap(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var xs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dh=class extends xs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qf,endingEnd:qf}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yf:r=e,a=2*t-n;break;case Kf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yf:o=e,c=2*n-t;break;case Kf:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,b=d*m-d*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+y*o[l+A]+v*o[c+A]+b*o[u+A];return r}},Nh=class extends xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Uh=class extends xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oc(t,this.TimeBufferType),this.values=oc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oc(e.times,Array),values:oc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&yM(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Bl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Gs;var vs=class extends Yn{};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=kr;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends Yn{};Nc.prototype.ValueTypeName="color";var Hi=class extends Yn{};Hi.prototype.ValueTypeName="number";var Fh=class extends xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)An.slerpFlat(r,0,o,l-a,o,l,c);return r}},pi=class extends Yn{InterpolantFactoryMethodLinear(e){return new Fh(this.times,this.values,this.getValueSize(),e)}};pi.prototype.ValueTypeName="quaternion";pi.prototype.DefaultInterpolation=Gs;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Yn{};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=kr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Yn{};ki.prototype.ValueTypeName="vector";var Uc=class{constructor(e,t=-1,n,i=J0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ii(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(bM(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Yn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=_M(c);c=Qd(c,1,h),l=Qd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Hi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];Ap(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let v=f[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new Hi(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(ki,d+".position",f,"pos",i),n(pi,d+".quaternion",f,"rot",i),n(ki,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function MM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hi;case"vector":case"vector2":case"vector3":case"vector4":return ki;case"color":return Nc;case"quaternion":return pi;case"bool":case"boolean":return vs;case"string":return ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function bM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=MM(s.type);if(s.times===void 0){let t=[],n=[];Ap(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ls={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Zo=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},wM=new Zo,mi=class{constructor(e){this.manager=e!==void 0?e:wM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},Bh=class extends Error{constructor(e,t){super(e),this.response=t}},Kr=class extends mi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ls.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:i});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ii[e],u=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:b})=>{if(v)p.close();else{x+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,E=h.length;w<E;w++){let S=h[w];S.onProgress&&S.onProgress(A)}p.enqueue(b),y()}})}}});return new Response(m)}else throw new Bh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{ls.add(e,l);let h=Ii[e];delete Ii[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ii[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ii[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Oh=class extends mi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ls.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Vo("img");function c(){h(),ls.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Fc=class extends mi{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Ec,a=new Kr(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:dn,o.wrapT=l.wrapT!==void 0?l.wrapT:dn,o.magFilter=l.magFilter!==void 0?l.magFilter:bt,o.minFilter=l.minFilter!==void 0?l.minFilter:bt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0?o.colorSpace=l.colorSpace:l.encoding!==void 0&&(o.encoding=l.encoding),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Fi),l.mipmapCount===1&&(o.minFilter=bt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},gi=class extends mi{constructor(e){super(e)}load(e,t,n,i){let r=new Yt,o=new Oh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},jr=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Zr=class extends jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hh=new ve,$d=new L,ep=new L,Jo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qo,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ep),t.updateMatrixWorld(),hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zh=class extends Jo{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Gr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},_s=class extends jr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},tp=new ve,Uo=new L,uh=new L,Hh=class extends Jo{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Uo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Uo),uh.copy(n.position),uh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(uh),n.updateMatrixWorld(),i.makeTranslation(-Uo.x,-Uo.y,-Uo.z),tp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tp)}},Jr=class extends jr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},kh=class extends Jo{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kn=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new kh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ms=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},bs=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Bc=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ls.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ls.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ls.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ls.add(e,c),r.manager.itemStart(e)}};var Oc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=np(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=np();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function np(){return(typeof performance>"u"?Date:performance).now()}var Qh="\\[\\]\\.:\\/",SM=new RegExp("["+Qh+"]","g"),$h="[^"+Qh+"]",EM="[^"+Qh.replace("\\.","")+"]",TM=/((?:WC+[\/:])*)/.source.replace("WC",$h),AM=/(WCOD+)?/.source.replace("WCOD",EM),RM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),CM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),PM=new RegExp("^"+TM+AM+RM+CM+"$"),LM=["material","materials","bones","map"],Gh=class{constructor(e,t,n){let i=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(SM,"")}static parseTrackName(e){let t=PM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);LM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Gh;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Wc=class extends Fc{constructor(e){super(e),this.type=kt}parse(e){let o=function(S,_){switch(S){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(_||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(_||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(_||""))}},u=function(S,_,M){_=_||1024;let F=S.pos,U=-1,T=0,C="",I=String.fromCharCode.apply(null,new Uint16Array(S.subarray(F,F+128)));for(;0>(U=I.indexOf(`
`))&&T<_&&F<S.byteLength;)C+=I,T+=I.length,F+=128,I+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(F,F+128)));return-1<U?(M!==!1&&(S.pos+=T+U+1),C+I.slice(0,U)):!1},f=function(S){let _=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,T={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},C,I;for((S.pos>=S.byteLength||!(C=u(S)))&&o(1,"no header found"),(I=C.match(_))||o(3,"bad initial token"),T.valid|=1,T.programtype=I[1],T.string+=C+`
`;C=u(S),C!==!1;){if(T.string+=C+`
`,C.charAt(0)==="#"){T.comments+=C+`
`;continue}if((I=C.match(M))&&(T.gamma=parseFloat(I[1])),(I=C.match(P))&&(T.exposure=parseFloat(I[1])),(I=C.match(F))&&(T.valid|=2,T.format=I[1]),(I=C.match(U))&&(T.valid|=4,T.height=parseInt(I[1],10),T.width=parseInt(I[2],10)),T.valid&2&&T.valid&4)break}return T.valid&2||o(3,"missing format specifier"),T.valid&4||o(3,"missing image size specifier"),T},d=function(S,_,M){let P=_;if(P<8||P>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);P!==(S[2]<<8|S[3])&&o(3,"wrong scanline width");let F=new Uint8Array(4*_*M);F.length||o(4,"unable to allocate buffer space");let U=0,T=0,C=4*P,I=new Uint8Array(4),B=new Uint8Array(C),z=M;for(;z>0&&T<S.byteLength;){T+4>S.byteLength&&o(1),I[0]=S[T++],I[1]=S[T++],I[2]=S[T++],I[3]=S[T++],(I[0]!=2||I[1]!=2||(I[2]<<8|I[3])!=P)&&o(3,"bad rgbe scanline format");let O=0,W;for(;O<C&&T<S.byteLength;){W=S[T++];let X=W>128;if(X&&(W-=128),(W===0||O+W>C)&&o(3,"bad scanline data"),X){let H=S[T++];for(let q=0;q<W;q++)B[O++]=H}else B.set(S.subarray(T,T+W),O),O+=W,T+=W}let Y=P;for(let X=0;X<Y;X++){let H=0;F[U]=B[X+H],H+=P,F[U+1]=B[X+H],H+=P,F[U+2]=B[X+H],H+=P,F[U+3]=B[X+H],U+=4}z--}return F},g=function(S,_,M,P){let F=S[_+3],U=Math.pow(2,F-128)/255;M[P+0]=S[_+0]*U,M[P+1]=S[_+1]*U,M[P+2]=S[_+2]*U,M[P+3]=1},x=function(S,_,M,P){let F=S[_+3],U=Math.pow(2,F-128)/255;M[P+0]=ea.toHalfFloat(Math.min(S[_+0]*U,65504)),M[P+1]=ea.toHalfFloat(Math.min(S[_+1]*U,65504)),M[P+2]=ea.toHalfFloat(Math.min(S[_+2]*U,65504)),M[P+3]=ea.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=f(m),y=p.width,v=p.height,b=d(m.subarray(m.pos),y,v),A,w,E;switch(this.type){case zn:E=b.length/4;let S=new Float32Array(E*4);for(let M=0;M<E;M++)g(b,M*4,S,M*4);A=S,w=zn;break;case kt:E=b.length/4;let _=new Uint16Array(E*4);for(let M=0;M<E;M++)x(b,M*4,_,M*4);A=_,w=kt;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:v,data:A,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(o,a){switch(o.type){case zn:case kt:o.colorSpace=Wt,o.minFilter=bt,o.magFilter=bt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,i)}};var Xc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Cn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},IM=new ds(-1,1,1,-1,0,1),eu=class extends He{constructor(){super(),this.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ye([0,2,0,0,2,0],2))}},DM=new eu,xi=class{constructor(e){this._mesh=new Ae(DM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,IM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var qs=class extends Cn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ct?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=jn.clone(e.uniforms),this.material=new ct({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new xi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ta=class extends Cn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},qc=class extends Cn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Yc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new me);this._width=n.width,this._height=n.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qs(Xc),this.copyPass.material.blending=fi,this.clock=new Oc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ta!==void 0&&(o instanceof ta?n=!0:o instanceof qc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kc=class extends Cn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new de}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Rp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new de(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var $r=class s extends Cn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new de(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(r,o,{type:kt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Kt(r,o,{type:kt});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Kt(r,o,{type:kt});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Rp;this.highPassUniforms=jn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ct({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new me(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Xc;this.copyUniforms=jn.clone(h.uniforms),this.blendMaterial=new ct({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:mn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new de,this.oldClearAlpha=1,this.basic=new Nt,this.fsQuad=new xi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ct({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new ct({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};$r.BlurDirectionX=new me(1,0);$r.BlurDirectionY=new me(0,1);var Cp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var jc=class extends Cn{constructor(){super();let e=Cp;this.uniforms=jn.clone(e.uniforms),this.material=new Dc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new xi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===Et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qh&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var na={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new me(1/1024,1/512)}},vertexShader:`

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

		}`},ia={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new me(1/1024,1/512)}},vertexShader:`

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

		}`},Zc={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new me(1/1024,1/512)}},vertexShader:`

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

		}`};var Jc=class extends Cn{constructor(e,t){super(),this.edgesRT=new Kt(e,t,{depthBuffer:!1,type:kt}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new Kt(e,t,{depthBuffer:!1,type:kt}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,i=new Image;i.src=this.getAreaTexture(),i.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new Yt,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=i,this.areaTexture.minFilter=bt,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let r=new Image;r.src=this.getSearchTexture(),r.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new Yt,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=r,this.searchTexture.magFilter=zt,this.searchTexture.minFilter=zt,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=jn.clone(na.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new ct({defines:Object.assign({},na.defines),uniforms:this.uniformsEdges,vertexShader:na.vertexShader,fragmentShader:na.fragmentShader}),this.uniformsWeights=jn.clone(ia.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new ct({defines:Object.assign({},ia.defines),uniforms:this.uniformsWeights,vertexShader:ia.vertexShader,fragmentShader:ia.fragmentShader}),this.uniformsBlend=jn.clone(Zc.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new ct({uniforms:this.uniformsBlend,vertexShader:Zc.vertexShader,fragmentShader:Zc.fragmentShader}),this.fsQuad=new xi(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}};var kn="assets/touge/textures/",vi="assets/touge/fuji/",tu="assets/touge/models_opt/",Pp="assets/touge/1985_toyota_sprinter_trueno_ae86_project_d.glb",Lp="assets/touge/sky/kloofendal_misty_morning_puresky_4k.hdr",Ip=`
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
`,ft={uTime:{value:0},uRain:{value:1},uWet:{value:1},uPetal:{value:0},uGrassTint:{value:new de(1,1,1)},uBright:{value:0},uHeadlights:{value:1},uReflMap:{value:null},uReflMatrix:{value:new ve},uReflOrigin:{value:new L},uReflParams:{value:new pt(0,1,1,0)},uReflBoost:{value:0}};function Ut(s,e,t=!1,n=!0,i=8){let r=new gi(s).load(e);return r.colorSpace=t?dt:pn,n&&(r.wrapS=r.wrapT=Dn),r.anisotropy=i,r}function Dp(s){let e=Ut(s,kn+"asphalt_03_Diffuse_2k.jpg",!0),t=Ut(s,kn+"asphalt_03_nor_gl_2k.jpg",!1),n=Ut(s,kn+"asphalt_03_arm_2k.jpg",!1),i=Ut(s,vi+"patches.webp",!0);i.anisotropy=4;let r=new it({map:e,normalMap:t,roughnessMap:n,color:7832207,roughness:1,metalness:0,envMapIntensity:1,normalScale:new me(1.3,1.3)}),o={uTime:ft.uTime,uRain:ft.uRain,uWet:ft.uWet,uPetal:ft.uPetal,uBright:ft.uBright,uReflMap:ft.uReflMap,uReflMatrix:ft.uReflMatrix,uReflOrigin:ft.uReflOrigin,uReflParams:ft.uReflParams,uReflBoost:ft.uReflBoost,uPatches:{value:i}};return r.userData.uniforms=o,r.onBeforeCompile=a=>{for(let c of Object.keys(o))a.uniforms[c]=o[c];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aRoad;
varying vec2 vRoad;
varying vec3 vReflW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRoad = aRoad;
vReflW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uRain, uWet, uPetal, uBright; uniform sampler2D uPatches;
uniform sampler2D uReflMap; uniform mat4 uReflMatrix; uniform vec3 uReflOrigin; uniform vec4 uReflParams; uniform float uReflBoost;
varying vec2 vRoad; varying vec3 vReflW;
float g_puddle, g_wet, g_paint, g_rut, g_edge, g_trk, g_halo, g_petal, g_tar;
${Ip}`).replace("#include <map_fragment>",`#include <map_fragment>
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
    if (uReflParams.x > 0.001) {
      vec4 rc = uReflMatrix * vec4(vReflW, 1.0);
      vec2 ruv = rc.xy / max(rc.w, 0.0001);
      float dc = length(vReflW.xz - uReflOrigin.xz);
      float dy = abs(vReflW.y - uReflParams.w);
      float rFade = (1.0 - smoothstep(19.0, 46.0, dc)) * (1.0 - smoothstep(0.10, 1.15, dy));
      float wetN = g_puddle * 1.0 + g_wet * 0.28 + g_tar * g_wet * 0.42 + g_paint * g_wet * 0.22 + g_trk * g_wet * 0.14;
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
  }`)},r.customProgramCacheKey=()=>"touge-road-v15",r}function Np(s){let e=Ut(s,kn+"grass_ground_Diffuse_2k.jpg",!0),t=Ut(s,kn+"grass_ground_nor_gl_2k.jpg",!1),n=Ut(s,kn+"grass_ground_arm_2k.jpg",!1),i=Ut(s,kn+"mossy_rock_Diffuse_2k.jpg",!0),r=Ut(s,kn+"mossy_rock_nor_gl_2k.jpg",!1),o=Ut(s,kn+"mossy_rock_arm_2k.jpg",!1),a=Ut(s,kn+"forest_floor_Diffuse_2k.jpg",!0),c=Ut(s,vi+"turf.webp",!0),l=Ut(s,vi+"duff.webp",!0),h=Ut(s,vi+"ochiba.webp",!0),u=Ut(s,vi+"scree.webp",!0);for(let g of[c,l,h,u])g.anisotropy=4;let f=new it({map:e,normalMap:t,roughnessMap:n,roughness:1,metalness:0,envMapIntensity:.38,normalScale:new me(1.45,1.45)}),d={uRockMap:{value:i},uRockNor:{value:r},uRockArm:{value:o},uFloorMap:{value:a},uTurf:{value:c},uDuff:{value:l},uOchiba:{value:h},uScree:{value:u},uTime:ft.uTime,uPetal:ft.uPetal,uGrassTint:ft.uGrassTint,uBright:ft.uBright,uWet:ft.uWet};return f.onBeforeCompile=g=>{for(let x of Object.keys(d))g.uniforms[x]=d[x];g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aMix;
varying vec3 vMix;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uRockMap; uniform sampler2D uRockNor; uniform sampler2D uRockArm; uniform sampler2D uFloorMap;
uniform sampler2D uTurf; uniform sampler2D uDuff; uniform sampler2D uOchiba; uniform sampler2D uScree;
uniform float uTime, uPetal, uBright, uWet; uniform vec3 uGrassTint; varying vec3 vMix;
float g_rm, g_floorMix, g_toe, g_roughRock, g_petal;
${Ip}`).replace("#include <map_fragment>",`#include <map_fragment>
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
}`)},f.customProgramCacheKey=()=>"touge-terrain-v8",f}function Up(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d"),r=90210,o=()=>(r=Math.imul(r,1664525)+1013904223|0,(r>>>8&16777215)/16777215),a=d=>Math.max(0,Math.min(255,d|0));t.fillStyle="#1d1c18",t.fillRect(0,0,256,256),i.fillStyle="#3c3c3c",i.fillRect(0,0,256,256);let c=[[0,0],[256,0],[-256,0],[0,256],[0,-256]];for(let d=0;d<1500;d++){let g=o()*256,x=o()*256,m=1.3+o()*o()*6.6,p=40+o()*76,y=o()*12,v=[a(p+62+y),a(p+57+y*.4),a(p+48)],b=[a(p+24+y),a(p+22+y*.4),a(p+18)],A=[a(p*.52),a(p*.5),a(p*.46)];for(let[w,E]of c){let S=t.createRadialGradient(g+w-m*.32,x+E-m*.36,m*.08,g+w,x+E,m);S.addColorStop(0,`rgb(${v[0]},${v[1]},${v[2]})`),S.addColorStop(.62,`rgb(${b[0]},${b[1]},${b[2]})`),S.addColorStop(1,`rgb(${A[0]},${A[1]},${A[2]})`),t.fillStyle=S,t.beginPath(),t.arc(g+w,x+E,m,0,6.2832),t.fill();let _=i.createRadialGradient(g+w,x+E,0,g+w,x+E,m);_.addColorStop(0,"#e6e6e6"),_.addColorStop(.68,"#8e8e8e"),_.addColorStop(1,"#343434"),i.fillStyle=_,i.beginPath(),i.arc(g+w,x+E,m,0,6.2832),i.fill()}}let l=t.getImageData(0,0,256,256);for(let d=0;d<l.data.length;d+=4){let g=(o()-.5)*30;l.data[d]=a(l.data[d]+g),l.data[d+1]=a(l.data[d+1]+g),l.data[d+2]=a(l.data[d+2]+g)}t.putImageData(l,0,0);let h=new cn(e);h.colorSpace=dt,h.wrapS=h.wrapT=Dn,h.anisotropy=4;let u=new cn(n);u.colorSpace=pn,u.wrapS=u.wrapT=Dn;let f=new it({map:h,bumpMap:u,bumpScale:.045,color:10133660,roughness:.82,metalness:0,envMapIntensity:.42});return f.userData.owned=!0,f}function Fp(s){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d"),n=t.createImageData(128,128),i=1234567,r=()=>(i=Math.imul(i,1664525)+1013904223|0,(i>>>8&65535)/65535);for(let c=0;c<128;c++)for(let l=0;l<128;l++){let h=(c*128+l)*4,u=(Math.sin(c*.9+Math.sin(l*.11)*3)*.5+.5)*.25,f=Math.max(0,Math.min(1,.62+u+(r()-.5)*.35));n.data[h]=255,n.data[h+1]=Math.round(f*255),n.data[h+2]=255,n.data[h+3]=255}t.putImageData(n,0,0);let o=new cn(e);o.wrapS=o.wrapT=Dn,o.repeat.set(1,3);let a=new it({color:8358801,metalness:.82,roughness:.62,roughnessMap:o,envMapIntensity:1,side:at});return a.userData.owned=!0,a}function Bp(s){let e=kn+"foliage/",t=Ut(s,e+"fir_tree_01_twig_diff_2k.jpg",!0,!1),n=Ut(s,e+"fir_tree_01_twig_nor_gl_2k.jpg",!1,!1),i=Ut(s,e+"fir_tree_01_twig_alpha_2k.jpg",!1,!1),r=new it({map:t,normalMap:n,alphaMap:i,alphaTest:.42,side:at,roughness:.9,metalness:0,color:9282958,envMapIntensity:.36,normalScale:new me(.7,.7)});return r.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aShade;
varying float vShade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShade = aShade;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vShade;`).replace("#include <map_fragment>",`#include <map_fragment>
  {

    float l = dot(diffuseColor.rgb, vec3(0.25, 0.55, 0.2));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.56, 0.84, 0.55), 0.44);
    diffuseColor.rgb *= mix(0.68, 1.24, vShade);
  }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>

  totalEmissiveRadiance += diffuseColor.rgb * (0.07 + 0.12 * clamp(vShade, 0.0, 1.0));`)},r.customProgramCacheKey=()=>"touge-foliage-v5",r}function Op(s){let e=kn+"foliage/",t=Ut(s,e+"fir_tree_01_bark_diff_2k.jpg",!0),n=Ut(s,e+"fir_tree_01_bark_nor_gl_2k.jpg",!1);return new it({map:t,normalMap:n,roughness:.9,metalness:0,color:7629407,envMapIntensity:.4})}function zp(s){let e=Ut(s,vi+"somei.webp",!0,!1),t=new it({map:e,alphaTest:.36,side:at,roughness:.86,metalness:0,color:16777215,envMapIntensity:.34,emissive:3286058,emissiveIntensity:.42});return t.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aShade;
varying float vShade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShade = aShade;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vShade;`).replace("#include <map_fragment>",`#include <map_fragment>
  {

    float l = dot(diffuseColor.rgb, vec3(0.32, 0.5, 0.18));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(1.06, 0.82, 0.88), 0.22);
    diffuseColor.rgb *= mix(0.62, 1.10, clamp(vShade, 0.0, 1.2));

    diffuseColor.rgb += vec3(0.055, 0.036, 0.042);
  }`)},t.customProgramCacheKey=()=>"touge-blossom-v1",t}function Hp(s){let e=Ut(s,vi+"yamazakura.webp",!0);return e.repeat.set(1.4,1.4),new it({map:e,roughness:.88,metalness:0,color:15786196,envMapIntensity:.3,emissive:1708560,emissiveIntensity:1})}function kp(){let s=new it({vertexColors:!0,roughness:.92,metalness:0,color:16777215,envMapIntensity:.26,side:at,emissive:2759970,emissiveIntensity:.35});return s.customProgramCacheKey=()=>"touge-farblossom-v1",s}function Gp(s){let e=Ut(s,vi+"tufts.webp",!0,!1),t=new it({map:e,alphaTest:.42,side:at,roughness:.92,metalness:0,color:13226690,envMapIntensity:.3});return t.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      {
        float l = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.62, 0.86, 0.56), 0.30);
      }`)},t.customProgramCacheKey=()=>"touge-tuft-v1",t}function Vp(s){let e=kn+"foliage/",t=Ut(s,e+"fir_tree_01_twig_diff_2k.jpg",!0,!1),n=new it({map:t,roughness:.95,metalness:0,color:5005651,envMapIntensity:.3,vertexColors:!0,side:at});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      {
        float l = dot(diffuseColor.rgb, vec3(0.25, 0.55, 0.2));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.46, 0.76, 0.50), 0.5);
      }`),i.fragmentShader=i.fragmentShader.replace("#include <fog_fragment>",`#ifdef USE_FOG
      float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
      fogFactor *= 0.78;
      gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
    #endif`)},n.customProgramCacheKey=()=>"touge-farconifer-v6",n}function Wp(){return new it({vertexColors:!0,roughness:.58,metalness:.08,envMapIntensity:.5})}function Xp(s){return s.envMapIntensity=.5,s.map&&(s.map.anisotropy=8),s.roughness=.88,s.metalness=0,s.color.multiply(new de(.72,.75,.72)),s}var el=8885914,tl=.0058,eo=new L,Qc=new L(0,1,0),nu=new L,qp=new L,Yp=new L,Kp=new L,iu=new ve,sa=new ni,Gi=new pt,ra=new pt,to=new L,NM={uniforms:{uTime:{value:0},uTop:{value:new de(3359309)},uMid:{value:new de(6583421)},uHorizon:{value:new de(10464686)},uSunDir:{value:new L(-.42,.52,.74).normalize()},uClear:{value:0},uGlow:{value:1},uGlowTint:{value:new de(.95,.88,.76)}},vertexShader:`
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
  `},UM={uniforms:{tDiffuse:{value:null},uSun:{value:new me(.5,.5)},uStrength:{value:0},uMist:{value:.6},uTime:{value:0},uAspect:{value:16/9}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uSun;
    uniform float uStrength, uMist, uTime, uAspect;
    varying vec2 vUv;
    float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
    void main() {
      vec3 base = texture2D(tDiffuse, vUv).rgb;
      if (uStrength <= 0.001) { gl_FragColor = vec4(base, 1.0); return; }
      vec2 delta = vUv - uSun;
      float dist = length(delta);
      const int N = 20;
      vec3 acc = vec3(0.0); float wsum = 0.0;
      for (int i = 1; i <= N; i++) {
        float fi = float(i) / float(N);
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
  `},FM={uniforms:{tDiffuse:{value:null},uTime:{value:0},uSpeed:{value:0},uFlash:{value:0},uGrain:{value:.022},uVignette:{value:1},uAspect:{value:16/9},uSat:{value:1.1},uShadowTint:{value:new L(.9,.985,1.075)},uHighTint:{value:new L(1.045,1.012,.955)},uLift:{value:new L(.004,.008,.01)},uContrast:{value:1.045},uVig:{value:.76},uBloom:{value:0},uAberration:{value:.55},uStreak:{value:0},uRes:{value:new me(1280,720)}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime, uSpeed, uFlash, uGrain, uVignette, uAspect, uSat, uContrast, uVig;
    uniform float uAberration, uStreak, uBloom;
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

      col = mix(col, vec3(1.0, 0.93, 0.85), clamp(uFlash, 0.0, 1.0) * 0.42);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `},$c=class{constructor(e){this.container=e;let t=this.renderer=new Yo({antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,depth:!0,preserveDrawingBuffer:!1});t.outputColorSpace=dt,t.toneMapping=Qo,t.toneMappingExposure=.8,t.shadowMap.enabled=!0,t.shadowMap.type=zc,t.info.autoReset=!1,t.debug.checkShaderErrors=!1,e.appendChild(t.domElement),this.pixelRatio=Math.min(window.devicePixelRatio||1,1),this.quality=2,this.width=1,this.height=1,this.effects=[],this.scene=new ps,this.scene.fog=new wc(el,tl),this.camera=new Ht(57,16/9,.12,1900),this.camera.position.set(0,3,8),this.sky=new Ae(new Lc(1200,48,24),new ct({...NM,side:an,depthWrite:!1,depthTest:!0,fog:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.sky.name="sky",this.scene.add(this.sky);let n=this.hemi=new Zr(13031648,2897447,1.22);this.scene.add(n);let i=this.sun=new Kn(15134448,.58);i.castShadow=!0,i.shadow.mapSize.set(2048,2048);let r=i.shadow.camera;r.near=1,r.far=112,r.left=-26,r.right=26,r.top=26,r.bottom=-26,i.shadow.bias=-7e-4,i.shadow.normalBias=.09,i.shadow.radius=2.2,this.scene.add(i),this.scene.add(i.target),this.rim=new Kn(9678268,.3),this.rim.position.set(18,10,-24),this.scene.add(this.rim),this.sunOffset=new L(-17,52,15),this.hemi=n,this.grade=new qs(FM),this.volPass=null,this.composer=null,this.bloomPass=null,this.smaaPass=null,this._mist=.6,this._sunDirW=new L(-.42,.52,.74).normalize(),this.envRT=null,this.envTexture=null,this.reflection={enabled:!1,rt:null,w:0,h:0,scale:.42,every:1,frame:0,updates:0,cam:new Ht(57,16/9,.12,250),matrix:new ve,planeY:0,ox:0,oz:0,strength:1,far:250,hide:[],onHide:null,lastMs:0},this.probe={ready:!1,cubeRT:null,cam:null,pmrem:null,rt:null,texture:null,size:64,interval:.65,timer:0,lastX:1e9,lastY:1e9,lastZ:1e9,hide:[],onHide:null,updates:0,lastMs:0,enabled:!1}}async loadEnvironment(e,t){let n=await new Promise((o,a)=>new Wc(t).load(e,o,void 0,a));n.mapping=ko;let i=new Bi(this.renderer);i.compileEquirectangularShader();let r=i.fromEquirectangular(n);return this.envRT=r,this.envTexture=r.texture,this.scene.environment=r.texture,this.scene.background=null,n.dispose(),i.dispose(),r.texture}_buildComposer(){let e=this.renderer,t=this.width,n=this.height;this.composer&&(this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.composer=null);let i=this.composer=new Yc(e);i.setPixelRatio(this.pixelRatio),i.setSize(t,n),i.addPass(new Kc(this.scene,this.camera)),this.volPass=new qs(UM),i.addPass(this.volPass);let r=this.bloomPass=new $r(new me(t,n),.34,.62,1);i.addPass(r),i.addPass(new jc),this.grade.uniforms.uAspect.value=t/Math.max(1,n),this.grade.uniforms.uRes.value.set(t,n),this.volPass.uniforms.uAspect.value=t/Math.max(1,n),i.addPass(this.grade);try{let o=this.smaaPass=new Jc(t,n);i.addPass(o)}catch(o){console.warn("SMAA unavailable",o),this.smaaPass=null}this._applyQuality()}_applyQuality(){let e=this.quality,t=this.reflection;if(this.bloomPass&&(this.bloomPass.threshold=e===2?.86:1,this.bloomPass.strength=(e===2?.48:e===1?.34:0)*(this.bloomBase??1),this.bloomPass.radius=e===2?.84:.62,this.bloomPass.enabled=e>=1,this.bloomPass.visible=e>=1),this.smaaPass&&(this.smaaPass.enabled=e>=1),this.grade&&(this.grade.enabled=e>=1,this.grade.uniforms.uGrain.value=e===2?.026:.02,this.grade.uniforms.uAberration.value=e===2?.85:.38,this.grade.uniforms.uStreak.value=e===2?1.35:.7),this.volPass&&(this.volPass.enabled=e>=1,this.volPass.uniforms.uMist.value=(this._mist??.6)*(e===2?1.35:1)),this.renderer.shadowMap.enabled=!0,this.sun){this.sun.castShadow=!0;let n=e===2?2048:e===1?1024:512;this._shadowSize!==n&&(this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this._shadowSize=n),this.sun.shadow.mapSize.set(n,n)}ft.uReflBoost.value=e===2?1:0,t&&(t.scale=e===2?1:e===1?.4:.3,t.every=e===2?1:e===1?2:4,this.width>2&&this._sizeReflection())}setQuality(e){this.quality=Math.max(0,Math.min(2,e)),this._applyQuality()}setMode(e){if(!e)return;this.mode=e;let t=this.sky.material.uniforms;t.uTop.value.set(e.sky.top),t.uMid.value.set(e.sky.mid),t.uHorizon.value.set(e.sky.horizon),t.uClear.value=e.sky.clear,t.uGlow.value=e.sky.glow,t.uGlowTint.value.setRGB(e.sky.glowTint[0],e.sky.glowTint[1],e.sky.glowTint[2]),t.uSunDir.value.set(e.sky.sunDir[0],e.sky.sunDir[1],e.sky.sunDir[2]).normalize(),this.scene.fog.color.set(e.fog),this.scene.fog.density=e.fogDensity,this.renderer.toneMappingExposure=e.exposure,this.hemi.color.set(e.hemi.sky),this.hemi.groundColor.set(e.hemi.ground),this.hemi.intensity=e.hemi.intensity,this.sun.color.set(e.sun.color),this.sun.intensity=e.sun.intensity,this.sunOffset.set(e.sun.offset[0],e.sun.offset[1],e.sun.offset[2]),this.rim.color.set(e.rim.color),this.rim.intensity=e.rim.intensity,this.rim.position.set(-e.sun.offset[0]*.9,12,-24);let n=this.grade.uniforms;n.uSat.value=e.grade.sat,n.uShadowTint.value.set(e.grade.shadow[0],e.grade.shadow[1],e.grade.shadow[2]),n.uHighTint.value.set(e.grade.high[0],e.grade.high[1],e.grade.high[2]);let i=e.grade.lift||[.004,.008,.01];n.uLift.value.set(i[0],i[1],i[2]),n.uContrast.value=e.grade.contrast??1.045,n.uVig.value=e.grade.vig??.76,this.bloomBase=e.bloom??1,this._mist=e.mistScale!=null?e.mistScale:.6,this._sunDirW.set(e.sky.sunDir[0],e.sky.sunDir[1],e.sky.sunDir[2]).normalize(),this._applyQuality()}_sizeReflection(){let e=this.reflection;if(!e)return;let t=this.renderer.getDrawingBufferSize(new me),n=Math.max(96,Math.round(t.x*e.scale)),i=Math.max(64,Math.round(t.y*e.scale));e.rt&&e.w===n&&e.h===i||(e.rt&&e.rt.dispose(),e.rt=new Kt(n,i,{type:kt,format:Tn,minFilter:bt,magFilter:bt,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),e.rt.texture.name="planarReflection",e.w=n,e.h=i,ft.uReflMap.value=e.rt.texture)}_renderReflection(){let e=this.reflection,t=this.camera,n=e.cam,i=this.renderer;if(e.rt||this._sizeReflection(),!e.rt)return;t.updateMatrixWorld(),eo.set(e.ox,e.planeY,e.oz),t.getWorldPosition(nu),iu.extractRotation(t.matrixWorld),Kp.subVectors(eo,nu).reflect(Qc).negate().add(eo),qp.set(0,0,-1).applyMatrix4(iu).add(nu),Yp.subVectors(eo,qp).reflect(Qc).negate().add(eo),n.position.copy(Kp),n.up.set(0,1,0).applyMatrix4(iu).reflect(Qc),n.lookAt(Yp),n.near=t.near,n.far=e.far,n.updateMatrixWorld(),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.projectionMatrix.copy(t.projectionMatrix),sa.setFromNormalAndCoplanarPoint(Qc,eo).applyMatrix4(n.matrixWorldInverse),Gi.set(sa.normal.x,sa.normal.y,sa.normal.z,sa.constant);let r=n.projectionMatrix.elements;ra.x=(Math.sign(Gi.x)+r[8])/r[0],ra.y=(Math.sign(Gi.y)+r[9])/r[5],ra.z=-1,ra.w=(1+r[10])/r[14],Gi.multiplyScalar(2/Gi.dot(ra)),r[2]=Gi.x,r[6]=Gi.y,r[10]=Gi.z+1-.003,r[14]=Gi.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let o=[];for(let l of e.hide)l&&l.visible&&(l.visible=!1,o.push(l));e.onHide&&e.onHide(!0);let a=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1;let c=performance.now();i.setRenderTarget(e.rt),i.render(this.scene,n),i.setRenderTarget(null),i.shadowMap.autoUpdate=a,e.onHide&&e.onHide(!1);for(let l of o)l.visible=!0;e.lastMs=performance.now()-c,e.updates++,e.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),e.matrix.multiply(n.projectionMatrix),e.matrix.multiply(n.matrixWorldInverse),ft.uReflMatrix.value.copy(e.matrix),ft.uReflOrigin.value.set(e.ox,e.planeY,e.oz),ft.uReflParams.value.set(e.strength,1/e.w,1/e.h,e.planeY)}initProbe(){let e=this.probe;if(e.ready)return e.texture;let t=this.renderer,n=e.size;e.cubeRT=new Xo(n,{type:kt,format:Tn,generateMipmaps:!1,minFilter:bt,magFilter:bt}),e.cubeRT.texture.name="probeCube",e.cam=new Wo(.35,320,e.cubeRT),e.pmrem=new Bi(t);let i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(e.cubeRT,r),t.clear(!0,!0,!0);return t.setRenderTarget(i),e.rt=e.pmrem.fromCubemap(e.cubeRT.texture),e.texture=e.rt.texture,e.texture.name="probePMREM",e.ready=!0,e.texture}updateProbe(e,t,n,i){let r=this.probe,o=this.renderer;if(!r.ready)return!1;let a=performance.now();r.cam.position.set(t,n,i),r.cam.updateMatrixWorld(!0);let c=[];for(let f of r.hide)f&&f.visible&&(f.visible=!1,c.push(f));r.onHide&&r.onHide(!0);let l=o.shadowMap.autoUpdate;o.shadowMap.autoUpdate=!1;let h=this.sky.position.x,u=this.sky.position.z;this.sky.position.set(t,0,i),r.cam.update(o,e),this.sky.position.set(h,0,u),o.shadowMap.autoUpdate=l,r.onHide&&r.onHide(!1);for(let f of c)f.visible=!0;return r.rt=r.pmrem.fromCubemap(r.cubeRT.texture,r.rt),r.texture=r.rt.texture,r.lastX=t,r.lastY=n,r.lastZ=i,r.updates++,r.lastMs=performance.now()-a,!0}resize(e,t){this.width=e,this.height=t,this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(e,t,!1),this.composer?(this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(e,t),this.grade.uniforms.uAspect.value=e/Math.max(1,t)):this._buildComposer(),this.volPass&&(this.volPass.uniforms.uAspect.value=e/Math.max(1,t)),this._sizeReflection()}setPixelRatio(e){this.pixelRatio=e,this.resize(this.width,this.height)}updateShadow(e){let t=this.sun,n=this.sunOffset;t.target.position.set(e.x,e.y,e.z),t.position.set(e.x+n.x,e.y+n.y,e.z+n.z),t.target.updateMatrixWorld()}render(e){this.composer||this._buildComposer();let t=performance.now()*.001;if(this.sky.material.uniforms.uTime.value=t,this.sky.position.set(this.camera.position.x,0,this.camera.position.z),this.volPass){this.volPass.uniforms.uTime.value=t;let i=this.camera;i.updateMatrixWorld(),to.copy(this._sunDirW).transformDirection(i.matrixWorldInverse);let r=this.volPass.uniforms;if(to.z<-.05){let o=1/Math.max(.35,-to.z);r.uSun.value.set(to.x*o*.5+.5,to.y*o*.5+.5);let a=Math.min(1,Math.max(0,-to.z*2.2));r.uStrength.value=.34*a*(.35+.65*(this._mist??.6))}else r.uStrength.value=0}this.renderer.info.reset(),this.composer.render(e);let n=this.reflection;if(n&&n.enabled&&n.rt){let i=this.renderer.info.render,r=i.calls,o=i.triangles,a=i.points,c=i.lines;(n.every<=1||n.frame%n.every===0)&&this._renderReflection(),n.frame++,i.calls=r,i.triangles=o,i.points=a,i.lines=c}}};function Zp(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new He,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=jp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=jp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function jp(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new e(r),a=0;for(let l=0;l<s.length;++l)o.set(s[l].array,a),a+=s[l].array.length;let c=new Le(o,t,n);return i!==void 0&&(c.gpuType=i),c}function su(s,e){if(e===fp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===$o||e===kc){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===$o)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Es=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new uu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Su(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ms.extractUrlBase(e);o=Ms.resolveURL(l,this.path)}else o=Ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Kr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===tm){try{o[lt.KHR_BINARY_GLTF]=new Eu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Iu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:o[u]=new lu;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Tu(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[u]=new Au;break;case lt.KHR_MESH_QUANTIZATION:o[u]=new Ru;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function BM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},cu=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new de(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Wt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Kn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Jr(h),l.distance=u;break;case"spot":l=new _s(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ss(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},lu=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let i=[];e.color=new de(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Wt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(i)}},hu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},uu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(a,a)}return Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new de(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Wt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new de().setRGB(a[0],a[1],a[2],Wt),Promise.all(r)}},gu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},xu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new de().setRGB(a[0],a[1],a[2],Wt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,dt)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Mu=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},bu=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},wu=class{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Su=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Zn.TRIANGLES&&l.mode!==Zn.TRIANGLE_STRIP&&l.mode!==Zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new ve,m=new L,p=new An,y=new L(1,1,1),v=new gs(g.geometry,g.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),v.setMatrixAt(b,x.compose(m,p,y));for(let b in c)if(b==="_COLOR_0"){let A=c[b];v.instanceColor=new en(A.array,A.itemSize,A.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);Dt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},tm="glTF",oa=12,Jp={JSON:1313821514,BIN:5130562},Eu=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,oa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-oa,r=new DataView(e,oa),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Jp.JSON){let l=new Uint8Array(e,oa+o,a);this.content=n.decode(l)}else if(c===Jp.BIN){let l=oa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Tu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Pu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Pu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=no[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,Wt,f)})})}},Au=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ru=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},nl=class extends xs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,y=1-m,v=p-f+u;for(let b=0;b!==a;b++){let A=o[x+b+a],w=o[x+b+c]*h,E=o[g+b+a],S=o[g+b]*h;r[b]=y*A+v*w+m*E+p*S}return r}},OM=new An,Cu=class extends nl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return OM.fromArray(r).normalize().toArray(r),r}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},no={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qp={9728:zt,9729:bt,9984:cc,9985:Yh,9986:Fo,9987:Fi},$p={33071:dn,33648:Go,10497:Dn},ru={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zM={CUBICSPLINE:void 0,LINEAR:Gs,STEP:kr},ou={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function HM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new it({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),s.DefaultMaterial}function Ys(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ss(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function GM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function VM(s){let e,t=s.extensions&&s.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+au(t.attributes):e=s.indices+":"+au(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+au(s.targets[n]);return e}function au(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Lu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function WM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var XM=new ve,Iu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new BM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new gi(this.options.manager):this.textureLoader=new Bc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ys(r,a,i),Ss(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ms.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=ru[i.type],a=no[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Le(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ru[i.type],l=no[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(y);v||(x=new l(a,p*d,i.count*d/h),v=new Xr(x,d/h),t.cache.add(y,v)),m=new Ws(v,c,f%d/h,g)}else a===null?x=new l(i.count*c):x=new l(a,f,i.count*c),m=new Le(x,c,g);if(i.sparse!==void 0){let p=ru.SCALAR,y=no[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,A=new y(o[1],v,i.sparse.count*p),w=new l(o[2],b,i.sparse.count*c);a!==null&&(m=new Le(m.array.slice(),m.itemSize,m.normalized));for(let E=0,S=A.length;E<S;E++){let _=A[E];if(m.setX(_,w[E*c]),c>=2&&m.setY(_,w[E*c+1]),c>=3&&m.setZ(_,w[E*c+2]),c>=4&&m.setW(_,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Qp[f.magFilter]||bt,h.minFilter=Qp[f.minFilter]||Fi,h.wrapS=$p[f.wrapS]||Dn,h.wrapT=$p[f.wrapT]||Dn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Yt(x);m.needsUpdate=!0,f(m)}),t.load(Ms.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),u.userData.mimeType=o.mimeType||WM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Xs,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new jo,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return it}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){let u=i[lt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new de(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Wt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,dt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=at);let h=r.alphaMode||ou.OPAQUE;if(h===ou.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ou.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Nt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Nt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Nt){let u=r.emissiveFactor;a.emissive=new de().setRGB(u[0],u[1],u[2],Wt)}return r.emissiveTexture!==void 0&&o!==Nt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,dt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ss(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ys(i,u,r),u})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return em(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=VM(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=em(new He,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?HM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,y=l[d];if(m.mode===Zn.TRIANGLES||m.mode===Zn.TRIANGLE_STRIP||m.mode===Zn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Sc(x,y):new Ae(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Zn.TRIANGLE_STRIP?p.geometry=su(p.geometry,kc):m.mode===Zn.TRIANGLE_FAN&&(p.geometry=su(p.geometry,$o));else if(m.mode===Zn.LINES)p=new Ac(x,y);else if(m.mode===Zn.LINE_STRIP)p=new qr(x,y);else if(m.mode===Zn.LINE_LOOP)p=new Rc(x,y);else if(m.mode===Zn.POINTS)p=new Yr(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&GM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ss(p,r),m.extensions&&Ys(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ys(i,u[0],r),u[0];let f=new wt;r.extensions&&Ys(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(gp.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ds(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ss(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new ve;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Tc(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,v=f.length;y<v;y++){let b=f[y],A=d[y],w=g[y],E=x[y],S=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let _=n._createAnimationTracks(b,A,w,E,S);if(_)for(let M=0;M<_.length;M++)p.push(_[M])}return new Uc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,XM)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Ko:l.length>1?h=new wt:l.length===1?h=l[0]:h=new Dt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ss(h,r),r.extensions&&Ys(n,h,r),r.matrix!==void 0){let u=new ve;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new wt;n.name&&(r.name=i.createUniqueName(n.name)),Ss(r,n),n.extensions&&Ys(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Rn||f instanceof Yt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];ws[r.path]===ws.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ws[r.path]){case ws.weights:l=Hi;break;case ws.rotation:l=pi;break;case ws.position:case ws.scale:l=ki;break;default:n.itemSize===1?l=Hi:l=ki;break}let h=i.interpolation!==void 0?zM[i.interpolation]:Gs,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+ws[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Lu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof pi?Cu:nl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qM(s,e,t){let n=e.attributes,i=new qn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let h=Lu(no[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Lu(no[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Ot;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function em(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Pu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ut.workingColorSpace!==Wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Ss(s,e),qM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?kM(s,e.targets,t):s})}function YM(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Nu=Math.PI/180,aa=(s,e,t)=>s<e?e:s>t?t:s,KM=(s,e,t)=>{let n=aa((t-s)/(e-s),0,1);return n*n*(3-2*n)},jM={ds:.5,leadIn:46,startGrade:.1,minGrade:.08,maxGrade:.14,firstLeg:132,maxHeading:1.38,sweepRMin:34,sweepRMax:82,sweepAMin:.28,sweepAMax:.92,bendRMin:15,bendRMax:36,bendAMin:.1,bendAMax:.5,sRMin:18,sRMax:42,sAMin:.22,sAMax:.58,hairpinRMin:9.6,hairpinRMax:14.2,legDeltaMin:24*Nu,legDeltaMax:32*Nu,approachRMin:28,approachRMax:34,cutSlope:.68,fillSlope:.76,slope:.15,tilt:.018},Du={lead:0,approach:1,leg:2,hairpin:3,sweeper:4,bend:5,s:6},il=30,ZM=2,ca=5.2,nm=.18;var yi={lo:0,hi:0},JM={},im=ca+24.4,QM=im*im,sl=class{constructor(e=19860708,t={}){this.seed=e>>>0,this.opt=Object.assign({},jM,t),this.ds=this.opt.ds,this.rng=YM(this.seed),this._nx=this.rng()*200-100,this._nz=this.rng()*200-100,this.x=[0],this.z=[0],this.y=[0],this.h=[0],this.k=[0],this.g=[this.opt.startGrade],this.kind=[Du.lead],this.vscore=[0],this.vside=[1],this._vs=1,this._h=0,this._x=0,this._z=0,this._y=0,this._s=0,this._k=0,this._count=0,this._plan=[],this._planH=0,this._deltaCur=28*Nu,this._planned=!1,this._sinceHairpin=0,this._afterHairpin=!1,this._needStraight=!1,this._firstTurn=!0,this._planLog=[],this._target=this.opt.startGrade,this._segFrom=this.opt.startGrade,this._easeT=0,this._easeLen=1,this._segLeft=0,this._curKind=0,this._grid=new Map,this._parts=new Map,this._gridAdd(0),this._planInitial(),this._beginNext(),this.ensure(260)}get length(){return this._s}_pushPiece(e,t,n,i,r){let o=this.opt,a,c;Math.abs(t)<1e-9?(a=Math.sin(i),c=Math.cos(i)):(a=(Math.cos(i)-Math.cos(r))/(t*n),c=(Math.sin(r)-Math.sin(i))/(t*n));let l=aa(o.slope*c-o.tilt*a,.03,.22),h;e==="lead"?h=-.022:e==="approach"?h=-.012:e==="hairpin"?h=(this.rng()-.55)*.03:e==="sweeper"?h=(this.rng()-.5)*.022+.006:e==="bend"||e==="s"?h=(this.rng()-.5)*.028+.007:h=(this.rng()-.5)*.034+.004;let u=aa(l+h,o.minGrade,o.maxGrade),f=this._plannedS||0;this._plan.push({kind:Du[e],k:t,len:n,grade:u}),this._plannedS=f+n,this._planLog.push({kind:e,s0:f,s1:f+n,h0:i,h1:r,R:Math.abs(t)>1e-9?1/Math.abs(t):0}),this._planH=r}_planInitial(){let e=this.opt,t=this.rng;this._pushPiece("lead",0,e.leadIn,0,0),this._deltaCur=e.legDeltaMin+t()*(e.legDeltaMax-e.legDeltaMin);let n=Math.PI/2-this._deltaCur,i=e.approachRMin+t()*(e.approachRMax-e.approachRMin);this._pushPiece("approach",-1/i,n*i,0,-n),this._pushPiece("leg",0,e.firstLeg,-n,-n),this._planned=!0,this._sinceHairpin=0,this._needStraight=!1}_planNext(){let e=this.opt,t=this.rng,n=e.maxHeading,i=this._planH,r=Math.abs(i),o=n-i,a=n+i,c=i>1e-6?-1:i<-1e-6||t()<.5?1:-1;if(this._needStraight){let T;if(this._afterHairpin)T=26+t()*42,this._afterHairpin=!1;else{let C=t();T=C<.2?5+t()*14:C<.62?24+t()*36:64+t()*48}this._pushPiece("leg",0,T,i,i),this._sinceHairpin+=T}this._needStraight=!0;let l=Math.min(n,Math.PI-.85-r),h=r>=.62&&l>=.85&&(c>0?o:a)>=.62+.85,u=.26*aa(.26+this._sinceHairpin/62,.26,1.75),f=this._firstTurn?h:h&&this._sinceHairpin>165;this._firstTurn=!1;let d=()=>{let T=c,C=.85+t()*Math.min(.3,l-.85),I=r+C,B=e.hairpinRMin+t()*(e.hairpinRMax-e.hairpinRMin),z=i+T*I;this._pushPiece("hairpin",T/B,I*B,i,z),this._sinceHairpin=0,this._afterHairpin=!0};if(f){d();return}let g=h?u:0,x=.25,m=.23,p=.25;Math.max(o,a)<.62&&(x*=.5,m*=1.25,p*=.8);let y=g+x+m+p,v=t()*y;if(v<g){d();return}v-=g;let b=t()<.74?c:-c,A=T=>b>0&&o>=T?1:b<0&&a>=T?-1:-b>0&&o>=T?1:-b<0&&a>=T?-1:0;if(v<x){let T=A(.2);if(!T){this._planNextFallback(i);return}let C=T>0?o:a,I=Math.min(C-.04,e.sweepAMin+t()*(e.sweepAMax-e.sweepAMin));if(I<.16){this._planNextFallback(i);return}let B=aa(I*78+t()*14,e.sweepRMin,e.sweepRMax);this._pushPiece("sweeper",T/B,I*B,i,i+T*I),this._sinceHairpin+=I*B;return}if(v-=x,v<m){let T=A(.07);if(!T){this._planNextFallback(i);return}let C=T>0?o:a,I=t()<.34,B,z;if(I?(B=24+t()*20,z=.07+t()*.1):(B=e.bendRMin+t()*(e.bendRMax-e.bendRMin),z=e.bendAMin+Math.pow(t(),1.3)*(e.bendAMax-e.bendAMin)),z=Math.min(C-.03,z),z<.05){this._planNextFallback(i);return}this._pushPiece("bend",T/B,z*B,i,i+T*z),this._sinceHairpin+=z*B;return}let w=A(.2);if(!w){this._planNextFallback(i);return}let E=w>0?o:a,S=Math.min(E-.05,e.sAMin+t()*(e.sAMax-e.sAMin));if(S<.14){this._planNextFallback(i);return}let _=e.sRMin+t()*(e.sRMax-e.sRMin),M=i+w*S;this._pushPiece("s",w/_,S*_,i,M);let P=w>0?n+M:n-M,F=Math.min(P-.04,.24+t()*.36),U=e.sRMin+t()*(e.sRMax-e.sRMin);this._pushPiece("s",-w/U,F*U,M,M-w*F),this._sinceHairpin+=S*_+F*U,t()<.45&&this._pushPiece("leg",0,8+t()*20,M-w*F,M-w*F)}_planNextFallback(e){let t=this.rng,n=18+t()*26;this._pushPiece("leg",0,n,e,e),this._sinceHairpin+=n;let i=this.opt.maxHeading-e,r=this.opt.maxHeading+e,o=i>r?1:-1,a=Math.max(i,r),c=Math.min(a-.04,.3+t()*.34),l=22+t()*16;c>.06&&(this._pushPiece("bend",o/l,c*l,e,e+o*c),this._sinceHairpin+=c*l)}_beginNext(){this._plan.length||this._planNext();let e=this._plan.shift();this._k=e.k,this._segLeft=e.len,this._curKind=e.kind,this._segFrom=this._target,this._target=e.grade,this._easeT=0,this._easeLen=Math.min(14,e.len*.5),e.kind===Du.lead&&(this.g[0]=this._segFrom)}ensure(e){for(;this._s<e;)this._segLeft<=1e-9&&this._beginNext(),this._advance()}_advance(){let t=this.ds,n=this._target;for(;t>1e-9;){this._segLeft<=1e-9&&this._beginNext();let l=Math.min(t,this._segLeft),h=this._k,u=this._h+h*l*.5;this._x+=Math.sin(u)*l,this._z+=Math.cos(u)*l;let f=this._target;if(this._easeT<this._easeLen){let d=Math.min(1,(this._easeT+l)/this._easeLen);f=this._segFrom+(this._target-this._segFrom)*(d*d*(3-2*d)),this._easeT+=l,d>=1&&(f=this._target)}this._y-=f*l,this._h+=h*l,this._s+=l,this._segLeft-=l,t-=l,n=f}this._count++,this.x.push(this._x),this.z.push(this._z),this.y.push(this._y),this.h.push(this._h),this.k.push(this._k),this.g.push(n),this.kind.push(this._curKind);let i=this._count,r=-Math.cos(this._h),o=Math.sin(this._h),a=this.naturalHeight(this._x+r*9,this._z+o*9)-this.naturalHeight(this._x-r*9,this._z-o*9),c=this.vscore[i-1]+.07*(a-this.vscore[i-1]);c>1.1?this._vs=-1:c<-1.1&&(this._vs=1),this.vscore.push(c),this.vside.push(this._vs),i%ZM===0&&this._gridAdd(i)}valleySide(e){this.ensure(e+1);let t=Math.round(e/this.ds);return t<0?t=0:t>=this.vside.length&&(t=this.vside.length-1),this.vside[t]}_gridAdd(e){let t=this._cellKey(Math.floor(this.x[e]/il),Math.floor(this.z[e]/il)),n=this._grid.get(t);n||(n=[],this._grid.set(t,n)),n.push(e)}_cellKey(e,t){return(e+4096)*16384+(t+4096)}frameAt(e,t={}){let n=this.ds;if(e<0){let c=this.g[0],l=Math.sin(0),h=Math.cos(0);t.x=this.x[0]+l*e,t.z=this.z[0]+h*e,t.y=this.y[0]-c*e,t.h=0,t.k=0,t.grade=c}else{this.ensure(e+n*2);let a=e/n,c=Math.floor(a);c>=this.x.length-1&&(c=this.x.length-2);let l=(e-c*n)/n;t.x=this.x[c]+(this.x[c+1]-this.x[c])*l,t.z=this.z[c]+(this.z[c+1]-this.z[c])*l,t.y=this.y[c]+(this.y[c+1]-this.y[c])*l,t.h=this.h[c]+(this.h[c+1]-this.h[c])*l,t.k=this.k[c]+(this.k[c+1]-this.k[c])*l,t.grade=this.g[c]+(this.g[c+1]-this.g[c])*l}let i=Math.cos(t.h),r=Math.sin(t.h),o=1/Math.hypot(1,t.grade);return t.tx=r*o,t.ty=-t.grade*o,t.tz=i*o,t.rx=-i,t.rz=r,t.yaw=t.h,t}locate(e,t,n=0,i={}){let r=n,o=i.frame||(i.frame={});for(let a=0;a<4;a++){this.frameAt(r,o);let c=e-o.x,l=t-o.z,h=c*Math.sin(o.h)+l*Math.cos(o.h);if(Math.abs(h)<.02)break;if(r+=Math.max(-14,Math.min(14,h)),r<0){r=0;break}}return this.frameAt(r,o),i.s=r,i.d=(e-o.x)*o.rx+(t-o.z)*o.rz,i.x=o.x,i.z=o.z,i.y=o.y,i.h=o.h,i}_vn2(e,t){let n=Math.floor(e),i=Math.floor(t),r=e-n,o=t-i,a=r*r*(3-2*r),c=o*o*(3-2*o),l=(g,x)=>{let m=Math.imul(g,374761393)+Math.imul(x,668265263)+Math.imul(this.seed|1,1442695041);return m=Math.imul(m^m>>>13,1274126177),((m^m>>>16)>>>0)/4294967296},h=l(n,i),u=l(n+1,i),f=l(n,i+1),d=l(n+1,i+1);return h+(u-h)*a+(f-h)*c+(h-u-f+d)*a*c}naturalHeight(e,t){let n=this.opt,i=e+this._nx,r=t+this._nz,o=-n.slope*t+n.tilt*e;return o+=(this._vn2(i*.011+11.3,r*.011+4.7)-.5)*13,o+=(this._vn2(i*.031+3.3,r*.031+8.1)-.5)*4.2,o+=(this._vn2(i*.09+1.7,r*.09+2.2)-.5)*.85,o}_locateAt(e,t,n,i){let r=this.h[e],o=Math.sin(r),a=Math.cos(r),c=t-this.x[e],l=n-this.z[e],h=c*o+l*a;return i.s=e*this.ds,i.x=this.x[e],i.z=this.z[e],i.y=this.y[e]-this.g[e]*h,i.h=r,i.k=this.k[e],i.d=c*-a+l*o,i.dist=Math.sqrt(c*c+l*l),i}_boundsAt(e,t,n,i,r,o,a){let c=t-this.x[e],l=n-this.z[e],h=Math.sqrt(c*c+l*l),u=this.y[e]-this.g[e]*(c*r+l*o)-nm;if(h<=ca){a.lo=u,a.hi=u;return}let f=h-ca,d=this.opt,g=d.cutSlope*(f-1.15+(f<6?1.15*Math.exp(-f/1.15):0)),x=d.fillSlope*(f-1.25+(f<6?1.25*Math.exp(-f/1.25):0)),m=u+g,p=u-x,y=m<i?m:i,v=p>i?p:i,b=KM(12.4,24.4,f);a.hi=y+(i-y)*b,a.lo=v+(i-v)*b}terrainAt(e,t,n={}){let i=this.naturalHeight(e,t);n.hn=i;let r=Math.floor(e/il),o=Math.floor(t/il),a=-1,c=1e18;for(let y=-1;y<=1;y++)for(let v=-1;v<=1;v++){let b=this._grid.get(this._cellKey(r+v,o+y));if(b)for(let A=0;A<b.length;A++){let w=b[A],E=this.x[w]-e,S=this.z[w]-t,_=E*E+S*S;_<c&&(c=_,a=w)}}if(a<0)return n.y=i,n.near=!1,n.s=-1,n.d=1e6,n.dist=1e6,n.roadY=i,n.dy=0,n.k=0,n.h=0,n.legs=0,n.seam=0,n;let l=this._locateAt(a,e,t,JM),h=Math.sin(this.h[a]),u=Math.cos(this.h[a]),f=l.y-nm,d=-1e9,g=1e9,x=0;for(let y=-1;y<=1;y++)for(let v=-1;v<=1;v++){let b=this._grid.get(this._cellKey(r+v,o+y));if(b)for(let A=0;A<b.length;A++){let w=b[A],E=this.x[w]-e,S=this.z[w]-t,_=E*E+S*S;if(_>QM)continue;Math.sqrt(_)<=ca?(f>d&&(d=f),f<g&&(g=f)):(this._boundsAt(w,e,t,i,h,u,yi),yi.lo>d&&(d=yi.lo),yi.hi<g&&(g=yi.hi)),x++}}n.near=!0,n.s=l.s,n.d=l.d,n.dist=l.dist,n.roadY=l.y,n.dy=i-l.y,n.k=l.k,n.h=l.h;let m=g<i?g:d>i?d:i;this._boundsAt(a,e,t,i,h,u,yi);let p=l.dist<=ca?f:yi.hi<i?yi.hi:yi.lo>i?yi.lo:i;return n.seam=Math.abs(m-p)>.05?1:0,n.legs=x,n.y=m,n}};var ri={pine:{id:"pine",idx:0,num:"01",name:"RAINY PINES",fog:8885914,fogDensity:.0058,exposure:.8,sky:{top:3359309,mid:6583421,horizon:10464686,clear:0,glow:1,glowTint:[.95,.88,.76],sunDir:[-.42,.52,.74]},hemi:{sky:13031648,ground:2897447,intensity:1.22},sun:{color:15134448,intensity:.58,offset:[-17,52,15]},rim:{color:9678268,intensity:.3},rain:1,wet:1,refl:1,petals:0,petalFloor:0,sakura:0,fuji:!1,mist:14673380,mistScale:1,floor:6453114,ridgeTint:[1,1,1],ridgeScale:1,terrainTint:[.64,.72,.62],bright:0,bloom:1,grade:{sat:1.1,shadow:[.9,.985,1.075],high:[1.045,1.012,.955],lift:[.004,.008,.01],contrast:1.045,vig:.76}},sakura:{id:"sakura",idx:1,num:"02",name:"CHERRY BLOSSOM",fog:11773099,fogDensity:.0051,exposure:.85,sky:{top:4674415,mid:9079204,horizon:14994384,clear:.22,glow:.82,glowTint:[1,.86,.8],sunDir:[-.3,.46,.83]},hemi:{sky:14932196,ground:3813432,intensity:1.3},sun:{color:16770274,intensity:.78,offset:[-20,48,18]},rim:{color:13216710,intensity:.34},rain:.3,wet:.86,refl:.92,petals:1,petalFloor:1,sakura:1,fuji:!1,mist:15785956,mistScale:.72,floor:9142153,ridgeTint:[1.06,.94,1.02],ridgeScale:.94,terrainTint:[1,.95,.97],bright:.14,bloom:1.25,grade:{sat:1.08,shadow:[.95,.965,1.055],high:[1.06,1,.965],lift:[.008,.007,.01],contrast:1.02,vig:.72}},fuji:{id:"fuji",idx:2,num:"03",name:"FUJI VISTA",fog:10336719,fogDensity:.0029,exposure:.9,sky:{top:1728446,mid:5609693,horizon:13821684,clear:1,glow:.72,glowTint:[1,.95,.84],sunDir:[.34,.52,.78]},hemi:{sky:14084351,ground:4016694,intensity:1.34},sun:{color:16773596,intensity:1.04,offset:[22,58,14]},rim:{color:10471167,intensity:.26},rain:0,wet:.62,refl:.74,petals:.24,petalFloor:.3,sakura:0,fuji:!0,mist:15397624,mistScale:.42,floor:10468048,ridgeTint:[2.15,2.42,2.85],ridgeScale:.78,terrainTint:[1.04,1.03,.94],bright:.42,bloom:.9,grade:{sat:1.12,shadow:[.94,.985,1.07],high:[1.03,1.015,.97],lift:[.006,.01,.014],contrast:1.035,vig:.66}}},Uu=["pine","sakura","fuji"];function Fu(s,e=!0){let t=s.geometry,n=t.attributes.position,i=t.attributes.normal,r=t.attributes.uv;if(!n)return null;let o;e&&e.isMatrix4?o=e:e?(s.updateWorldMatrix(!0,!1),o=s.matrixWorld):o=new ve;let a=e===!0||e&&e.isMatrix4,c=new Float32Array(n.count*3),l=new Float32Array(n.count*3),h=new L,u=new Je().getNormalMatrix(o);for(let d=0;d<n.count;d++)h.fromBufferAttribute(n,d),a&&h.applyMatrix4(o),c[d*3]=h.x,c[d*3+1]=h.y,c[d*3+2]=h.z,i?(h.fromBufferAttribute(i,d),a&&h.applyMatrix3(u),h.normalize(),l[d*3]=h.x,l[d*3+1]=h.y,l[d*3+2]=h.z):l[d*3+1]=1;let f=new He;if(f.setAttribute("position",new Le(c,3)),f.setAttribute("normal",new Le(l,3)),r){let d=new Float32Array(n.count*2);for(let g=0;g<n.count;g++)d[g*2]=r.getX(g),d[g*2+1]=r.getY(g);f.setAttribute("uv",new Le(d,2))}if(t.index){let d=t.index.array;f.setIndex(new Le(d.slice(),1))}else{let d=n.count>65535?new Uint32Array(n.count):new Uint16Array(n.count);for(let g=0;g<n.count;g++)d[g]=g;f.setIndex(new Le(d,1))}return f.index.array.length>65535&&!(f.index.array instanceof Uint32Array)&&f.setIndex(new Le(new Uint32Array(f.index.array),1)),f}function $M(s){if(s.index)return s;let e=s.attributes.position.count,t=e>65535?new Uint32Array(e):new Uint16Array(e);for(let n=0;n<e;n++)t[n]=n;return s.setIndex(new Le(t,1)),s}function Ks(s){if(!s.length)return null;let e=s.map(n=>$M(n));for(let n of e){let i=n.index.array;i instanceof Uint32Array||n.setIndex(new Le(new Uint32Array(i),1))}let t=Zp(e,!1);return t&&t.index&&!(t.index.array instanceof Uint32Array)&&t.attributes.position.count>65535&&t.setIndex(new Le(new Uint32Array(t.index.array),1)),t}function Bu(s){s.computeBoundingBox();let e=s.boundingBox,t=new L;e.getSize(t);let n=new L;e.getCenter(n);let i=1/Math.max(t.x,t.y,t.z,1e-6),r=new ve().makeScale(i,i,i).multiply(new ve().makeTranslation(-n.x,-e.min.y,-n.z));return s.applyMatrix4(r),{sx:t.x*i,sy:t.y*i,sz:t.z*i}}function Ou(s,{dropNames:e=null}={}){s.updateMatrixWorld(!0);let t=new Map,n=[];s.traverse(r=>{if(!r.isMesh||e&&e(r))return;let o=Fu(r,!0);if(!o)return;n.push({name:r.name,geo:o,mat:r.material});let a=r.material.uuid;t.has(a)||t.set(a,{mat:r.material,list:[]}),t.get(a).list.push(o)});let i=[];for(let{mat:r,list:o}of t.values()){let a=o.length===1?o[0]:Ks(o);a&&i.push({geo:a,mat:r})}return{merged:i,meshes:n}}function hn(s){let e=(s|0)>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Vi(s,e){let t=Math.imul(s|0,374761393)^Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}function oi(s,e,t){let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)}function Gn(s,e,t){return s+(e-s)*t}function Be(s,e,t){return Math.min(t,Math.max(e,s))}var ol={u0:.298,u1:.648,vBot:.192,vTop:.603},zu={u0:.612,u1:.966,vBot:.192,vTop:.603},sm={u0:.528,u1:.594,vBot:.754,vTop:.918};function la(s,e,t,n,i,r,o,a,c,l){let h=s.length/3,u=new L;for(let f=0;f<4;f++)u.copy(r[f]).applyMatrix4(o),s.push(u.x,u.y,u.z),e.push(a.x,a.y,a.z),n.push(l);t.push(c.u0,c.vBot,c.u1,c.vBot,c.u1,c.vTop,c.u0,c.vTop),i.push(h,h+1,h+2,h,h+2,h+3)}function rm(s=7){let e=hn(s),t=[],n=[],i=[],r=[],o=[],a=[],c=[],l=[],h=[],u=new ve,f=new ve,d=new ve,g=new ve,x=new ve,m=[new L,new L,new L,new L],p=new L;function y(M,P,F,U,T,C,I){let B=F*1.22;m[0].set(0,-B*.5,0),m[1].set(0,B*.5,0),m[2].set(F,B*.5,0),m[3].set(F,-B*.5,0),u.makeTranslation(0,M,0),f.makeRotationY(P),d.makeRotationZ(-U),g.makeRotationX(T),x.copy(u).multiply(f).multiply(d).multiply(g),p.set(.16,.86,.28).applyMatrix4(g),p.applyMatrix4(d),p.applyMatrix4(f).normalize(),la(t,n,i,r,o,m,x,p,C,I)}let v=11;for(let M=0;M<v;M++){let P=M/(v-1),F=.06+.92*Math.pow(P,.97),U=.2*Math.pow(1-P*.93,.82)*(.88+.12*(1-P)),T=M<2?7:M<6?6:M<9?5:4,C=M*1.17+e()*.7;for(let I=0;I<T;I++){let B=C+I/T*Math.PI*2+(e()-.5)*.36,z=U*(.94+.32*e()),O=.1+.18*e()+.25*P+(M===0?.1:0),W=.68+.36*e(),Y=e()<.5?ol:zu,X=.52+.42*Math.min(1,P*1.55)+(e()-.5)*.16;y(F+(e()-.5)*.022,B,z,O,W,Y,X),y(F+(e()-.5)*.022,B+.11,z*(.86+.18*e()),O+.09,-W,Y,X*.9)}}for(let M=0;M<2;M++){let P=M*Math.PI*.5+.3;m[0].set(0,0,-.06),m[1].set(0,0,.06),m[2].set(.005,.26,.052),m[3].set(.005,.26,-.052),u.makeTranslation(0,.755,0),f.makeRotationY(P),x.copy(u).multiply(f),p.set(0,.72,.69).applyMatrix4(f).normalize(),la(t,n,i,r,o,m,x,p,sm,1.05)}let b=7,A=6,w=[.046,.032,.023,.016,.011,.006,.0035],E=[0,.14,.34,.55,.74,.9,1];for(let M=0;M<=A;M++){let P=E[M],F=w[M],U=Math.sin(P*2.1)*.008,T=Math.cos(P*1.7)*.006;for(let C=0;C<=b;C++){let I=C/b*Math.PI*2,B=Math.cos(I),z=Math.sin(I);a.push(B*F+U,P,z*F+T),c.push(B,.15,z),l.push(C/b*2,P*3.2)}}for(let M=0;M<A;M++)for(let P=0;P<b;P++){let F=M*(b+1)+P,U=F+b+1;h.push(F,U,F+1,F+1,U,U+1)}let S=new He;S.setAttribute("position",new ye(t,3)),S.setAttribute("normal",new ye(n,3)),S.setAttribute("uv",new ye(i,2)),S.setAttribute("aShade",new ye(r,1)),S.setIndex(o),S.computeBoundingSphere();let _=new He;return _.setAttribute("position",new ye(a,3)),_.setAttribute("normal",new ye(c,3)),_.setAttribute("uv",new ye(l,2)),_.setIndex(h),_.normalizeNormals(),_.computeBoundingSphere(),{foliage:S,trunk:_}}function om(s=9){let e=hn(s),t=[],n=[],i=[],r=[],o=[],a=new ve,c=new ve,l=new ve,h=new ve,u=new ve,f=[new L,new L,new L,new L],d=new L;function g(p,y,v,b,A,w,E){let S=v*1.42;f[0].set(0,-S*.5,0),f[1].set(0,S*.5,0),f[2].set(v,S*.5,0),f[3].set(v,-S*.5,0),a.makeTranslation(0,p,0),c.makeRotationY(y),l.makeRotationZ(-b),h.makeRotationX(A),u.copy(a).multiply(c).multiply(l).multiply(h),d.set(.16,.86,.28).applyMatrix4(h),d.applyMatrix4(l),d.applyMatrix4(c).normalize(),la(t,n,i,r,o,f,u,d,w,E)}let x=7;for(let p=0;p<x;p++){let y=p/(x-1),v=.065+.905*Math.pow(y,.97),b=.232*Math.pow(1-y*.93,.82)*(.9+.12*(1-y)),A=p<3?4:3,w=p*1.37+e()*.7;for(let E=0;E<A;E++){let S=w+E/A*Math.PI*2+(e()-.5)*.4,_=b*(.98+.3*e()),M=.1+.16*e()+.25*y+(p===0?.1:0),P=.66+.34*e(),F=e()<.5?ol:zu,U=.5+.44*Math.min(1,y*1.55)+(e()-.5)*.16;g(v+(e()-.5)*.02,S,_,M,P,F,U)}}for(let p=0;p<2;p++){let y=p*Math.PI*.5+.3;f[0].set(0,0,-.07),f[1].set(0,0,.07),f[2].set(.005,.27,.06),f[3].set(.005,.27,-.06),a.makeTranslation(0,.755,0),c.makeRotationY(y),u.copy(a).multiply(c),d.set(0,.72,.69).applyMatrix4(c).normalize(),la(t,n,i,r,o,f,u,d,sm,1.05)}let m=new He;return m.setAttribute("position",new ye(t,3)),m.setAttribute("normal",new ye(n,3)),m.setAttribute("uv",new ye(i,2)),m.setAttribute("aShade",new ye(r,1)),m.setIndex(o),m.computeBoundingSphere(),{foliage:m}}function am(s=11){let e=hn(s),t=[],n=[],i=[],r=[],o=[],a=6,c=6;for(let h=0;h<c;h++){let u=h/(c-1),f=.06+.86*u,d=f+.235,g=.205*Math.pow(1-.9*u,.92)*(.9+.16*(1-u)),x=g*.22,m=t.length/3,p=.42+.34*u,y=.68+.32*u;for(let b=0;b<=a;b++){let A=(h*.52+b/a)*Math.PI*2,w=Math.cos(A),E=Math.sin(A),S=g*(.86+.24*e()),_=.02+.04*e();t.push(w*S,f-_,E*S),n.push(w*.85,.5,E*.85),i.push(b/a*1.6+h*.37,.25+u*.55),r.push(p*.86,p*.98,p*.82),t.push(w*x,d-_*.3,E*x),n.push(w*.55,.85,E*.55),i.push(b/a*1.1+h*.37,.5+u*.5),r.push(y,y*1.04,y*.88)}for(let b=0;b<a;b++){let A=m+b*2,w=A+1,E=A+2,S=A+3;o.push(A,E,w,w,E,S)}let v=t.length/3;t.push(0,d+(h===c-1?.045:0),0),n.push(0,1,0),i.push(.5,.9+u*.3),r.push(y,y*1.04,y*.88);for(let b=0;b<a;b++)o.push(m+b*2+1,m+(b+1)*2+1,v)}let l=new He;return l.setAttribute("position",new ye(t,3)),l.setAttribute("normal",new ye(n,3)),l.setAttribute("uv",new ye(i,2)),l.setAttribute("color",new ye(r,3)),l.setIndex(o),l.normalizeNormals(),l.computeBoundingSphere(),l}var rl=[{vBot:.505,vTop:.995},{vBot:.005,vTop:.495}];function e1(s,e,t,n,i,r,o,a,c,l,h,u){let f=s.length/3,d=new L,g=[0,.5,1];for(let x=0;x<3;x++){let m=g[x],p=a*r*Math.sin(Math.PI*m*.85);for(let y=0;y<2;y++){let v=y===0?-o*.24:o*.76;d.set(m*r,v+p,0).applyMatrix4(c),s.push(d.x,d.y,d.z),e.push(l.x,l.y,l.z),n.push(u)}}t.push(0,h.vBot,0,h.vTop,.5,h.vBot,.5,h.vTop,1,h.vBot,1,h.vTop);for(let x=0;x<2;x++){let m=f+x*2,p=m+1,y=m+2,v=m+3;i.push(m,y,p,p,y,v)}}function cm(s,e,t,n,i,r,o,a,c){let l=new ve,h=new ve,u=new ve,f=new ve,d=new ve,g=new L,x=(p,y,v,b,A,w,E)=>{l.makeTranslation(0,p,0),h.makeRotationY(y),u.makeRotationZ(-b),f.makeRotationX(A),d.copy(l).multiply(h).multiply(u).multiply(f),g.set(.12,.8,.38).applyMatrix4(f),g.applyMatrix4(u),g.applyMatrix4(h).normalize();let S=v*(.86+.24*s());e1(e,t,n,i,r,v,S,.2+c*.18,d,g,w,E)};for(let p=0;p<o;p++){let y=p/(o-1),v=.4+.44*Math.pow(y,.92)+(s()-.5)*.035,b=a*(.34+.66*(1-y))*(.86+.22*(1-y)),A=p*2.39996+s()*.5,w=b*(.84+.34*s()),E=.02+.2*s()+.12*(y-.42),S=(s()<.5?-1:1)*(.42+.46*s()),_=p%3===0?rl[1]:rl[0],M=.52+.46*y+(s()-.5)*.16;x(v,A,w,E,S,_,M)}let m=Math.max(3,Math.round(o*.22));for(let p=0;p<m;p++){let y=p*2.1+.4+s()*.5,v=a*(.34+.16*s());x(.8+.09*s(),y,v,-.52-.2*s(),(s()-.5)*.5,p%2?rl[1]:rl[0],1.02+.12*s())}}function lm(s,e,t,n,i,r,o,a,c){let l=i.length-1;for(let h=0;h<=l;h++){let u=i[h],f=r[h],d=Math.sin(u*3.3)*a,g=Math.cos(u*2.4)*c;for(let x=0;x<=o;x++){let m=x/o*Math.PI*2,p=Math.cos(m),y=Math.sin(m),v=h===0?1+.22*Math.sin(m*5+.7):1;s.push(p*f*v+d,u,y*f*v+g),e.push(p,.12,y),t.push(x/o*2.2,u*3.8)}}for(let h=0;h<l;h++)for(let u=0;u<o;u++){let f=h*(o+1)+u,d=f+o+1;n.push(f,d,f+1,f+1,d,d+1)}}function hm(s=21){let e=hn(s),t=[],n=[],i=[],r=[],o=[],a=[],c=[],l=[],h=[];cm(e,t,n,i,r,o,20,.43,0),lm(a,c,l,h,[0,.09,.2,.31,.42,.52,.6],[.074,.06,.051,.044,.037,.031,.024],8,.032,.02);let u=new He;u.setAttribute("position",new ye(t,3)),u.setAttribute("normal",new ye(n,3)),u.setAttribute("uv",new ye(i,2)),u.setAttribute("aShade",new ye(r,1)),u.setIndex(o),u.computeBoundingSphere();let f=new He;return f.setAttribute("position",new ye(a,3)),f.setAttribute("normal",new ye(c,3)),f.setAttribute("uv",new ye(l,2)),f.setIndex(h),f.normalizeNormals(),f.computeBoundingSphere(),{foliage:u,trunk:f}}function um(s=23){let e=hn(s),t=[],n=[],i=[],r=[],o=[],a=[],c=[],l=[],h=[];cm(e,t,n,i,r,o,11,.46,1),lm(a,c,l,h,[0,.2,.42,.56],[.07,.05,.038,.028],5,.03,.02);let u=new He;u.setAttribute("position",new ye(t,3)),u.setAttribute("normal",new ye(n,3)),u.setAttribute("uv",new ye(i,2)),u.setAttribute("aShade",new ye(r,1)),u.setIndex(o),u.computeBoundingSphere();let f=new He;return f.setAttribute("position",new ye(a,3)),f.setAttribute("normal",new ye(c,3)),f.setAttribute("uv",new ye(l,2)),f.setIndex(h),f.normalizeNormals(),f.computeBoundingSphere(),{foliage:u,trunk:f}}function fm(s=27){let e=hn(s),t=[],n=[],i=[],r=[],o=[],a=10,c=5;for(let h=0;h<c;h++){let u=h/(c-1),f=.43+.5*u,d=.5*Math.pow(1-.82*u,.62),g=f-.055,x=f+.085,m=t.length/3;for(let y=0;y<=a;y++){let v=(h*.57+y/a)*Math.PI*2,b=Math.cos(v),A=Math.sin(v),w=d*(.82+.3*e()),E=w*.72;t.push(b*w,g-.025*e(),A*w),n.push(b*.86,-.32,A*.86),i.push(y/a*1.4+h*.31,.2+u*.5);let S=.56+.34*u+(e()-.5)*.14;r.push(.62*S,.42*S,.5*S),t.push(b*E,x+.022*e(),A*E),n.push(b*.46,.88,A*.46),i.push(y/a*1+h*.31,.5+u*.5),r.push(.97*S,.82*S,.89*S)}for(let y=0;y<a;y++){let v=m+y*2,b=v+1,A=v+2,w=v+3;o.push(v,A,b,b,A,w)}let p=t.length/3;t.push(0,f+.135,0),n.push(0,1,0),i.push(.5,.8+u*.2),r.push(.92,.74,.82);for(let y=0;y<a;y++)o.push(m+y*2+1,m+(y+1)*2+1,p)}for(let h=0;h<=a;h++){let u=h/a*Math.PI*2,f=Math.cos(u),d=Math.sin(u);t.push(f*.3,.46,d*.3),n.push(f*.2,-1,d*.2),i.push(h/a,.1),r.push(.3,.17,.22)}{let h=t.length/3-(a+1),u=h;t.push(0,.415,0),n.push(0,-1,0),i.push(.5,.1),r.push(.26,.14,.19);for(let f=0;f<a;f++)o.push(u+a+1,h+f+1,h+f)}let l=new He;return l.setAttribute("position",new ye(t,3)),l.setAttribute("normal",new ye(n,3)),l.setAttribute("uv",new ye(i,2)),l.setAttribute("color",new ye(r,3)),l.setIndex(o),l.normalizeNormals(),l.computeBoundingSphere(),l}function dm(){let s=[],e=[],t=[],n=[],i=[],r=[new L,new L,new L,new L],o=new ve,a=new ve,c=new ve,l=new L(.1,.92,.35).normalize(),h=[[.2,.55,.95,.16,ol],[.2+Math.PI/2,.55,.9,.14,zu],[-.7,.42,.78,.1,ol]];for(let[f,d,g,x,m]of h){r[0].set(-d,0,0),r[1].set(d,0,0),r[2].set(d*.9,g,.05),r[3].set(-d*.9,g,.05),c.makeTranslation(0,0,0),a.makeRotationY(f),o.copy(c).multiply(a);let p=new ve().makeRotationZ(x*(f>.5?-1:1));o.multiply(p),la(s,e,t,n,i,r,o,l,m,.95)}let u=new He;return u.setAttribute("position",new ye(s,3)),u.setAttribute("normal",new ye(e,3)),u.setAttribute("uv",new ye(t,2)),u.setAttribute("aShade",new ye(n,1)),u.setIndex(i),u.computeBoundingSphere(),u}var ci=4.3,Gt=4.5,tt=32,ha=8*tt;var ro=48,_i=64,ai=2,io=54,Nn=128,gn=8,so=384,Zs=(s,e)=>(s+4096)*16384+(e+4096),Mm=s=>Math.floor(s/16384)-4096,bm=s=>s%16384-4096,t1=(s,e)=>-Zs(s,e)-1,pm=s=>Mm(-(s+1)),mm=s=>bm(-(s+1)),gm=(s,e,t)=>{let n=0;for(let i=0;i<4;i++){let r=s*2+(i&1),o=e*2+(i>>1);t.has(Zs(r,o))&&(n|=1<<i)}return n};function xm(s,e,t,n,i){let r=n<s?s-n:n>s+t?n-s-t:0,o=i<e?e-i:i>e+t?i-e-t:0;return r*r+o*o}function Mi(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,o=i*i*(3-2*i),a=r*r*(3-2*r),c=Vi(t,n),l=Vi(t+1,n),h=Vi(t,n+1),u=Vi(t+1,n+1);return c+(l-c)*o+(h-c)*a+(c-l-h+u)*o*a}async function wm(s){let e=new Es(s),t=i=>new Promise((r,o)=>e.load(i,r,void 0,o)),n={rockSets:[],fern:null,grass:null};for(let[i,r]of[["rock_moss_set_01.glb","set01"],["rock_moss_set_02.glb","set02"],["rock_face_01.glb","face"]]){let o=await t(tu+i),a=Ou(o.scene),c=[],l=null;for(let h of a.meshes){l=h.mat;let u=h.geo;Bu(u),c.push(u)}l&&Xp(l),n.rockSets.push({kind:r,mat:l,variants:c})}for(let[i,r]of[["fern_02.glb","fern"],["grass_medium_01.glb","grass"]]){let o=await t(tu+i),a=Ou(o.scene),c=[],l=null;for(let h of a.meshes){l=h.mat;let u=h.geo;u.computeBoundingBox();let f=new L;u.boundingBox.getSize(f),!(Math.max(f.x,f.y,f.z)<.006)&&(Bu(u),c.push(u))}l&&(l.side=at,l.envMapIntensity=.55,l.color.multiplyScalar(.8),l.map&&(l.map.anisotropy=8)),n[r]={mat:l,variants:c}}return n}function Hu(s,e,t,n,i,r,o=192){let a=[],c=[],l=[],h=new de(n),u=new de(i),f=[0,.36,.72,1];for(let p=0;p<=o;p++){let y=p%o,v=y/o*Math.PI*2,b=.52+.3*Math.sin(v*2+r*1.3)+.22*Math.sin(v*5+r*.71)+.34*(Mi(Math.cos(v)*2.6+r*3.1+10,Math.sin(v)*2.6+r*1.7+5)-.5)+.1*(Mi(v*9+r,r*2.3)-.5);b=Be(b,.14,1.34);let A=(Mi(y*1.37+r*7,3.7)-.5)*.045+(Mi(y*3.9+r*2,8.3)-.5)*.055,w=e+t*b+A*s*.15,E=Math.sin(v)*s,S=Math.cos(v)*s;for(let _=0;_<f.length;_++){let M=f[_],P=_===0?-170:w*M;a.push(E,P,S);let F;_===0?F=h.clone().lerp(u,.12):_===1?F=h.clone().lerp(u,.52):_===2?F=u.clone():F=u.clone().lerp(h,.3);let U=.88+.22*Mi(y*2.3+r,M*9+1);F.multiplyScalar(U),c.push(F.r,F.g,F.b)}}let d=f.length;for(let p=0;p<o;p++)for(let y=0;y<d-1;y++){let v=p*d+y,b=v+1,A=v+d,w=A+1;l.push(v,b,A,b,w,A)}let g=new He;g.setAttribute("position",new ye(a,3)),g.setAttribute("color",new ye(c,3)),g.setIndex(l);let x=new Nt({vertexColors:!0,fog:!1,side:at,depthWrite:!0}),m=new Ae(g,x);return m.frustumCulled=!1,m.renderOrder=-4,m}function n1(s){return new ct({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,side:at,uniforms:{uMap:{value:s},uHaze:{value:new de(13821684)}},vertexShader:`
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
    `})}var vm=new si(1,1,1),i1=[0,1,2].map(s=>{let e=hn(9001+s*77),t=new Pc(1,0),n=t.attributes.position,i=new Map;for(let r=0;r<n.count;r++){let o=`${n.getX(r).toFixed(2)},${n.getY(r).toFixed(2)},${n.getZ(r).toFixed(2)}`,a=i.get(o);a||(a=[.78+e()*.42,.62+e()*.42,.78+e()*.42],i.set(o,a)),n.setXYZ(r,n.getX(r)*a[0],n.getY(r)*a[1],n.getZ(r)*a[2])}return t.computeVertexNormals(),t}),ym=new zi(.5,.5,1,7,1,!1),s1=new zi(.36,.5,1,6,1,!1),r1=new zi(.44,.5,1,7,1,!1),_m=new zi(.5,.5,1,16,1,!1),js=34;function o1(s,e,t){let n=t*js+11+(Vi(e&65535,t*7+3)-.5)*5,i=s.frameAt(n,{}),r=-s.valleySide(n)||1,o=r*(6.35+Vi(e&65535,t*13+1)*.9),a=i.x+i.rx*o,c=i.z+i.rz*o,l=s.terrainAt(a,c,{});return l.near&&l.dist<6||Math.abs(l.y-i.y)>4.2?null:{s:n,x:a,z:c,y:l.y,f:i,side:r,h:8.1+Vi(e&65535,t*5+9)*1.2}}var a1=new L;function al(s,e,t,n,i,r){let o=e.attributes.position,a=e.attributes.normal,c=new Je().getNormalMatrix(t),l=s.pos.length/3,h=new L;for(let u=0;u<o.count;u++)h.fromBufferAttribute(o,u).applyMatrix4(t),s.pos.push(h.x,h.y,h.z),h.fromBufferAttribute(a,u).applyMatrix3(c).normalize(),s.nor.push(h.x,h.y,h.z),s.col.push(n,i,r);if(e.index){let u=e.index.array;for(let f=0;f<u.length;f++)s.idx.push(l+u[f])}else for(let u=0;u<o.count;u++)s.idx.push(l+u)}var Vn=[{u0:0,u1:.5,v0:.75,v1:1},{u0:.5,u1:1,v0:.75,v1:1},{u0:.5,u1:1,v0:.5,v1:.75},{u0:0,u1:.5,v0:.25,v1:.5},{u0:.5,u1:1,v0:.25,v1:.5},{u0:.5,u1:1,v0:0,v1:.25}];function c1(s,e,t,n,i,r,o,a,c){let l=s.length/3,h=new L,u=[[-r*.5,0,0],[r*.5,0,0],[r*.5,o,0],[-r*.5,o,0]];for(let f=0;f<4;f++)h.set(u[f][0]+(f>=2?r*.06:0),u[f][1],u[f][2]).applyMatrix4(i),s.push(h.x,h.y,h.z),e.push(c.x,c.y,c.z);t.push(a.u0,a.v0,a.u1,a.v0,a.u1,a.v1,a.u0,a.v1),n.push(l,l+1,l+2,l,l+2,l+3)}function l1(s,e){return s.y+.012-Math.abs(e)*.006+(1-Math.min(1,Math.abs(e)/ci))*.035}function Sm(s,e){let t=new gi(s).load(vi+"fuji.webp");t.colorSpace=dt,t.wrapS=t.wrapT=dn,t.anisotropy=4;let n={roadMat:Dp(s),terrainMat:Np(s),gravelMat:Up(),metalMat:Fp(s),foliageMat:Bp(s),barkMat:Op(s),farMat:Vp(s),blossomMat:zp(s),sakuraBarkMat:Hp(s),farBlossomMat:kp(),tuftMat:Gp(s),propsMat:Wp(),fujiTex:t,near:rm(7),mid:om(9),far:am(11),shrub:dm(),sakuraNear:hm(21),sakuraMid:um(23),sakuraFar:fm(27)};return n.metalDS=n.metalMat.clone(),n.metalDS.side=at,n.metalDS.envMap=n.metalMat.envMap,n.reflMat=new it({color:14278112,roughness:.35,metalness:.2,emissive:2237478}),n.near.foliage.userData.owned=!1,n.near.trunk.userData.owned=!1,n.mid.foliage.userData.owned=!1,n.far.userData.owned=!1,n.shrub.userData.owned=!1,n.sakuraNear.foliage.userData.owned=!1,n.sakuraNear.trunk.userData.owned=!1,n.sakuraMid.foliage.userData.owned=!1,n.sakuraMid.trunk.userData.owned=!1,n.sakuraFar.userData.owned=!1,n._baseGravel=n.gravelMat.color.clone(),n._baseFoliage=n.foliageMat.color.clone(),n._baseFar=n.farMat.color.clone(),n._baseBark=n.barkMat.color.clone(),n._baseBlossom=n.blossomMat.color.clone(),n}var cl=class{constructor(e,t,n){this.scene=e,this.kit=t,this.assets=n,this.mode="pine",this.group=new wt,this.group.name="world",e.add(this.group),this.chunks=new Map,this.queue=[],this.roadMeshes=new Set,this._reflectionRoadVisibility=null,this.seed=0,this.road=null,this._rf={},this._rf2={},this._m=new ve,this._q=new An,this._v=new L,this._s=new L,this._e=new Vs,this.lodNearS=50,this.quality={treeChance:1,fernChance:1},this.buildCount=0,this.buildMs=0,this._tileMs=0,this._initTerrain(),this.ridges=new wt,this.ridges.name="ridges",e.add(this.ridges);let i=Hu(520,44,58,7440010,2900291,3,224),r=Hu(820,88,98,8492439,4018773,7,192),o=Hu(1160,152,150,9676198,5663342,13,160);this.ridgeMats=[i.material,r.material,o.material],this.ridges.add(i,r,o);let a=new Ae(new Cc(1500,40),new Nt({color:6453114,fog:!1,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=-150,a.renderOrder=-5,this.ridges.add(a),this.floor=a,this.fuji=new Ae(new jt(1780,800),n1(t.fujiTex)),this.fuji.position.set(180,262,1230),this.fuji.frustumCulled=!1,this.fuji.renderOrder=-6,this.fuji.visible=!1,this.fuji.name="fujiVista",this.ridges.add(this.fuji),this._applyBackdrop("pine")}updateBackdrop(e){this.ridges&&this.ridges.position.set(e.position.x,e.position.y-12,e.position.z)}_applyBackdrop(e){let t=ri[e]||ri.pine,n=this.kit,i=t.ridgeTint||[1,1,1];for(let c of this.ridgeMats)c.color.setRGB(i[0],i[1],i[2]);this.ridges.scale.set(1,t.ridgeScale??1,1),this.floor.material.color.set(t.floor??6453114),this.fuji&&(this.fuji.visible=!!t.fuji,this.fuji.material.uniforms.uHaze.value.set(t.fog));let r=t.terrainTint||[1,1,1],o=t.bright||0;n.gravelMat.color.copy(n._baseGravel).multiply(new de(r[0],r[1],r[2])).multiplyScalar(1+.42*o);let a=1+.2*o;n.foliageMat.color.copy(n._baseFoliage).multiplyScalar(a),n.farMat.color.copy(n._baseFar).multiplyScalar(a),n.barkMat.color.copy(n._baseBark).multiplyScalar(1+.25*o),n.blossomMat.color.copy(n._baseBlossom)}setMode(e,t=ro){if(!ri[e])return;let n=this.mode!==e;if(this.mode=e,this._applyBackdrop(e),!n||!this.road)return;for(let r of this.chunks.values())this._disposeChunk(r);this.chunks.clear(),this.queue.length=0;let i=Math.floor(t/tt);for(let r=Math.max(0,i-2);r<=i+Math.ceil(ha/tt)+1;r++)this._buildChunk(r);this.updateLOD(t,!0)}setSeed(e,t=ro){this.seed=e>>>0,this.road=new sl(this.seed),this.road.ensure(ha+t+420);for(let o of this.chunks.values())this._disposeChunk(o);this.chunks.clear(),this.queue.length=0,this._clearTerrain(),this._tileMs=0;let n=Math.floor(t/tt),i=Math.max(0,n-2),r=n+Math.ceil(ha/tt)+1;for(let o=i;o<=r;o++)this._buildChunk(o);this._syncTiles(Math.max(0,i*tt-16),(r+1)*tt+16,!1),this._terrainRange=[Math.floor((t-82)/tt),Math.floor((t+ha)/tt)+1],this.updateLOD(t,!0)}update(e,t){if(!this.road)return;let n=!1,i=Math.floor((e+ha)/tt)+1;for(let a=Math.max(0,Math.floor(e/tt));a<=i;a++)!this.chunks.has(a)&&!this.queue.includes(a)&&this.queue.push(a);if(this.queue.length){let a=this.queue.shift();this.chunks.has(a)||(this._buildChunk(a),n=!0)}let r=Math.floor((e-82)/tt);for(let[a,c]of this.chunks)(a<r||a>i+2)&&(this._disposeChunk(c),this.chunks.delete(a),n=!0);let o=this._terrainRange;(n||!o||o[0]!==r||o[1]!==i)&&(this._terrainRange=[r,i],this.road.ensure((i+3)*tt+240),this._syncTiles(Math.max(0,r*tt-16),(i+2)*tt+16,!1));for(let a=0;a<2&&this._pumpTile();a++);this.updateLOD(e,!1)}updateLOD(e){for(let[t,n]of this.chunks){let i=n.c1>e-22&&n.c0<e+52,r=n.c1>e-60&&n.c0<e+136,o=n.c1>e-26&&n.c0<e+38;if(n.lods)for(let a of n.lods){for(let c of a.near)c.im.visible=i,c.cast&&(c.im.castShadow=o);for(let c of a.mid)c.im.visible=!i&&r;for(let c of a.far)c.im.visible=!i&&!r}for(let a of n.nearOnly)a.visible=i;n.nearFlag=i,n.midFlag=r}}_applyAuxLods(e){for(let[,t]of this.chunks){for(let n of t.nearOnly)n.visible=e?!1:!!t.nearFlag;if(t.lods)for(let n of t.lods){for(let i of n.near)i.im.visible=e?!1:!!t.nearFlag;for(let i of n.mid)i.im.visible=(e||!t.nearFlag)&&!!t.midFlag;for(let i of n.far)i.im.visible=(e||!t.nearFlag)&&!t.midFlag}}}_initTerrain(){this.terrainGroup=new wt,this.terrainGroup.name="terrainTiles",this.group.add(this.terrainGroup),this.tiles=new Map,this._farQueue=[],this._terrainRange=null}_disposeTile(e){let t=this.tiles.get(e);t&&(this.terrainGroup.remove(t.mesh),t.mesh.geometry.dispose(),this.tiles.delete(e))}_clearTerrain(){for(let e of[...this.tiles.keys()])this._disposeTile(e);this._farQueue.length=0}_snapFor(e,t,n){return{l:!n.has(Zs(e-1,t)),r:!n.has(Zs(e+1,t)),b:!n.has(Zs(e,t-1)),t:!n.has(Zs(e,t+1))}}_buildNearTile(e,t,n){let i=performance.now(),r=this.road,o={},a=_i/ai,c=a+3,l=e*_i,h=t*_i,u=new Float32Array(c*c),f=new Float32Array(c*c),d=new Float32Array(c*c),g=new Float32Array(c*c);for(let w=0;w<c;w++){let E=h+(w-1)*ai;for(let S=0;S<c;S++){let _=l+(S-1)*ai,M=r.terrainAt(_,E,o),P=w*c+S;if(u[P]=M.y,M.near){g[P]=M.dy>=0?M.dist:-M.dist;let F=M.dist-5.2;F>0&&(M.dy>0?f[P]=(1-oi(.6,4.6,F))*.4:d[P]=oi(.4,2.6,-M.dy)*(1-oi(.8,7.5,F))*.5)}else g[P]=1e3}}if(n.b||n.t){let w=n.b?1:a+1,E=h+(w-1)*ai;for(let S=1;S<=a+1;S++){let _=l+(S-1)*ai,M=Math.floor(_/gn)*gn,P=(_-M)/gn;P>1e-9&&P<1-1e-9&&(u[w*c+S]=r.naturalHeight(M,E)*(1-P)+r.naturalHeight(M+gn,E)*P)}}if(n.l||n.r){let w=n.l?1:a+1,E=l+(w-1)*ai;for(let S=1;S<=a+1;S++){let _=h+(S-1)*ai,M=Math.floor(_/gn)*gn,P=(_-M)/gn;P>1e-9&&P<1-1e-9&&(u[S*c+w]=r.naturalHeight(E,M)*(1-P)+r.naturalHeight(E,M+gn)*P)}}let x=new Float32Array(c*c*3),m=new Float32Array(c*c*2),p=new Float32Array(c*c*3);for(let w=0;w<c;w++){let E=h+(w-1)*ai;for(let S=0;S<c;S++){let _=l+(S-1)*ai,M=w*c+S;x[M*3]=_,x[M*3+1]=u[M],x[M*3+2]=E,m[M*2]=_*.3,m[M*2+1]=E*.3;let P=w>0?w-1:w,F=w<c-1?w+1:w,U=S>0?S-1:S,T=S<c-1?S+1:S,C=(u[w*c+T]-u[w*c+U])/((T-U)*ai),I=(u[F*c+S]-u[P*c+S])/((F-P)*ai),B=Math.hypot(C,I),z=Be((B-.85)/1.2,0,1)*.34+oi(.62,.9,Mi(_*.075+31,E*.075+7))*.44,O=w<1?1:w>a+1?a+1:w,W=S<1?1:S>a+1?a+1:S,Y=O*c+W;p[M*3]=Be(z+f[Y],0,1),p[M*3+1]=d[Y],p[M*3+2]=g[Y]}}let y=new Uint16Array(a*a*6),v=0;for(let w=1;w<=a;w++)for(let E=1;E<=a;E++){let S=w*c+E,_=S+1,M=S+c,P=M+1;y[v++]=S,y[v++]=M,y[v++]=_,y[v++]=_,y[v++]=M,y[v++]=P}let b=new He;b.setAttribute("position",new Le(x,3)),b.setAttribute("uv",new Le(m,2)),b.setAttribute("aMix",new Le(p,3)),b.setIndex(new Le(y,1)),b.computeVertexNormals(),b.computeBoundingSphere();let A=new Ae(b,this.kit.terrainMat);return A.receiveShadow=!0,A.matrixAutoUpdate=!1,A.name="terrain",this.terrainGroup.add(A),this._tileMs+=performance.now()-i,{kind:"near",tx:e,tz:t,mesh:A,snap:n}}_buildFarTile(e,t,n=0){let i=performance.now(),r=this.road,o=Nn/gn,a=o+3,c=e*Nn,l=t*Nn,h=new Float32Array(a*a);for(let y=0;y<a;y++){let v=l+(y-1)*gn;for(let b=0;b<a;b++)h[y*a+b]=r.naturalHeight(c+(b-1)*gn,v)}let u=new Float32Array(a*a*3),f=new Float32Array(a*a*2),d=new Float32Array(a*a*3);for(let y=0;y<a;y++){let v=l+(y-1)*gn;for(let b=0;b<a;b++){let A=c+(b-1)*gn,w=y*a+b;u[w*3]=A,u[w*3+1]=h[w],u[w*3+2]=v,f[w*2]=A*.3,f[w*2+1]=v*.3;let E=y>0?y-1:y,S=y<a-1?y+1:y,_=b>0?b-1:b,M=b<a-1?b+1:b,P=(h[y*a+M]-h[y*a+_])/((M-_)*gn),F=(h[S*a+b]-h[E*a+b])/((S-E)*gn),U=Math.hypot(P,F),T=Be((U-.8)/1.2,0,1)*.42+oi(.6,.9,Mi(A*.075+31,v*.075+7))*.5;d[w*3]=Be(T,0,1),d[w*3+1]=0,d[w*3+2]=1e3}}let g=n?[]:new Uint16Array(o*o*6),x=0;for(let y=1;y<=o;y++)for(let v=1;v<=o;v++){if(n){let S=(v-.5)*gn,M=((y-.5)*gn>=Nn/2?2:0)+(S>=Nn/2?1:0);if(n&1<<M)continue}let b=y*a+v,A=b+1,w=b+a,E=w+1;n?g.push(b,w,A,A,w,E):(g[x++]=b,g[x++]=w,g[x++]=A,g[x++]=A,g[x++]=w,g[x++]=E)}let m=new He;m.setAttribute("position",new Le(u,3)),m.setAttribute("uv",new Le(f,2)),m.setAttribute("aMix",new Le(d,3)),m.setIndex(new Le(n?new Uint16Array(g):g,1)),m.computeVertexNormals(),m.computeBoundingSphere();let p=new Ae(m,this.kit.terrainMat);return p.receiveShadow=!0,p.matrixAutoUpdate=!1,p.name="terrainFar",this.terrainGroup.add(p),this._tileMs+=performance.now()-i,{kind:"far",tx:e,tz:t,mesh:p,mask:n}}_syncTiles(e,t,n){let i=this.road,r=new Set,o=new Set,a={};for(let d=e;d<=t+.01;d+=3){i.frameAt(d,a);let g=Math.floor((a.x-so)/Nn),x=Math.floor((a.x+so)/Nn),m=Math.floor((a.z-so)/Nn),p=Math.floor((a.z+so)/Nn);for(let y=m;y<=p;y++)for(let v=g;v<=x;v++){let b=t1(v,y);o.has(b)||xm(v*Nn,y*Nn,Nn,a.x,a.z)<=so*so&&o.add(b)}g=Math.floor((a.x-io)/_i),x=Math.floor((a.x+io)/_i),m=Math.floor((a.z-io)/_i),p=Math.floor((a.z+io)/_i);for(let y=m;y<=p;y++)for(let v=g;v<=x;v++){let b=Zs(v,y);r.has(b)||xm(v*_i,y*_i,_i,a.x,a.z)<=io*io&&r.add(b)}}this._nearKeys=r;for(let[d,g]of[...this.tiles])if(g.kind==="near"){if(!r.has(d)){this._disposeTile(d);continue}let x=this._snapFor(g.tx,g.tz,r);(x.l!==g.snap.l||x.r!==g.snap.r||x.b!==g.snap.b||x.t!==g.snap.t)&&this._disposeTile(d)}else(!o.has(d)||g.mask!==gm(g.tx,g.tz,r))&&this._disposeTile(d);for(let d of r){if(this.tiles.has(d))continue;let g=Mm(d),x=bm(d);this.tiles.set(d,this._buildNearTile(g,x,this._snapFor(g,x,r)))}let c=this._farQueue;c.length=0;let l=(e+t)*.5;i.frameAt(l,a);for(let d of o)this.tiles.has(d)||c.push(d);let h=a.x,u=a.z,f=d=>{let g=(pm(d)+.5)*Nn-h,x=(mm(d)+.5)*Nn-u;return g*g+x*x};if(c.sort((d,g)=>f(g)-f(d)),n)for(;this._pumpTile(););}_farMaskNow(e,t){return gm(e,t,this._nearKeys||new Set)}_pumpTile(){let e=this._farQueue;for(;e.length;){let t=e.pop();if(this.tiles.has(t))continue;let n=pm(t),i=mm(t);return this.tiles.set(t,this._buildFarTile(n,i,this._farMaskNow(n,i))),!0}return!1}_disposeChunk(e){this.group.remove(e.group),e.group.traverse(t=>{t.name==="road"&&this.roadMeshes.delete(t),t.isInstancedMesh&&t.dispose(),t.isMesh&&t.geometry&&t.geometry.userData&&t.geometry.userData.owned!==!1&&!t.geometry.userData.shared&&t.geometry.dispose()})}setReflectionPass(e){if(this._applyAuxLods(e),e){this._reflectionRoadVisibility||(this._reflectionRoadVisibility=new Map);for(let t of this.roadMeshes)this._reflectionRoadVisibility.has(t)||this._reflectionRoadVisibility.set(t,t.visible),t.visible=!1;this.auxRefl=!0;return}if(this._reflectionRoadVisibility){for(let[t,n]of this._reflectionRoadVisibility)this.roadMeshes.has(t)&&(t.visible=n);this._reflectionRoadVisibility.clear()}this.auxRefl=!1}setProbePass(e){this._applyAuxLods(e)}_addTreeSet(e,t,n){let i=t.length;if(!i)return null;let r=this._m,o=this._q,a=this._e,c=this._v,l=this._s,h=(x,m,p)=>{let y=new gs(x,m,i);return y.castShadow=!!p,y.receiveShadow=!1,y},u=(n.near||[]).map(x=>({im:h(x.geo,x.mat,n.castShadow&&x.cast!==!1),cast:!!(n.castShadow&&x.cast!==!1)})),f=(n.mid||[]).map(x=>({im:h(x.geo,x.mat,!1)})),d=n.far?[{im:h(n.far.geo,n.far.mat,!1)}]:[],g=[...u,...f,...d];for(let x=0;x<i;x++){let m=t[x];o.setFromEuler(a.set(m.tx,m.rot,m.tz,"YXZ")),c.set(m.x,m.y,m.z),l.set(m.h*m.w,m.h,m.h*m.w),r.compose(c,o,l);for(let p of g)p.im.setMatrixAt(x,r)}for(let x of g)x.im.instanceMatrix.needsUpdate=!0,x.im.computeBoundingSphere?.(),x.im.visible=!1,e.add(x.im);return{near:u,mid:f,far:d}}_buildChunk(e){let t=performance.now(),n=t,i=this.timing||(this.timing={}),r=E=>{let S=performance.now();i[E]=(i[E]||0)+(S-n),n=S},o=this.road,a=this.kit,c=e*tt,l=c+tt,h=new wt;h.name="chunk"+e;let u=[],f=[],d=hn((this.seed^2654435769)+Math.imul(e+1,2246822507)>>>0);o.ensure(l+240);let g=this.mode,x=g==="sakura",m=g==="fuji",p={},y={x:0,y:0,z:0,dist:0,dy:0,near:!1},v=(E,S)=>{let _=S.x+S.rx*E,M=S.z+S.rz*E,P=o.terrainAt(_,M,p);return y.x=_,y.z=M,y.y=P.y,y.dist=P.near?P.dist:1e9,y.dy=P.dy,y.near=P.near,y},b=E=>-o.valleySide(E),A={},w=(E,S)=>{let M=o.terrainAt(E+.9,S,A).y-o.terrainAt(E-.9,S,A).y,P=o.terrainAt(E,S+.9,A).y-o.terrainAt(E,S-.9,A).y;return Math.hypot(M,P)/(2*.9)};{let S=Math.ceil(tt/1.6),_=[-ci,-ci*.74,-ci*.38,0,ci*.38,ci*.74,ci],M=_.length,P=S+1,F=new Float32Array(P*M*3),U=new Float32Array(P*M*2),T=new Float32Array(P*M*2),C=[],I={};for(let O=0;O<P;O++){let W=c+O/S*tt;o.frameAt(W,I);for(let Y=0;Y<M;Y++){let X=_[Y],H=O*M+Y;F[H*3]=I.x+I.rx*X,F[H*3+1]=I.y+.012-Math.abs(X)*.006,F[H*3+2]=I.z+I.rz*X,F[H*3+1]+=(1-Math.abs(X)/ci)*.035,U[H*2]=X/4.6+.5,U[H*2+1]=W/4.6,T[H*2]=X,T[H*2+1]=W}}for(let O=0;O<S;O++)for(let W=0;W<M-1;W++){let Y=O*M+W,X=Y+1,H=Y+M,q=H+1;C.push(Y,X,H,X,q,H)}let B=new He;B.setAttribute("position",new Le(F,3)),B.setAttribute("uv",new Le(U,2)),B.setAttribute("aRoad",new Le(T,2)),B.setIndex(C),B.computeVertexNormals();let z=new Ae(B,a.roadMat);z.receiveShadow=!0,z.name="road",h.add(z),this.roadMeshes.add(z)}r("road");{let S=Math.ceil(tt/1.6),_=S+3,M={};for(let P of[-1,1]){let F=[],U=[],T=[];for(let B=0;B<_;B++){let z=c+(B-1)*1.6;o.frameAt(z,M);let O=(Mi(z*.37+P*7.1,3.3)-.5)*.3,W=(Mi(z*.23+P*2.9,8.7)-.5)*.5,Y=[ci-.02,ci+.15,5.02+O,5.66+W+O*.6],X=[0,.17,.42,.86];for(let H=0;H<4;H++){let q=P*Y[H],Z,te,Q;if(H===0)Z=M.x+M.rx*q,Q=M.z+M.rz*q,te=M.y+.012-Math.abs(q)*.006-.002;else if(H===1)Z=M.x+M.rx*q,Q=M.z+M.rz*q,te=M.y-.028+(Mi(z*1.1,P*4.4)-.5)*.02;else{let he=v(q,M);Z=he.x,Q=he.z,te=Math.max(he.y+.045,M.y-.15)}F.push(Z,te,Q),U.push(X[H]*1.25,z*.95)}}for(let B=0;B<_-1;B++)for(let z=0;z<3;z++){let O=B*4+z,W=O+1,Y=O+4,X=Y+1;P>0?T.push(O,Y,W,W,Y,X):T.push(O,W,Y,W,X,Y)}let C=new He;C.setAttribute("position",new ye(F,3)),C.setAttribute("uv",new ye(U,2)),C.setIndex(T),C.computeVertexNormals();let I=new Ae(C,a.gravelMat);I.receiveShadow=!0,I.name="shoulder",h.add(I)}}r("shoulder");{let S=[[0,0],[.08,.05],[.22,.082],[.36,.058],[.5,.014],[.64,.058],[.78,.082],[.92,.05],[1,0]],_=1,M=4,P=Math.ceil(tt/_),F=-M-2,U=P+M+2,T=U-F+1,C=ie=>ie-F,I=new Array(T),B=new Int8Array(T),z=new Int8Array(T),O=new Int16Array(T),W=new Int16Array(T);for(let ie=0;ie<T;ie++){let ce=c+(F+ie)*_;I[ie]=ce,B[ie]=o.valleySide(ce)>0?1:-1}let Y=S.length,X=[],H=[],q=[],Z=[],te=[],Q={},he=(ie,ce,Te)=>{o.frameAt(ce,Q);for(let k=0;k<Y;k++){let be=S[k][0],se=S[k][1]*(Te?.5:1),we=ie*(4.27-se),ue=Te?.045+be*.07:.4+be*.33;X.push(Q.x+Q.rx*we,Q.y+ue,Q.z+Q.rz*we),H.push(ce*.4,be*(Te?.22:1))}};for(let ie of[-1,1]){let ce=-1e9;for(let k=0;k<T;k++)B[k]===ie&&(ce=k),O[k]=ce;ce=1e9;for(let k=T-1;k>=0;k--)B[k]===ie&&(ce=k),W[k]=ce;for(let k=0;k<T;k++)z[k]=k-O[k]<=M||W[k]-k<=M?1:0;let Te=0;for(;Te<T;){if(!z[Te]){Te++;continue}let k=Te;for(;k+1<T&&z[k+1];)k++;let be=Math.max(Te,C(-1)),se=Math.min(k,C(P+1));if(se-be>=1){let we=X.length/3,ue=[],Ve=Te>=C(2),Oe=k<=C(P-2);Ve&&ue.push([I[be]-_,!0]);for(let K=be;K<=se;K++)ue.push([I[K],!1]);Oe&&ue.push([I[se]+_,!0]);for(let K=0;K<ue.length;K++)he(ie,ue[K][0],ue[K][1]);for(let K=0;K<ue.length-1;K++)for(let oe=0;oe<Y-1;oe++){let ne=we+K*Y+oe,re=ne+1,Re=ne+Y,ge=Re+1;ie<0?q.push(ne,re,Re,re,ge,Re):q.push(ne,Re,re,re,Re,ge)}let N=I[be],R=I[se];for(let K=N+.35;K<=R-.05;K+=4)o.frameAt(K,Q),Z.push(Q.x+Q.rx*ie*(4.27+.075),Q.y+.27,Q.z+Q.rz*ie*(4.27+.075),Q.h);for(let K=N+1.2;K<=R-.4;K+=16)o.frameAt(K,Q),te.push(Q.x+Q.rx*ie*(4.27-.085),Q.y+.62,Q.z+Q.rz*ie*(4.27-.085),Q.h)}Te=k+1}}if(X.length){let ie=new He;ie.setAttribute("position",new ye(X,3)),ie.setAttribute("uv",new ye(H,2)),ie.setIndex(q),ie.computeVertexNormals();let ce=new Ae(ie,a.metalDS);ce.castShadow=!0,ce.receiveShadow=!0,ce.name="guardrail",h.add(ce);let Te=new si(.085,.86,.15),k=new gs(Te,a.metalMat,Z.length),be=this._m;for(let ue=0;ue<Z.length;ue++){let Ve=Z[ue];this._q.setFromEuler(this._e.set(0,Ve[3],0)),be.compose(this._v.set(Ve[0],Ve[1],Ve[2]),this._q,this._s.set(1,1,1)),k.setMatrixAt(ue,be)}k.instanceMatrix.needsUpdate=!0,k.castShadow=!0,k.receiveShadow=!0,k.computeBoundingSphere?.(),k.name="railPosts",h.add(k);let se=new si(.06,.09,.03),we=new gs(se,a.reflMat,te.length);for(let ue=0;ue<te.length;ue++){let Ve=te[ue];this._q.setFromEuler(this._e.set(0,Ve[3],0)),be.compose(this._v.set(Ve[0],Ve[1],Ve[2]),this._q,this._s.set(1,1,1)),we.setMatrixAt(ue,be)}we.instanceMatrix.needsUpdate=!0,we.computeBoundingSphere?.(),h.add(we)}}r("rail");{let E={pos:[],nor:[],col:[],idx:[]},S={},_=new ve,M=new ve,P=new ve,F=new L,U=new L(0,1,0),T=new L,C=new L,I=new An,B=new L(1,1,1),z=X=>(F.set(X.rx,0,X.rz),T.set(-Math.sin(X.h),0,-Math.cos(X.h)),_.makeBasis(F,U,T),_),O=(X,H,q,Z,te,Q,he,ie,ce,Te,k,be,se=vm,we=0,ue=0)=>{z(X),C.set(H,q,Z),_.setPosition(C),M.compose(new L(te,Q,he),new An().setFromEuler(new Vs(ue||0,we||0,k||0,"YXZ")),new L(ie,ce,Te)),P.multiplyMatrices(_,M),al(E,se,P,be[0],be[1],be[2])},W=(X,H,q,Z,te,Q,he,ie)=>{let ce=Z-X,Te=te-H,k=Q-q,be=Math.hypot(ce,Te,k);if(be<1e-4)return;F.set(ce/be,Te/be,k/be),T.crossVectors(F,U),T.lengthSq()<1e-8&&T.set(1,0,0),T.normalize();let se=a1.crossVectors(T,F).normalize();_.makeBasis(F,se,T),_.setPosition((X+Z)*.5,(H+te)*.5,(q+Q)*.5),M.makeScale(be,he,he),P.multiplyMatrices(_,M),al(E,vm,P,ie[0],ie[1],ie[2])},Y=-1e9;for(let X=c-3;X<=l+3;X+=1.5){if(o.frameAt(X,S),Math.abs(S.k)<.044||X-Y<5.6)continue;Y=X;let H=S.k>0,Z=(H?1:-1)*5.45,te=v(Z,S),Q=te.x,he=te.z,ie=Math.max(te.y,S.y-.09)+1.16;O(S,Q,ie,he,0,0,0,.98,.52,.05,0,[.78,.78,.74]),O(S,Q,ie,he,-.33,-.55,-.02,.06,1.35,.06,0,[.3,.31,.32]),O(S,Q,ie,he,.33,-.55,-.02,.06,1.35,.06,0,[.3,.31,.32]),O(S,Q,ie,he,0,.245,.028,.96,.035,.012,0,[.06,.06,.06]),O(S,Q,ie,he,0,-.245,.028,.96,.035,.012,0,[.06,.06,.06]);let ce=H?1:-1;for(let Te=0;Te<3;Te++){let k=-.29+Te*.29;O(S,Q,ie,he,k-ce*.045,.072,.034,.25,.062,.014,.86*ce,[1.05,.36,.02]),O(S,Q,ie,he,k-ce*.045,-.072,.034,.25,.062,.014,-.86*ce,[1.05,.36,.02])}}for(let X=0;X<Math.ceil(tt/16);X++){let H=c+6+X*16;o.frameAt(H,S);let q=b(H)*4.86,Z=v(q,S),te=Math.max(Z.y,S.y-.09),Q=Z.x,he=Z.z;O(S,Q,te+.33,he,0,0,0,.075,.86,.075,0,[.8,.81,.78]),O(S,Q,te+.6,he,0,0,.04,.078,.1,.012,0,[1,.3,.02]),O(S,Q,te+.6,he,0,0,0,.08,.03,.082,0,[.1,.1,.1])}for(let X=0;X<4;X++){let H=c+3.2+X*9+(d()-.5)*1.5;o.frameAt(H,S);let q=b(H)*3.94,Z=S.x+S.rx*q,te=S.z+S.rz*q,Q=l1(S,q)+.008;O(S,Z,Q,te,0,0,0,.46,.016,.32,0,[.16,.165,.175]);for(let he=0;he<4;he++)O(S,Z,Q,te,0,.01,-.105+he*.07,.36,.01,.032,0,[.025,.027,.03])}for(let X=0;X<15;X++){let H=c+d()*tt,q=d()<.64?b(H):-b(H),Z=.14+d()*d()*1.15,te=q*(ci+Z*.55);o.frameAt(H,S);let Q=v(te,S),he=Math.max(Q.y,S.y-.1)-.005+(Z<.35?.03:0),ie=.045+d()*d()*.13;this._q.setFromEuler(this._e.set(d()*6.28,d()*6.28,d()*6.28)),this._m.compose(this._v.set(Q.x,he,Q.z),this._q,this._s.set(ie,ie*(.55+d()*.35),ie*(.8+d()*.4)));let ce=.2+d()*.26;al(E,i1[X%3],this._m,ce*1.06,ce,ce*.9)}{let X=[.21,.185,.155],H=[.18,.165,.15],q=[.6,.61,.58],Z=[.032,.036,.044],te=new Map,Q=be=>{if(te.has(be))return te.get(be);let se=o1(o,this.seed,be),we=se?Object.assign(se,{fr:se.f,top:se.y+se.h}):null;return te.set(be,we),we},he=(be,se)=>({x:be.x+be.fr.rx*se,y:be.top-.62,z:be.z+be.fr.rz*se}),ie=Math.ceil((c-14)/js),ce=Math.floor((l+14)/js);for(let be=ie;be<=ce;be++){let se=Q(be),we=se&&se.fr;if(!(!se||se.s<c||se.s>=l)){O(we,se.x,se.y-.3,se.z,0,(se.h+.3)*.5,0,.26,se.h+.3,.26,0,X,s1),O(we,se.x,se.y,se.z,0,se.h-.72,0,2.04,.11,.1,0,H);for(let ue of[-.86,-.3,.3,.86])O(we,se.x,se.y,se.z,ue,se.h-.65,0,.09,.18,.09,0,q,ym)}}let Te=Math.floor((c-js-40)/js),k=Math.ceil((l+40)/js);for(let be=Te;be<k;be++){let se=(be+.5)*js+11;if(se<c||se>=l)continue;let we=Q(be),ue=Q(be+1);if(!(!we||!ue))for(let Ve=0;Ve<4;Ve++){let Oe=[-.86,-.3,.3,.86][Ve],N=he(we,Oe),R=he(ue,Oe),K=.5+Vi(be*11+7+Ve*3,Ve*13+2)*.4,oe=7,ne=N.x,re=N.y,Re=N.z;for(let ge=1;ge<=oe;ge++){let Se=ge/oe,Ne=N.x+(R.x-N.x)*Se,qe=N.z+(R.z-N.z)*Se,ae=N.y+(R.y-N.y)*Se-4*K*Se*(1-Se);W(ne,re,Re,Ne,ae,qe,.024,Z),ne=Ne,re=ae,Re=qe}}}}if(o._planLog)for(let X of o._planLog){if(X.kind!=="hairpin")continue;let H=(X.s0+X.s1)*.5;if(H<c||H>=l)continue;o.frameAt(Math.max(4,X.s0-3.5),S);let q=X.h1>X.h0?1:-1,Z=v(q*5.5,S);if(Z.dist<5.2||Math.abs(Z.y-S.y)>2.4)continue;let te=Math.max(Z.y,S.y-.1),Q=Z.x,he=Z.z;O(S,Q,te,he,0,1.42,0,.085,2.95,.085,0,[.5,.52,.52],ym);let ie=-q*.58;O(S,Q,te,he,0,2.3,.03,.84,.84,.05,0,[.86,.3,.05],_m,ie,Math.PI/2),O(S,Q,te,he,0,2.3,.058,.65,.65,.04,0,[.66,.72,.78],_m,ie,Math.PI/2)}for(let X=Math.ceil((c-60)/100);X<=Math.floor((l-60)/100);X++){let H=60+X*100;if(H<c||H>=l)continue;o.frameAt(H,S);let q=v(b(H)*5.02,S);if(q.dist<4.9||Math.abs(q.y-S.y)>1.2)continue;let Z=Math.min(Math.max(q.y,S.y-.1),S.y+1.1),te=q.x,Q=q.z;O(S,te,Z,Q,0,.36,0,.17,.8,.13,0,[.74,.75,.71]),O(S,te,Z,Q,0,.8,0,.19,.1,.15,0,[.62,.14,.06]),O(S,te,Z,Q,0,.42,.068,.11,.34,.012,0,[.15,.16,.17])}for(let X=0;X<3;X++){let H=c+d()*tt;o.frameAt(H,S);let q=d()<.6?b(H):-b(H),Z=v(q*(Gt+1.5+d()*6.2),S);if(Z.dist<5.9||Math.abs(Z.y-S.y)>5||w(Z.x,Z.z)>.86)continue;let te=.9,Q=(o.terrainAt(Z.x+te,Z.z,A).y-o.terrainAt(Z.x-te,Z.z,A).y)/(2*te),he=(o.terrainAt(Z.x,Z.z+te,A).y-o.terrainAt(Z.x,Z.z-te,A).y)/(2*te),ie=Math.atan2(Q,he)+(d()-.5)*.55,ce=2.1+d()*2.7,Te=.17+d()*.13,k=.2+d()*.1;this._q.setFromEuler(this._e.set((d()-.5)*.12,ie,Math.PI/2,"YXZ")),this._m.compose(this._v.set(Z.x,Z.y+Te*.52,Z.z),this._q,this._s.set(Te*2,ce,Te*2)),al(E,r1,this._m,k*1.12,k*.98,k*.84)}if(E.idx.length){let X=new He;X.setAttribute("position",new ye(E.pos,3)),X.setAttribute("normal",new ye(E.nor,3)),X.setAttribute("color",new ye(E.col,3)),X.setIndex(E.idx);let H=new Ae(X,a.propsMat);H.castShadow=!1,H.receiveShadow=!0,H.name="props",h.add(H)}}r("props");{let E=new Map,S={},_=(F,U,T,C,I,B,z,O,W,Y,X,H)=>{o.frameAt(T,S);let q=v(C,S);if(q.dist<Y||X!==void 0&&q.dy<X||H!==void 0&&w(q.x,q.z)>H)return!1;let Z=this.assets.rockSets[F],te=Z.variants[U%Z.variants.length];this._q.setFromEuler(this._e.set(z,B,O,"YXZ")),this._m.compose(this._v.set(q.x,q.y-W,q.z),this._q,this._s.set(I,I*(.85+.3*d()),I));let Q=te.clone().applyMatrix4(this._m);return Q.userData={},E.has(Z.mat)||E.set(Z.mat,[]),E.get(Z.mat).push(Q),!0},M=d()<.72?1:2;for(let F=0;F<M;F++){let U=c+2+d()*(tt-4),T=b(U),C=1.4+d()*5.4,I=d()<.6?0:1,B=I===0?d()<.62?2:1:d()<.5?1:3,z=2+d()*2.8;_(I,B,U,T*(Gt+C),z,d()*6.28,(d()-.5)*.4,(d()-.5)*.4,.55+z*.12,5.7,.2)}if(d()<.22){let F=c+8+d()*(tt-16),T=this.assets.rockSets[2];o.frameAt(F,S);let I=b(F)*(Gt+4.2),B=v(I,S);if(B.dist>7.2&&B.dy>1.4&&B.dy<5.5&&w(B.x,B.z)<.95){let z=2.2+d()*1.2;this._q.setFromEuler(this._e.set((d()-.5)*.2,-S.h+Math.PI*.5+(d()-.5)*.5,0,"YXZ")),this._m.compose(this._v.set(B.x,B.y-z*.46,B.z),this._q,this._s.set(z*1.2,z*.72,z*.8));let O=T.variants[0].clone().applyMatrix4(this._m);E.has(T.mat)||E.set(T.mat,[]),E.get(T.mat).push(O)}}let P=3+Math.floor(d()*2);for(let F=0;F<P;F++){let U=c+d()*tt,T=b(U),C=d()<.7,I=C?.45+d()*7.5:.8+d()*4.5,B=C?T*(Gt+I):-T*(Gt+I),z=.5+d()*d()*1.9,O=d()<.55?0:1,W=O===0?2:d()<.5?1:3;_(O,W,U,B,z,d()*6.28,(d()-.5)*.5,(d()-.5)*.5,z*.22+.08,5.4,void 0,1.02)}for(let[F,U]of E){let T=Ks(U);if(U.forEach(I=>I.dispose()),!T)continue;let C=new Ae(T,F);C.castShadow=!1,C.receiveShadow=!0,C.name="rocks",h.add(C)}}r("rocks");{let E={},S=(U,T,C,I,B,z)=>{if(!U||!U.variants.length||T<=0)return;let O=U.variants.filter(q=>(q.index?q.index.count:q.attributes.position.count)/3<360),W=O.length?O:U.variants,Y=[];for(let q=0;q<T;q++){let Z=c+d()*tt,te=C[Math.floor(d()*C.length)],Q=b(Z),he=d()<.62?Q:-Q,ie=(d()-.5)*2.6,ce=Math.max(.25,te+ie*.5+.2),Te=he>0?Gt+ce:-(Gt+ce*.92);o.frameAt(Z,E);let k=v(Te,E),be=B*(.7+d()*.7)*z,se=W[Math.floor(d()*W.length)],we=d()*6.28,ue=he===Q?-.25-d()*.25:.18+d()*.25;k.dist<5.35||Math.abs(k.y-E.y)>7||w(k.x,k.z)>.86||(this._q.setFromEuler(this._e.set(ue*.8,we,ue*.5,"YXZ")),this._m.compose(this._v.set(k.x,k.y-.04,k.z),this._q,this._s.set(be,be,be)),Y.push(se.clone().applyMatrix4(this._m)))}let X=Ks(Y);if(Y.forEach(q=>q.dispose()),!X)return;let H=new Ae(X,U.mat);H.castShadow=!1,H.receiveShadow=!0,H.name="veg",H.visible=!1,h.add(H),u.push(H)},_=this.quality.fernChance*(x?.75:1);S(this.assets.fern,Math.round((10+Math.floor(d()*5))*_),[.35,1.2,2.4,3.8,5.4,7.2],0,1,1),S(this.assets.grass,Math.round((18+Math.floor(d()*7))*_),[.15,.6,1.3,2.2,3.5,5.2],0,.66,1);let M=x?3:7,P=[];for(let U=0;U<M;U++){let T=c+d()*tt,C=b(T),I=d()<.66?C:-C,B=.3+d()*1.8,z=I>0?Gt+B:-(Gt+B);o.frameAt(T,E);let O=v(z,E),W=.8+d()*1.1,Y=d()*6.28,X=(d()-.5)*.3;O.dist<5.25||w(O.x,O.z)>.88||(this._q.setFromEuler(this._e.set(0,Y,X,"YXZ")),this._m.compose(this._v.set(O.x,O.y-.06,O.z),this._q,this._s.set(W,W,W)),P.push(a.shrub.clone().applyMatrix4(this._m)))}let F=Ks(P);if(P.forEach(U=>U.dispose()),F){let U=new Ae(F,a.foliageMat);U.visible=!1,U.name="shrubs",h.add(U),u.push(U)}{let U=[],T=[],C=[],I=[],B=new ve,z=new ve,O=new L,W=x||m?[Vn[0],Vn[1],Vn[2],Vn[3],Vn[4],Vn[4],Vn[5]]:[Vn[0],Vn[1],Vn[1],Vn[2],Vn[2],Vn[4]],Y=x?16:m?Math.round(9+d()*4):7;for(let q=0;q<Y;q++){let Z=c+d()*tt,te=d()<.7?b(Z):-b(Z),Q=.35+d()*d()*4.4,he=te>0?Gt+Q:-(Gt+Q*.9);o.frameAt(Z,E);let ie=v(he,E),ce=ie.y-.03,Te=.55+d()*.5,k=W[Math.floor(d()*W.length)],be=d()*6.28;if(ie.dist<5.3||w(ie.x,ie.z)>.86)continue;let se=ie.x,we=ie.z;for(let ue=0;ue<2;ue++){let Ve=be+ue*1.5708;B.makeTranslation(se,ce,we),z.makeRotationY(Ve),B.multiply(z),O.set(Math.sin(Ve)*.25,.92,Math.cos(Ve)*.25).normalize(),c1(U,T,C,I,B,Te*1.15,Te,k,O)}}let X=new He;X.setAttribute("position",new ye(U,3)),X.setAttribute("normal",new ye(T,3)),X.setAttribute("uv",new ye(C,2)),X.setIndex(I);let H=new Ae(X,a.tuftMat);H.castShadow=!1,H.receiveShadow=!0,H.name="tufts",H.visible=!1,h.add(H),u.push(H)}}r("veg");{let E={},S=[],_=(U,T,C,I=1)=>{let B=.3*C*I,z=T<0?-1:1,O=Math.max(Math.abs(T),5+B);o.frameAt(U,E);let W=v(z*O,E);return W.dist<4.85+B*.9||w(W.x,W.z)>.86?!1:(S.push({x:W.x,y:W.y-.28,z:W.z,h:C,w:I,rot:d()*6.28,tx:(d()-.5)*.07,tz:(d()-.5)*.07}),!0)},M=this.quality.treeChance;if(x){let U=Math.round(8*M),T=Math.round(7*M);for(let C=0;C<U;C++){let I=c+d()*tt,B=6.5+Math.pow(d(),1.3)*62;_(I,b(I)*(Gt+B),12+d()*9,1+d()*.24)}for(let C=0;C<T;C++){let I=c+d()*tt,B=9+Math.pow(d(),1.35)*104;_(I,-b(I)*(Gt+B),16+d()*11+oi(10,46,B)*6,1+d()*.24)}}else{let U=Math.round((m?22:25)*M);for(let C=0;C<U;C++){let I=c+d()*tt,B=b(I),z=3.1+Math.pow(d(),1.5)*68,O=11.5+d()*10+oi(14,55,z)*2.5;_(I,B*(Gt+z),O,1+d()*.28)}let T=Math.round((m?20:27)*M);for(let C=0;C<T;C++){let I=c+d()*tt,B=b(I),z=3+Math.pow(d(),1.42)*112,O=oi(8,46,z),W=15+d()*11+O*8;_(I,-B*(Gt+z),W,1+d()*.28)}for(let C=0;C<3;C++){let I=c+d()*tt,B=b(I),z=C<2?B:-B,O=2.8+d()*4.2;_(I,z*(Gt+O),13+d()*8,1.05+d()*.25)}}let P=this._addTreeSet(h,S,{near:[{geo:a.near.foliage,mat:a.foliageMat},{geo:a.near.trunk,mat:a.barkMat}],castShadow:!0,mid:[{geo:a.mid.foliage,mat:a.foliageMat}],far:{geo:a.far,mat:a.farMat}});if(P&&f.push(P),x||m){let U=[],T=(I,B,z,O=1)=>{let W=.58*z*O,Y=B<0?-1:1,X=Math.max(Math.abs(B),5.5+W*.62);o.frameAt(I,E);let H=v(Y*X,E);return H.dist<5.2+W*.55||w(H.x,H.z)>.86?!1:(U.push({x:H.x,y:H.y-.14,z:H.z,h:z,w:O,rot:d()*6.28,tx:(d()-.5)*.08,tz:(d()-.5)*.08}),!0)};if(x){let I=Math.round(21*M),B=Math.round(23*M);for(let z=0;z<I;z++){let O=c+d()*tt,W=b(O),Y=2.5+Math.pow(d(),1.45)*54;T(O,W*(Gt+Y),7.2+d()*4.2+oi(12,50,Y)*1.8,.92+d()*.32)}for(let z=0;z<B;z++){let O=c+d()*tt,W=b(O),Y=2.3+Math.pow(d(),1.4)*92;T(O,-W*(Gt+Y),8.4+d()*4.6+oi(8,46,Y)*3.4,.92+d()*.32)}for(let z=0;z<4;z++){let O=c+(z+.22+d()*.6)*(tt/4.2),W=b(O),Y=z<3?-W:W,X=1.75+d()*2.1;T(O,Y*(Gt+X),8.6+d()*2.6,1.02+d()*.24)}}else{for(let I=0;I<6;I++){let B=c+d()*tt,z=b(B),O=I<4,W=2.4+d()*(O?24:42);T(B,O?z*(Gt+W):-z*(Gt+W),6.8+d()*3.6,.9+d()*.28)}for(let I=0;I<2;I++){let B=c+d()*tt,z=b(B),O=I===0?z:-z,W=2+d()*2.2;T(B,O*(Gt+W),7.6+d()*2.4,1+d()*.22)}}let C=this._addTreeSet(h,U,{near:[{geo:a.sakuraNear.foliage,mat:a.blossomMat},{geo:a.sakuraNear.trunk,mat:a.sakuraBarkMat}],castShadow:!0,mid:[{geo:a.sakuraMid.foliage,mat:a.blossomMat},{geo:a.sakuraMid.trunk,mat:a.sakuraBarkMat}],far:{geo:a.sakuraFar,mat:a.farBlossomMat}});C&&f.push(C)}let F={ci:e,c0:c,c1:l,group:h,nearOnly:u,lods:f};this.chunks.set(e,F)}r("trees"),this.group.add(h),this.buildCount++,this.buildMs+=performance.now()-t}};var ll=null;function ku(){if(ll)return ll;let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.16,"rgba(255,255,255,0.92)"),t.addColorStop(.34,"rgba(255,255,255,0.44)"),t.addColorStop(.62,"rgba(255,255,255,0.11)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),ll=new cn(s),ll}function h1(s,e,t){let n=new Oi({map:ku(),color:s,blending:mn,depthWrite:!1,transparent:!0,opacity:t,fog:!1}),i=new ms(n);return i.scale.set(e,e,1),i}function Gu(s=16771524){let t=new zi(.09,2.35,17,22,6,!0);t.translate(0,-17/2,0),t.rotateX(-Math.PI/2);let n=t.attributes.position,i=new Float32Array(n.count*3),r=new de(s);for(let c=0;c<n.count;c++){let l=n.getZ(c),h=Math.min(1,Math.max(0,l/17)),u=Math.pow(1-h,1.6)*Math.sin(Math.min(1,h*1.25)*Math.PI*.5)*.9;i[c*3]=r.r*u,i[c*3+1]=r.g*u,i[c*3+2]=r.b*u}t.setAttribute("color",new Le(i,3));let o=new Nt({vertexColors:!0,transparent:!0,opacity:.1,blending:mn,depthWrite:!1,side:at,fog:!1}),a=new Ae(t,o);return a.renderOrder=6,a.frustumCulled=!1,a}function Vu(s,e,t){let n=t.x-e.x,i=t.y-e.y,r=t.z-e.z,o=Math.hypot(n,i,r)||1;s.position.copy(e),s.rotation.order="YXZ",s.rotation.y=Math.atan2(n,r),s.rotation.x=-Math.asin(i/o)}var hl={FL:new L(.68,.305,1.275),FR:new L(-.68,.305,1.275),RL:new L(.695,.305,-1.135),RR:new L(-.695,.305,-1.135)};function Tm(s){return(s||"").replace(/^(sprinterMAT_|truenoMAT_|tireMAT_)/,"")}function u1(s){return/Tyre_0014|Tire_Brake_265|Tire_Disk_089|Tire_Hub_07/.test(s)}function Em(s,e){let t=e.map||null;switch(s){case"paint":return new ln({map:t,normalMap:e.normalMap||null,color:t?12829115:12368565,metalness:.06,roughness:.38,clearcoat:.85,clearcoatRoughness:.07,envMapIntensity:.5,normalScale:e.normalScale?e.normalScale.clone():new me(1,1)});case"trim":return new it({map:t,color:11842221,roughness:.62,metalness:.1,envMapIntensity:.46});case"carbon":return new it({map:t,color:9079434,roughness:.36,metalness:.25,envMapIntensity:1.1});case"glass":return new ln({color:726040,roughness:.03,metalness:0,transparent:!0,opacity:.58,envMapIntensity:2,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1,side:at});case"glassClear":return new ln({map:t,color:7306372,roughness:.06,metalness:0,transparent:!0,opacity:.42,envMapIntensity:2,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1,side:at});case"frontLamp":return new it({map:t,color:16052970,emissive:16773590,emissiveMap:t,emissiveIntensity:1.6,roughness:.16,metalness:.15,envMapIntensity:1.4});case"frontAmber":return new it({map:t,color:16758088,emissive:16747034,emissiveMap:t,emissiveIntensity:.85,roughness:.2,metalness:0,envMapIntensity:1.2});case"frontFog":return new it({map:t,color:16766596,emissive:16757818,emissiveMap:t,emissiveIntensity:1.5,roughness:.22,metalness:0,envMapIntensity:1.1});case"tailLamp":return new it({map:t,color:3802373,emissive:16718864,emissiveIntensity:.65,roughness:.18,metalness:0,envMapIntensity:1.3});case"tailAmber":return new it({map:t,color:4856836,emissive:16734740,emissiveIntensity:.15,roughness:.2,metalness:0,envMapIntensity:1.2});case"tire":return new it({map:t,color:8026746,roughness:.93,metalness:0,envMapIntensity:.32});case"rim":return new it({map:t,color:11843772,metalness:.72,roughness:.34,envMapIntensity:1.6});case"brake":return new it({map:t,color:8290950,metalness:.65,roughness:.46,envMapIntensity:1.2});case"interior":return new it({map:t,color:4867650,roughness:.85,metalness:0,envMapIntensity:.35});default:return new it({map:t,color:16777215,roughness:.5,metalness:.25,envMapIntensity:1})}}function f1(s,e){let t=s,n=Tm(e);return/Lights_093/.test(n)?/RearKit/.test(t)?"tailLamp":"frontLamp":n==="orange_glass"?/RearKit/.test(t)?"tailAmber":"frontAmber":n==="yellow"?"frontFog":n==="phong3"?"tailLamp":/Carpaint_004/.test(n)?/SM_Interior/.test(t)?"interior":"paint":/Glass_203/.test(n)?"glassClear":/Glass_056/.test(n)?"glass":/Carbon1/.test(n)?"carbon":"trim"}function d1(s){return/Tyre_0014/.test(s)?"tire":/Tire_Hub_07/.test(s)?"rim":(/Tire_Brake_265/.test(s),"brake")}async function Am(s){let e=await new Promise((U,T)=>new Es(s).load(Pp,U,void 0,T));e.scene.updateMatrixWorld(!0);let t=new ve().makeScale(100,100,100),n=new Map,i=(U,T,C)=>{let I=U+"|"+(T?T.uuid:"x");if(!n.has(I)){let B=C(U,T||{});B.name=U,n.set(I,B)}return n.get(I)},r=new Map,o={FL:new Map,FR:new Map,RL:new Map,RR:new Map},a=new L;e.scene.traverse(U=>{if(!U.isMesh)return;let T=new ve().multiplyMatrices(t,U.matrixWorld),C=U.material&&U.material.name||"",I=Fu(U,T);if(I.computeBoundingBox(),u1(C)){a.setFromMatrixPosition(T);let B="FL",z=1e9;for(let H of["FL","FR","RL","RR"]){let q=Math.abs(a.x-hl[H].x)+Math.abs(a.z-hl[H].z);q<z&&(z=q,B=H)}C.includes("Tyre")&&I.boundingBox.max.z-I.boundingBox.min.z>.9;let O=hl[B];I.translate(-O.x,-O.y,-O.z),I.computeBoundingBox();let W=d1(Tm(C)),Y=i(W,U.material,Em),X=o[B];X.has(Y)||X.set(Y,[]),X.get(Y).push(I)}else{let B=(U.name||"")+"|"+(U.parent&&U.parent.name||""),z=f1(B,C),O=i(z,U.material,Em);r.has(O)||r.set(O,[]),r.get(O).push(I)}});let c=new wt;c.name="ae86";let l=new wt;l.name="bodyModel",c.add(l);let h=0,u=(U,T)=>{for(let[C,I]of U){let B=Ks(I);if(I.forEach(O=>O.dispose()),!B)continue;let z=new Ae(B,C);z.castShadow=!0,z.receiveShadow=!0,(C.name==="glass"||C.name==="glassClear")&&(z.renderOrder=4,z.castShadow=!1,z.receiveShadow=!1),T.add(z),h+=B.index.count/3}};u(r,l);let f={};for(let U of["FL","FR","RL","RR"]){let T=hl[U].clone(),C=new wt;C.position.copy(T),C.name="steer_"+U,l.add(C);let I=new wt;I.name="spin_"+U,C.add(I),u(o[U],I),f[U]={steer:C,spin:I,center:T,isFront:U[0]==="F"}}let d={};for(let U of n.values())(U.name==="frontLamp"||U.name==="frontAmber"||U.name==="frontFog"||U.name==="tailLamp")&&(d[U.name]=U);l.updateMatrixWorld(!0);let g=[new L(.49,.555,1.955),new L(-.49,.555,1.955)],x=[new L(.305,.262,2.07),new L(-.305,.262,2.07)],m=[new L(.66,.45,2.035),new L(-.66,.45,2.035)],p=[new L(.6,.705,-2.02),new L(-.6,.705,-2.02)],y={head:[],fog:[],ind:[],tail:[]},v=(U,T,C,I,B)=>{let z=h1(C,I,B);return z.position.copy(T),l.add(z),U.push(z),z};for(let U of g)v(y.head,U,16773850,.78,.95),v(y.head,U,16775920,.3,1);for(let U of x)v(y.fog,U,16756800,.36,.85);for(let U of m)v(y.ind,U,16752688,.22,.5);for(let U of p)v(y.tail,U,16722452,.36,.5);let b=[];for(let U=0;U<2;U++){let T=U===0?1:-1,C=new L(T*.49,.56,1.98),I=new L(T*.49,.02,16),B=new _s(16773334,26,42,.52,.85,1.4);B.position.copy(C),B.target.position.copy(I),l.add(B),l.add(B.target);let z=Gu(16771528);Vu(z,C,I),l.add(z),b.push({spot:B,beam:z})}let A=document.createElement("canvas");A.width=A.height=128;let w=A.getContext("2d"),E=w.createRadialGradient(64,64,8,64,64,64);E.addColorStop(0,"rgba(0,0,0,0.85)"),E.addColorStop(.55,"rgba(0,0,0,0.55)"),E.addColorStop(1,"rgba(0,0,0,0)"),w.fillStyle=E,w.fillRect(0,0,128,128);let S=new Ae(new jt(3.2,5.6),new Nt({map:new cn(A),transparent:!0,depthWrite:!1,opacity:.62,fog:!1}));S.rotation.x=-Math.PI/2,S.position.y=.028,S.renderOrder=1,c.add(S);let _=new wt;_.name="bodyTilt",_.position.y=.32,l.add(_);let M=new Set(Object.values(f).map(U=>U.steer));for(let U of[...l.children])U===_||M.has(U)||(U.position.y-=_.position.y,_.add(U));let P=[...n.values()];return{root:c,model:l,bodyTilt:_,wheels:f,headlights:b,blob:S,triCount:h,mats:P,tailMats:P.filter(U=>U.name==="tailLamp"||U.name==="tailAmber"),headMats:P.filter(U=>U.name==="frontLamp"||U.name==="frontAmber"||U.name==="frontFog"),sprites:y,paintMat:P.find(U=>U.name==="paint")||null,steerVis:0,wheelSpin:0,lampPositions:{headPos:g,fogPos:x,indPos:m,tailPos:p}}}function Wu(s,e,t){s.steerVis+=((t.steer||0)-s.steerVis)*Math.min(1,e*20),s.wheelSpin+=(t.vLong||0)/.29*e;for(let r of["FL","FR","RL","RR"]){let o=s.wheels[r];o.isFront&&(o.steer.rotation.y=-s.steerVis),o.spin.rotation.x=s.wheelSpin+((r==="RL"||r==="RR")&&s.rearSpin||0)}let n=Math.max(t.brake||0,(t.hand||0)*.85);for(let r of s.tailMats)r.userData.baseEm===void 0&&(r.userData.baseEm=r.emissiveIntensity),r.emissiveIntensity=r.userData.baseEm*(.85+n*3.6)*1.7;for(let r of s.sprites.tail){r.userData.baseOp===void 0&&(r.userData.baseOp=r.material.opacity),r.material.opacity=r.userData.baseOp*(.75+n*1.1);let o=.78+n*.35;r.scale.set(o,o,1)}let i=t.headlights!==!1;for(let r of s.headlights)r.spot.visible=i,r.beam.visible=i;for(let r of s.sprites.head)r.visible=i;for(let r of s.sprites.fog)r.visible=i;for(let r of s.headMats)r.name!=="frontAmber"&&(r.visible=!0)}var Rm="./assets/touge/r34/",p1=.3266;function m1(s,e,t){let n=new Oi({map:ku(),color:s,blending:mn,depthWrite:!1,transparent:!0,opacity:t,fog:!1}),i=new ms(n);return i.scale.set(e,e,1),i}function ul(s,e,t){let n=new gi(s).load(Rm+e);return n.colorSpace=pn,n.anisotropy=4,t&&(n.wrapS=n.wrapT=Dn),n}function g1(s,e){let t=new Map,n=[],i=[],r=new Set,o=(a,c)=>{let l=!!c.vertexColors,h=c.map||null,u=d=>new it(Object.assign({name:a},d)),f=d=>new ln(Object.assign({name:a},d));switch(a){case"TV2 \u2022 Bayside blue":case"TV2 \u2022 shoulder":return f({name:"r34_paint",vertexColors:l,color:new de(.022,.105,.44),metalness:1,roughness:1,metalnessMap:e.metallic,roughnessMap:e.metallic,clearcoat:1,clearcoatRoughness:.105,clearcoatNormalMap:e.lacquer,clearcoatNormalScale:new me(.014,.014),envMapIntensity:.86});case"Smoked glass":return f({name:a,color:1452092,roughness:.055,metalness:0,transparent:!0,opacity:.52,depthWrite:!1,side:at,envMapIntensity:2.1,clearcoat:1,clearcoatRoughness:.03});case"Headlamp glass":return u({name:a,color:1778994,roughness:.07,metalness:.2,transparent:!0,opacity:.3,depthWrite:!1,envMapIntensity:2.6});case"Reflector bowls":{let d=u({name:a,color:15002095,metalness:.95,roughness:.15,envMapIntensity:1.6,emissive:16773592,emissiveIntensity:.45});return i.push(d),d}case"Clear optics":{let d=u({name:a,map:h,vertexColors:l,color:16777215,roughness:.13,metalness:.15,envMapIntensity:1.4,emissive:16774110,emissiveMap:h,emissiveIntensity:.62});return i.push(d),d}case"Stop \u2022 lens":{let d=u({name:a,map:h,vertexColors:l,color:16777215,roughness:.17,metalness:0,envMapIntensity:1.3,emissive:16716296,emissiveMap:h,emissiveIntensity:.3});return n.push([d,.3]),d}case"Brake optics":case"Ruby optics":{let d=u({name:a,map:h,vertexColors:l,color:16777215,roughness:.16,metalness:0,envMapIntensity:1.3,emissive:16717320,emissiveMap:h,emissiveIntensity:.34});return n.push([d,.34]),d}case"High stop":{let d=u({name:a,color:8127752,roughness:.2,metalness:0,envMapIntensity:1.1,emissive:16716808,emissiveIntensity:.22});return n.push([d,.22]),d}case"Indicator":return u({name:a,map:h,color:16777215,roughness:.2,metalness:0,envMapIntensity:1.2,emissive:16747034,emissiveMap:h,emissiveIntensity:.2});case"Mirror silver":return u({name:a,color:14411500,metalness:1,roughness:.06,envMapIntensity:1.8});case"Badge chrome":return u({name:a,color:16184818,metalness:.96,roughness:.125,envMapIntensity:1.8});case"Machined alloy":return u({name:a,color:13027787,metalness:.9,roughness:.2,envMapIntensity:1.6,normalMap:e.lacquer,normalScale:new me(.015,.015)});case"Gunmetal":return u({name:a,color:9407879,metalness:.8,roughness:.3,envMapIntensity:1.4});case"Stainless exhaust":return u({name:a,color:12893358,metalness:.9,roughness:.22,envMapIntensity:1.5});case"Exhaust liner":return u({name:a,color:2630430,metalness:.37,roughness:.51,envMapIntensity:.8});case"Brembo \u2022 gold":return u({name:a,color:15111973,emissive:3283456,emissiveIntensity:.6,metalness:.52,roughness:.3,envMapIntensity:1.2});case"Brake disc":return u({name:a,color:9276294,metalness:.8,roughness:.42,envMapIntensity:1.3});case"Carbon twill":return f({name:a,vertexColors:l,color:3488066,metalness:.5,roughness:.34,normalMap:e.twill,normalScale:new me(.3,.3),clearcoat:.76,clearcoatRoughness:.17,envMapIntensity:1});case"Sidewalls":return u({name:a,map:h,vertexColors:l,bumpMap:h,bumpScale:.0016,roughness:.72,metalness:0,color:10263708,envMapIntensity:.42});case"Rubber \u2022 tread":return u({name:a,color:2763049,roughness:.82,metalness:0,vertexColors:l,normalMap:e.tread,normalScale:new me(.85,.85),envMapIntensity:.36});case"Graphite \u2022 aero":return u({name:a,color:2631722,roughness:.36,metalness:.15,vertexColors:l,envMapIntensity:.95});case"Rubber \u2022 seals":return u({name:a,color:1052948,roughness:.68,metalness:0,envMapIntensity:.5});case"Window frames":return u({name:a,color:1119516,roughness:.2,metalness:.2,envMapIntensity:1.25});case"Intake \u2022 shadow":return u({name:a,color:329223,roughness:.9,metalness:0,envMapIntensity:.3});case"Seat cloth":return u({name:a,color:1842465,roughness:.9,metalness:0,envMapIntensity:.35});case"Plate \u2022 porcelain":case"Plate \u2022 enamel":return u({name:a,map:h,color:16777215,roughness:.45,metalness:0,emissive:16777215,emissiveMap:h,emissiveIntensity:.08,envMapIntensity:.7});default:return"envMapIntensity"in c&&(c.envMapIntensity=1),c}};return s.traverse(a=>{if(!a.isMesh)return;let c=a.material;if(!c)return;let l=c.name||"";r.add(l);let h=t.get(l);h||(h=o(l,c),t.set(l,h)),a.material=h,a.castShadow=!0,a.receiveShadow=!0,(l==="Smoked glass"||l==="Headlamp glass")&&(a.castShadow=!1,a.receiveShadow=!1,a.renderOrder=4)}),{tailMats:n,headMats:i,usedNames:r}}async function Cm(s){let t=await new Es(s).loadAsync(Rm+"r34.glb"),n={lacquer:ul(s,"lacquer.webp",!0),metallic:ul(s,"metallic.webp",!0),twill:ul(s,"twill.webp",!0),tread:ul(s,"tread.webp",!0)},i=new wt;i.name="r34";let r=new wt;r.name="r34Flip",r.rotation.y=Math.PI,i.add(r);let o=new wt;o.name="r34Model",r.add(o),t.scene.updateMatrixWorld(!0),o.add(t.scene);let{tailMats:a,headMats:c}=g1(t.scene,n),l=w=>t.scene.getObjectByName(w)||t.scene.getObjectByName(w.replace(/\./g,"")),h={};for(let w of["FL","FR","RL","RR"]){let E=l("Upright."+w),S=l("Wheel."+w);(!E||!S)&&console.warn("r34 rig: missing node",w),h[w]={steer:E,spin:S,isFront:w[0]==="F"}}let u=new wt;u.name="r34BodyTilt",u.position.y=.335,o.add(u);for(let w of["FL","FR","RL","RR"]){let E=h[w];E&&E.steer&&o.add(E.steer)}t.scene.position.y-=u.position.y,u.add(t.scene);let f=0;t.scene.traverse(w=>{w.isMesh&&w.geometry.index&&(f+=w.geometry.index.count/3)});let d=[new L(.6,.7,2.19),new L(-.6,.7,2.19)],g=[new L(.63,.82,-2.26),new L(-.63,.82,-2.26)],x={head:[],tail:[]},m=(w,E,S,_,M)=>{let P=m1(S,_,M);return P.position.copy(E),i.add(P),w.push(P),P};for(let w of d)m(x.head,w,16773850,.54,.72),m(x.head,w,16775920,.22,.92);for(let w of g)m(x.tail,w,16720912,.34,.42);let p=[];for(let w=0;w<2;w++){let E=w===0?1:-1,S=new L(E*.6,.7,2.16),_=new L(E*.6,.02,17),M=new _s(16773334,26,42,.52,.85,1.4);M.position.copy(S),M.target.position.copy(_),i.add(M),i.add(M.target);let P=Gu(16771528);Vu(P,S,_),i.add(P),p.push({spot:M,beam:P})}let y=document.createElement("canvas");y.width=y.height=128;let v=y.getContext("2d"),b=v.createRadialGradient(64,64,8,64,64,64);b.addColorStop(0,"rgba(0,0,0,0.85)"),b.addColorStop(.55,"rgba(0,0,0,0.55)"),b.addColorStop(1,"rgba(0,0,0,0)"),v.fillStyle=b,v.fillRect(0,0,128,128);let A=new Ae(new jt(3.4,6),new Nt({map:new cn(y),transparent:!0,depthWrite:!1,opacity:.62,fog:!1}));return A.rotation.x=-Math.PI/2,A.position.y=.028,A.renderOrder=1,i.add(A),{kind:"r34",root:i,model:o,bodyTilt:u,wheels:h,headlights:p,blob:A,triCount:f,tailMats:a,headMats:c,sprites:x,steerVis:0,wheelSpin:0,rearSpin:0,rollS:0,pitchS:0}}function Xu(s,e,t){s.steerVis+=((t.steer||0)-s.steerVis)*Math.min(1,e*20),s.wheelSpin+=(t.vLong||0)/p1*e;for(let r of["FL","FR","RL","RR"]){let o=s.wheels[r];!o||!o.steer||!o.spin||(o.isFront&&(o.steer.rotation.y=-s.steerVis),o.spin.rotation.x=-(s.wheelSpin+((r==="RL"||r==="RR")&&s.rearSpin||0)))}let n=Math.max(t.brake||0,(t.hand||0)*.85);for(let[r,o]of s.tailMats)r.emissiveIntensity=o*(.9+n*4.6);for(let r of s.sprites.tail){r.userData.baseOp===void 0&&(r.userData.baseOp=r.material.opacity),r.material.opacity=r.userData.baseOp*(.8+n*1.5);let o=.8+n*.4;r.scale.set(o,o,1)}let i=t.headlights!==!1;for(let r of s.headlights)r.spot.visible=i,r.beam.visible=i;for(let r of s.sprites.head)r.visible=i;for(let r of s.headMats)r.userData.baseEm===void 0&&(r.userData.baseEm=r.emissiveIntensity),r.emissiveIntensity=r.userData.baseEm*(i?1:.12)}var ke=(s,e,t)=>s<e?e:s>t?t:s,Js=(s,e,t)=>s+(e-s)*t,x1=[[900,84],[1500,98],[2500,114],[3800,132],[4800,149],[5600,154],[6400,142],[7200,120],[7800,92],[8200,58]],v1=[[900,210],[1800,300],[2600,372],[3200,404],[4400,410],[5600,398],[6500,360],[7200,300],[7800,215],[8e3,140]],qu={ae86:{id:"ae86",name:"AE86",mass:940,A:1.17,B:1.23,hcg:.5,Izz:1480,wheelR:.29,gears:[3.587,2.022,1.384,1,.861],final:4.3,eff:.88,torque:x1,idle:950,redline:8200,launchRpm:4700,upRpmLow:5900,upRpm:7450,downRpm:3050,shiftUp:.155,shiftDown:.085,maxSteer:.62,steerGain:1.22,ayRef:10.2,steerRate:5.4,steerReturn:7.6,counterRate:8.8,muF:1.14,muR:1.05,BF:7.9,CF:1.46,EF:.4,BR:7.2,CR:1.4,ER:.52,relaxF:.52,relaxR:.44,longGrip:.9,awdBase:0,awdMax:0,awdRate:0,brakeBias:.64,brakeForce:12400,handForce:.98,handGrip:.93,CdA:.68,Crr:.014,engBrake:620,rearSteer:0,yawDamp:.35,relief:1},r34:{id:"r34",name:"R34",mass:1570,A:1.4,B:1.265,hcg:.49,Izz:2520,wheelR:.325,gears:[3.827,2.36,1.685,1.312,1,.793],final:3.545,eff:.86,torque:v1,idle:900,redline:8e3,launchRpm:4300,upRpmLow:5600,upRpm:7500,downRpm:2900,shiftUp:.125,shiftDown:.075,maxSteer:.56,steerGain:1.2,ayRef:11.2,steerRate:5.1,steerReturn:7.8,counterRate:8.8,muF:1.24,muR:1.2,BF:8.4,CF:1.44,EF:.36,BR:8.2,CR:1.42,ER:.4,relaxF:.48,relaxR:.4,longGrip:.94,awdBase:.16,awdMax:.5,awdRate:9,brakeBias:.62,brakeForce:19500,handForce:.92,handGrip:.86,CdA:.72,Crr:.013,engBrake:900,rearSteer:.028,yawDamp:.45,relief:.86}};function y1(s,e){if(e<=s[0][0])return s[0][1];for(let t=1;t<s.length;t++)if(e<=s[t][0]){let n=(e-s[t-1][0])/(s[t][0]-s[t-1][0]);return Js(s[t-1][1],s[t][1],n)}return s[s.length-1][1]*.6}function Pm(s,e,t,n){let i=e*s;return Math.sin(t*Math.atan(i-n*(i-Math.atan(i))))}function Yu(s,e,t){let n=ke((t-s)/(e-s),0,1);return n*n*(3-2*n)}var Lm={wallLeft:-4.03,wallRight:4.3},Im=4,fl=class{constructor(e="ae86"){this.profile=qu[e]||qu.ae86,this.events=[],this.telemetry={},this.assist=1,this._loc={frame:{}},this._loc2={frame:{}},this.resetOnRoad({x:0,y:0,z:0,h:0,grade:0},0)}setProfile(e){let t=qu[e];!t||t===this.profile||(this.profile=t,this.gear=Math.min(this.gear,t.gears.length),this.shiftTimer=0,this.alphaFLag=0,this.alphaRLag=0,this.axFilt=0,this.ayFilt=0,this.crashCooldown=0)}resetOnRoad(e,t=0){let n=-Math.cos(e.h),i=Math.sin(e.h);this.x=e.x+n*t,this.z=e.z+i*t,this.yaw=e.h,this.vx=0,this.vz=0,this.omega=0,this.steer=0,this.steerIn=0,this.steerTarget=0,this.steerLimit=this.profile.maxSteer,this.gear=1,this.rpm=this.profile.idle,this.shiftTimer=0,this.reverse=!1,this.reverseHold=0,this.s=0,this.d=t,this.roadY=e.y,this.roadHeading=e.h,this.grade=e.grade||0,this.vLong=0,this.vLat=0,this.speed=0,this.beta=0,this.alphaF=0,this.alphaR=0,this.alphaFLag=0,this.alphaRLag=0,this.axFilt=0,this.ayFilt=0,this.wheelSpin=0,this.ax=0,this.ay=0,this.driveF=0,this.Dr=0,this.Df=0,this.fx=e,this.crashCooldown=0,this.lastCollision=0,this.scrape=0,this.contactX=this.x,this.contactZ=this.z,this.contactSide=-1,this.shifting=0,this.revCut=0,this.awd=this.profile.awdBase,this.susp={heave:0,heaveV:0,heaveT:0,pitch:0,pitchV:0,roll:0,rollV:0},this.heave=0,this.pitch=0,this.roll=0,this.bump=0,this._dbg={omegaCmd:null,bT:0,into:0,Fy:0,FyF:0,FyR:0,Dr:0,Df:0,sliding:0}}step(e,t,n,i=this.s){this.events.length=0;let r=Math.min(Math.max(e,1e-4),.05)/Im;for(let o=0;o<Im;o++)this._sub(r,t,n,i)}_relief(e,t){return .0052*Math.sin(1.13*e+.29*t+1.6*Math.sin(.28*e))+.0034*Math.cos(1.97*e+.93*t+.86*Math.sin(.72*t))+.0042*Math.sin(.64*e-.81*t)*Math.sin(.19*e+1.13*t)+.0016*Math.sin(4.31*e+1.7*t)}_sub(e,t,n,i){let r=this.profile,o=r.mass,a=r.A+r.B,c=r.wheelR,l=this.yaw,h=Math.sin(l),u=Math.cos(l),f=-Math.cos(l),d=Math.sin(l),g=this.vx*h+this.vz*u,x=this.vx*f+this.vz*d,m=Math.hypot(this.vx,this.vz),p=ke(g/2.2,-1,1),y=Math.abs(g)>1.2?Math.atan2(x,Math.abs(g)):0,v=ke((Math.abs(y)-.05)/.22,0,1),b=Yu(1,4.2,m),A=ke(t.steer||0,-1,1),w=Math.abs(g),E=r.steerGain*r.ayRef*a/(w*w+1.2),S=1/Math.sqrt(1/(r.maxSteer*r.maxSteer)+1/(E*E)),_=ke((Math.abs(y)-.05)/.2,0,1),M=Math.max(0,Math.sign(A)*Math.sign(y))*_*ke(m/6,0,1);S=Math.min(r.maxSteer,S*(1+1.9*M)+.02*M);let P=A===0?r.steerReturn:A*this.steerIn<0?r.counterRate:Math.abs(A)>Math.abs(this.steerIn)?r.steerRate:r.steerRate*1.3;P*=Js(1,.78,ke(m/38,0,1));let F=A-this.steerIn,U=P*e;this.steerIn+=ke(F,-U,U),this.steerLimit=S;let T=S*this.steerIn;this.steer=T,this.steerTarget=A*S;let C=ke(t.throttle||0,0,1),I=ke(t.brake||0,0,1),B=ke(t.hand||0,0,1),z=Math.abs(g)/(2*Math.PI*c),O=r.gears.length;if(this.shiftTimer>0&&(this.shiftTimer=Math.max(0,this.shiftTimer-e)),this.reverse?C>.05&&g>-1.4&&(this.reverse=!1,this.reverseHold=0):I>.1&&C<.05&&g<=.45&&m<1.2?(this.reverseHold+=e,this.reverseHold>.22&&(this.reverse=!0,this.gear=1,this.shiftTimer=0)):this.reverseHold=0,!this.reverse&&this.shiftTimer<=0){let It=r.gears[this.gear-1]*r.final,ht=z*60*It;if(ht>7600&&this.gear<O&&C>.2&&v<.75)this.gear++,this.shiftTimer=r.shiftUp;else{let Ti=Js(r.upRpmLow,r.upRpm,Math.pow(C,.8));ht>Ti&&this.gear<O&&v<.6?(this.gear++,this.shiftTimer=r.shiftUp):this.gear>1&&(ht<r.downRpm||C>.82&&ht<3350)&&z*60*r.gears[this.gear-2]*r.final<r.redline-900&&(this.gear--,this.shiftTimer=r.shiftDown)}}let W=r.gears[this.gear-1]*r.final,Y=z*60*W,X,H=this.shiftTimer>0,q=!this.reverse&&this.gear===1&&C>.05&&Y<r.launchRpm*(.55+.45*C),Z=H&&this.shiftTimer>r.shiftUp*.45;this.reverse?X=r.idle+260+Math.min(2200,Math.abs(g)*240)+C*600:q?(X=r.idle+(r.launchRpm-r.idle)*(.55+.45*C),X=Math.max(X,Y+500*C)):(X=Y,H&&(X=Math.min(Y,r.redline))),X=ke(X,r.idle,r.redline+60),this.rpm+=(X-this.rpm)*Math.min(1,e*(H?20:16)),!this.reverse&&Y>=r.redline&&(this._limT=(this._limT||0)+e,this.rpm=r.redline-130+80*Math.sin(this._limT*62)),this.shifting=H?1:0;let te=0;if(!this.reverse&&!Z){let It=y1(r.torque,Math.min(r.redline,this.rpm)),ht=1;Y>=r.redline?ht=.12:Y>r.redline-180&&(ht=Js(1,.35,(Y-(r.redline-180))/180)),H&&(ht*=.06),te=C*It*W*r.eff/c*ht,q&&(te=Math.min(te,It*W*r.eff/c*ht))}let Q=0,he=0;if(this.reverse)I>.04&&(Q=-I*.55*(r.mass*4.2)),C>.04&&g<-.05&&(he+=C*r.brakeForce);else if(C>.02&&(Q=te),I>.02&&g>-.2&&(he+=I*r.brakeForce),C<.05&&g>.8){let It=r.engBrake*(.35+.65*ke(this.rpm/r.redline,0,1))*r.gears[this.gear-1];Q-=It}let ce=B>.05&&Math.abs(g)>1.2?ke((B-.05)/.95,0,1):0,Te=ke(Q/o,-12,12),k=ke(o*this.axFilt*r.hcg/a,-.3*o*9.81,.3*o*9.81),be=Math.max(500,o*9.81*(r.B/a)-k),se=Math.max(500,o*9.81*(r.A/a)+k),we=o*9.81*.5,ue=ke(1.04-.15*(be/we-1),.82,1.14),Ve=ke(1.04-.15*(se/we-1),.82,1.14),Oe=r.muF*ue*be,N=r.muR*Ve*se,R=Math.max(Math.abs(g),2.6),K=x-this.omega*r.A,oe=x+this.omega*r.B,ne=Math.atan2(K,R)-T*p,re=Math.atan2(oe,R),Re=1-Math.exp(-e*(Math.abs(g)/r.relaxF+3)),ge=1-Math.exp(-e*(Math.abs(g)/r.relaxR+3));this.alphaFLag+=(ne-this.alphaFLag)*Re,this.alphaRLag+=(re-this.alphaRLag)*ge;let Se=Js(ne,this.alphaFLag,.78),Ne=Js(re,this.alphaRLag,.78),qe=Math.max(0,Q)*(1-this.awd),ae=ke((qe-N*.86)/Math.max(N*.3,1),0,1),gt=Math.max(v*.75,Math.max(0,-re)*1.1,ae),nt=this.reverse?0:ke(r.awdBase+r.awdMax*ke(gt,0,1),0,r.awdMax);this.awd+=(nt-this.awd)*(1-Math.exp(-e*r.awdRate));let We=Math.max(0,Q)*this.awd,De=Q-We,Ce=g>=0?1:-1,Ye=Math.abs(g)*o/Math.max(e,1e-4),mt=Math.min(he*r.brakeBias,Ye*r.brakeBias*.96),Ct=Math.min(he*(1-r.brakeBias),Ye*(1-r.brakeBias)*.96),Ke,fe=N;if(ce>0){let It=ce*r.handForce*fe;Ke=-Ce*Math.min(It+Ct,Ye*.92),De>0&&ce<.5&&(Ke+=Math.min(De,fe*.35))}else Ke=ke(De-Ce*Ct,-fe,fe);let G=Oe,_e=ke(We-Ce*mt,-G,G),Me=ke(Math.abs(Ke)/Math.max(fe,1),0,1),ze=ke(Math.abs(_e)/Math.max(G,1),0,1),Ue=Math.sqrt(Math.max(.015,1-r.longGrip*Me*Me));Ue*=1-r.handGrip*ce;let rt=ke((I-.06)/.74,0,1)*Yu(.25,.9,Math.abs(A))*ke((Math.abs(g)-5.5)/5,0,1);Ue*=1-.26*rt;let yt=Math.sqrt(Math.max(.02,1-.86*ze*ze)),Xt=r.rearSteer?-ke(this.omega*Math.abs(g)*.0022,-1,1)*r.rearSteer*p:0,Zt=-Pm(Se,r.BF,r.CF,r.EF)*Oe*yt,vt=-Pm(Ne+Xt,r.BR,r.CR,r.ER)*N*Ue,Jt=Math.cos(T),Un=Math.sin(T),cr=Ke+_e*Jt-Zt*Un,lr=vt+_e*Un+Zt*Jt;cr-=.5*1.2*r.CdA*Math.abs(g)*g,cr-=Ce*(Math.abs(g)>.05?r.Crr*o*9.81:0),lr-=x*(3+Math.abs(x)*2.2);let li=n.locate(this.x,this.z,i,this._loc),Ji=li.frame;i=li.s,this.s=li.s,this.d=li.d,this.roadY=Ji.y,this.roadHeading=Ji.h,this.grade=Ji.grade;let Si=Ji.grade||0,mo=1/(1+Si*Si),go=this.yaw-Ji.h,Al=9.81*Si*mo*Math.cos(go),Rl=9.81*Si*mo*Math.sin(go)*-1,xo=cr/o+Al,D=lr/o+Rl,j=xo*h+D*f,$=xo*u+D*d;if(m<1.4){let It=this.vx*f+this.vz*d,ht=Math.exp(-e*10*(1.4-m));j-=f*It*(1-ht)/e,$-=d*It*(1-ht)/e}let J=(-r.A*Zt*Jt+r.B*vt)/r.Izz;J-=this.omega*(r.yawDamp+v*.95+(1-b)*1.8);let Ee=-g*Math.tan(T)/a,Pe=Js(Ee,this.omega+J*e,b),Fe=null,Ge=0,Ze=0;if(this.assist>0&&!this.reverse&&Math.abs(g)>4&&m>5&&(Math.abs(y)>.075||rt>.2)){let It=Math.abs(y)>.02?Math.sign(y):-Math.sign(A),ht=-A*It,Ti=ke((C-.12)/.55,0,1),Cs=Ti>.02,wn;Cs?(ht>=0?wn=(.16+.26*ht)*(.5+.5*Ti):wn=Math.max(.015,.16*(1-Math.abs(ht))*(.4+.6*Ti)),rt>.02&&ht>0&&(wn+=.12*rt*ht)):rt>.02&&ht>0?wn=.07+.28*rt*(.45+.55*ht):ht>=0?wn=.07+.05*ht:wn=.03,ce>.05&&(wn+=.12*ce*(ht>=0?1:-.6)),wn=Math.max(0,wn);let Ps=It*wn,ts=y-Ps,ns=ke(-(lr/o)/Math.max(g,4)-ts*(5+1.8*rt),-2.4,2.4),ur=this.assist*(Cs?1:.72)*(ht<0?1.55:1)*(1+.3*rt),fr=rt>0?ke((rt-.2)/.25,0,1)*ke((Math.abs(y)-.004)/.03,0,1)*ke(ht,0,1):0,Ma=Math.max(ke((Math.abs(y)-.075)/.07,0,1),fr),ba=(1-Math.exp(-e*(4.4+3.2*v)*ur))*Ma;Pe+=(ns-Pe)*ba,Fe=ns,Ge=Ps,Ze=ht}if(this.omega=ke(Pe,-4.6,4.6),this.yaw+=this.omega*e,this.vx+=j*e,this.vz+=$*e,!this.reverse&&C<.04&&I<.04&&Math.abs(g)<.95&&m<1.3){let It=Math.exp(-e*18);this.vx*=It,this.vz*=It,Math.hypot(this.vx,this.vz)<.32&&(this.vx=0,this.vz=0)}this.x+=this.vx*e,this.z+=this.vz*e;let Xe=n.locate(this.x,this.z,li.s,this._loc2);this.s=Xe.s,this.d=Xe.d,this.roadY=Xe.frame.y;let _t=Xe.frame,vn=n.wallLeft!==void 0?n.wallLeft:Lm.wallLeft,Vt=n.wallRight!==void 0?n.wallRight:Lm.wallRight;this.crashCooldown>0&&(this.crashCooldown-=e),this.scrape=Math.max(0,this.scrape-e*3.2);{let It=Math.sin(_t.h),ht=Math.cos(_t.h),Ti=-ht,Cs=It,wn=this.vx*It+this.vz*ht,Ps=this.vx*Ti+this.vz*Cs,ts=0,ns=0,ur=0,fr=0,Ma=!1,ba=2.06,af=.86;for(let cf=0;cf<2;cf++){let lf=this.yaw-_t.h,hf=Math.cos(lf),uf=Math.sin(lf),ff=!1;for(let wa=0;wa<4;wa++){let Sa=wa<2?ba:-ba,Ea=wa&1?-af:af,Ta=Sa*hf+Ea*uf,wo=-Sa*uf+Ea*hf,Aa=this.d+wo,Fn=0,So=0;if(Aa<vn?(Fn=1,So=vn-Aa):Aa>Vt&&(Fn=-1,So=Aa-Vt),!Fn)continue;ff=!0,Ma=!0,this.x+=Ti*Fn*So,this.z+=Cs*Fn*So,this.d+=Fn*So;let h0=Ps-this.omega*Ta,Eo=-Fn*h0,Cl=this.x+Math.sin(this.yaw)*Sa-Math.cos(this.yaw)*Ea,Pl=this.z+Math.cos(this.yaw)*Sa+Math.sin(this.yaw)*Ea;if(this.contactSide=Fn>0?-1:1,this.contactX=Cl,this.contactZ=Pl,Eo>.02){let Ll=Fn>0,u0=(Ll?.26:.1)*Yu(.5,5,Eo),df=Ll?.18:.32,Ra=r.Izz*(Ll?2.6:3),Ca=(1+u0)*Eo/(1/o+Ta*Ta/Ra);Ps+=Fn*Ca/o,this.omega-=Ta*Fn*Ca/Ra;let f0=wn+this.omega*wo,pf=ke(-f0/(1/o+wo*wo/Ra),-df*Ca,df*Ca);wn+=pf/o,this.omega+=wo*pf/Ra,Eo>ts&&(ts=Eo,ns=Fn>0?-1:1,ur=Cl,fr=Pl)}ns||(ns=Fn>0?-1:1,ur=Cl,fr=Pl)}if(!ff)break}this.vx=It*wn+Ti*Ps,this.vz=ht*wn+Cs*Ps,this.omega=ke(this.omega,-4.6,4.6),Ma&&(this.scrape=Math.max(this.scrape,ke(.34+ts*.16,.34,1)),this.contactX=ur,this.contactZ=fr),ns&&ts>.8&&this.crashCooldown<=0&&(this.events.push({type:"impact",strength:ts,side:ns,x:ur,z:fr}),this.lastCollision=ts,this.crashCooldown=.22)}let yn=this.yaw,Pt=Math.sin(yn),$e=Math.cos(yn),vo=-Math.cos(yn),Lt=Math.sin(yn),Wn=this.vx*Pt+this.vz*$e,yo=this.vx*vo+this.vz*Lt,Qi=xo,hr=D;this.axFilt+=(ke(Qi,-14,14)-this.axFilt)*Math.min(1,e*11),this.ayFilt+=(ke(hr,-16,16)-this.ayFilt)*Math.min(1,e*9);let ot=this.susp,Ei=ke(-this.axFilt*.0065,-.067,.058),_o=ke(-this.ayFilt*.0048,-.072,.072),Ln=this.s,Mo=this.d,_a=Math.cos(yn-_t.h),bo=Math.sin(yn-_t.h),e0=r.A+r.B,$i=.8,es=(It,ht)=>this._relief(Ln+It*_a-ht*bo,Mo+It*bo+ht*_a),t0=(es(r.A*.9,-$i)+es(r.A*.9,$i)+es(-r.B*.9,-$i)+es(-r.B*.9,$i))*.25*this.profile.relief,n0=(es(r.A*.9,-$i)+es(r.A*.9,$i)-(es(-r.B*.9,-$i)+es(-r.B*.9,$i)))/(2*e0)*this.profile.relief,rf=ke(m/16,0,1);ot.heaveT=t0*rf;let i0=168,s0=20,r0=190,o0=21,a0=205,c0=22;ot.heaveV+=(i0*(ot.heaveT-ot.heave)-s0*ot.heaveV)*e,ot.heave+=ot.heaveV*e,ot.pitchV+=(r0*(Ei-ot.pitch)-o0*ot.pitchV)*e,ot.pitch+=ot.pitchV*e,ot.rollV+=(a0*(_o-ot.roll)-c0*ot.rollV)*e,ot.roll+=ot.rollV*e,this.heave=ot.heave,this.pitch=ke(ot.pitch,-.11,.11),this.roll=ke(ot.roll,-.11,.11),this.bump=ke(n0*rf*60+ot.heaveV*.35,-1,1),this.vLong=Wn,this.vLat=yo,this.speed=Math.hypot(this.vx,this.vz),this.beta=Math.abs(Wn)>1.5?Math.atan2(yo,Math.abs(Wn)):0,this.alphaF=Se,this.alphaR=Ne;let l0=Math.max(0,De-fe)/(fe+1);this.wheelSpin=ke(l0*2.2+(q?C*.55*(1-this.awd):0)+(Math.abs(Wn)<2.5&&C>.6?C*.35*(1-this.awd):0),-1,3),this.ax=ke(Qi,-14,14),this.ay=ke(hr,-16,16),this.driveF=Q,this.Dr=fe,this.Df=Oe,this.fx=_t;let of=Math.abs(oe);this.telemetry={speed:this.speed,vLong:this.vLong,vLat:this.vLat,beta:this.beta,alphaR:Ne,alphaF:Se,steer:this.steer,wheelAngle:T,steerInput:this.steerIn,steerLimit:S,rpm:this.rpm,gear:this.gear,reverse:this.reverse,throttle:C,brake:I,hand:B,rearSlipSpeed:of,wheelSpin:this.wheelSpin,shifting:H,drifting:this.speed>6.5&&Math.abs(this.beta)>.16&&!this.reverse,sliding:of>2.2||Math.abs(this.beta)>.14,omegaCmd:Fe,bT:Ge,into:Ze,Fy:lr,Dr:fe,Df:Oe,frontLoad:be,rearLoad:se,awd:this.awd,scrape:this.scrape,heave:this.heave,pitch:this.pitch,roll:this.roll,brakeDrift:rt}}};function _1(s=2800){let e=hn(4242),t=new jt(1,1),n=new bs;n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv);let i=new Float32Array(s*3),r=new Float32Array(s),o=new Float32Array(s);for(let l=0;l<s;l++)i[l*3]=e()*36,i[l*3+1]=e()*20,i[l*3+2]=e()*40,r[l]=e(),o[l]=.2+e()*e()*.72;n.setAttribute("aOffset",new en(i,3)),n.setAttribute("aSpeed",new en(r,1)),n.setAttribute("aLen",new en(o,1)),n.instanceCount=s,n.boundingSphere=new Ot(new L,1e6);let a=new ct({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:In,uniforms:{uTime:{value:0},uCam:{value:new L},uWind:{value:new L(2.6,0,1.1)},uOpacity:{value:.26},uColor:{value:new de(12372690)}},vertexShader:`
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
    `}),c=new Ae(n,a);return c.frustumCulled=!1,c.renderOrder=9,c.name="rain",c}var Ku=class{constructor(e,t=90){this.N=t,this.rng=hn(771);let n=new jt(1,1),i=this.geo=new bs;i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("uv",n.attributes.uv),this.aPos=new en(new Float32Array(t*3),3),this.aData=new en(new Float32Array(t*3),3),this.aPos.setUsage(bn),this.aData.setUsage(bn),i.setAttribute("iPos",this.aPos),i.setAttribute("iData",this.aData),i.instanceCount=0,i.boundingSphere=new Ot(new L,1e6);let r=new ct({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:mn,side:at,uniforms:{},vertexShader:`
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
      `});this.mesh=new Ae(i,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.name="rainSplash",e.add(this.mesh),this.list=[];for(let o=0;o<t;o++)this.list.push({alive:!1,x:0,y:0,z:0,age:0,life:.4,size:.2,alpha:.7});this.cursor=0}spawn(e,t,n){let i=this.rng,r=null;for(let o=0;o<this.N;o++){let a=this.list[this.cursor];if(this.cursor=(this.cursor+1)%this.N,!a.alive){r=a;break}}r&&(r.alive=!0,r.x=e,r.y=t,r.z=n,r.age=0,r.life=.24+i()*.24,r.size=.11+i()*.15,r.alpha=.34+i()*.28)}update(e){let t=0,n=this.aPos.array,i=this.aData.array;for(let r=0;r<this.N;r++){let o=this.list[r];if(o.alive){if(o.age+=e,o.age>=o.life){o.alive=!1;continue}n[t*3]=o.x,n[t*3+1]=o.y,n[t*3+2]=o.z,i[t*3]=o.size,i[t*3+1]=o.age/o.life,i[t*3+2]=o.alpha,t++}}this.geo.instanceCount=t,this.aPos.needsUpdate=!0,this.aData.needsUpdate=!0}};function M1(s=520){let e=hn(31337),t=new jt(1,1),n=new bs;n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv);let i=new Float32Array(s*3),r=new Float32Array(s*4);for(let c=0;c<s;c++)i[c*3]=e()*32,i[c*3+1]=e()*14,i[c*3+2]=e()*32,r[c*4]=e(),r[c*4+1]=.055+e()*.075,r[c*4+2]=e(),r[c*4+3]=e();n.setAttribute("aOff",new en(i,3)),n.setAttribute("aSeed",new en(r,4)),n.instanceCount=s,n.boundingSphere=new Ot(new L,1e6);let o=new ct({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:In,side:at,uniforms:{uTime:{value:0},uCam:{value:new L},uAmount:{value:0},uTint:{value:new de(1,.82,.88)}},vertexShader:`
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
    `}),a=new Ae(n,o);return a.frustumCulled=!1,a.renderOrder=8,a.name="petals",a}var dl=null;function b1(){if(dl)return dl;let s=document.createElement("canvas");s.width=256,s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(128,64,4,128,64,124);return t.addColorStop(0,"rgba(255,255,255,0.55)"),t.addColorStop(.45,"rgba(255,255,255,0.26)"),t.addColorStop(.8,"rgba(255,255,255,0.07)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.save(),e.translate(128,64),e.scale(1,.5),e.translate(-128,-64),e.fillRect(0,0,256,128),e.restore(),dl=new cn(s),dl}var pl=class{constructor(e){this.scene=e,this.group=new wt,this.group.name="weather",e.add(this.group),this.rain=_1(2800),this.group.add(this.rain),this.petals=M1(520),this.group.add(this.petals),this.splashes=new Ku(e,90),this.rainAmt=1,this.petalAmt=0,this.mistScale=1,this.time=0,this.spawnAcc=0,this._f={};let t=hn(909);this.mists=[];let n=b1();for(let i=0;i<18;i++){let r=new Oi({map:n,color:14673380,transparent:!0,opacity:.05+t()*.065,depthWrite:!1,depthTest:!0,fog:!1,blending:In,rotation:(t()-.5)*.5}),o=new ms(r),a=16+t()*22,c=a*(.32+t()*.16);o.scale.set(a,c,1),o.renderOrder=5,this.group.add(o),this.mists.push({s:o,x:(t()-.5)*46,y:-1.5+t()*9,z:-40+t()*62,vx:.5+t()*1.1,vz:-.25-t()*.5,base:o.material.opacity,ph:t()*6.28})}}setRainAmount(e){this.rainAmt=Math.max(0,Math.min(1,e)),this.rain.material.uniforms.uOpacity.value=.26*this.rainAmt,this.rain.visible=this.rainAmt>.01}setMode(e){if(!e)return;this.setRainAmount(e.rain),this.petalAmt=e.petals||0;let t=this.petals.material.uniforms;t.uAmount.value=this.petalAmt,this.petals.visible=this.petalAmt>.01,e.id==="fuji"?t.uTint.value.setRGB(1,.86,.9):e.id==="sakura"?t.uTint.value.setRGB(1,.8,.87):t.uTint.value.setRGB(1,.82,.88),this.mistScale=e.mistScale??1;for(let n of this.mists)n.s.material.color.set(e.mist??14673380),n.s.material.opacity=n.base*this.mistScale}update(e,t,n,i){this.time+=e;let r=this.rain.material.uniforms;r.uTime.value=this.time,r.uCam.value.copy(t.position);let o=this.petals.material.uniforms;o.uTime.value=this.time,o.uCam.value.copy(t.position);let a=t.position.x,c=t.position.y,l=t.position.z;for(let h of this.mists){h.x+=h.vx*e,h.z+=h.vz*e,h.x>26&&(h.x-=52),h.z<-46&&(h.z+=72);let u=h.s;u.position.set(a+h.x,c+h.y+Math.sin(this.time*.21+h.ph)*.6,l+h.z),u.material.opacity=h.base*this.mistScale*(.8+.2*Math.sin(this.time*.33+h.ph))}if(n&&i!==void 0){this.spawnAcc+=e*78*this.rainAmt;let h=0,u=this.splashes.rng,f=this._f;for(;this.spawnAcc>=1&&h++<5;){this.spawnAcc-=1;let d=i-3+u()*u()*34,g=-4.15+u()*8.3;n.frameAt(d,f);let x=g,m=f.y+.012-Math.abs(x)*.006+(1-Math.abs(x)/4.3)*.035+.012;this.splashes.spawn(f.x+f.rx*x,m,f.z+f.rz*x)}}this.splashes.update(e)}};var Ts=340;function w1(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=hn(1337);t.globalCompositeOperation="lighter";for(let i=0;i<96;i++){let r=n()*Math.PI*2,o=Math.sqrt(n())*256*.235,a=256*.5+Math.cos(r)*o,c=256*.5+Math.sin(r)*o*.94,l=256*(.09+n()*.16),h=t.createRadialGradient(a,c,0,a,c,l),u=.05+n()*.085;h.addColorStop(0,`rgba(255,255,255,${u})`),h.addColorStop(.55,`rgba(255,255,255,${u*.55})`),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.beginPath(),t.arc(a,c,l,0,Math.PI*2),t.fill()}{let i=document.createElement("canvas");i.width=i.height=256;let r=i.getContext("2d");r.globalCompositeOperation="lighter";for(let a=0;a<46;a++){let c=n()*Math.PI*2,l=Math.sqrt(n())*256*.2,h=256*.5+Math.cos(c)*l,u=256*.5+Math.sin(c)*l*.92,f=256*(.17+n()*.15),d=r.createRadialGradient(h,u,f*.2,h,u,f);d.addColorStop(0,"rgba(255,255,255,0.95)"),d.addColorStop(.62,"rgba(255,255,255,0.72)"),d.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=d,r.beginPath(),r.arc(h,u,f,0,Math.PI*2),r.fill()}t.globalCompositeOperation="destination-in",t.drawImage(i,0,0);let o=t.createRadialGradient(256*.5,256*.5,256*.27,256*.5,256*.5,256*.495);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,256,256),t.globalCompositeOperation="source-over"}{let i=t.getImageData(0,0,256,256);for(let r=0;r<i.data.length;r+=4)i.data[r+3]=Math.min(255,Math.round(255*Math.pow(i.data[r+3]/255,.7)*1.3));t.putImageData(i,0,0)}return new cn(e)}function S1(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,244,210,0.95)"),t.addColorStop(.42,"rgba(255,170,70,0.42)"),t.addColorStop(1,"rgba(255,110,20,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new cn(s)}var ml=class{constructor(e,t,n){this.scene=e,this.rng=hn(2024),this.floorY=.03;let i=new jt(1,1),r=this.geo=new bs;r.index=i.index,r.setAttribute("position",i.attributes.position),r.setAttribute("uv",i.attributes.uv),this.aPos=new en(new Float32Array(Ts*3),3),this.aData=new en(new Float32Array(Ts*4),4),this.aTint=new en(new Float32Array(Ts*3),3),this.aPos.setUsage(bn),this.aData.setUsage(bn),this.aTint.setUsage(bn),r.setAttribute("iPos",this.aPos),r.setAttribute("iData",this.aData),r.setAttribute("iTint",this.aTint),r.instanceCount=0,r.boundingSphere=new Ot(new L,1e6);let o=new ct({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:In,uniforms:{uMap:{value:w1()},uFogColor:{value:new de(t)},uFogDensity:{value:n}},vertexShader:`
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
      `});this.mesh=new Ae(r,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.name="smoke",e.add(this.mesh),this.P=[];for(let l=0;l<Ts;l++)this.P.push({alive:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:1,s0:.5,s1:2,a0:.4,rot:0,rotV:0,drag:1.8,rise:.4,r:1,g:1,b:1,grow:.7,fadeIn:.12,seed:0});this.cursor=0;let a=150;this.sparks={N:a,list:[],cursor:0};let c=new He;this.spPos=new Float32Array(a*3).fill(-9999),this.spCol=new Float32Array(a*3),c.setAttribute("position",new Le(this.spPos,3)),c.setAttribute("color",new Le(this.spCol,3)),this.sparkPoints=new Yr(c,new Xs({map:S1(),color:16777215,vertexColors:!0,size:.13,sizeAttenuation:!0,transparent:!0,opacity:1,blending:mn,depthWrite:!1,fog:!1})),this.sparkPoints.frustumCulled=!1,this.sparkPoints.renderOrder=8,e.add(this.sparkPoints);for(let l=0;l<a;l++)this.sparks.list.push({alive:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:.5,heat:1})}setFog(e,t){this.mesh.material.uniforms.uFogColor.value.set(e),this.mesh.material.uniforms.uFogDensity.value=t}clear(){for(let t of this.P)t.alive=!1;this.cursor=0,this.geo.instanceCount=0;for(let t of this.sparks.list)t.alive=!1;let e=this.spPos;for(let t=0;t<e.length;t++)e[t]=-9999;this.spCol.fill(0),this.sparkPoints.geometry.attributes.position.needsUpdate=!0,this.sparkPoints.geometry.attributes.color.needsUpdate=!0}_emit(e,t,n,i,r,o,a){let c=null;for(let h=0;h<Ts;h++){let u=this.P[this.cursor];if(this.cursor=(this.cursor+1)%Ts,!u.alive){c=u;break}}c||(c=this.P[this.cursor],this.cursor=(this.cursor+1)%Ts),c.alive=!0,c.x=e,c.y=t,c.z=n,c.vx=i,c.vy=r,c.vz=o,c.age=0,c.life=a.life,c.s0=a.s0,c.s1=a.s1,c.a0=a.a0,c.rot=a.rot??this.rng()*6.28,c.rotV=a.rotV??(this.rng()-.5)*.8,c.drag=a.drag??1.9,c.rise=a.rise??.55,c.grow=a.grow??.72,c.fadeIn=a.fadeIn??.1,c.seed=this.rng();let l=a.tint||[1,1,1];return c.r=l[0],c.g=l[1],c.b=l[2],c}tyreSmoke(e,t,n,i,r,o,a,c=1){let l=this.rng,h=c>.9?2:1;for(let u=0;u<h;u++){let f=.55+l()*1.4;this._emit(e+(l()-.5)*.42,t+.08+l()*.14,n+(l()-.5)*.48,i*.52+o*f*.8+(l()-.5)*.8,.34+l()*.74,r*.52+a*f*.8+(l()-.5)*.8,{life:1.15+l()*1.1,s0:.34+l()*.22,s1:1.9+l()*1.55,a0:(.44+l()*.18)*(.6+.4*c),tint:[.95+l()*.04,.96+l()*.03,.98+l()*.02],drag:1.85+l()*.5,rise:.4+l()*.36,grow:.68,fadeIn:.04,rotV:(l()-.5)*1})}}tyreMist(e,t,n,i,r,o,a,c=1){let l=this.rng;this._emit(e+(l()-.5)*.6,t+.05+l()*.08,n+(l()-.5)*.6,i*.46+o*(.5+l()*1),.08+l()*.24,r*.46+a*(.5+l()*1),{life:1.5+l()*1.15,s0:.3+l()*.2,s1:2.5+l()*1.8,a0:(.17+l()*.12)*(.5+.5*c),tint:[.9+l()*.04,.92+l()*.03,.95+l()*.02],drag:1.5+l()*.4,rise:.08+l()*.14,grow:.86,fadeIn:.12,rotV:(l()-.5)*.5})}spray(e,t,n,i,r,o=1){let a=this.rng;this._emit(e+(a()-.5)*.3,t+.06,n+(a()-.5)*.3,i*.36+(a()-.5)*.9,.6+a()*.9*o,r*.36+(a()-.5)*.9,{life:.55+a()*.62,s0:.22+a()*.18,s1:1.25+a()*1.05,a0:.13+a()*.09,tint:[.86,.9,.95],drag:2.3,rise:.25,grow:.8,fadeIn:.08,rotV:(a()-.5)*.6})}burst(e,t,n,i,r,o=1){let a=this.rng,c=Math.min(10,3+Math.floor(o*1.6));for(let l=0;l<c;l++){let h=(.8+a()*2.6)*(.5+o);this._emit(e,t+.1+a()*.3,n,i*h+(a()-.5)*2.2,.6+a()*1.8,r*h+(a()-.5)*2.2,{life:.75+a()*.75,s0:.3+a()*.25,s1:1.5+a()*1.35,a0:.22+a()*.15,tint:[.88,.88,.86],drag:2.4,rise:.15,grow:.74,fadeIn:.03,rotV:(a()-.5)*1.8})}}sparkBurst(e,t,n,i,r,o=1){let a=this.rng,c=this.sparks,l=Math.min(28,7+Math.floor(o*8));for(let h=0;h<l;h++){let u=c.list[c.cursor];c.cursor=(c.cursor+1)%c.N,u.alive=!0,u.age=0,u.life=.28+a()*.55,u.x=e,u.y=t+a()*.15,u.z=n;let f=1.2+a()*4.8*Math.min(2.4,.6+o);u.vx=(i+(a()-.5)*1.3)*f,u.vy=.8+a()*2.9,u.vz=(r+(a()-.5)*1.3)*f,u.heat=.75+a()*.35}}update(e){let t=0,n=this.aPos.array,i=this.aData.array,r=this.aTint.array;for(let l=0;l<Ts;l++){let h=this.P[l];if(!h.alive)continue;if(h.age+=e,h.age>=h.life){h.alive=!1;continue}let u=Math.exp(-h.drag*e);h.vx*=u,h.vz*=u,h.vy=h.vy*u+h.rise*e,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e,h.rot+=h.rotV*e;let f=h.age/h.life,d=1-Math.pow(1-f,1.9),g=h.s0+(h.s1-h.s0)*d*(.6+.4*h.grow+(1-h.grow)*.5),x=Math.min(1,f/Math.max(.001,h.fadeIn)),m=Math.pow(Math.max(0,1-f),1.55),p=h.a0*x*m;p<.003||(n[t*3]=h.x,n[t*3+1]=h.y,n[t*3+2]=h.z,i[t*4]=g,i[t*4+1]=h.rot,i[t*4+2]=p,i[t*4+3]=h.seed,r[t*3]=h.r,r[t*3+1]=h.g,r[t*3+2]=h.b,t++)}this.geo.instanceCount=t,this.aPos.needsUpdate=!0,this.aData.needsUpdate=!0,this.aTint.needsUpdate=!0,this.aPos.addUpdateRange?.(0,t*3);let o=this.sparks,a=this.spPos,c=this.spCol;for(let l=0;l<o.N;l++){let h=o.list[l];if(!h.alive){a[l*3+1]=-9999;continue}if(h.age+=e,h.age>=h.life){h.alive=!1,a[l*3+1]=-9999,c[l*3]=c[l*3+1]=c[l*3+2]=0;continue}h.vy-=12.5*e,h.vx*=.985,h.vz*=.985,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e;let u=this.floorY!==void 0?this.floorY:.03;h.y<u&&(h.y=u,h.vy=Math.abs(h.vy)*.35,h.vx*=.6,h.vz*=.6),a[l*3]=h.x,a[l*3+1]=h.y,a[l*3+2]=h.z;let f=1-h.age/h.life,d=f*f*h.heat;c[l*3]=Math.min(1.6,1.55*d+.08*f),c[l*3+1]=Math.min(1.2,.95*d*f+.16*d),c[l*3+2]=Math.min(1,.5*d*d*f)}this.sparkPoints.geometry.attributes.position.needsUpdate=!0,this.sparkPoints.geometry.attributes.color.needsUpdate=!0}};var ju={ae86:{lz:-2.3,lx:.6,half:.25,life:.78,power:.46},r34:{lz:-2.48,lx:.62,half:.21,life:.62,power:.26}},oo=96,Qs=2,E1=4.3,T1=.045;function Dm(s,e){return s.y+.012-Math.abs(e)*.006+(1-Math.min(1,Math.abs(e)/E1))*.035+.034}var A1=`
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
`,R1=`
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
`,gl=class{constructor(e){this.time=0,this.gain=1,this.carGain=1,this.carId="ae86",this.pts=[[],[]],this.travel=[0,0],this.intensity=0,this.boostVis=0;let t=Qs*oo*2;this.pos=new Float32Array(t*3),this.uv=new Float32Array(t*2),this.data=new Float32Array(t*3);for(let o=0;o<t;o++)this.data[o*3]=-1e3;let n=new Uint16Array((oo-1)*Qs*6),i=0;for(let o=0;o<oo-1;o++)for(let a=0;a<Qs;a++){let c=a*oo*2+o*2;n[i++]=c,n[i++]=c+2,n[i++]=c+1,n[i++]=c+1,n[i++]=c+2,n[i++]=c+3}let r=this.geometry=new He;r.setAttribute("position",new Le(this.pos,3).setUsage(bn)),r.setAttribute("uv",new Le(this.uv,2).setUsage(bn)),r.setAttribute("aData",new Le(this.data,3).setUsage(bn)),r.setIndex(new Le(n,1)),r.setDrawRange(0,0),r.boundingSphere=new Ot(new L,1e6),this.material=new ct({uniforms:{uTime:{value:0},uColor:{value:new de(.86,.045,.02)},uHead:{value:new me(0,0)}},vertexShader:A1,fragmentShader:R1,transparent:!0,depthWrite:!1,depthTest:!0,blending:mn,side:at,fog:!1,toneMapped:!0}),this.mesh=new Ae(r,this.material),this.mesh.name="tailTrail",this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.matrixAutoUpdate=!1,e.add(this.mesh),this._loc={}}setCar(e){ju[e]&&(this.carId=e,this.clear())}clear(){for(let e=0;e<Qs;e++)this.pts[e].length=0,this.travel[e]=0;this.intensity=0,this.geometry.setDrawRange(0,0)}update(e,t){this.time+=e,t&&this._emit(e,t),this._flush(),this.material.uniforms.uTime.value=this.time}_emit(e,t){let n=ju[t.car]||ju.ae86,i=Math.max(0,t.speed||0),r=Math.max(0,t.brake||0),o=Math.max(0,t.hand||0),a=1+Math.min(1.5,r*.85+o*.6);this.boostVis=a;let c=Math.min(1,i/6.5),l=this.gain*this.carGain*n.power*c*c*(.42+.36*a+.16*c);if(this.intensity=l,c<=.001)return;let h=t.road,u=t.s-1.8,f=t.yaw,d=Math.sin(f),g=Math.cos(f),x=-Math.cos(f),m=Math.sin(f),p=n.half*(.82+.14*a+.1*Math.min(1,i/26)),y=t.x+d*n.lz,v=t.z+g*n.lz,b=this._loc,A=!1;for(let w=0;w<Qs;w++){let E=w===0?-1:1,S=y+x*(n.lx*E),_=v+m*(n.lx*E);h.locate(S,_,u,b);let M=b.frame,P=b.d,F=Math.max(-4.26,Math.min(4.26,P-p)),U=Math.max(-4.26,Math.min(4.26,P+p)),T=M.x+M.rx*P,C=M.z+M.rz*P,I=this.pts[w],B=I[I.length-1],z=B?Math.hypot(T-B.cx,C-B.cz):1e9;B&&(z>5.5||this.time-B.t>.7)&&(I.length=0);let O=I[I.length-1];if(!(O&&z<T1)){for(O&&(this.travel[w]+=z),I.push({cx:T,cz:C,xl:M.x+M.rx*F,zl:M.z+M.rz*F,yl:Dm(M,F),xr:M.x+M.rx*U,zr:M.z+M.rz*U,yr:Dm(M,U),t:this.time,inten:l,life:n.life,v:this.travel[w]*.55});I.length>oo;)I.shift();A=!0}}A&&(this._dirty=!0)}_flush(){let e=Math.min(this.pts[0].length,this.pts[1].length);if(e<2){this.geometry.setDrawRange(0,0);return}let t=this.pos,n=this.uv,i=this.data;for(let o=0;o<Qs;o++){let a=this.pts[o],c=o*oo*2,l=a.length-e;for(let h=0;h<e;h++){let u=a[l+h],f=(c+h*2)*3,d=(c+h*2)*2;t[f]=u.xl,t[f+1]=u.yl,t[f+2]=u.zl,t[f+3]=u.xr,t[f+4]=u.yr,t[f+5]=u.zr,n[d]=0,n[d+1]=u.v,n[d+2]=1,n[d+3]=u.v,i[f]=u.t,i[f+1]=u.inten,i[f+2]=u.life,i[f+3]=u.t,i[f+4]=u.inten,i[f+5]=u.life}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.uv.needsUpdate=!0,this.geometry.attributes.aData.needsUpdate=!0,this.geometry.setDrawRange(0,(e-1)*Qs*6);let r=this.material.uniforms.uHead.value;r.x=this.travel[0]*.55,r.y=this.travel[1]*.55}};var Nm={ae86:{lx:.695,lz:-1.135,half:.105,life:26,power:1},r34:{lx:.745,lz:-1.33,half:.115,life:24,power:.9}},ua=1200,ao=2,$s=4.3,C1=.09,Um=.28;function Fm(s,e,t){return Math.max(e,Math.min(t,s))}function Bm(s,e){return s.y+.012-Math.abs(e)*.006+(1-Math.min(1,Math.abs(e)/$s))*.035+.04}var P1=`
  attribute vec3 aData;
  uniform float uTime;
  varying vec2 vUv;
  varying float vFade;
  varying float vInt;
  varying float vFog;
  void main() {
    vUv = uv;
    float age = max(0.0, uTime - aData.x);
    float life = max(0.05, aData.z);
    float k = clamp(1.0 - age / life, 0.0, 1.0);
    vFade = smoothstep(0.0, 0.16, k);
    vInt = aData.y;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vFog = length(mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`,L1=`
  uniform vec3 uColor;
  uniform vec3 fogColor;
  uniform float fogDensity;
  varying vec2 vUv;
  varying float vFade;
  varying float vInt;
  varying float vFog;
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x),
               mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    float x = vUv.x * 2.0 - 1.0;
    float ax = abs(x);
    float body = smoothstep(1.0, 0.8, ax) * smoothstep(0.0, 0.3, 1.0 - ax);
    float streak = 0.6 + 0.24 * vnoise(vec2(vUv.x * 8.0, vUv.y * 1.7));
    float grain = 0.8 + 0.2 * vnoise(vec2(vUv.x * 19.0, vUv.y * 9.0));
    float a = body * streak * grain * vFade * vInt;
    float fog = 1.0 - exp(-fogDensity * fogDensity * vFog * vFog);
    vec3 col = mix(uColor, fogColor, clamp(fog, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(a, 0.0, 0.82));
  }
`,xl=class{constructor(e,t,n){this.time=0,this.intensity=0,this.emitting=!1,this.pts=[[],[]],this.travel=[0,0],this.lastT=[-1,-1],this._loc={};let i=ao*ua*2;this.pos=new Float32Array(i*3),this.uv=new Float32Array(i*2),this.data=new Float32Array(i*3),this.idx=new Uint16Array((ua-1)*ao*6);let r=this.geometry=new He;r.setAttribute("position",new Le(this.pos,3).setUsage(bn)),r.setAttribute("uv",new Le(this.uv,2).setUsage(bn)),r.setAttribute("aData",new Le(this.data,3).setUsage(bn)),r.setIndex(new Le(this.idx,1).setUsage(bn)),r.setDrawRange(0,0),r.boundingSphere=new Ot(new L,1e6),this.material=new ct({uniforms:{uTime:{value:0},uColor:{value:new de(.012,.011,.009)},fogColor:{value:new de(t)},fogDensity:{value:n}},vertexShader:P1,fragmentShader:L1,transparent:!0,depthWrite:!1,depthTest:!0,blending:In,side:at,toneMapped:!0}),this.mesh=new Ae(r,this.material),this.mesh.name="skidMarks",this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.matrixAutoUpdate=!1,e.add(this.mesh)}clear(){for(let e=0;e<ao;e++)this.pts[e].length=0,this.travel[e]=0,this.lastT[e]=-1;this.intensity=0,this.emitting=!1,this.geometry.setDrawRange(0,0)}update(e,t){this.time+=e,this._prune(),t&&this._emit(t),this._dirty&&(this._flush(),this._dirty=!1),this.material.uniforms.uTime.value=this.time}_prune(){for(let e=0;e<ao;e++){let t=this.pts[e];for(;t.length&&(this.time-t[0].t>t[0].life||t.length>ua);)t.shift(),this._dirty=!0}}_emit(e){let t=Nm[e.car]||Nm.ae86,n=Math.abs(e.vLat||0),i=Math.max(0,e.wheelSpin||0),r=Math.max(0,e.hand||0),o=Math.max(0,e.brake||0),a=Math.max(0,e.throttle||0),c=Math.max(0,n-.85)/4.2,l=Math.max(0,i-.08)*.85,h=c+l+r*.95+Math.max(0,o-.78)*2.6,u=Math.max(0,e.speed||0),f=u>1.2?Fm((u-1.2)/4,.25,1):i>.25&&a>.4?.7:0,d=Fm(h*f*t.power,0,1);this.intensity=d;let g=d>.06;if(this.emitting=g,!g)return;let x=e.road,m=e.yaw,p=Math.sin(m),y=Math.cos(m),v=-Math.cos(m),b=Math.sin(m),A=t.half,w=this._loc,E=!1;for(let S=0;S<ao;S++){let _=S===0?-1:1,M=e.x+p*t.lz+v*(t.lx*_),P=e.z+y*t.lz+b*(t.lx*_);x.locate(M,P,e.s,w);let F=w.frame,U=Math.max(-$s+.18,Math.min($s-.18,w.d)),T=Math.max(-$s+.03,Math.min($s-.03,U-A)),C=Math.max(-$s+.03,Math.min($s-.03,U+A)),I=F.x+F.rx*U,B=F.z+F.rz*U,z=this.pts[S],O=z[z.length-1],W=O?Math.hypot(I-O.cx,B-O.cz):1e9;if(O&&W<C1&&this.time-O.t<Um)continue;let Y=!O||this.time-O.t>Um||W>6;O&&Y?this.travel[S]=0:O&&(this.travel[S]+=W),z.push({cx:I,cz:B,xl:F.x+F.rx*T,yl:Bm(F,T),zl:F.z+F.rz*T,xr:F.x+F.rx*C,yr:Bm(F,C),zr:F.z+F.rz*C,t:this.time,inten:d,life:t.life,brk:Y,v:this.travel[S]*.5}),this.lastT[S]=this.time,E=!0}E&&(this._dirty=!0)}_flush(){let e=this.pos,t=this.uv,n=this.data,i=this.idx,r=0;for(let o=0;o<ao;o++){let a=this.pts[o],c=Math.min(a.length,ua),l=a.length-c,h=o*ua;for(let u=0;u<c;u++){let f=a[l+u],d=(h+u)*2,g=d*3,x=d*2;if(e[g]=f.xl,e[g+1]=f.yl,e[g+2]=f.zl,e[g+3]=f.xr,e[g+4]=f.yr,e[g+5]=f.zr,t[x]=0,t[x+1]=f.v,t[x+2]=1,t[x+3]=f.v,n[g]=f.t,n[g+1]=f.inten,n[g+2]=f.life,n[g+3]=f.t,n[g+4]=f.inten,n[g+5]=f.life,u>0&&!f.brk){let m=(h+u-1)*2,p=(h+u)*2;i[r++]=m,i[r++]=p,i[r++]=m+1,i[r++]=m+1,i[r++]=p,i[r++]=p+1}}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.uv.needsUpdate=!0,this.geometry.attributes.aData.needsUpdate=!0,this.geometry.index.needsUpdate=!0,this.geometry.setDrawRange(0,r)}};var vl=class{constructor(){this.ctx=null,this.started=!1,this.volume=.62,this.muted=!1,this.ready=!1,this.levels={engine:0,screech:0,wind:0}}ensure(){if(this.ctx)return!0;try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;let t=this.ctx=new e,n=this.master=t.createGain();n.gain.value=this.volume;let i=t.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=18,i.ratio.value=4,i.attack.value=.006,i.release.value=.22,n.connect(i),i.connect(t.destination);let r=Math.floor(t.sampleRate*2.1),o=t.createBuffer(1,r,t.sampleRate),a=o.getChannelData(0),c=12345;for(let B=0;B<r;B++)c=Math.imul(c,1664525)+1013904223|0,a[B]=(c>>>9&32767)/16384-1;this.noiseBuf=o;let l=()=>{let B=t.createBufferSource();return B.buffer=o,B.loop=!0,B.start(),B};this.synthBus=t.createGain(),this.synthBus.gain.value=1,this.synthBus.connect(n);let h=t.createGain();h.gain.value=.55;let u=t.createWaveShaper(),f=new Float32Array(1024);for(let B=0;B<1024;B++){let z=B/512-1;f[B]=Math.tanh(z*2.3)*.86}u.curve=f,u.oversample="2x";let d=t.createBiquadFilter();d.type="lowpass",d.frequency.value=900,d.Q.value=.9;let g=this.engOut=t.createGain();g.gain.value=1e-4,h.connect(u),u.connect(d),d.connect(g),g.connect(this.synthBus),this.engFilter=d,this.oscs=[];let x=(B,z,O)=>{let W=t.createOscillator();W.type=B,W.frequency.value=60*z;let Y=t.createGain();return Y.gain.value=O,W.connect(Y),Y.connect(h),W.start(),this.oscs.push({o:W,mult:z,g:Y,base:O}),W};x("sawtooth",1,.42),x("square",.5,.34),x("sawtooth",2,.16),x("triangle",.25,.42);let m=l(),p=t.createBiquadFilter();p.type="bandpass",p.frequency.value=150,p.Q.value=.8;let y=t.createGain();y.gain.value=.35,m.connect(p),p.connect(y),y.connect(h),this.exhBp=p;let v=l(),b=t.createBiquadFilter();b.type="bandpass",b.frequency.value=1250,b.Q.value=1.6;let A=t.createBiquadFilter();A.type="peaking",A.frequency.value=2300,A.gain.value=5,A.Q.value=1.2;let w=this.scG=t.createGain();w.gain.value=1e-4,v.connect(b),b.connect(A),A.connect(w),w.connect(this.synthBus),this.scBp=b;let E=l(),S=t.createBiquadFilter();S.type="lowpass",S.frequency.value=420,S.Q.value=.4;let _=this.wG=t.createGain();_.gain.value=1e-4,E.connect(S),S.connect(_),_.connect(this.synthBus);let M=l(),P=t.createBiquadFilter();P.type="highpass",P.frequency.value=1800;let F=t.createBiquadFilter();F.type="lowpass",F.frequency.value=6800;let U=this.rG=t.createGain();U.gain.value=.05,M.connect(P),P.connect(F),F.connect(U),U.connect(this.synthBus);let T=l(),C=t.createBiquadFilter();C.type="bandpass",C.frequency.value=950,C.Q.value=.6;let I=this.sG=t.createGain();return I.gain.value=1e-4,T.connect(C),C.connect(I),I.connect(this.synthBus),this.ready=!0,!0}catch(e){return console.warn("audio init failed",e),!1}}start(){this.ensure()&&(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.started=!0)}setMuted(e){this.muted=!!e,this.master&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.03)}update(e,t){if(!this.ready||!this.started||this.ctx.state!=="running")return;let n=this.ctx.currentTime,i=Be(e.rpm||900,700,8600),r=Be(e.throttle||0,0,1),o=Be(e.speed||0,0,80),a=Be(e.slip||0,0,1.4),c=i/30,l=1+Math.sin(n*7)*.004;for(let f of this.oscs)f.o.frequency.setTargetAtTime(c*f.mult*l,n,.035);let h=.055+r*.085+i/8200*.06+Math.min(.05,a*.05);this.engOut.gain.setTargetAtTime(h*(e.reverse?.8:1),n,.045),this.engFilter.frequency.setTargetAtTime(420+i*.36+r*1500+a*600,n,.05),this.exhBp.frequency.setTargetAtTime(120+i*.045,n,.06);let u=Be(a,0,1.25);this.scG.gain.setTargetAtTime(u*.16*(.7+.3*Math.sin(n*31)*.2+.15),n,.05),this.scBp.frequency.setTargetAtTime(1050+o*22+u*420,n,.08),this.wG.gain.setTargetAtTime(Be(o/42,0,1.2)*.11,n,.08),this.sG.gain.setTargetAtTime(Be(o/30,0,1.1)*.075+u*.04,n,.06),this.levels={engine:h,screech:u,wind:o}}};var Om=s=>document.getElementById(s);function fa(s,e){return String(Math.floor(s)).padStart(e,"0")}function zm(s){s=Math.max(0,s);let e=Math.floor(s/60),t=Math.floor(s%60),n=Math.floor(s*100%100);return`${fa(e,2)}:${fa(t,2)}:${fa(n,2)}`}var yl=class{constructor(){this.el={};for(let n of["hud","rpmBars","gearHud","speedHud","rpmHud","timeHud","totalScoreHud","runFill","resetBtn","centerMessage","centerTitle","centerSub","toast","startScreen","resultsScreen","loadingScreen","loadStatus","startBtn","restartBtn","garagePanel","garageClose","carFileBtn","carFileInput","resultsGarageBtn","crashFlash","titleBackdrop","finalScore","finalBest","finalTime","finalSpeed","pauseScreen","pauseModes","pauseMuteBtn","studioTitle","specYear","specName","specEngine","specPower","specWeight","specZero","specTop","specTorque","specDrive","specGear","specBarPower","specBarGrip","specBarDrift","specBarWeight"])this.el[n]=Om(n);let e=this.el.rpmBars;this.bars=[];let t=14;if(e){e.innerHTML="";for(let n=0;n<t;n++){let i=document.createElement("i");n>=9&&i.classList.add("red"),e.appendChild(i),this.bars.push(i)}}this.N=t,this._last={rpmLit:-1,gear:"",speed:"",rpm:"",time:"",score:"",runFill:-1},this._msgTimer=0,this._toastTimer=0}setLoading(e){this.el.loadStatus&&(this.el.loadStatus.textContent=e)}showHud(e){this.el.hud&&(this.el.hud.classList.toggle("is-hidden",!e),this.el.hud.setAttribute("aria-hidden",e?"false":"true"))}setTitleMode(e){document.body.classList.toggle("title-mode",e)}showScreen(e,t){let n=this.el[e]||Om(e);n&&n.classList.toggle("is-hidden",!t)}setStudioSpecs(e,t){if(!t)return;let n=this.el,i=(a,c)=>{n[a]&&(n[a].textContent=c)};i("specYear",t.year),i("specName",t.name),i("specEngine",t.engine),i("specPower",t.power),i("specWeight",t.weight),i("specZero",t.zero.toFixed(2)),i("specTop",t.top),i("specTorque",t.torque),i("specDrive",t.drive),i("specGear",t.gearbox),i("studioTitle",t.title||t.code||"");let r=t.weights||{},o=a=>`${Math.round(Math.max(0,Math.min(1,a||0))*100)}%`;n.specBarPower&&(n.specBarPower.style.width=o(Math.max(r.power||0,(r.zero||0)*.82))),n.specBarGrip&&(n.specBarGrip.style.width=o(r.grip)),n.specBarDrift&&(n.specBarDrift.style.width=o(r.drift)),n.specBarWeight&&(n.specBarWeight.style.width=o(r.weight)),document.body.dataset.car=e}_setRpm(e,t){let n=Math.ceil(Math.min(1,Math.max(0,(e-800)/7300))*this.N),i=Math.max(0,Math.min(this.N,n));if(i===this._last.rpmLit)return;let r=this._last.rpmLit;this._last.rpmLit=i;for(let o=0;o<this.N;o++)this.bars[o].classList.toggle("on",o<i)}updateHud(e){if(!this.el.hud)return;this._setRpm(e.rpm,e.throttle);let t=e.reverse?"R":String(e.gear);t!==this._last.gear&&(this._last.gear=t,this.el.gearHud.textContent=t);let n=fa(Math.round(Math.abs(e.kmh)*1),3);n!==this._last.speed&&(this._last.speed=n,this.el.speedHud.textContent=n);let i=fa(Math.round(e.rpm),4);i!==this._last.rpm&&(this._last.rpm=i,this.el.rpmHud.textContent=i);let r=zm(e.time);r!==this._last.time&&(this._last.time=r,this.el.timeHud.textContent=r);let o=String(Math.round(e.score));o!==this._last.score&&(this._last.score=o,this.el.totalScoreHud.textContent=o);let a=Math.round(Math.min(1,Math.max(0,e.runFill))*100)/100;a!==this._last.runFill&&(this._last.runFill=a,this.el.runFill.style.transform=`scaleX(${a})`)}showMessage(e,t="",n="",i=1.8){let r=this.el.centerMessage;r&&(clearTimeout(this._msgTimer),this.el.centerTitle.textContent=e,this.el.centerSub.textContent=t,r.className="show "+n,this._msgTimer=setTimeout(()=>{r.className=n},i*1e3))}toast(e,t=!1,n=2.2){let i=this.el.toast;i&&(i.textContent=e,i.className="show"+(t?" gold":""),clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{i.className=t?"gold":""},n*1e3))}flash(e=1){let t=this.el.crashFlash;t&&(t.style.transition="none",t.style.opacity=String(Math.min(.85,.5*e)),requestAnimationFrame(()=>{t.style.transition="opacity 0.45s ease-out",t.style.opacity="0"}))}openGarage(e){this.el.garagePanel&&(this.el.garagePanel.classList.toggle("open",e),this.el.garagePanel.setAttribute("aria-hidden",e?"false":"true"))}showResults(e){this.el.resultsScreen&&(this.el.finalScore.textContent=String(Math.round(e.score)),this.el.finalBest.textContent=String(Math.round(e.best)),this.el.finalTime.textContent=zm(e.time).replace(/:/g,"."),this.el.finalSpeed.innerHTML=`${String(Math.round(e.topSpeed))} <small>KM/H</small>`,this.showScreen("resultsScreen",!0))}};var _l=class extends ps{constructor(e=null){super();let t=new si;t.deleteAttribute("uv");let n=new it({side:an}),i=new it,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let o=new Jr(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Ae(t,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new Ae(t,i);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new Ae(t,i);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new Ae(t,i);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new Ae(t,i);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new Ae(t,i);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let d=new Ae(t,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let g=new Ae(t,co(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new Ae(t,co(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new Ae(t,co(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new Ae(t,co(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let y=new Ae(t,co(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let v=new Ae(t,co(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function co(s){let e=new Nt;return e.color.setScalar(s),e}var er={ae86:{name:"SPRINTER TRUENO AE86",title:"TRUENO AE86",year:"1985",code:"AE86",power:128,torque:149,weight:940,zero:6.57,top:198,drive:"RWD",gearbox:"5MT",engine:"4A-GE 1.6L NA \xB7 16V DOHC",weights:{power:.42,zero:.5,grip:.72,drift:.94,weight:1}},r34:{name:"SKYLINE GT-R R34 V\xB7spec II",title:"SKYLINE GT-R R34",year:"2001",code:"BNR34",power:328,torque:392,weight:1570,zero:4.02,top:256,drive:"AWD ATTESA E-TS",gearbox:"6MT",engine:"RB26DETT 2.6L Twin-Turbo I6",weights:{power:.92,zero:.88,grip:.86,drift:.66,weight:.56}}};function I1(){let s=document.createElement("canvas");s.width=s.height=256;let e=s.getContext("2d"),t=e.createRadialGradient(128,128,10,128,128,128);t.addColorStop(0,"rgba(10, 12, 16, 0.62)"),t.addColorStop(.42,"rgba(10, 12, 16, 0.42)"),t.addColorStop(.74,"rgba(10, 12, 16, 0.13)"),t.addColorStop(1,"rgba(10, 12, 16, 0.0)"),e.fillStyle=t,e.fillRect(0,0,256,256);let n=new cn(s);return n.colorSpace=dt,n}var Ml=class{constructor(e,t,n){this.renderer=e,this.stageScene=t,this.dom=n,this.active=!1,this.car=null,this.kind="ae86",this.scene=new ps,this.camera=new Ht(29,16/9,.1,160),this.scene.add(this.camera);let i=new Bi(e),r=new _l;this.envRT=i.fromScene(r,.035),this.envTex=this.envRT.texture,this.envTex.name="studioEnv",i.dispose(),r.traverse?.(l=>{l.geometry&&l.geometry.dispose?.(),l.material&&l.material.dispose?.()}),this.hemi=new Zr(16777215,13618116,.62),this.scene.add(this.hemi),this.key=new Kn(16775407,2.35),this.key.position.set(4.2,6.4,5.2),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024);let o=this.key.shadow.camera;o.near=1,o.far=26,o.left=-5.2,o.right=5.2,o.top=5.2,o.bottom=-5.2,this.key.shadow.bias=-9e-4,this.key.shadow.normalBias=.03,this.key.shadow.radius=5,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new Kn(14674431,.85),this.fill.position.set(-6,3.8,3.2),this.scene.add(this.fill),this.rim=new Kn(16777215,2.9),this.rim.position.set(-2.4,4.6,-6.2),this.scene.add(this.rim),this.low=new Kn(16774114,.42),this.low.position.set(3.2,.7,2),this.scene.add(this.low);let a=new Ae(new jt(40,40),new Ic({opacity:.17}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,a.name="studioFloor",this.scene.add(a),this.contact=new Ae(new jt(3.6,6.2),new Nt({map:I1(),transparent:!0,depthWrite:!1,opacity:.72,fog:!1,toneMapped:!1})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=.003,this.contact.renderOrder=1,this.scene.add(this.contact),this.orbit={yaw:.62,pitch:.215,zoom:1,idle:0,dragging:!1,lx:0,ly:0},this.view={dist:10.9,ty:.52,phone:0},this.autoRotate=.17,this.resetView(!0),this.dom.addEventListener("pointerdown",l=>{if(!(!this.active||l.button!==0)){this.orbit.dragging=!0,this.orbit.lx=l.clientX,this.orbit.ly=l.clientY,this.orbit.idle=0,this.dom.style.cursor="grabbing";try{this.dom.setPointerCapture(l.pointerId)}catch{}}}),window.addEventListener("pointermove",l=>{if(!this.orbit.dragging)return;let h=l.clientX-this.orbit.lx,u=l.clientY-this.orbit.ly;this.orbit.lx=l.clientX,this.orbit.ly=l.clientY,this.orbit.idle=0,this.orbit.yaw-=h*.0062,this.orbit.pitch=Be(this.orbit.pitch+u*.0032,.035,.62)});let c=()=>{this.orbit.dragging&&(this.orbit.dragging=!1,this.dom.style.cursor="")};window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c),this.dom.addEventListener("wheel",l=>{this.active&&(l.preventDefault(),this.orbit.zoom=Be(this.orbit.zoom*(1+l.deltaY*85e-5),.72,1.5),this.orbit.idle=0)},{passive:!1})}resetView(e=!1){let t=this.kind==="r34"?{dist:11.8,ty:.58}:{dist:10.9,ty:.52};this.view.dist=t.dist,this.view.ty=t.ty,this.orbit.yaw=.66,this.orbit.pitch=.215,this.orbit.zoom=1,this.orbit.idle=0,e&&(this.orbit.idle=1)}setView(e,t,n=1){e!==void 0&&(this.orbit.yaw=e),t!==void 0&&(this.orbit.pitch=t),this.orbit.zoom=n,this.orbit.idle=0}_studioize(e){this.car=e,this.kind=e.kind==="r34"?"r34":"ae86",this.envStates=[],this.hidden=[],e.root.getWorldPosition?.(new L),this.scene.add(e.root),e.root.position.set(0,0,0),e.root.rotation.set(0,0,0),e.root.visible=!0,e.model&&(e.model.rotation.set(0,0,0),e.model.position.set(0,0,0),e.model.rotation.y=0),e.bodyTilt&&e.bodyTilt.rotation.set(0,0,0),e.blob&&(this.hidden.push([e.blob,e.blob.visible]),e.blob.visible=!1),e.root.traverse(t=>{if(t.isSprite||t.isLight){this.hidden.push([t,t.visible]),t.visible=!1;return}if(t.isMesh&&t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)if(i){if(i.blending===mn){this.hidden.push([t,t.visible]),t.visible=!1;continue}i.isMeshStandardMaterial&&!this.envStates.some(r=>r.m===i)&&(this.envStates.push({m:i,envMap:i.envMap,envMapIntensity:i.envMapIntensity}),i.envMap=this.envTex,i.envMapIntensity=(i.userData.baseEnvIntensity??i.envMapIntensity??1)*.86,i.needsUpdate=!0)}}});for(let t of["FL","FR","RL","RR"]){let n=e.wheels&&e.wheels[t];n&&(n.steer&&(n.steer.rotation.y=0),n.spin&&(n.spin.rotation.x=0))}this.contact.scale.set(this.kind==="r34"?1.1:1,this.kind==="r34"?1.08:1,1),this.resetView(!1)}_restore(){let e=this.car;if(e){for(let t of this.envStates||[])t.m.envMap=t.envMap,t.m.envMapIntensity=t.envMapIntensity,t.m.needsUpdate=!0;for(let[t,n]of this.hidden||[])t.visible=n;this.envStates=[],this.hidden=[],this.stageScene.add(e.root),e.root.visible=!1,e.blob&&(e.blob.visible=!0),this.car=null}}show(e){e&&(this.active&&this.car===e||(this.active&&this._restore(),this.active=!0,this._studioize(e)))}hide(){this.active&&(this._restore(),this.active=!1,this.orbit.dragging=!1,this.dom.style.cursor="")}switchCar(e){!this.active||!e||this.car!==e&&(this._restore(),this._studioize(e))}update(e){if(!this.active)return;let t=this.orbit;t.idle+=e,!t.dragging&&t.idle>2.6&&(t.yaw+=this.autoRotate*e)}render(){if(!this.active)return;let e=this.renderer,t=this.camera,n=this.orbit,i=e.getSize(new me),r=Math.max(1,i.x),o=Math.max(1,i.y);t.aspect=r/o,t.fov=o<560?36:31,t.updateProjectionMatrix();let a=Math.min(410,r*.94),c=Be(r>720?a/r:0,0,.5),l=this.view.dist*n.zoom*(r<760?1.32:1),h=Math.cos(n.pitch),u=Math.sin(n.pitch),f=Math.sin(n.yaw)*h*l,d=Math.cos(n.yaw)*h*l,g=this.view.ty+u*l;t.position.set(f,g,d);let x=Math.cos(n.yaw),m=-Math.sin(n.yaw),p=Math.tan(t.fov*Math.PI/180*.5)*t.aspect*l,y=c*p*1*x,v=c*p*1*m;t.lookAt(y,this.view.ty-.04,v),this.key.target.position.set(y*.35,this.view.ty*.6,v*.35);let b=e.getRenderTarget(),A=e.autoClear,w=e.shadowMap.autoUpdate;e.getClearColor(this._cc||(this._cc=new de));let E=e.getClearAlpha();e.setRenderTarget(null),e.autoClear=!0,e.shadowMap.autoUpdate=!0,e.setClearColor(16777215,1),e.info.reset(),e.render(this.scene,t),e.setClearColor(this._cc,E),e.autoClear=A,e.shadowMap.autoUpdate=w,e.setRenderTarget(b)}};var Ie=new yl,Zu=document.getElementById("stage"),le=new $c(Zu);le.resize(window.innerWidth,window.innerHeight);window.addEventListener("resize",()=>le.resize(window.innerWidth,window.innerHeight));window.addEventListener("pointermove",s=>{if(Pn&&El&&Qe.freeCam){Qe.freeCam.yaw-=s.movementX*.0032,Qe.freeCam.pitch=Be(Qe.freeCam.pitch-s.movementY*.0026,-1.35,1.35);return}if(Bt!=="title"||nn)return;da=Be((s.clientX/Math.max(1,window.innerWidth)-.5)*2,-1,1),pa=Be((s.clientY/Math.max(1,window.innerHeight)-.5)*2,-1,1);let e=document.querySelector("#titleBackdrop .tb-bg"),t=document.querySelector("#titleBackdrop .tb-fg");e&&(e.style.transform=`translate3d(${(-da*9).toFixed(1)}px, ${(-pa*7).toFixed(1)}px, 0) scale(1.035)`),t&&(t.style.transform=`translate3d(${(-da*15).toFixed(1)}px, ${(-pa*11).toFixed(1)}px, 0) scale(1.05)`)});window.addEventListener("pointerleave",()=>{da=0,pa=0;let s=document.querySelector("#titleBackdrop .tb-bg"),e=document.querySelector("#titleBackdrop .tb-fg");s&&(s.style.transform="translate3d(0, 0, 0) scale(1.035)"),e&&(e.style.transform="translate3d(0, 0, 0) scale(1.05)")});Zu.addEventListener("pointerdown",s=>{!Pn||s.button!==0||(El=!0,Zu.setPointerCapture(s.pointerId))});window.addEventListener("pointerup",()=>{El=!1});var Zi=!1,Bt="title",nn=!1,Ju=!1,sn=!1,Pn=!1,El=!1,lo=0,bl=0,da=0,pa=0,xn=null,tn=null,or=0,st,ji,rn,St,Qn,xt,Tt,un,Rs,V,Xi=null,wi="pine",D1={},Hm={throttle:0,brake:0,hand:0,steer:0},Rt=Object.create(null),ef=[{back:4.45,height:1.74,look:4.6,lookUp:.82,fov:54,side:1,fovAdd:9},{back:3.95,height:1.34,look:3.6,lookUp:.76,fov:57,side:.72,fovAdd:9},{bumper:!0,fov:64,fovAdd:8}],Qe={mode:0,pos:new L(0,3,-8),look:new L(0,1,0),camYaw:0,fov:57,shake:0,snap:!0,fovKick:0,pitchKick:0,rollCam:0,buzz:0},Ft={x:0,z:0,vx:0,vz:0,y:0,vy:0};function wl(s,e){return Math.atan2(Math.sin(s-e),Math.cos(s-e))}var Wi={theta:.63,radius:7.05,height:1.42,lookAhead:.35,lookSide:.95,lookUp:.62,fov:38},km={px:0,py:0,pz:0,lx:0,ly:0,lz:0,fov:Wi.fov};function Gm(s,e){let t=V.yaw,n=Math.sin(t),i=Math.cos(t),r=-Math.cos(t),o=Math.sin(t),a=V.roadY,c=xt&&xt.kind==="r34"?1:0,l=Wi.theta+Math.sin(s*.23)*.14+Math.sin(s*.11+1.2)*.05,h=Wi.radius+c*.5+Math.sin(s*.17+.4)*.22,u=Wi.height+c*.06+Math.sin(s*.29)*.045,f=Math.cos(l)*h,d=Math.sin(l)*h;e.px=V.x+n*f+r*d,e.pz=V.z+i*f+o*d,e.py=a+u;let g=Wi.lookSide+c*.08;return e.lx=V.x+n*Wi.lookAhead+r*g,e.lz=V.z+i*Wi.lookAhead+o*g,e.ly=a+Wi.lookUp,e.fov=Wi.fov,e}function qi(s){let e=Gm(s,km),t=le.camera,n=-Math.cos(V.yaw),i=Math.sin(V.yaw);lo+=(da-lo)*.08,bl+=(pa-bl)*.08,t.position.set(e.px+n*lo*.34,e.py-bl*.18,e.pz+i*lo*.34),t.lookAt(e.lx+n*lo*.18,e.ly-bl*.1,e.lz+i*lo*.18),Math.abs(t.fov-e.fov)>.01&&(t.fov=e.fov,t.updateProjectionMatrix())}function N1(s){or+=s,sf(s,Hm),qi(or);let e=le.camera;st.update(V.s),ji.update(s,e,st.road,V.s),st.updateBackdrop(e),rn.update(s*.5),le.updateShadow({x:V.x,y:V.roadY,z:V.z}),ya(s),ft.uTime.value=performance.now()*.001;let t=le.grade.uniforms;t.uSpeed.value=0,t.uTime.value=ft.uTime.value,St&&St.update(s,null),le.render(s)}function U1(){let s=Gm(or,km),e=V.yaw,t=Math.sin(e),n=Math.cos(e),i=-Math.cos(e),r=Math.sin(e),o=s.px-V.x,a=s.pz-V.z,c=Math.atan2(o*i+a*r,o*t+a*n);c<0&&(c+=Math.PI*2),tn={t:0,dur:1.8,theta0:c,r0:Math.hypot(o,a),h0:s.py-V.roadY,fov0:s.fov},Qe.snap=!0,Qe.camYaw=V.yaw,Qe.fov=s.fov}var pe={seed:1,time:0,score:0,chain:0,chainTimer:0,chainMax:1.45,combo:0,comboTimer:0,wasDrifting:!1,smokeAcc:0,seedLabel:""};async function F1(){Ie.showScreen("loadingScreen",!0),Ie.setLoading("LOADING");let s=new Zo,e=null,t=!1,n=new Promise(v=>{e=v});s.onLoad=()=>{t=!0,e&&e()},s.onProgress=(v,b,A)=>{let w=A>0?Math.round(b/A*100):0;w>0&&Ie.setLoading(`LOADING  ${Math.min(99,w)}%`)},s.onError=v=>console.warn("asset failed:",v);let i=performance.now(),r=window.__bootLog={},[o,a,c]=await Promise.all([le.loadEnvironment(Lp,s),wm(s),Am(s)]);r.models=Math.round(performance.now()-i),Ie.setLoading("LOADING");let l=Sm(s,a);r.kit=Math.round(performance.now()-i),t||await n,r.textures=Math.round(performance.now()-i);let h=le.scene;st=new cl(h,l,a),ji=new pl(h),rn=new ml(h,el,tl),St=new gl(h),Qn=new xl(h,el,tl),Tt={ae86:c},h.add(c.root),Rs=new vl,V=new fl;let u="ae86";try{u=localStorage.getItem("tougeCar")||"ae86"}catch{}fo(Tt[u]?u:"ae86");let f=new URLSearchParams(location.search),d=f.get("seed"),g=d!==null&&d!==""?parseInt(d,10)>>>0:Math.random()*4294967295>>>0,x="pine";try{x=localStorage.getItem("tougeMode")||"pine"}catch{}let m=-1;try{let v=parseInt(localStorage.getItem("tougeQuality"),10);v>=0&&v<=2&&(m=v)}catch{}Jn=m>=0?m:W1()?2:1;let p=(f.get("mode")||"").toLowerCase(),y=ri[p]?p:ri[x]?x:"pine";z1(),st.setMode(y),Tl(g),ma(y,{rebuild:!1,silent:!0}),qi(0),V1(),O1(),xn=new Ml(le.renderer,le.scene,le.renderer.domElement),Ie.setStudioSpecs(un,er[un]),r.world=Math.round(performance.now()-i),po(),Ie.setLoading("WARMING"),await B1(),le.updateProbe(le.scene,V.x,V.roadY+1.15,V.z),le.probe.timer=0,qi(0);try{for(let v of["ae86","r34"])Tt[v]&&(xn.show(Tt[v]),xn.render());xn.hide()}catch(v){console.warn("studio warm",v);try{xn.hide()}catch{}}for(let v in Tt)Tt[v].root.visible=v===un;r.warm=Math.round(performance.now()-i),window.Touge=uo,window.__touge=uo.debug,le.resize(window.innerWidth,window.innerHeight),qi(0),or=0,Ie.setLoading("READY"),Ie.showScreen("loadingScreen",!1),Ie.setTitleMode(!0),Ie.showScreen("startScreen",!0),Ie.showHud(!1),Zi=!0,uo.ready=!0,window.TOUGE_READY=!0,Bt="title",Ki=performance.now()/1e3,requestAnimationFrame($m),Cm().then(v=>{Tt.r34=v,v.root.traverse(A=>{A.isMesh&&(A.castShadow=!1)}),h.add(v.root),v.root.visible=un==="r34",le.reflection&&le.reflection.hide&&le.reflection.hide.push(v.root),le.probe&&le.probe.hide&&le.probe.hide.push(v.root),le.probe&&le.probe.ready&&Vm();let b=document.getElementById("carR34Btn");b&&(b.disabled=!1),u==="r34"&&Bt==="title"&&un==="ae86"&&fo("r34"),Ie.setStudioSpecs(un,er[un])}).catch(v=>console.warn("R34 load failed",v))}async function B1(){let s=performance.now(),e=window.__warmLog=[],t=o=>e.push([o,Math.round(performance.now()-s),le.renderer.info.programs.length]),n=le.renderer,i=[],r=()=>{for(let o of i)o.parent&&o.parent.remove(o),o.geometry.dispose();i.length=0};try{qi(0),st.updateLOD(V.s,!0),le.scene.traverse(f=>{f.isLight&&f.castShadow&&le.updateShadow({x:V.x,y:V.roadY,z:V.z})});let o=new Set;for(let f of Object.values(st.kit))f&&f.isMaterial&&o.add(f);le.scene.traverse(f=>{let d=f.material;if(d)for(let g of Array.isArray(d)?d:[d])g&&g.isMaterial&&o.add(g)});for(let f of o){let d=new Ae(new jt(.05,.05),f);d.name="warmKit",d.frustumCulled=!1,le.scene.add(d),i.push(d)}le.scene.updateMatrixWorld(!0),le.updateShadow({x:V.x,y:V.roadY,z:V.z}),ji.update(.008,le.camera,st.road,V.s),le.scene.updateMatrixWorld(!0),t("setup"),le.composer||le._buildComposer(),n.setRenderTarget(le.composer.readBuffer);let a=n.compile(le.scene,le.camera),c=Math.max(1,a.size),l=!1,h=performance.now();for(;a.size;){for(let f of[...a]){let d=n.properties.get(f).currentProgram;if(!d||!d.program){a.delete(f);continue}let g=!1;try{g=d.isReady()}catch{g=!0}g&&a.delete(f)}if(l||(l=!0,t("queued"),e[e.length-1].push(c)),!a.size)break;if(performance.now()-h>45e3){e.push(["timeout",Math.round(performance.now()-s),a.size]);break}Ie.setLoading(`WARMING  ${Math.round((c-a.size)/c*100)}%`),await new Promise(f=>setTimeout(f,16))}r(),n.setRenderTarget(null),t("linked"),Ie.setLoading("WARMING"),qi(0),le.setQuality(2);let u=wi;for(let f of[...Uu.filter(d=>d!==u),u]){wi!==f&&ma(f,{silent:!0});for(let d of["ae86","r34"]){for(let g in Tt){let x=Tt[g],m=g===d;x.root.visible=!0,Qm(x.root,V.x,V.roadY+.028,V.z,V.yaw,V.roadHeading??V.yaw,V.grade||0);let p={steer:0,vLong:0,brake:0,hand:0,headlights:m};x.kind==="r34"?Xu(x,.016,p):Wu(x,.016,p)}st.updateLOD(V.s,!0),le.updateShadow({x:V.x,y:V.roadY,z:V.z}),le.render(.016)}le.updateProbe(le.scene,V.x,V.roadY+1.15,V.z)}po();for(let f in Tt)Tt[f].root.visible=f===un;sf(.016,Hm),st.updateLOD(V.s,!0),le.updateShadow({x:V.x,y:V.roadY,z:V.z}),ya(0),qi(.4),document.body.classList.add("hero-live"),t("render1"),le.render(.016),t("render2")}catch(o){console.warn("warmup",o);try{n.setRenderTarget(null),po()}catch{}}r(),st.updateLOD(V.s,!0),le.updateShadow({x:V.x,y:V.roadY,z:V.z}),qi(0)}function Vm(){for(let s of["ae86","r34"]){let e=Tt[s];e&&e.root.traverse(t=>{if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&i.isMeshStandardMaterial&&!i.userData.probeApplied&&(i.userData.probeApplied=!0,i.userData.baseEnvIntensity=i.envMapIntensity,i.envMap=le.probe.texture,i.envMapIntensity=i.envMapIntensity*1.18)})}}function O1(){let s=le.reflection;s.enabled=!0,s.onHide=n=>{st.setReflectionPass(n),ji.group.visible=!n,rn.mesh.visible=!n,rn.sparkPoints.visible=!n,St&&(St.mesh.visible=!n),Qn&&(Qn.mesh.visible=!n),xt&&xt.blob&&(xt.blob.visible=!n)};let e=le.probe;le.initProbe()&&Vm(),e.enabled=!0,e.hide=[Tt.ae86.root,ji.group,rn.mesh,rn.sparkPoints,St.mesh,Qn.mesh],Tt.r34&&e.hide.push(Tt.r34.root),e.onHide=n=>st.setProbePass(n),ya(0)}var Qu=1;function ya(s){let e=le.reflection,t=le.probe,n=rr(),i=n===2;if(e.planeY=V.roadY+.028,e.ox=V.x,e.oz=V.z,e.strength=(ri[wi].refl??1)*Qu*(i?.92:1),e.enabled=Qu>0&&n>=1,ft.uReflParams.value.x=e.enabled?e.strength:0,ft.uReflBoost.value=i?.55:0,t.enabled&&t.ready){t.timer+=s;let r=i?.4:.9,o=i?3:14,a=Math.hypot(V.x-t.lastX,V.z-t.lastZ);(t.timer>=r||a>o)&&le.updateProbe(le.scene,V.x,V.roadY+1.15,V.z)&&(t.timer=0)}}function z1(){for(let s of["modeSelect","pauseModes"]){let e=document.getElementById(s);if(e){e.innerHTML="";for(let t of Uu){let n=ri[t],i=document.createElement("button");i.className="mode-btn"+(t===wi?" is-active":""),i.dataset.mode=t,i.type="button",i.setAttribute("role","radio"),i.setAttribute("aria-checked",t===wi?"true":"false"),i.title=n.name,i.innerHTML=`<span class="mode-num">${n.num}</span><span class="mode-name">${n.name}</span>`,i.addEventListener("click",()=>{ma(t),i.blur()}),e.appendChild(i)}}}}function H1(){for(let s of document.querySelectorAll(".mode-btn")){let e=s.dataset.mode===wi;s.classList.toggle("is-active",e),s.setAttribute("aria-checked",e?"true":"false")}}function ma(s,e={}){if(!ri[s])return;let n=wi!==s;wi=s;let i=ri[s];le&&le.setMode(i),st&&st.setMode(s,V?V.s:void 0,{rebuild:e.rebuild!==!1}),ji&&ji.setMode(i),rn&&rn.setFog(i.fog,i.fogDensity),ft&&(ft.uRain.value=i.rain,ft.uWet.value=i.wet,ft.uPetal.value=i.petalFloor??0,ft.uGrassTint.value.setRGB(i.terrainTint[0],i.terrainTint[1],i.terrainTint[2]),ft.uBright.value=i.bright??0),H1(),le&&le.probe&&le.probe.ready&&(le.probe.timer=1e9);try{localStorage.setItem("tougeMode",s)}catch{}n&&Bt!=="title"&&!e.silent&&Ie&&Ie.toast(i.name,!0,1.4)}function Tl(s){pe.seed=s>>>0||1,pe.seedLabel=pe.seed.toString(16).toUpperCase().padStart(8,"0"),pe.time=0,pe.score=0,pe.chain=0,pe.chainTimer=0,pe.combo=0,pe.comboTimer=0,pe.wasDrifting=!1,pe.smokeAcc=0,st.setSeed(pe.seed,ro);let e=st.road.frameAt(ro,{});V.resetOnRoad(e,1.55),Qe.camYaw=V.yaw,Qe.snap=!0,Qe.shake=0,Qe.fov=ef[Qe.mode].fov,Qe.fovKick=0,Qe.rollCam=0,Qe._wasShifting=!1,rn&&rn.clear(),St&&St.clear(),Qn&&Qn.clear(),Ie&&(Ie._last.score="",Ie._last.time="",Ie._last.runFill=-1,Ie._last.rpm="",Ie._last.speed="",Ie._last.gear="",Ie.updateHud({rpm:V.rpm,gear:V.gear,kmh:0,time:0,score:0,runFill:0,reverse:!1,throttle:0}))}function tf(){!Zi||Bt==="playing"||(Rs.start(),Bt==="title"&&(nn&&Yi(!1),sn&&tr(!1),U1(),Ie.setTitleMode(!1),Ie.showScreen("startScreen",!1),Ie.showHud(!0),Bt="playing",ar(),bi=0,Ki=performance.now()/1e3,nr=16.7,ir=0,va=0,Ie.showMessage("DESCENT",`SEED ${pe.seedLabel}`,"",2)))}function tr(s){Zi&&(s=!!s&&Bt==="playing"&&!nn,sn!==s&&(sn=s,document.body.classList.toggle("is-paused",s),Ie.showScreen("pauseScreen",s),ar(),Ki=performance.now()/1e3,s&&Ie.toast("PAUSED",!1,.9)))}function ga(s=!Pn){if(!(!Zi||Bt!=="playing"||nn||sn&&s)&&(s=!!s,Pn!==s)){if(Pn=s,El=!1,s){let e=le.camera.getWorldDirection(new L);Qe.freeCam={px:le.camera.position.x,py:le.camera.position.y,pz:le.camera.position.z,yaw:Math.atan2(e.x,e.z),pitch:Math.asin(Be(e.y,-1,1))}}else Qe.freeCam=null,Qe.snap=!0;document.body.classList.toggle("photo-mode",s),ar(),Ki=performance.now()/1e3,Ie.toast(s?"PHOTO MODE":"PHOTO MODE OFF",!1,1.2)}}function Wm(){Zi&&(Pn&&ga(!1),nn&&Yi(!1),sn=!1,document.body.classList.remove("is-paused"),Ie.showScreen("pauseScreen",!1),Bt="title",Tl(pe.seed),tn=null,or=0,Ie.setTitleMode(!0),Ie.showHud(!1),Ie.showScreen("startScreen",!0),qi(0),ar(),Ki=performance.now()/1e3)}function Xm(){Rs.start(),sn&&tr(!1),nn&&Yi(!1),Tl(Math.random()*4294967295>>>0),Ie.showScreen("pauseScreen",!1),Ie.showHud(!0),Bt="playing",ar(),tn&&(tn=null),Qe.snap=!0,bi=0,Ki=performance.now()/1e3,nr=16.7,ir=0,va=0,Ie.showMessage("RUN",`SEED ${pe.seedLabel}`,"",1.8)}function nf(){if(Bt!=="playing"||!Zi||sn)return;let s=Be(V.s,ro-16,V.s+.01),e=st.road.frameAt(s,{});V.resetOnRoad(e,0),Qe.camYaw=V.yaw,Qe.snap=!0,Qe.shake=0,pe.chain=0,pe.chainTimer=0,pe.combo=0,pe.wasDrifting=!1,bi=0,Ie.toast("RESET",!0,1.5)}function k1(){if(Xi)return{throttle:Be(Xi.throttle||0,0,1),brake:Be(Xi.brake||0,0,1),hand:Be(Xi.hand||0,0,1),steer:Be(Xi.steer||0,-1,1)};let s=Rt.KeyW||Rt.ArrowUp,e=Rt.KeyS||Rt.ArrowDown,t=Rt.KeyA||Rt.ArrowLeft,n=Rt.KeyD||Rt.ArrowRight;return{throttle:s?1:0,brake:e?1:0,hand:Rt.Space?1:0,steer:(n?1:0)-(t?1:0)}}function G1(s){if(!s)return!1;let e=s.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||s.isContentEditable}window.addEventListener("keydown",s=>{if(!G1(s.target)&&(Rt[s.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&(Bt!=="title"||s.code==="Space")&&s.preventDefault(),!s.repeat)){if(s.code==="Enter"&&Bt==="title"&&!nn){tf();return}if(s.code==="Escape"){if(Pn){ga(!1);return}if(nn){Yi(!1);return}if(sn){tr(!1);return}if(Bt==="playing"){tr(!0);return}return}if(s.code==="KeyF"&&Bt==="playing"&&!nn&&!sn){ga();return}if(!Pn){if(s.code==="KeyP"){if(nn||Bt!=="playing")return;tr(!sn);return}if(!(Bt!=="playing"||sn)){if(s.code==="KeyR"){nf();return}if(s.code==="KeyC"){Qe.mode=(Qe.mode+1)%ef.length,Qe.snap=!0,Ie.toast(["CHASE CAM","LOW CHASE CAM","BUMPER CAM"][Qe.mode],!1,1.1);return}if(s.code==="KeyM"){jm();return}if(s.code==="KeyG"){Yi();return}}}}});window.addEventListener("keyup",s=>{Rt[s.code]=!1});window.addEventListener("blur",()=>{for(let s in Rt)Rt[s]=!1});var qm={ae86:1,r34:.55},$u={};function Ym(s){let e=$u[s];return typeof e=="number"?e:qm[s]??.75}function Km(s,e){!s||!s.root||s.root.traverse(t=>{t.isMesh&&(t.castShadow=!!e)})}function fo(s){if(!Tt||!Tt[s])return;un=s,xt=Tt[s],V&&V.setProfile(s);for(let n in Tt){let i=n===s;Tt[n].root.visible=i,Km(Tt[n],i&&nn),i&&(Tt[n].steerVis=0,Tt[n].wheelSpin=0,Tt[n].rearSpin=0,Tt[n].rollS=0,Tt[n].pitchS=0)}xn&&nn&&xn.switchCar(xt),St&&(St.setCar(s),St.carGain=Ym(s)),Qn&&Qn.clear();let e=document.getElementById("carAe86Btn"),t=document.getElementById("carR34Btn");e&&e.classList.toggle("on",s==="ae86"),t&&t.classList.toggle("on",s==="r34"),document.body.classList.toggle("car-r34",s==="r34"),Ie&&Ie.setStudioSpecs&&er[s]&&Ie.setStudioSpecs(s,er[s]),Qe.snap=!0,le.probe&&le.probe.ready&&(le.probe.timer=1e9);try{localStorage.setItem("tougeCar",s)}catch{}}var ho=!1;function ar(){let s=ho||nn||sn||Pn||Bt==="title";Rs&&Rs.setMuted(s);let e=ho?"UNMUTE AUDIO":"MUTE AUDIO",t=document.getElementById("pauseMuteBtn");t&&(t.textContent=ho?"AUDIO OFF":"AUDIO ON",t.title=e)}function jm(){ho=!ho,ar(),Ie.toast(ho?"AUDIO MUTED":"AUDIO ON",!1,1.1)}function Yi(s){if(!Zi)return;let e=s===void 0?!nn:!!s;nn!==e&&(nn=e,document.body.classList.toggle("garage-open",e),Ie.openGarage(e),Km(xt,e),e?(sn&&Ie.showScreen("pauseScreen",!1),xn&&xn.show(xt),Ie.setStudioSpecs&&er[un]&&Ie.setStudioSpecs(un,er[un])):(xn&&xn.hide(),xt&&(xt.root.visible=!0),Qe.snap=!0,bi=0,Bt==="playing"&&sn&&Ie.showScreen("pauseScreen",!0)),ar())}function V1(){let s=(e,t,n)=>{let i=document.getElementById(e);i&&i.addEventListener(t,n)};s("startBtn","click",()=>tf()),s("titleGarageBtn","click",()=>Yi(!0)),s("resetBtn","click",()=>nf()),s("pauseResumeBtn","click",()=>tr(!1)),s("pauseGarageBtn","click",()=>{sn&&Yi(!0)}),s("pauseRestartBtn","click",()=>Xm()),s("pauseQuitBtn","click",()=>Wm()),s("pauseMuteBtn","click",()=>jm()),s("photoExitBtn","click",()=>ga(!1)),s("garageClose","click",()=>Yi(!1)),s("carAe86Btn","click",()=>{fo("ae86"),Ie.toast("AE86 SELECTED",!0,1.1)}),s("carR34Btn","click",()=>{fo("r34"),Ie.toast("R34 SELECTED",!0,1.1)}),document.querySelectorAll(".auto-quality-toggle").forEach(e=>e.addEventListener("click",()=>Jm(!sr))),document.querySelectorAll(".q-chip").forEach(e=>{e.addEventListener("click",()=>{let t=Be(parseInt(e.dataset.q,10)||0,0,2);uo.setQuality(t),Ie.toast(`QUALITY ${xa[t]}`,!1,.9)})}),document.querySelectorAll("button").forEach(e=>e.addEventListener("click",()=>e.blur()))}var Ki=performance.now()/1e3,bi=0,nr=16.7,ir=0,Jn=1,As=0,sr=!0,Zm=[0,1,2],xa=["LOW","NORMAL","ULTRA"];function rr(){return Math.max(0,Zm[Jn]-As)}function Jm(s){sr=!!s,ir=0,As=0,po()}function W1(){try{let s=le.renderer.getContext(),e=s.getExtension("WEBGL_debug_renderer_info"),t=String(e?s.getParameter(e.UNMASKED_RENDERER_WEBGL):s.getParameter(s.RENDERER)||"");return!t||/swiftshader|llvmpipe|softpipe|software|basic render/i.test(t)?!1:/(rtx\s?\d|geforce\s?(gtx\s?)?(10[6-9]0|1[6-9]\d0|2\d{3}|3\d{3}|4\d{3})|radeon\s?(rx\s?)?(\d{3,4}|vii)|apple\s?m[1-9]|arc\s?a\d{3}|adreno\s?(7|8)\d\d)/i.test(t)}catch{return!1}}var va=0,X1=0;function q1(){for(let s of V.events){if(s.type!=="impact")continue;let e=s.strength;Qe.shake=Math.min(1.4,Math.max(Qe.shake,.18+e*.075));let t=V.yaw,n=-Math.cos(t),i=Math.sin(t),r=s.side<0?n:-n,o=s.side<0?i:-i,a=Math.sin(t),c=Math.cos(t);rn.sparkBurst(s.x,V.roadY+.55,s.z,r*.7+a*.3,o*.7+c*.3,e),rn.burst(s.x,V.roadY+.3,s.z,r,o,e),e>3.2?(pe.chain>25&&Ie.showMessage("CHAIN BROKEN","IMPACT","crash",1.5),pe.chain=0,pe.chainTimer=0,pe.combo=0,pe.wasDrifting=!1):e>1.5&&pe.chain>30&&(pe.chain*=.6)}}function Y1(){if(pe.chain<1){pe.chain=0,pe.chainTimer=0,pe.wasDrifting=!1;return}let s=1+Math.min(5,pe.combo)*.12,e=Math.round(pe.chain*s);pe.score+=e,Ie.showMessage("BANKED",`+${e} PTS${pe.combo>0?`  \xB7  x${s.toFixed(2)} CHAIN`:""}`,"gold",1.55),pe.chain=0,pe.chainTimer=0,pe.comboTimer=3.4,pe.wasDrifting=!1}function K1(s){let e=V.telemetry,t=!!e.drifting&&e.vLong>3&&!e.reverse;if(t&&!pe.wasDrifting&&(pe.combo=pe.comboTimer>0?pe.combo+1:0),pe.wasDrifting=t,t){let n=Math.min(1.05,Math.abs(e.beta)),i=Be(e.speed,0,46);pe.chain+=i*n*36*s,pe.chainTimer=pe.chainMax,pe.comboTimer=0}else pe.chain>.5?(pe.chainTimer-=s,pe.chainTimer<=0&&Y1()):(pe.chain=0,pe.chainTimer=0);pe.comboTimer>0&&(pe.comboTimer-=s)}function j1(s){let e=V.telemetry,t=V.yaw,n=Math.sin(t),i=Math.cos(t),r=-Math.cos(t),o=Math.sin(t),a=V.roadY+.03,c=Math.abs(e.beta),l=e.throttle>.6&&e.wheelSpin>.22&&e.vLong>.4,h=e.hand>.1&&e.speed>3.2;if((e.sliding||l||h)&&e.speed>2.4&&e.vLong>.6){let f=Be(c*1.75+Math.max(0,e.wheelSpin)*.55+(h?.4:0)+(l?.25:0),.22,1.2),d=Be((e.speed-2.2)/7.5,.22,1),g=(14+25*f*(e.hand>.1?1.2:1))*d;pe.smokeAcc+=g*s;let x=0;for(;pe.smokeAcc>=1&&x++<6;){pe.smokeAcc-=1;let m=Math.random()<.5?1:-1,p=V.x+n*-1.16+r*(m*.7),y=V.z+i*-1.16+o*(m*.7),v=(e.vLat>=0?1:-1)*(.35+.55*f)*(m*.35+.65),b=r*v-n*.25*m,A=o*v-i*.25*m;rn.tyreSmoke(p,a,y,V.vx,V.vz,b,A,f),Math.random()<.34&&rn.tyreMist(p,a,y,V.vx,V.vz,b*.6,A*.6,f)}}else pe.smokeAcc=Math.min(pe.smokeAcc,.5);if(e.speed>7.5&&e.vLong>4){let f=Be((e.speed-6)*.11,0,1.05)*34;for(pe.sprayAcc=(pe.sprayAcc||0)+f*s;pe.sprayAcc>=1;){pe.sprayAcc-=1;let d=Math.random()<.5?1:-1,g=Math.random()<.3,x=g?1.27:-1.16,m=V.x+n*x+r*(d*.7),p=V.z+i*x+o*(d*.7);rn.spray(m,a,p,V.vx,V.vz,Be(e.speed/26,.3,1.15)*(g?.72:1))}}if(e.scrape>.3&&V.speed>3.2&&V.contactSide){Qe.shake=Math.max(Qe.shake,.04+e.scrape*.09),pe.scrapeAcc=(pe.scrapeAcc||0)+s*(16+30*e.scrape);let f=V.contactSide;for(;pe.scrapeAcc>=1;){pe.scrapeAcc-=1;let d=(Math.random()-.35)*.6,g=-f*r+n*d,x=-f*o+i*d;rn.sparkBurst(V.contactX,V.roadY+.4,V.contactZ,g,x,.35+e.scrape*.85)}}else pe.scrapeAcc=0}function Qm(s,e,t,n,i,r,o){let a=i-r;s.position.set(e,t,n),s.rotation.order="YXZ",s.rotation.set(Math.atan(o*Math.cos(a)),i,Math.atan(o*Math.sin(a)))}function sf(s,e){let t=V.telemetry;Qm(xt.root,V.x,V.roadY+.028,V.z,V.yaw,V.roadHeading??V.yaw,V.grade||0);let n=Be(V.heave||0,-.05,.05);xt.rollS=V.roll||0,xt.pitchS=V.pitch||0,xt.model.rotation.z=0,xt.model.rotation.x=0;let i=Be(xt.pitchS*1.12,-.08,.072),r=Be(xt.rollS*1.15,-.085,.085);xt.bodyTilt&&(xt.bodyTilt.rotation.x=xt.kind==="r34"?-i:i,xt.bodyTilt.rotation.z=xt.kind==="r34"?-r:r),xt.model.position.y=n+Math.sin(pe.time*10.7)*.0022+Math.sin(pe.time*17.3)*.001,xt.rearSpin=(xt.rearSpin||0)+Be(V.wheelSpin,0,2.2)*22*s;let o={steer:V.steer,vLong:V.vLong,brake:t.brake,hand:t.hand,headlights:!0};xt.kind==="r34"?Xu(xt,s,o):Wu(xt,s,o)}function Z1(s){let e=Qe.freeCam;if(!Pn||!e)return;let n=7.5*(Rt.ShiftLeft||Rt.ShiftRight?3.2:1)*s,i=Math.cos(e.pitch),r=Math.sin(e.yaw)*i,o=Math.sin(e.pitch),a=Math.cos(e.yaw)*i,c=Math.cos(e.yaw),l=-Math.sin(e.yaw),h=(Rt.KeyW||Rt.ArrowUp?1:0)-(Rt.KeyS||Rt.ArrowDown?1:0),u=(Rt.KeyD||Rt.ArrowRight?1:0)-(Rt.KeyA||Rt.ArrowLeft?1:0),f=(Rt.KeyE?1:0)-(Rt.KeyQ?1:0);e.px+=(r*h+c*u)*n,e.py+=(o*h+f)*n,e.pz+=(a*h+l*u)*n}function J1(s){let e=le.camera,t=Qe,n=ef[t.mode],i=V.telemetry||{},r=V.yaw,o=Math.sin(r),a=Math.cos(r),c=-Math.cos(r),l=Math.sin(r),h=V.speed,u=Be(h/40,0,1),f=V.roadY,d=performance.now()*.001,g=Be(i.beta||0,-1.05,1.05),x=Be(Math.abs(g)/.45,0,1),m=r;i.vLong>2.2&&!V.reverse&&(m=Math.atan2(V.vx,V.vz));let p=Be(x*1.15,0,1),y=r+wl(m,r)*(.16+.42*p);t.snap&&(t.camYaw=y);let v=t.mode===0?4.6:6.2;t.camYaw+=wl(y,t.camYaw)*(1-Math.exp(-s*v)),i.shifting&&!t._wasShifting&&(t.fovKick=-1.7,t.pitchKick=.0022),t._wasShifting=!!i.shifting,t.fovKick*=Math.exp(-s*9),t.pitchKick*=Math.exp(-s*7);let b=-Math.cos(t.camYaw),A=Math.sin(t.camYaw);if(n.bumper){let P=V.x+o*1.62,F=V.z+a*1.62,U=f+.92+Q1()*.8+(V.heave||0)*0,T=t.camYaw+wl(r,t.camYaw)*.35,C=V.x+Math.sin(T)*18,I=V.z+Math.cos(T)*18,B=f+.62+(V.pitch||0)*4;if(t.snap)t.pos.set(P,U,F),t.look.set(C,B,I),t.snap=!1,t.fov=n.fov,t.rollCam=0;else{let z=1-Math.exp(-s*30),O=1-Math.exp(-s*22);t.pos.x+=(P-t.pos.x)*z,t.pos.y+=(U-t.pos.y)*z,t.pos.z+=(F-t.pos.z)*z,t.look.x+=(C-t.look.x)*O,t.look.y+=(B-t.look.y)*O,t.look.z+=(I-t.look.z)*O}t.rollCam=Gn(t.rollCam,Be((V.roll||0)*1.35,-.075,.075),1-Math.exp(-s*8)),t.fov=Gn(t.fov,n.fov+u*n.fovAdd*.85+p*3.2+t.fovKick,1-Math.exp(-s*3.4))}else{let P=Be(g*1.25,-.62,.62),F=n.back+u*.95+p*.42,U=V.x-Math.sin(t.camYaw)*F+b*P*n.side*.72,T=V.z-Math.cos(t.camYaw)*F+A*P*n.side*.72,C=f;if(st&&st.road){let H=st.road.locate(U,T,V.s,D1);H&&H.frame&&(C=H.frame.y)}let I=Be(C-f,-2.2,2.2),B=C+n.height+u*.1-I*.22+(V.heave||0)*.35+Math.sin(t.camYaw*3.1+pe.time*.7)*.012,z=t.camYaw+wl(r,t.camYaw)*.55,O=n.look+u*2.6,W=V.x+Math.sin(z)*O+c*P*.55*n.side,Y=V.z+Math.cos(z)*O+l*P*.55*n.side,X=f+n.lookUp+u*.08+t.pitchKick;if(t.snap)t.pos.set(U,B,T),t.look.set(W,X,Y),Ft.x=U,Ft.z=T,Ft.y=B,Ft.vx=Ft.vz=Ft.vy=0,t.snap=!1,t.fov=n.fov,t.rollCam=0;else{let H=t.mode===0?10.5:12.5,q=.92,Z=H*H,te=2*q*H;Ft.vx+=(Z*(U-Ft.x)-te*Ft.vx)*s,Ft.vz+=(Z*(T-Ft.z)-te*Ft.vz)*s,Ft.vy+=(Z*.72*(B-Ft.y)-te*.85*Ft.vy)*s,Ft.x+=Ft.vx*s,Ft.z+=Ft.vz*s,Ft.y+=Ft.vy*s,t.pos.set(Ft.x,Ft.y,Ft.z);let Q=1-Math.exp(-s*11.5),he=1-Math.exp(-s*9);t.look.x+=(W-t.look.x)*Q,t.look.z+=(Y-t.look.z)*Q,t.look.y+=(X-t.look.y)*he}t.rollCam=Gn(t.rollCam,Be((V.roll||0)*.42+g*.035,-.05,.05),1-Math.exp(-s*6)),t.fov=Gn(t.fov,n.fov+u*n.fovAdd+p*4.4+t.fovKick,1-Math.exp(-s*3))}t.shake=Math.max(0,t.shake-s*2.4);let w=t.shake*t.shake,E=(.0016+.0052*u*u)*(t.mode===2?1.5:1),S=(Math.sin(d*61.3)+Math.sin(d*37.1))*.045*w+Math.sin(d*74)*E,_=(Math.sin(d*53.7)+Math.sin(d*29.3))*.05*w+Math.sin(d*91)*E*1.15;if(e.position.set(t.pos.x+b*S*.55,t.pos.y+_,t.pos.z+A*S*.55),e.lookAt(t.look.x+S*.55,t.look.y+_*.8,t.look.z),Math.abs(t.rollCam)>1e-4&&e.rotateZ(t.rollCam),tn){tn.t+=Math.min(s,.05);let P=Be(tn.t/tn.dur,0,1),F=P*P*P*(P*(P*6-15)+10),U=V.yaw,T=Math.sin(U),C=Math.cos(U),I=-Math.cos(U),B=Math.sin(U),z=t.pos.x-V.x,O=t.pos.z-V.z,W=Math.atan2(z*I+O*B,z*T+O*C);W<0&&(W+=Math.PI*2),W<Math.PI*.6&&(W=Math.PI);let Y=Math.hypot(z,O),X=t.pos.y-V.roadY,H=Math.sin(Math.PI*F),q=Gn(tn.theta0,W,F)+H*.32,Z=Gn(tn.r0,Y,F)+H*.65,te=Gn(tn.h0,X,F)+H*.28;e.position.set(V.x+T*Math.cos(q)*Z+I*Math.sin(q)*Z,V.roadY+te,V.z+C*Math.cos(q)*Z+B*Math.sin(q)*Z);let Q=V.x+T*.5+I*.85,he=V.z+C*.5+B*.85,ie=V.roadY+.56;e.lookAt(Gn(Q,t.look.x,F),Gn(ie,t.look.y,F),Gn(he,t.look.z,F));let ce=H*.055;ce>1e-4&&e.rotateZ(ce),t.fov=Gn(tn.fov0,t.fov,F),P>=1&&(tn=null,t.snap=!1),e.fov=t.fov,e.updateProjectionMatrix()}if(Pn&&t.freeCam){let P=t.freeCam,F=Math.cos(P.pitch);e.position.set(P.px,P.py,P.pz),e.lookAt(P.px+Math.sin(P.yaw)*F*12,P.py+Math.sin(P.pitch)*12,P.pz+Math.cos(P.yaw)*F*12)}Math.abs(e.fov-t.fov)>.008&&(e.fov=t.fov,e.updateProjectionMatrix());let M=le.grade.uniforms;M.uSpeed.value=Be((h-12)/42,0,1)*.8,M.uTime.value=d}function Q1(){return Be(V.heave||0,-.05,.05)}var Sl=[];function $m(s){if(requestAnimationFrame($m),!Zi)return;let e=s/1e3,t=Math.max(0,e-Ki)*1e3,n=e-Ki;Ki=e,n>0||(n=.016),n>.1&&(n=.1);let i=Math.min(n,.05);if(nn){xn&&(xn.update(i),xn.render());return}if(Bt==="title"){N1(i);return}let r=performance.now(),o=Ju||sn||Pn,a=o?{throttle:0,brake:0,hand:0,steer:0}:k1(),c=a;if(tn&&!o&&!Xi){let u=tn.t/tn.dur;u<.8&&(c={...a,throttle:Math.max(a.throttle,.42+.08*Math.sin(u*Math.PI))})}if(!o){bi+=i;let u=1/60,f=0;for(;bi>=u&&f<4;)V.step(u,c,st.road,V.s),q1(),bi-=u,f++;bi>u*4&&(bi=0),pe.time+=i,K1(i),j1(i)}st.update(V.s),sf(o?0:i,c),rn.floorY=V.roadY+.03,rn.update(o?0:i),Z1(i),J1(Pn?0:o?1e-4:i),ji.update(o?0:i,le.camera,st.road,V.s),st.updateBackdrop(le.camera),le.updateShadow({x:V.x,y:V.roadY,z:V.z}),ya(o?0:i),ft.uTime.value=performance.now()*.001;let l=V.telemetry,h=1+Math.min(5,pe.combo)*.12;if(Ie.updateHud({rpm:V.rpm,gear:V.gear,kmh:Math.max(0,V.reverse?0:V.vLong)*3.6,time:pe.time,score:pe.score+pe.chain*h,runFill:pe.chain>.5?pe.chainTimer/pe.chainMax:0,reverse:V.reverse,throttle:c.throttle}),Rs.update({rpm:V.rpm,throttle:c.throttle,speed:V.speed,slip:Math.abs(l.beta)*2.4+Math.max(0,l.wheelSpin)*.5+(l.hand>.1&&V.speed>2?.45:0),reverse:V.reverse},i),St&&!o&&(St.carGain=Ym(un),St.update(i,{car:un,road:st.road,s:V.s,x:V.x,z:V.z,yaw:V.yaw,speed:V.speed,brake:l.brake||0,hand:l.hand||0})),Qn&&!o&&Qn.update(i,{car:un,road:st.road,s:V.s,x:V.x,z:V.z,yaw:V.yaw,speed:V.speed,vLat:V.vLat||0,wheelSpin:l.wheelSpin||0,brake:l.brake||0,hand:l.hand||0,throttle:l.throttle||0}),le.render(i),Sl.push({gap:+t.toFixed(1),cpu:+(performance.now()-r).toFixed(1)}),Sl.length>60&&Sl.shift(),nr=Gn(nr,n*1e3,.04),va+=n,ir+=n,Bt==="playing"&&!o&&sr&&ir>1&&va>1){ir=0;let u=Jn===2?3:2;nr>18.6&&As<u&&(As++,po(),Ie.toast(`AUTO QUALITY \xB7 ${xa[rr()]} \xB7 ${Math.round(le.pixelRatio*100)}%`,!1,1.15))}X1++}function po(){let s=window.devicePixelRatio||1,e=rr(),t;e===2?t=Math.min(s,1.35):e===1?t=Math.min(s,1):t=Math.min(s,1)*(As>Zm[Jn]?.72:.85),le.setPixelRatio(t),le.setQuality(e),le.probe&&(le.probe.enabled=e>=1,le.probe.enabled&&(le.probe.timer=1e9)),V&&ya(0),$1()}function $1(){document.querySelectorAll(".q-chip").forEach(s=>{let e=(parseInt(s.dataset.q,10)||0)===Jn;s.classList.toggle("on",e),s.setAttribute("aria-pressed",e?"true":"false")}),document.querySelectorAll(".auto-quality-toggle").forEach(s=>{s.textContent=`AUTO ${sr?"ON":"OFF"} \xB7 ${xa[rr()]}`,s.classList.toggle("off",!sr),s.setAttribute("aria-pressed",sr?"true":"false"),s.title="Step down when frame time exceeds 18.6 ms"})}function eb(){Qe.camYaw=V.yaw,Qe.snap=!0,Qe.shake=0,tn=null}var uo={ready:!1,version:"2.0",get state(){return Bt},get seed(){return pe.seed},get physics(){return V},get world(){return st},get camera(){return le.camera},get renderer(){return le.renderer},get car(){return xt},get cars(){return Tt},get activeCar(){return un},get mode(){return wi},setMode:s=>ma(s),setCar:fo,get audio(){return Rs},get scene(){return le.scene},get ui(){return Ie},start:tf,restart:Xm,reset:nf,photoMode:ga,newRun:s=>Tl(s),teleport(s,e=0,t=0,n=0){if(!Zi)return;let i=st.road.frameAt(s,{});V.resetOnRoad(i,e),V.yaw=i.h+t,V.vx=Math.sin(V.yaw)*n,V.vz=Math.cos(V.yaw)*n,V.s=s,V.d=e,eb(),St&&St.clear(),Qn&&Qn.clear(),st.update(s),bi=0},setQuality(s){Jn=Be(Math.round(+s||0),0,2),As=0,ir=0,va=0,po();try{localStorage.setItem("tougeQuality",String(Jn))}catch{}},getQuality(){return{preset:Jn,name:xa[Jn],tier:rr(),auto:sr}},debug:{keys:Rt,drive(s){Xi=s},release(){Xi=null},pause(s){Ju=!!s},setPause(s){tr(!!s)},quitToTitle(){Wm()},openGarage(s){Yi(s===void 0?!0:!!s)},setView(s,e,t){xn&&xn.setView(s,e,t)},setBurn(s){St&&(St.gain=Math.max(0,+s||0))},setCarGain(s,e){s in qm&&($u[s]=Math.max(0,+e||0),St&&un===s&&(St.carGain=$u[s]))},setRefl(s){Qu=+s||0},camera(s){Qe.mode=Be(s,0,2),Qe.snap=!0},setCar(s){fo(s)},setMode(s){ma(s)},freeCam(s){Qe.freeCam=s||null},get run(){return pe},get stage(){return le},get camState(){return Qe},get audioObj(){return Rs},get smoke(){return rn},get trail(){return St},get weatherObj(){return ji},get input(){return Xi},get frameLog(){return Sl},get studio(){return xn},get pausedGame(){return sn},get camShift(){return tn},get titleTime(){return or},setTitleTime(s){or=+s||0},setAutoQuality(s){Jm(s)},get quality(){return As},get preset(){return Jn},get tier(){return rr()},stats(){return{fps:+(1e3/Math.max(.01,nr)).toFixed(1),ms:+nr.toFixed(1),calls:le.renderer.info.render.calls,tris:le.renderer.info.render.triangles,chunks:st.chunks.size,queue:st.queue.length,qLevel:As,preset:Jn,presetName:xa[Jn],tier:rr(),pixelRatio:le.pixelRatio,tiles:st.tiles?st.tiles.size:0,farQ:st._farQueue?st._farQueue.length:0,buildMs:Math.round(st.buildMs),tileMs:Math.round(st._tileMs||0),builds:st.buildCount,state:Bt,paused:nn||sn||Ju||Pn,photoMode:Pn,pauseMenu:sn,garage:nn,car:un,mode:wi,camShift:!!tn,trail:St?+(St.gain*St.carGain).toFixed(2):0,trailPts:St?St.pts[0].length:0,trailI:St?+St.intensity.toFixed(2):0,refl:`${le.reflection.w}x${le.reflection.h}@${le.reflection.every} ${le.reflection.lastMs.toFixed(1)}ms`,probe:`${le.probe.lastMs.toFixed(1)}ms x${le.probe.updates}`}},snapshot(){let s=V.telemetry;return{s:V.s,d:V.d,x:V.x,y:V.roadY,z:V.z,yaw:V.yaw,speed:V.speed,vLong:V.vLong,vLat:V.vLat,beta:s.beta,rpm:V.rpm,gear:V.gear,drifting:s.drifting,sliding:s.sliding,wheelSpin:s.wheelSpin,steer:V.steer,score:pe.score,chain:pe.chain,time:pe.time,chainTimer:pe.chainTimer,seed:pe.seed}}}};window.Touge=uo;window.__touge=uo.debug;F1().catch(s=>{console.error("BOOT FAILED",s);let e=document.getElementById("loadStatus");e&&(e.textContent="BOOT FAILED: "+(s&&s.message?s.message:s))});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
