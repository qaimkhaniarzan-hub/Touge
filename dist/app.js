var i0=0,hf=1,s0=2;var Uc=1,r0=2,Ii=3,fi=0,an=1,lt=2;var ui=0,Vn=1,pn=2,uf=3,ff=4,o0=5,Us=100,a0=101,c0=102,df=103,pf=104,l0=200,h0=201,u0=202,f0=203,rh=204,oh=205,d0=206,p0=207,m0=208,g0=209,x0=210,v0=211,y0=212,_0=213,M0=214,b0=0,S0=1,w0=2,ic=3,E0=4,T0=5,A0=6,R0=7,Qd=0,C0=1,P0=2,ls=0,Fh=1,Bh=2,Oh=3,jo=4,L0=5,zh=6,mf="attached",I0="detached",$d=300,Fr=301,Br=302,Oo=303,ah=304,Fc=306,Ln=1e3,fn=1001,zo=1002,Ot=1003,sc=1004;var Do=1005;var Mt=1006,Hh=1007;var Ui=1008;var hs=1009,D0=1010,N0=1011,kh=1012,ep=1013,as=1014,Bn=1015,Ht=1016,tp=1017,np=1018,Os=1020,U0=1021,En=1023,F0=1024,B0=1025,zs=1026,Or=1027,O0=1028,ip=1029,z0=1030,sp=1031,rp=1033,El=33776,Tl=33777,Al=33778,Rl=33779,gf=35840,xf=35841,vf=35842,yf=35843,op=36196,_f=37492,Mf=37496,bf=37808,Sf=37809,wf=37810,Ef=37811,Tf=37812,Af=37813,Rf=37814,Cf=37815,Pf=37816,Lf=37817,If=37818,Df=37819,Nf=37820,Uf=37821,Cl=36492,Ff=36494,Bf=36495,H0=36283,Of=36284,zf=36285,Hf=36286;var zr=2300,ks=2301,Pl=2302,kf=2400,Gf=2401,Vf=2402,k0=2500;var ap=0,Bc=1,Zo=2,cp=3e3,Hs=3001,G0=3200,V0=3201,lp=0,W0=1,dn="",dt="srgb",Vt="srgb-linear",Gh="display-p3",Oc="display-p3-linear",rc="linear",St="srgb",oc="rec709",ac="p3";var ur=7680;var Wf=519,X0=512,q0=513,Y0=514,hp=515,K0=516,j0=517,Z0=518,J0=519,ch=35044,ii=35048;var Xf="300 es",lh=1035,Ni=2e3,cc=2001,us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qf=1234567,No=Math.PI/180,Hr=180/Math.PI;function ti(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function un(s,e,t){return Math.max(e,Math.min(t,s))}function Vh(s,e){return(s%e+e)%e}function Q0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function $0(s,e,t){return s!==e?(t-s)/(e-s):0}function Uo(s,e,t){return(1-t)*s+t*e}function eg(s,e,t,n){return Uo(s,e,1-Math.exp(-t*n))}function tg(s,e=1){return e-Math.abs(Vh(s,e*2)-e)}function ng(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ig(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function sg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function rg(s,e){return s+Math.random()*(e-s)}function og(s){return s*(.5-Math.random())}function ag(s){s!==void 0&&(qf=s);let e=qf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cg(s){return s*No}function lg(s){return s*Hr}function hh(s){return(s&s-1)===0&&s!==0}function hg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function lc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ug(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _t(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var up={DEG2RAD:No,RAD2DEG:Hr,generateUUID:ti,clamp:un,euclideanModulo:Vh,mapLinear:Q0,inverseLerp:$0,lerp:Uo,damp:eg,pingpong:tg,smoothstep:ng,smootherstep:ig,randInt:sg,randFloat:rg,randFloatSpread:og,seededRandom:ag,degToRad:cg,radToDeg:lg,isPowerOfTwo:hh,ceilPowerOfTwo:hg,floorPowerOfTwo:lc,setQuaternionFromProperEuler:ug,normalize:_t,denormalize:hi},pe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],m=i[3],p=i[6],y=i[1],x=i[4],b=i[7],A=i[2],w=i[5],E=i[8];return r[0]=o*v+a*y+c*A,r[3]=o*m+a*x+c*w,r[6]=o*p+a*b+c*E,r[1]=l*v+h*y+u*A,r[4]=l*m+h*x+u*w,r[7]=l*p+h*b+u*E,r[2]=f*v+d*y+g*A,r[5]=f*m+d*x+g*w,r[8]=f*p+d*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(h*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ll.makeScale(e,t)),this}rotate(e){return this.premultiply(Ll.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new Je;function fp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ho(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function fg(){let s=Ho("canvas");return s.style.display="block",s}var Yf={};function Fo(s){s in Yf||(Yf[s]=!0,console.warn(s))}var Kf=new Je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jf=new Je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ta={[Vt]:{transfer:rc,primaries:oc,toReference:s=>s,fromReference:s=>s},[dt]:{transfer:St,primaries:oc,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Oc]:{transfer:rc,primaries:ac,toReference:s=>s.applyMatrix3(jf),fromReference:s=>s.applyMatrix3(Kf)},[Gh]:{transfer:St,primaries:ac,toReference:s=>s.convertSRGBToLinear().applyMatrix3(jf),fromReference:s=>s.applyMatrix3(Kf).convertLinearToSRGB()}},dg=new Set([Vt,Oc]),ut={enabled:!0,_workingColorSpace:Vt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!dg.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Ta[e].toReference,i=Ta[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Ta[s].primaries},getTransfer:function(s){return s===dn?rc:Ta[s].transfer}};function Nr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Il(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fr,hc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fr===void 0&&(fr=Ho("canvas")),fr.width=e.width,fr.height=e.height;let n=fr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Nr(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nr(t[n]/255)*255):t[n]=Nr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pg=0,uc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=ti(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Dl(i[o].image)):r.push(Dl(i[o]))}else r=Dl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mg=0,Yt=class s extends us{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=fn,i=fn,r=Mt,o=Ui,a=En,c=hs,l=s.DEFAULT_ANISOTROPY,h=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=ti(),this.name="",this.source=new uc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Fo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Hs?dt:dn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Fo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===dt?Hs:cp}set encoding(e){Fo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Hs?dt:dn}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=$d;Yt.DEFAULT_ANISOTROPY=1;var pt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,b=(d+1)/2,A=(p+1)/2,w=(h+f)/4,E=(u+v)/4,S=(g+m)/4;return x>b&&x>A?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=E/n):b>A?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=S/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=E/r,i=S/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uh=class extends us{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Fo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Hs?dt:dn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Yt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new uc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends uh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fc=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fh=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let A=Math.sqrt(x),w=Math.atan2(A,p*y);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let b=a*y;if(c=c*m+f*b,l=l*m+d*b,h=h*m+g*b,u=u*m+v*b,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new L,Zf=new Tn,Wn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Ra.subVectors(this.max,So),dr.subVectors(e.a,So),pr.subVectors(e.b,So),mr.subVectors(e.c,So),ns.subVectors(pr,dr),is.subVectors(mr,pr),Ps.subVectors(dr,mr);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Ps.z,Ps.y,ns.z,0,-ns.x,is.z,0,-is.x,Ps.z,0,-Ps.x,-ns.y,ns.x,0,-is.y,is.x,0,-Ps.y,Ps.x,0];return!Ul(t,dr,pr,mr,Ra)||(t=[1,0,0,0,1,0,0,0,1],!Ul(t,dr,pr,mr,Ra))?!1:(Ca.crossVectors(ns,is),t=[Ca.x,Ca.y,Ca.z],Ul(t,dr,pr,mr,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ti=[new L,new L,new L,new L,new L,new L,new L,new L],Jn=new L,Aa=new Wn,dr=new L,pr=new L,mr=new L,ns=new L,is=new L,Ps=new L,So=new L,Ra=new L,Ca=new L,Ls=new L;function Ul(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ls.fromArray(s,r);let a=i.x*Math.abs(Ls.x)+i.y*Math.abs(Ls.y)+i.z*Math.abs(Ls.z),c=e.dot(Ls),l=t.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var gg=new Wn,wo=new L,Fl=new L,Wt=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(wo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(Fl)),this.expandByPoint(wo.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new L,Bl=new L,Pa=new L,ss=new L,Ol=new L,La=new L,zl=new L,kr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Bl.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(Bl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Pa),a=ss.dot(this.direction),c=-ss.dot(Pa),l=ss.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Bl).addScaledVector(Pa,f),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),i=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,i,r){Ol.subVectors(t,e),La.subVectors(n,e),zl.crossVectors(Ol,La);let o=this.direction.dot(zl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,e);let c=a*this.direction.dot(La.crossVectors(ss,La));if(c<0)return null;let l=a*this.direction.dot(Ol.cross(ss));if(l<0||c+l>o)return null;let h=-a*ss.dot(zl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,g,v,m)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xg,e,vg)}lookAt(e,t,n){let i=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),rs.crossVectors(n,Un),rs.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),rs.crossVectors(n,Un)),rs.normalize(),Ia.crossVectors(Un,rs),i[0]=rs.x,i[4]=Ia.x,i[8]=Un.x,i[1]=rs.y,i[5]=Ia.y,i[9]=Un.y,i[2]=rs.z,i[6]=Ia.z,i[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],x=n[7],b=n[11],A=n[15],w=i[0],E=i[4],S=i[8],_=i[12],M=i[1],R=i[5],U=i[9],z=i[13],T=i[2],P=i[6],N=i[10],F=i[14],H=i[3],O=i[7],V=i[11],K=i[15];return r[0]=o*w+a*M+c*T+l*H,r[4]=o*E+a*R+c*P+l*O,r[8]=o*S+a*U+c*N+l*V,r[12]=o*_+a*z+c*F+l*K,r[1]=h*w+u*M+f*T+d*H,r[5]=h*E+u*R+f*P+d*O,r[9]=h*S+u*U+f*N+d*V,r[13]=h*_+u*z+f*F+d*K,r[2]=g*w+v*M+m*T+p*H,r[6]=g*E+v*R+m*P+p*O,r[10]=g*S+v*U+m*N+p*V,r[14]=g*_+v*z+m*F+p*K,r[3]=y*w+x*M+b*T+A*H,r[7]=y*E+x*R+b*P+A*O,r[11]=y*S+x*U+b*N+A*V,r[15]=y*_+x*z+b*F+A*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=u*m*l-v*f*l+v*c*d-a*m*d-u*c*p+a*f*p,x=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,b=h*v*l-g*u*l+g*a*d-o*v*d-h*a*p+o*u*p,A=g*u*c-h*v*c-g*a*f+o*v*f+h*a*m-o*u*m,w=t*y+n*x+i*b+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=y*E,e[1]=(v*f*r-u*m*r-v*i*d+n*m*d+u*i*p-n*f*p)*E,e[2]=(a*m*r-v*c*r+v*i*l-n*m*l-a*i*p+n*c*p)*E,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*E,e[4]=x*E,e[5]=(h*m*r-g*f*r+g*i*d-t*m*d-h*i*p+t*f*p)*E,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*E,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*E,e[8]=b*E,e[9]=(g*u*r-h*v*r-g*n*d+t*v*d+h*n*p-t*u*p)*E,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*E,e[12]=A*E,e[13]=(h*v*i-g*u*i+g*n*f-t*v*f-h*n*m+t*u*m)*E,e[14]=(g*a*i-o*v*i-g*n*c+t*v*c+o*n*m-t*a*m)*E,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,v=o*h,m=o*u,p=a*u,y=c*l,x=c*h,b=c*u,A=n.x,w=n.y,E=n.z;return i[0]=(1-(v+p))*A,i[1]=(d+b)*A,i[2]=(g-x)*A,i[3]=0,i[4]=(d-b)*w,i[5]=(1-(f+p))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+x)*E,i[9]=(m-y)*E,i[10]=(1-(f+v))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=gr.set(i[0],i[1],i[2]).length(),o=gr.set(i[4],i[5],i[6]).length(),a=gr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Qn.copy(this);let l=1/r,h=1/o,u=1/a;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,t.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ni){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,g;if(a===Ni)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===cc)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ni){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*l,d=(n+i)*h,g,v;if(a===Ni)g=(o+r)*u,v=-2*u;else if(a===cc)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new L,Qn=new ve,xg=new L(0,0,0),vg=new L(1,1,1),rs=new L,Ia=new L,Un=new L,Jf=new ve,Qf=new Tn,Gs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gs.DEFAULT_ORDER="XYZ";var dc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yg=0,$f=new L,xr=new Tn,Ri=new ve,Da=new L,Eo=new L,_g=new L,Mg=new Tn,ed=new L(1,0,0),td=new L(0,1,0),nd=new L(0,0,1),bg={type:"added"},Sg={type:"removed"},Dt=class s extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Gs,n=new Tn,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new Je}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return $f.copy(e).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Eo,Da,this.up):Ri.lookAt(Da,Eo,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),xr.setFromRotationMatrix(Ri),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(bg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,_g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,Mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Dt.DEFAULT_UP=new L(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new L,Ci=new L,Hl=new L,Pi=new L,vr=new L,yr=new L,id=new L,kl=new L,Gl=new L,Vl=new L,Na=!1,Bs=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$n.subVectors(e,t),i.cross($n);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){$n.subVectors(i,t),Ci.subVectors(n,t),Hl.subVectors(e,t);let o=$n.dot($n),a=$n.dot(Ci),c=$n.dot(Hl),l=Ci.dot(Ci),h=Ci.dot(Hl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getUV(e,t,n,i,r,o,a,c){return Na===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Na=!0),this.getInterpolation(e,t,n,i,r,o,a,c)}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pi.x),c.addScaledVector(o,Pi.y),c.addScaledVector(a,Pi.z),c)}static isFrontFacing(e,t,n,i){return $n.subVectors(n,t),Ci.subVectors(e,t),$n.cross(Ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),$n.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Na===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Na=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;vr.subVectors(i,n),yr.subVectors(r,n),kl.subVectors(e,n);let c=vr.dot(kl),l=yr.dot(kl);if(c<=0&&l<=0)return t.copy(n);Gl.subVectors(e,i);let h=vr.dot(Gl),u=yr.dot(Gl);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(vr,o);Vl.subVectors(e,r);let d=vr.dot(Vl),g=yr.dot(Vl);if(g>=0&&d<=g)return t.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(yr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return id.subVectors(r,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(id,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(vr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function Wl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=Vh(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wl(o,r,e+1/3),this.g=Wl(o,r,e),this.b=Wl(o,r,e-1/3)}return ut.toWorkingColorSpace(this,i),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=dp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}copyLinearToSRGB(e){return this.r=Il(e.r),this.g=Il(e.g),this.b=Il(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return ut.fromWorkingColorSpace(Mn.copy(this),e),Math.round(un(Mn.r*255,0,255))*65536+Math.round(un(Mn.g*255,0,255))*256+Math.round(un(Mn.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(Mn.copy(this),t);let n=Mn.r,i=Mn.g,r=Mn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=dt){ut.fromWorkingColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,i=Mn.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(Ua);let n=Uo(os.h,Ua.h,t),i=Uo(os.s,Ua.s,t),r=Uo(os.l,Ua.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new me;me.NAMES=dp;var wg=0,An=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Vn,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=oh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=ic,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vn&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rh&&(n.blendSrc=this.blendSrc),this.blendDst!==oh&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ic&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nt=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Di=Eg();function Eg(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Tg(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=un(s,-65504,65504),Di.floatView[0]=s;let e=Di.uint32View[0],t=e>>23&511;return Di.baseTable[t]+((e&8388607)>>Di.shiftTable[t])}function Ag(s){let e=s>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[e]+(s&1023)]+Di.exponentTable[e],Di.floatView[0]}var Jo={toHalfFloat:Tg,fromHalfFloat:Ag},qt=new L,Fa=new pe,Ue=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ch,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ch&&(e.usage=this.usage),e}};var pc=class extends Ue{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var mc=class extends Ue{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ye=class extends Ue{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Rg=0,Gn=new ve,Xl=new Dt,_r=new L,Fn=new Wn,To=new Wn,on=new L,Ve=class s extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fp(e)?mc:pc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ye(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Fn.min,To.min),Fn.expandByPoint(on),on.addVectors(Fn.max,To.max),Fn.expandByPoint(on)):(Fn.expandByPoint(To.min),Fn.expandByPoint(To.max))}Fn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(_r.fromBufferAttribute(e,l),on.add(_r)),i=Math.max(i,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let M=0;M<a;M++)l[M]=new L,h[M]=new L;let u=new L,f=new L,d=new L,g=new pe,v=new pe,m=new pe,p=new L,y=new L;function x(M,R,U){u.fromArray(i,M*3),f.fromArray(i,R*3),d.fromArray(i,U*3),g.fromArray(o,M*2),v.fromArray(o,R*2),m.fromArray(o,U*2),f.sub(u),d.sub(u),v.sub(g),m.sub(g);let z=1/(v.x*m.y-m.x*v.y);isFinite(z)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-v.y).multiplyScalar(z),y.copy(d).multiplyScalar(v.x).addScaledVector(f,-m.x).multiplyScalar(z),l[M].add(p),l[R].add(p),l[U].add(p),h[M].add(y),h[R].add(y),h[U].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let M=0,R=b.length;M<R;++M){let U=b[M],z=U.start,T=U.count;for(let P=z,N=z+T;P<N;P+=3)x(n[P+0],n[P+1],n[P+2])}let A=new L,w=new L,E=new L,S=new L;function _(M){E.fromArray(r,M*3),S.copy(E);let R=l[M];A.copy(R),A.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(S,R);let z=w.dot(h[M])<0?-1:1;c[M*4]=A.x,c[M*4+1]=A.y,c[M*4+2]=A.z,c[M*4+3]=z}for(let M=0,R=b.length;M<R;++M){let U=b[M],z=U.start,T=U.count;for(let P=z,N=z+T;P<N;P+=3)_(n[P+0]),_(n[P+1]),_(n[P+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Ue(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sd=new ve,Is=new kr,Ba=new Wt,rd=new L,Mr=new L,br=new L,Sr=new L,ql=new L,Oa=new L,za=new pe,Ha=new pe,ka=new pe,od=new L,ad=new L,cd=new L,Ga=new L,Va=new L,Ce=class extends Dt{constructor(e=new Ve,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ql.fromBufferAttribute(u,e),o?Oa.addScaledVector(ql,h):Oa.addScaledVector(ql.sub(t),h))}t.add(Oa)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(Ba.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Ba,rd)===null||Is.origin.distanceToSquared(rd)>(e.far-e.near)**2))&&(sd.copy(r).invert(),Is.copy(e.ray).applyMatrix4(sd),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,A=x;b<A;b+=3){let w=a.getX(b),E=a.getX(b+1),S=a.getX(b+2);i=Wa(this,p,e,n,l,h,u,w,E,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=a.getX(m),x=a.getX(m+1),b=a.getX(m+2);i=Wa(this,o,e,n,l,h,u,y,x,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,A=x;b<A;b+=3){let w=b,E=b+1,S=b+2;i=Wa(this,p,e,n,l,h,u,w,E,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=m,x=m+1,b=m+2;i=Wa(this,o,e,n,l,h,u,y,x,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Cg(s,e,t,n,i,r,o,a){let c;if(e.side===an?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===fi,a),c===null)return null;Va.copy(a),Va.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Va);return l<t.near||l>t.far?null:{distance:l,point:Va.clone(),object:s}}function Wa(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Mr),s.getVertexPosition(c,br),s.getVertexPosition(l,Sr);let h=Cg(s,e,t,n,Mr,br,Sr,Ga);if(h){i&&(za.fromBufferAttribute(i,a),Ha.fromBufferAttribute(i,c),ka.fromBufferAttribute(i,l),h.uv=Bs.getInterpolation(Ga,Mr,br,Sr,za,Ha,ka,new pe)),r&&(za.fromBufferAttribute(r,a),Ha.fromBufferAttribute(r,c),ka.fromBufferAttribute(r,l),h.uv1=Bs.getInterpolation(Ga,Mr,br,Sr,za,Ha,ka,new pe),h.uv2=h.uv1),o&&(od.fromBufferAttribute(o,a),ad.fromBufferAttribute(o,c),cd.fromBufferAttribute(o,l),h.normal=Bs.getInterpolation(Ga,Mr,br,Sr,od,ad,cd,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new L,materialIndex:0};Bs.getNormal(Mr,br,Sr,u.normal),h.face=u}return h}var ni=class s extends Ve{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function g(v,m,p,y,x,b,A,w,E,S,_){let M=b/E,R=A/S,U=b/2,z=A/2,T=w/2,P=E+1,N=S+1,F=0,H=0,O=new L;for(let V=0;V<N;V++){let K=V*R-z;for(let W=0;W<P;W++){let B=W*M-U;O[v]=B*y,O[m]=K*x,O[p]=T,l.push(O.x,O.y,O.z),O[v]=0,O[m]=0,O[p]=w>0?1:-1,h.push(O.x,O.y,O.z),u.push(W/E),u.push(1-V/S),F+=1}}for(let V=0;V<S;V++)for(let K=0;K<E;K++){let W=f+K+P*V,B=f+K+P*(V+1),q=f+(K+1)+P*(V+1),Z=f+(K+1)+P*V;c.push(W,B,Z),c.push(B,q,Z),H+=6}a.addGroup(d,H,_),d+=H,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function wn(s){let e={};for(let t=0;t<s.length;t++){let n=Gr(s[t]);for(let i in n)e[i]=n[i]}return e}function Pg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function pp(s){return s.getRenderTarget()===null?s.outputColorSpace:ut.workingColorSpace}var Yn={clone:Gr,merge:wn},Lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ht=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lg,this.fragmentShader=Ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=Pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},gc=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zt=class extends gc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(No*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wr=-90,Er=1,ko=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(wr,Er,e,t);i.layers=this.layers,this.add(i);let r=new zt(wr,Er,e,t);r.layers=this.layers,this.add(r);let o=new zt(wr,Er,e,t);o.layers=this.layers,this.add(o);let a=new zt(wr,Er,e,t);a.layers=this.layers,this.add(a);let c=new zt(wr,Er,e,t);c.layers=this.layers,this.add(c);let l=new zt(wr,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===cc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xc=class extends Yt{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Fr,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Go=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Fo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Hs?dt:dn),this.texture=new xc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ni(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ui});r.uniforms.tEquirect.value=t;let o=new Ce(i,r),a=t.minFilter;return t.minFilter===Ui&&(t.minFilter=Mt),new ko(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Yl=new L,Dg=new L,Ng=new Je,ei=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Yl.subVectors(n,t).cross(Dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Yl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ng.getNormalMatrix(e),i=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new Wt,Xa=new L,Vo=class{constructor(e=new ei,t=new ei,n=new ei,i=new ei,r=new ei,o=new ei){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ni){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],v=i[10],m=i[11],p=i[12],y=i[13],x=i[14],b=i[15];if(n[0].setComponents(c-r,f-l,m-d,b-p).normalize(),n[1].setComponents(c+r,f+l,m+d,b+p).normalize(),n[2].setComponents(c+o,f+h,m+g,b+y).normalize(),n[3].setComponents(c-o,f-h,m-g,b-y).normalize(),n[4].setComponents(c-a,f-u,m-v,b-x).normalize(),t===Ni)n[5].setComponents(c+a,f+u,m+v,b+x).normalize();else if(t===cc)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){return Ds.center.set(0,0,0),Ds.radius=.7071067811865476,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Xa.x=i.normal.x>0?e.max.x:e.min.x,Xa.y=i.normal.y>0?e.max.y:e.min.y,Xa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ug(s,e){let t=e.isWebGL2,n=new WeakMap;function i(l,h){let u=l.array,f=l.usage,d=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,f),l.onUploadCallback();let v;if(u instanceof Float32Array)v=s.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)v=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=s.SHORT;else if(u instanceof Uint32Array)v=s.UNSIGNED_INT;else if(u instanceof Int32Array)v=s.INT;else if(u instanceof Int8Array)v=s.BYTE;else if(u instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,l),d.count===-1&&g.length===0&&s.bufferSubData(u,0,f),g.length!==0){for(let v=0,m=g.length;v<m;v++){let p=g[v];t?s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(t?s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,i(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var jt=class s extends Ve{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let x=0;x<l;x++){let b=x*u-r;g.push(b,-y,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let x=y+l*p,b=y+l*(p+1),A=y+1+l*(p+1),w=y+1+l*p;d.push(x,b,w),d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bg=`#ifdef USE_ALPHAHASH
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
#endif`,Og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gg=`#ifdef USE_AOMAP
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
#endif`,Vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wg=`#ifdef USE_BATCHING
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
#endif`,Xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Zg=`#ifdef USE_BUMPMAP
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,rx=`#define PI 3.141592653589793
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
} // validated`,ox=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ax=`vec3 transformedNormal = objectNormal;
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
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",dx=`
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
}`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sx=`#ifdef USE_GRADIENTMAP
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
}`,wx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rx=`uniform bool receiveShadow;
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
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nx=`PhysicalMaterial material;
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
#endif`,Ux=`struct PhysicalMaterial {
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
}`,Fx=`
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Gx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qx=`#if defined( USE_POINTS_UV )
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
#endif`,Yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zx=`#ifdef USE_MORPHNORMALS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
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
#endif`,Qx=`#ifdef USE_MORPHTARGETS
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
#endif`,$x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ev=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sv=`#ifdef USE_NORMALMAP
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
#endif`,rv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ov=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_v=`float getShadowMask() {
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
}`,Mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,Sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cv=`#ifdef USE_TRANSMISSION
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
#endif`,Pv=`#ifdef USE_TRANSMISSION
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fv=`uniform sampler2D t2D;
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ov=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`#include <common>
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
}`,Gv=`#if DEPTH_PACKING == 3200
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
}`,Vv=`#define DISTANCE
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
}`,Wv=`#define DISTANCE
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`uniform float scale;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Jv=`#define LAMBERT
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
}`,Qv=`#define LAMBERT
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
}`,$v=`#define MATCAP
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
}`,ey=`#define MATCAP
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
}`,ty=`#define NORMAL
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
}`,ny=`#define NORMAL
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
}`,iy=`#define PHONG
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
}`,sy=`#define PHONG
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
}`,ry=`#define STANDARD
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
}`,oy=`#define STANDARD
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
}`,ay=`#define TOON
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
}`,cy=`#define TOON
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
}`,ly=`uniform float size;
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,fy=`uniform vec3 color;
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
}`,dy=`uniform float rotation;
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
}`,py=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Fg,alphahash_pars_fragment:Bg,alphamap_fragment:Og,alphamap_pars_fragment:zg,alphatest_fragment:Hg,alphatest_pars_fragment:kg,aomap_fragment:Gg,aomap_pars_fragment:Vg,batching_pars_vertex:Wg,batching_vertex:Xg,begin_vertex:qg,beginnormal_vertex:Yg,bsdfs:Kg,iridescence_fragment:jg,bumpmap_pars_fragment:Zg,clipping_planes_fragment:Jg,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:ex,color_fragment:tx,color_pars_fragment:nx,color_pars_vertex:ix,color_vertex:sx,common:rx,cube_uv_reflection_fragment:ox,defaultnormal_vertex:ax,displacementmap_pars_vertex:cx,displacementmap_vertex:lx,emissivemap_fragment:hx,emissivemap_pars_fragment:ux,colorspace_fragment:fx,colorspace_pars_fragment:dx,envmap_fragment:px,envmap_common_pars_fragment:mx,envmap_pars_fragment:gx,envmap_pars_vertex:xx,envmap_physical_pars_fragment:Cx,envmap_vertex:vx,fog_vertex:yx,fog_pars_vertex:_x,fog_fragment:Mx,fog_pars_fragment:bx,gradientmap_pars_fragment:Sx,lightmap_fragment:wx,lightmap_pars_fragment:Ex,lights_lambert_fragment:Tx,lights_lambert_pars_fragment:Ax,lights_pars_begin:Rx,lights_toon_fragment:Px,lights_toon_pars_fragment:Lx,lights_phong_fragment:Ix,lights_phong_pars_fragment:Dx,lights_physical_fragment:Nx,lights_physical_pars_fragment:Ux,lights_fragment_begin:Fx,lights_fragment_maps:Bx,lights_fragment_end:Ox,logdepthbuf_fragment:zx,logdepthbuf_pars_fragment:Hx,logdepthbuf_pars_vertex:kx,logdepthbuf_vertex:Gx,map_fragment:Vx,map_pars_fragment:Wx,map_particle_fragment:Xx,map_particle_pars_fragment:qx,metalnessmap_fragment:Yx,metalnessmap_pars_fragment:Kx,morphcolor_vertex:jx,morphnormal_vertex:Zx,morphtarget_pars_vertex:Jx,morphtarget_vertex:Qx,normal_fragment_begin:$x,normal_fragment_maps:ev,normal_pars_fragment:tv,normal_pars_vertex:nv,normal_vertex:iv,normalmap_pars_fragment:sv,clearcoat_normal_fragment_begin:rv,clearcoat_normal_fragment_maps:ov,clearcoat_pars_fragment:av,iridescence_pars_fragment:cv,opaque_fragment:lv,packing:hv,premultiplied_alpha_fragment:uv,project_vertex:fv,dithering_fragment:dv,dithering_pars_fragment:pv,roughnessmap_fragment:mv,roughnessmap_pars_fragment:gv,shadowmap_pars_fragment:xv,shadowmap_pars_vertex:vv,shadowmap_vertex:yv,shadowmask_pars_fragment:_v,skinbase_vertex:Mv,skinning_pars_vertex:bv,skinning_vertex:Sv,skinnormal_vertex:wv,specularmap_fragment:Ev,specularmap_pars_fragment:Tv,tonemapping_fragment:Av,tonemapping_pars_fragment:Rv,transmission_fragment:Cv,transmission_pars_fragment:Pv,uv_pars_fragment:Lv,uv_pars_vertex:Iv,uv_vertex:Dv,worldpos_vertex:Nv,background_vert:Uv,background_frag:Fv,backgroundCube_vert:Bv,backgroundCube_frag:Ov,cube_vert:zv,cube_frag:Hv,depth_vert:kv,depth_frag:Gv,distanceRGBA_vert:Vv,distanceRGBA_frag:Wv,equirect_vert:Xv,equirect_frag:qv,linedashed_vert:Yv,linedashed_frag:Kv,meshbasic_vert:jv,meshbasic_frag:Zv,meshlambert_vert:Jv,meshlambert_frag:Qv,meshmatcap_vert:$v,meshmatcap_frag:ey,meshnormal_vert:ty,meshnormal_frag:ny,meshphong_vert:iy,meshphong_frag:sy,meshphysical_vert:ry,meshphysical_frag:oy,meshtoon_vert:ay,meshtoon_frag:cy,points_vert:ly,points_frag:hy,shadow_vert:uy,shadow_frag:fy,sprite_vert:dy,sprite_frag:py},xe={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},li={basic:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new me(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:wn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:wn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:wn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new me(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:wn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:wn([xe.points,xe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:wn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:wn([xe.common,xe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:wn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:wn([xe.sprite,xe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:wn([xe.common,xe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:wn([xe.lights,xe.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};li.physical={uniforms:wn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var qa={r:0,b:0,g:0};function my(s,e,t,n,i,r,o){let a=new me(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(m,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?v(a,c):x&&x.isColor&&(v(x,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Fc)?(h===void 0&&(h=new Ce(new ni(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:Gr(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ut.getTransfer(x.colorSpace)!==St,(u!==x||f!==x.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ce(new jt(2,2),new ht({name:"BackgroundMaterial",uniforms:Gr(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=ut.getTransfer(x.colorSpace)!==St,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,p){m.getRGB(qa,pp(s)),n.buffers.color.setClear(qa.r,qa.g,qa.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,v(a,c)},render:g}}function gy(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(T,P,N,F,H){let O=!1;if(o){let V=v(F,N,P);l!==V&&(l=V,d(l.object)),O=p(T,F,N,H),O&&y(T,F,N,H)}else{let V=P.wireframe===!0;(l.geometry!==F.id||l.program!==N.id||l.wireframe!==V)&&(l.geometry=F.id,l.program=N.id,l.wireframe=V,O=!0)}H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(O||h)&&(h=!1,S(T,P,N,F),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(T){return n.isWebGL2?s.bindVertexArray(T):r.bindVertexArrayOES(T)}function g(T){return n.isWebGL2?s.deleteVertexArray(T):r.deleteVertexArrayOES(T)}function v(T,P,N){let F=N.wireframe===!0,H=a[T.id];H===void 0&&(H={},a[T.id]=H);let O=H[P.id];O===void 0&&(O={},H[P.id]=O);let V=O[F];return V===void 0&&(V=m(f()),O[F]=V),V}function m(T){let P=[],N=[],F=[];for(let H=0;H<i;H++)P[H]=0,N[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:F,object:T,attributes:{},index:null}}function p(T,P,N,F){let H=l.attributes,O=P.attributes,V=0,K=N.getAttributes();for(let W in K)if(K[W].location>=0){let q=H[W],Z=O[W];if(Z===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),q===void 0||q.attribute!==Z||Z&&q.data!==Z.data)return!0;V++}return l.attributesNum!==V||l.index!==F}function y(T,P,N,F){let H={},O=P.attributes,V=0,K=N.getAttributes();for(let W in K)if(K[W].location>=0){let q=O[W];q===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(q=T.instanceColor));let Z={};Z.attribute=q,q&&q.data&&(Z.data=q.data),H[W]=Z,V++}l.attributes=H,l.attributesNum=V,l.index=F}function x(){let T=l.newAttributes;for(let P=0,N=T.length;P<N;P++)T[P]=0}function b(T){A(T,0)}function A(T,P){let N=l.newAttributes,F=l.enabledAttributes,H=l.attributeDivisors;N[T]=1,F[T]===0&&(s.enableVertexAttribArray(T),F[T]=1),H[T]!==P&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](T,P),H[T]=P)}function w(){let T=l.newAttributes,P=l.enabledAttributes;for(let N=0,F=P.length;N<F;N++)P[N]!==T[N]&&(s.disableVertexAttribArray(N),P[N]=0)}function E(T,P,N,F,H,O,V){V===!0?s.vertexAttribIPointer(T,P,N,H,O):s.vertexAttribPointer(T,P,N,F,H,O)}function S(T,P,N,F){if(n.isWebGL2===!1&&(T.isInstancedMesh||F.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let H=F.attributes,O=N.getAttributes(),V=P.defaultAttributeValues;for(let K in O){let W=O[K];if(W.location>=0){let B=H[K];if(B===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(B=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(B=T.instanceColor)),B!==void 0){let q=B.normalized,Z=B.itemSize,te=t.get(B);if(te===void 0)continue;let Q=te.buffer,he=te.type,ie=te.bytesPerElement,ce=n.isWebGL2===!0&&(he===s.INT||he===s.UNSIGNED_INT||B.gpuType===ep);if(B.isInterleavedBufferAttribute){let Te=B.data,k=Te.stride,be=B.offset;if(Te.isInstancedInterleavedBuffer){for(let se=0;se<W.locationSize;se++)A(W.location+se,Te.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let se=0;se<W.locationSize;se++)b(W.location+se);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let se=0;se<W.locationSize;se++)E(W.location+se,Z/W.locationSize,he,q,k*ie,(be+Z/W.locationSize*se)*ie,ce)}else{if(B.isInstancedBufferAttribute){for(let Te=0;Te<W.locationSize;Te++)A(W.location+Te,B.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Te=0;Te<W.locationSize;Te++)b(W.location+Te);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let Te=0;Te<W.locationSize;Te++)E(W.location+Te,Z/W.locationSize,he,q,Z*ie,Z/W.locationSize*Te*ie,ce)}}else if(V!==void 0){let q=V[K];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(W.location,q);break;case 3:s.vertexAttrib3fv(W.location,q);break;case 4:s.vertexAttrib4fv(W.location,q);break;default:s.vertexAttrib1fv(W.location,q)}}}}w()}function _(){U();for(let T in a){let P=a[T];for(let N in P){let F=P[N];for(let H in F)g(F[H].object),delete F[H];delete P[N]}delete a[T]}}function M(T){if(a[T.id]===void 0)return;let P=a[T.id];for(let N in P){let F=P[N];for(let H in F)g(F[H].object),delete F[H];delete P[N]}delete a[T.id]}function R(T){for(let P in a){let N=a[P];if(N[T.id]===void 0)continue;let F=N[T.id];for(let H in F)g(F[H].object),delete F[H];delete N[T.id]}}function U(){z(),h=!0,l!==c&&(l=c,d(l.object))}function z(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:U,resetDefaultState:z,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:b,disableUnusedAttributes:w}}function xy(s,e,t,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,f){if(f===0)return;let d,g;if(i)d=s,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),t.update(u,r,f)}function l(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function vy(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,b=o||e.has("OES_texture_float"),A=x&&b,w=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:b,floatVertexTextures:A,maxSamples:w}}function yy(s){let e=this,t=null,n=0,i=!1,r=!1,o=new ei,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,x=y*4,b=p.clippingState||null;c.value=b,b=h(g,f,x,d);for(let A=0;A!==x;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=d;x!==v;++x,b+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function _y(s){let e=new WeakMap;function t(o,a){return a===Oo?o.mapping=Fr:a===ah&&(o.mapping=Br),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oo||a===ah)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Go(c.height/2);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var fs=class extends gc{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ir=4,ld=[.125,.215,.35,.446,.526,.582],Fs=20,Kl=new fs,hd=new me,jl=null,Zl=0,Jl=0,Ns=(1+Math.sqrt(5))/2,Tr=1/Ns,ud=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Ns,Tr),new L(0,Ns,-Tr),new L(Tr,0,Ns),new L(-Tr,0,Ns),new L(Ns,Tr,0),new L(-Ns,Tr,0)],Fi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){jl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jl,Zl,Jl),e.scissorTest=!1,Ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fr||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Ht,format:En,colorSpace:Vt,depthBuffer:!1},i=fd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=My(r)),this._blurMaterial=by(r,e,t)}return i}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,Kl)}_sceneToCubeUV(e,t,n,i){let a=new zt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(hd),h.toneMapping=ls,h.autoClear=!1;let d=new Nt({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new Ce(new ni,d),v=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,v=!0):(d.color.copy(hd),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;Ya(i,y*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Fr||e.mapping===Br;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ya(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Kl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=ud[(i-1)%ud.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ce(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Fs;m>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fs}`);let p=[],y=0;for(let E=0;E<Fs;++E){let S=E/v,_=Math.exp(-S*S/2);p.push(_),E===0?y+=_:E<m&&(y+=2*_)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let b=this._sizeLods[i],A=3*b*(i>x-Ir?i-x+Ir:0),w=4*(this._cubeSize-b);Ya(t,A,w,3*b,2*b),c.setRenderTarget(t),c.render(u,Kl)}};function My(s){let e=[],t=[],n=[],i=s,r=s-Ir+1+ld.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Ir?c=ld[o-s+Ir-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),x=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,S=w>2?0:-1,_=[E,S,0,E+2/3,S,0,E+2/3,S+1,0,E,S,0,E+2/3,S+1,0,E,S+1,0];y.set(_,v*g*w),x.set(f,m*g*w);let M=[w,w,w,w,w,w];b.set(M,p*g*w)}let A=new Ve;A.setAttribute("position",new Ue(y,v)),A.setAttribute("uv",new Ue(x,m)),A.setAttribute("faceIndex",new Ue(b,p)),e.push(A),i>Ir&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function fd(s,e,t){let n=new Kt(s,e,t);return n.texture.mapping=Fc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ya(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function by(s,e,t){let n=new Float32Array(Fs),i=new L(0,1,0);return new ht({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function dd(){return new ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function pd(){return new ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Wh(){return`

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
	`}function Sy(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oo||c===ah,h=c===Fr||c===Br;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Fi(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new Fi(s));let f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function wy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ey(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],s.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let x=0,b=y.length;x<b;x+=3){let A=y[x+0],w=y[x+1],E=y[x+2];f.push(A,w,w,E,E,A)}}else if(g!==void 0){let y=g.array;v=g.version;for(let x=0,b=y.length/3-1;x<b;x+=3){let A=x+0,w=x+1,E=x+2;f.push(A,w,w,E,E,A)}}else return;let m=new(fp(f)?mc:pc)(f,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ty(s,e,t,n){let i=n.isWebGL2,r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function h(d,g){s.drawElements(r,g,a,d*c),t.update(g,r,1)}function u(d,g,v){if(v===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,d*c,v),t.update(g,r,v)}function f(d,g,v){if(v===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<v;p++)this.render(d[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,d,0,v);let p=0;for(let y=0;y<v;y++)p+=g[y];t.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Ay(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ry(s,e){return s[0]-e[0]}function Cy(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Py(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new pt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,v=r.get(h);if(v===void 0||v.count!==g){let T=function(){U.dispose(),r.delete(h),h.removeEventListener("dispose",T)};v!==void 0&&v.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],S=0;y===!0&&(S=1),x===!0&&(S=2),b===!0&&(S=3);let _=h.attributes.position.count*S,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let R=new Float32Array(_*M*4*g),U=new fc(R,_,M,g);U.type=Bn,U.needsUpdate=!0;let z=S*4;for(let P=0;P<g;P++){let N=A[P],F=w[P],H=E[P],O=_*M*4*P;for(let V=0;V<N.count;V++){let K=V*z;y===!0&&(o.fromBufferAttribute(N,V),R[O+K+0]=o.x,R[O+K+1]=o.y,R[O+K+2]=o.z,R[O+K+3]=0),x===!0&&(o.fromBufferAttribute(F,V),R[O+K+4]=o.x,R[O+K+5]=o.y,R[O+K+6]=o.z,R[O+K+7]=0),b===!0&&(o.fromBufferAttribute(H,V),R[O+K+8]=o.x,R[O+K+9]=o.y,R[O+K+10]=o.z,R[O+K+11]=H.itemSize===4?o.w:1)}}v={count:g,texture:U,size:new pe(_,M)},r.set(h,v),h.addEventListener("dispose",T)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let x=0;x<d;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<d;x++){let b=g[x];b[0]=x,b[1]=f[x]}g.sort(Cy);for(let x=0;x<8;x++)x<d&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Ry);let v=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let b=a[x],A=b[0],w=b[1];A!==Number.MAX_SAFE_INTEGER&&w?(v&&h.getAttribute("morphTarget"+x)!==v[A]&&h.setAttribute("morphTarget"+x,v[A]),m&&h.getAttribute("morphNormal"+x)!==m[A]&&h.setAttribute("morphNormal"+x,m[A]),i[x]=w,p+=w):(v&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function Ly(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var vc=class extends Yt{constructor(e,t,n,i,r,o,a,c,l,h){if(h=h!==void 0?h:zs,h!==zs&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zs&&(n=as),n===void 0&&h===Or&&(n=Os),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ot,this.minFilter=c!==void 0?c:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gp=new Yt,xp=new vc(1,1);xp.compareFunction=hp;var vp=new fc,yp=new fh,_p=new xc,md=[],gd=[],xd=new Float32Array(16),vd=new Float32Array(9),yd=new Float32Array(4);function Zr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=md[i];if(r===void 0&&(r=new Float32Array(i),md[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function $t(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function zc(s,e){let t=gd[e];t===void 0&&(t=new Int32Array(e),gd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Iy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Dy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2fv(this.addr,e),$t(t,e)}}function Ny(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;s.uniform3fv(this.addr,e),$t(t,e)}}function Uy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4fv(this.addr,e),$t(t,e)}}function Fy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Qt(t,n))return;yd.set(n),s.uniformMatrix2fv(this.addr,!1,yd),$t(t,n)}}function By(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Qt(t,n))return;vd.set(n),s.uniformMatrix3fv(this.addr,!1,vd),$t(t,n)}}function Oy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Qt(t,n))return;xd.set(n),s.uniformMatrix4fv(this.addr,!1,xd),$t(t,n)}}function zy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2iv(this.addr,e),$t(t,e)}}function ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3iv(this.addr,e),$t(t,e)}}function Gy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4iv(this.addr,e),$t(t,e)}}function Vy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2uiv(this.addr,e),$t(t,e)}}function Xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3uiv(this.addr,e),$t(t,e)}}function qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4uiv(this.addr,e),$t(t,e)}}function Yy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?xp:gp;t.setTexture2D(e||r,i)}function Ky(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||yp,i)}function jy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||_p,i)}function Zy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||vp,i)}function Jy(s){switch(s){case 5126:return Iy;case 35664:return Dy;case 35665:return Ny;case 35666:return Uy;case 35674:return Fy;case 35675:return By;case 35676:return Oy;case 5124:case 35670:return zy;case 35667:case 35671:return Hy;case 35668:case 35672:return ky;case 35669:case 35673:return Gy;case 5125:return Vy;case 36294:return Wy;case 36295:return Xy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Zy}}function Qy(s,e){s.uniform1fv(this.addr,e)}function $y(s,e){let t=Zr(e,this.size,2);s.uniform2fv(this.addr,t)}function e_(s,e){let t=Zr(e,this.size,3);s.uniform3fv(this.addr,t)}function t_(s,e){let t=Zr(e,this.size,4);s.uniform4fv(this.addr,t)}function n_(s,e){let t=Zr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function i_(s,e){let t=Zr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function s_(s,e){let t=Zr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function r_(s,e){s.uniform1iv(this.addr,e)}function o_(s,e){s.uniform2iv(this.addr,e)}function a_(s,e){s.uniform3iv(this.addr,e)}function c_(s,e){s.uniform4iv(this.addr,e)}function l_(s,e){s.uniform1uiv(this.addr,e)}function h_(s,e){s.uniform2uiv(this.addr,e)}function u_(s,e){s.uniform3uiv(this.addr,e)}function f_(s,e){s.uniform4uiv(this.addr,e)}function d_(s,e,t){let n=this.cache,i=e.length,r=zc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||gp,r[o])}function p_(s,e,t){let n=this.cache,i=e.length,r=zc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||yp,r[o])}function m_(s,e,t){let n=this.cache,i=e.length,r=zc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||_p,r[o])}function g_(s,e,t){let n=this.cache,i=e.length,r=zc(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||vp,r[o])}function x_(s){switch(s){case 5126:return Qy;case 35664:return $y;case 35665:return e_;case 35666:return t_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return c_;case 5125:return l_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}var dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jy(t.type)}},ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x_(t.type)}},mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function _d(s,e){s.seq.push(e),s.map[e.id]=e}function v_(s,e,t){let n=s.name,i=n.length;for(Ql.lastIndex=0;;){let r=Ql.exec(n),o=Ql.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){_d(t,l===void 0?new dh(a,s,e):new ph(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new mh(a),_d(t,u)),t=u}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);v_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Md(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var y_=37297,__=0;function M_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function b_(s){let e=ut.getPrimaries(ut.workingColorSpace),t=ut.getPrimaries(s),n;switch(e===t?n="":e===ac&&t===oc?n="LinearDisplayP3ToLinearSRGB":e===oc&&t===ac&&(n="LinearSRGBToLinearDisplayP3"),s){case Vt:case Oc:return[n,"LinearTransferOETF"];case dt:case Gh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function bd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+M_(s.getShaderSource(e),o)}else return i}function S_(s,e){let t=b_(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function w_(s,e){let t;switch(e){case Fh:t="Linear";break;case Bh:t="Reinhard";break;case Oh:t="OptimizedCineon";break;case jo:t="ACESFilmic";break;case zh:t="AgX";break;case L0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function E_(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Dr).join(`
`)}function T_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Dr).join(`
`)}function A_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Dr(s){return s!==""}function Sd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(s){return s.replace(C_,L_)}var P_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function L_(s,e){let t=et[e];if(t===void 0){let n=P_.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gh(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ed(s){return s.replace(I_,D_)}function D_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Td(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function N_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Uc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===r0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function U_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fr:case Br:e="ENVMAP_TYPE_CUBE";break;case Fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function F_(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Br&&(e="ENVMAP_MODE_REFRACTION"),e}function B_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Qd:e="ENVMAP_BLENDING_MULTIPLY";break;case C0:e="ENVMAP_BLENDING_MIX";break;case P0:e="ENVMAP_BLENDING_ADD";break}return e}function O_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function z_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=N_(t),l=U_(t),h=F_(t),u=B_(t),f=O_(t),d=t.isWebGL2?"":E_(t),g=T_(t),v=A_(r),m=i.createProgram(),p,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Dr).join(`
`),p.length>0&&(p+=`
`),y=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Dr).join(`
`),y.length>0&&(y+=`
`)):(p=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),y=[d,Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ls?"#define TONE_MAPPING":"",t.toneMapping!==ls?et.tonemapping_pars_fragment:"",t.toneMapping!==ls?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,S_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dr).join(`
`)),o=gh(o),o=Sd(o,t),o=wd(o,t),a=gh(a),a=Sd(a,t),a=wd(a,t),o=Ed(o),a=Ed(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=x+p+o,A=x+y+a,w=Md(i,i.VERTEX_SHADER,b),E=Md(i,i.FRAGMENT_SHADER,A);i.attachShader(m,w),i.attachShader(m,E),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function S(U){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(m).trim(),T=i.getShaderInfoLog(w).trim(),P=i.getShaderInfoLog(E).trim(),N=!0,F=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,w,E);else{let H=bd(i,w,"vertex"),O=bd(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+z+`
`+H+`
`+O)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(T===""||P==="")&&(F=!1);F&&(U.diagnostics={runnable:N,programLog:z,vertexShader:{log:T,prefix:p},fragmentShader:{log:P,prefix:y}})}i.deleteShader(w),i.deleteShader(E),_=new Ur(i,m),M=R_(i,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(m,y_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=__++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=E,this}var H_=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vh(e),t.set(e,n)),n}},vh=class{constructor(e){this.id=H_++,this.code=e,this.usedTimes=0}};function k_(s,e,t,n,i,r,o){let a=new dc,c=new xh,l=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return _===0?"uv":`uv${_}`}function m(_,M,R,U,z){let T=U.fog,P=z.geometry,N=_.isMeshStandardMaterial?U.environment:null,F=(_.isMeshStandardMaterial?t:e).get(_.envMap||N),H=F&&F.mapping===Fc?F.image.height:null,O=g[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let V=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,K=V!==void 0?V.length:0,W=0;P.morphAttributes.position!==void 0&&(W=1),P.morphAttributes.normal!==void 0&&(W=2),P.morphAttributes.color!==void 0&&(W=3);let B,q,Z,te;if(O){let Zt=li[O];B=Zt.vertexShader,q=Zt.fragmentShader}else B=_.vertexShader,q=_.fragmentShader,c.update(_),Z=c.getVertexShaderID(_),te=c.getFragmentShaderID(_);let Q=s.getRenderTarget(),he=z.isInstancedMesh===!0,ie=z.isBatchedMesh===!0,ce=!!_.map,Te=!!_.matcap,k=!!F,be=!!_.aoMap,se=!!_.lightMap,Se=!!_.bumpMap,ue=!!_.normalMap,Ge=!!_.displacementMap,Be=!!_.emissiveMap,D=!!_.metalnessMap,C=!!_.roughnessMap,Y=_.anisotropy>0,oe=_.clearcoat>0,ne=_.iridescence>0,re=_.sheen>0,Ae=_.transmission>0,ge=Y&&!!_.anisotropyMap,we=oe&&!!_.clearcoatMap,De=oe&&!!_.clearcoatNormalMap,qe=oe&&!!_.clearcoatRoughnessMap,ae=ne&&!!_.iridescenceMap,gt=ne&&!!_.iridescenceThicknessMap,nt=re&&!!_.sheenColorMap,We=re&&!!_.sheenRoughnessMap,Ie=!!_.specularMap,Re=!!_.specularColorMap,Ye=!!_.specularIntensityMap,mt=Ae&&!!_.transmissionMap,Ct=Ae&&!!_.thicknessMap,Ke=!!_.gradientMap,fe=!!_.alphaMap,G=_.alphaTest>0,_e=!!_.alphaHash,Me=!!_.extensions,Oe=!!P.attributes.uv1,Ne=!!P.attributes.uv2,st=!!P.attributes.uv3,vt=ls;return _.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(vt=s.toneMapping),{isWebGL2:h,shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:B,fragmentShader:q,defines:_.defines,customVertexShaderID:Z,customFragmentShaderID:te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ie,instancing:he,instancingColor:he&&z.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Vt,map:ce,matcap:Te,envMap:k,envMapMode:k&&F.mapping,envMapCubeUVHeight:H,aoMap:be,lightMap:se,bumpMap:Se,normalMap:ue,displacementMap:f&&Ge,emissiveMap:Be,normalMapObjectSpace:ue&&_.normalMapType===W0,normalMapTangentSpace:ue&&_.normalMapType===lp,metalnessMap:D,roughnessMap:C,anisotropy:Y,anisotropyMap:ge,clearcoat:oe,clearcoatMap:we,clearcoatNormalMap:De,clearcoatRoughnessMap:qe,iridescence:ne,iridescenceMap:ae,iridescenceThicknessMap:gt,sheen:re,sheenColorMap:nt,sheenRoughnessMap:We,specularMap:Ie,specularColorMap:Re,specularIntensityMap:Ye,transmission:Ae,transmissionMap:mt,thicknessMap:Ct,gradientMap:Ke,opaque:_.transparent===!1&&_.blending===Vn,alphaMap:fe,alphaTest:G,alphaHash:_e,combine:_.combine,mapUv:ce&&v(_.map.channel),aoMapUv:be&&v(_.aoMap.channel),lightMapUv:se&&v(_.lightMap.channel),bumpMapUv:Se&&v(_.bumpMap.channel),normalMapUv:ue&&v(_.normalMap.channel),displacementMapUv:Ge&&v(_.displacementMap.channel),emissiveMapUv:Be&&v(_.emissiveMap.channel),metalnessMapUv:D&&v(_.metalnessMap.channel),roughnessMapUv:C&&v(_.roughnessMap.channel),anisotropyMapUv:ge&&v(_.anisotropyMap.channel),clearcoatMapUv:we&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:De&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:We&&v(_.sheenRoughnessMap.channel),specularMapUv:Ie&&v(_.specularMap.channel),specularColorMapUv:Re&&v(_.specularColorMap.channel),specularIntensityMapUv:Ye&&v(_.specularIntensityMap.channel),transmissionMapUv:mt&&v(_.transmissionMap.channel),thicknessMapUv:Ct&&v(_.thicknessMap.channel),alphaMapUv:fe&&v(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ue||Y),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:Oe,vertexUv2s:Ne,vertexUv3s:st,pointsUvs:z.isPoints===!0&&!!P.attributes.uv&&(ce||fe),fog:!!T,useFog:_.fog===!0,fogExp2:T&&T.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:W,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:vt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:ce&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===St,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===lt,flipSided:_.side===an,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:Me&&_.extensions.derivatives===!0,extensionFragDepth:Me&&_.extensions.fragDepth===!0,extensionDrawBuffers:Me&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:Me&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Me&&_.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(y(M,_),x(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function y(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function x(_,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),_.push(a.mask)}function b(_){let M=g[_.type],R;if(M){let U=li[M];R=Yn.clone(U.uniforms)}else R=_.uniforms;return R}function A(_,M){let R;for(let U=0,z=l.length;U<z;U++){let T=l[U];if(T.cacheKey===M){R=T,++R.usedTimes;break}}return R===void 0&&(R=new z_(s,M,_,r),l.push(R)),R}function w(_){if(--_.usedTimes===0){let M=l.indexOf(_);l[M]=l[l.length-1],l.pop(),_.destroy()}}function E(_){c.remove(_)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:S}}function G_(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function V_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ad(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Rd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,v,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||V_),n.length>1&&n.sort(f||Ad),i.length>1&&i.sort(f||Ad)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function W_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Rd,s.set(n,[o])):i>=r.length?(o=new Rd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function X_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new me};break;case"SpotLight":t={position:new L,direction:new L,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function q_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Y_=0;function K_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function j_(s,e){let t=new X_,n=q_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let r=new L,o=new ve,a=new ve;function c(h,u){let f=0,d=0,g=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let v=0,m=0,p=0,y=0,x=0,b=0,A=0,w=0,E=0,S=0,_=0;h.sort(K_);let M=u===!0?Math.PI:1;for(let U=0,z=h.length;U<z;U++){let T=h[U],P=T.color,N=T.intensity,F=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)f+=P.r*N*M,d+=P.g*N*M,g+=P.b*N*M;else if(T.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(T.sh.coefficients[O],N);_++}else if(T.isDirectionalLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity*M),T.castShadow){let V=T.shadow,K=n.get(T);K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,i.directionalShadow[v]=K,i.directionalShadowMap[v]=H,i.directionalShadowMatrix[v]=T.shadow.matrix,b++}i.directional[v]=O,v++}else if(T.isSpotLight){let O=t.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(P).multiplyScalar(N*M),O.distance=F,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,i.spot[p]=O;let V=T.shadow;if(T.map&&(i.spotLightMap[E]=T.map,E++,V.updateMatrices(T),T.castShadow&&S++),i.spotLightMatrix[p]=V.matrix,T.castShadow){let K=n.get(T);K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,i.spotShadow[p]=K,i.spotShadowMap[p]=H,w++}p++}else if(T.isRectAreaLight){let O=t.get(T);O.color.copy(P).multiplyScalar(N),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),i.rectArea[y]=O,y++}else if(T.isPointLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity*M),O.distance=T.distance,O.decay=T.decay,T.castShadow){let V=T.shadow,K=n.get(T);K.shadowBias=V.bias,K.shadowNormalBias=V.normalBias,K.shadowRadius=V.radius,K.shadowMapSize=V.mapSize,K.shadowCameraNear=V.camera.near,K.shadowCameraFar=V.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=T.shadow.matrix,A++}i.point[m]=O,m++}else if(T.isHemisphereLight){let O=t.get(T);O.skyColor.copy(T.color).multiplyScalar(N*M),O.groundColor.copy(T.groundColor).multiplyScalar(N*M),i.hemi[x]=O,x++}}y>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=g;let R=i.hash;(R.directionalLength!==v||R.pointLength!==m||R.spotLength!==p||R.rectAreaLength!==y||R.hemiLength!==x||R.numDirectionalShadows!==b||R.numPointShadows!==A||R.numSpotShadows!==w||R.numSpotMaps!==E||R.numLightProbes!==_)&&(i.directional.length=v,i.spot.length=p,i.rectArea.length=y,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=w+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=_,R.directionalLength=v,R.pointLength=m,R.spotLength=p,R.rectAreaLength=y,R.hemiLength=x,R.numDirectionalShadows=b,R.numPointShadows=A,R.numSpotShadows=w,R.numSpotMaps=E,R.numLightProbes=_,i.version=Y_++)}function l(h,u){let f=0,d=0,g=0,v=0,m=0,p=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let b=h[y];if(b.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),f++}else if(b.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),a.identity(),o.copy(b.matrixWorld),o.premultiply(p),a.extractRotation(o),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:i}}function Cd(s,e){let t=new j_(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function c(u){t.setup(n,u)}function l(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Z_(s,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),c;return a===void 0?(c=new Cd(s,e),t.set(r,[c])):o>=a.length?(c=new Cd(s,e),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:n,dispose:i}}var yh=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=G0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_h=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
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
}`;function $_(s,e,t){let n=new Vo,i=new pe,r=new pe,o=new pt,a=new yh({depthPacking:V0}),c=new _h,l={},h=t.maxTextureSize,u={[fi]:an,[an]:fi,[lt]:lt},f=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:J_,fragmentShader:Q_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ve;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ce(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let p=this.type;this.render=function(w,E,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let _=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),U=s.state;U.setBlending(ui),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=p!==Ii&&this.type===Ii,T=p===Ii&&this.type!==Ii;for(let P=0,N=w.length;P<N;P++){let F=w[P],H=F.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let O=H.getFrameExtents();if(i.multiply(O),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/O.x),i.x=r.x*O.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/O.y),i.y=r.y*O.y,H.mapSize.y=r.y)),H.map===null||z===!0||T===!0){let K=this.type!==Ii?{minFilter:Ot,magFilter:Ot}:{};H.map!==null&&H.map.dispose(),H.map=new Kt(i.x,i.y,K),H.map.texture.name=F.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let V=H.getViewportCount();for(let K=0;K<V;K++){let W=H.getViewport(K);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),U.viewport(o),H.updateMatrices(F,K),n=H.getFrustum(),b(E,S,H.camera,F,this.type)}H.isPointLightShadow!==!0&&this.type===Ii&&y(H,S),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(_,M,R)};function y(w,E){let S=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Kt(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,S,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,S,d,v,null)}function x(w,E,S,_){let M=null,R=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)M=R;else if(M=S.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let U=M.uuid,z=E.uuid,T=l[U];T===void 0&&(T={},l[U]=T);let P=T[z];P===void 0&&(P=M.clone(),T[z]=P,E.addEventListener("dispose",A)),M=P}if(M.visible=E.visible,M.wireframe=E.wireframe,_===Ii?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=s.properties.get(M);U.light=S}return M}function b(w,E,S,_,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ii)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let z=e.update(w),T=w.material;if(Array.isArray(T)){let P=z.groups;for(let N=0,F=P.length;N<F;N++){let H=P[N],O=T[H.materialIndex];if(O&&O.visible){let V=x(w,O,_,M);w.onBeforeShadow(s,w,E,S,z,V,H),s.renderBufferDirect(S,null,z,V,w,H),w.onAfterShadow(s,w,E,S,z,V,H)}}}else if(T.visible){let P=x(w,T,_,M);w.onBeforeShadow(s,w,E,S,z,P,null),s.renderBufferDirect(S,null,z,P,w,null),w.onAfterShadow(s,w,E,S,z,P,null)}}let U=w.children;for(let z=0,T=U.length;z<T;z++)b(U[z],E,S,_,M)}function A(w){w.target.removeEventListener("dispose",A);for(let S in l){let _=l[S],M=w.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}function eM(s,e,t){let n=t.isWebGL2;function i(){let G=!1,_e=new pt,Me=null,Oe=new pt(0,0,0,0);return{setMask:function(Ne){Me!==Ne&&!G&&(s.colorMask(Ne,Ne,Ne,Ne),Me=Ne)},setLocked:function(Ne){G=Ne},setClear:function(Ne,st,vt,Xt,Zt){Zt===!0&&(Ne*=Xt,st*=Xt,vt*=Xt),_e.set(Ne,st,vt,Xt),Oe.equals(_e)===!1&&(s.clearColor(Ne,st,vt,Xt),Oe.copy(_e))},reset:function(){G=!1,Me=null,Oe.set(-1,0,0,0)}}}function r(){let G=!1,_e=null,Me=null,Oe=null;return{setTest:function(Ne){Ne?ie(s.DEPTH_TEST):ce(s.DEPTH_TEST)},setMask:function(Ne){_e!==Ne&&!G&&(s.depthMask(Ne),_e=Ne)},setFunc:function(Ne){if(Me!==Ne){switch(Ne){case b0:s.depthFunc(s.NEVER);break;case S0:s.depthFunc(s.ALWAYS);break;case w0:s.depthFunc(s.LESS);break;case ic:s.depthFunc(s.LEQUAL);break;case E0:s.depthFunc(s.EQUAL);break;case T0:s.depthFunc(s.GEQUAL);break;case A0:s.depthFunc(s.GREATER);break;case R0:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=Ne}},setLocked:function(Ne){G=Ne},setClear:function(Ne){Oe!==Ne&&(s.clearDepth(Ne),Oe=Ne)},reset:function(){G=!1,_e=null,Me=null,Oe=null}}}function o(){let G=!1,_e=null,Me=null,Oe=null,Ne=null,st=null,vt=null,Xt=null,Zt=null;return{setTest:function(xt){G||(xt?ie(s.STENCIL_TEST):ce(s.STENCIL_TEST))},setMask:function(xt){_e!==xt&&!G&&(s.stencilMask(xt),_e=xt)},setFunc:function(xt,Jt,Dn){(Me!==xt||Oe!==Jt||Ne!==Dn)&&(s.stencilFunc(xt,Jt,Dn),Me=xt,Oe=Jt,Ne=Dn)},setOp:function(xt,Jt,Dn){(st!==xt||vt!==Jt||Xt!==Dn)&&(s.stencilOp(xt,Jt,Dn),st=xt,vt=Jt,Xt=Dn)},setLocked:function(xt){G=xt},setClear:function(xt){Zt!==xt&&(s.clearStencil(xt),Zt=xt)},reset:function(){G=!1,_e=null,Me=null,Oe=null,Ne=null,st=null,vt=null,Xt=null,Zt=null}}}let a=new i,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,v=[],m=null,p=!1,y=null,x=null,b=null,A=null,w=null,E=null,S=null,_=new me(0,0,0),M=0,R=!1,U=null,z=null,T=null,P=null,N=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,O=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=O>=1):V.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=O>=2);let K=null,W={},B=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),Z=new pt().fromArray(B),te=new pt().fromArray(q);function Q(G,_e,Me,Oe){let Ne=new Uint8Array(4),st=s.createTexture();s.bindTexture(G,st),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let vt=0;vt<Me;vt++)n&&(G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY)?s.texImage3D(_e,0,s.RGBA,1,1,Oe,0,s.RGBA,s.UNSIGNED_BYTE,Ne):s.texImage2D(_e+vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ne);return st}let he={};he[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),he[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(he[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),he[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ie(s.DEPTH_TEST),c.setFunc(ic),Be(!1),D(hf),ie(s.CULL_FACE),ue(ui);function ie(G){f[G]!==!0&&(s.enable(G),f[G]=!0)}function ce(G){f[G]!==!1&&(s.disable(G),f[G]=!1)}function Te(G,_e){return d[G]!==_e?(s.bindFramebuffer(G,_e),d[G]=_e,n&&(G===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=_e),G===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=_e)),!0):!1}function k(G,_e){let Me=v,Oe=!1;if(G)if(Me=g.get(_e),Me===void 0&&(Me=[],g.set(_e,Me)),G.isWebGLMultipleRenderTargets){let Ne=G.texture;if(Me.length!==Ne.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let st=0,vt=Ne.length;st<vt;st++)Me[st]=s.COLOR_ATTACHMENT0+st;Me.length=Ne.length,Oe=!0}}else Me[0]!==s.COLOR_ATTACHMENT0&&(Me[0]=s.COLOR_ATTACHMENT0,Oe=!0);else Me[0]!==s.BACK&&(Me[0]=s.BACK,Oe=!0);Oe&&(t.isWebGL2?s.drawBuffers(Me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Me))}function be(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let se={[Us]:s.FUNC_ADD,[a0]:s.FUNC_SUBTRACT,[c0]:s.FUNC_REVERSE_SUBTRACT};if(n)se[df]=s.MIN,se[pf]=s.MAX;else{let G=e.get("EXT_blend_minmax");G!==null&&(se[df]=G.MIN_EXT,se[pf]=G.MAX_EXT)}let Se={[l0]:s.ZERO,[h0]:s.ONE,[u0]:s.SRC_COLOR,[rh]:s.SRC_ALPHA,[x0]:s.SRC_ALPHA_SATURATE,[m0]:s.DST_COLOR,[d0]:s.DST_ALPHA,[f0]:s.ONE_MINUS_SRC_COLOR,[oh]:s.ONE_MINUS_SRC_ALPHA,[g0]:s.ONE_MINUS_DST_COLOR,[p0]:s.ONE_MINUS_DST_ALPHA,[v0]:s.CONSTANT_COLOR,[y0]:s.ONE_MINUS_CONSTANT_COLOR,[_0]:s.CONSTANT_ALPHA,[M0]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(G,_e,Me,Oe,Ne,st,vt,Xt,Zt,xt){if(G===ui){p===!0&&(ce(s.BLEND),p=!1);return}if(p===!1&&(ie(s.BLEND),p=!0),G!==o0){if(G!==y||xt!==R){if((x!==Us||w!==Us)&&(s.blendEquation(s.FUNC_ADD),x=Us,w=Us),xt)switch(G){case Vn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pn:s.blendFunc(s.ONE,s.ONE);break;case uf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ff:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Vn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case uf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ff:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,A=null,E=null,S=null,_.set(0,0,0),M=0,y=G,R=xt}return}Ne=Ne||_e,st=st||Me,vt=vt||Oe,(_e!==x||Ne!==w)&&(s.blendEquationSeparate(se[_e],se[Ne]),x=_e,w=Ne),(Me!==b||Oe!==A||st!==E||vt!==S)&&(s.blendFuncSeparate(Se[Me],Se[Oe],Se[st],Se[vt]),b=Me,A=Oe,E=st,S=vt),(Xt.equals(_)===!1||Zt!==M)&&(s.blendColor(Xt.r,Xt.g,Xt.b,Zt),_.copy(Xt),M=Zt),y=G,R=!1}function Ge(G,_e){G.side===lt?ce(s.CULL_FACE):ie(s.CULL_FACE);let Me=G.side===an;_e&&(Me=!Me),Be(Me),G.blending===Vn&&G.transparent===!1?ue(ui):ue(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),a.setMask(G.colorWrite);let Oe=G.stencilWrite;l.setTest(Oe),Oe&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Y(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function Be(G){U!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),U=G)}function D(G){G!==i0?(ie(s.CULL_FACE),G!==z&&(G===hf?s.cullFace(s.BACK):G===s0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ce(s.CULL_FACE),z=G}function C(G){G!==T&&(H&&s.lineWidth(G),T=G)}function Y(G,_e,Me){G?(ie(s.POLYGON_OFFSET_FILL),(P!==_e||N!==Me)&&(s.polygonOffset(_e,Me),P=_e,N=Me)):ce(s.POLYGON_OFFSET_FILL)}function oe(G){G?ie(s.SCISSOR_TEST):ce(s.SCISSOR_TEST)}function ne(G){G===void 0&&(G=s.TEXTURE0+F-1),K!==G&&(s.activeTexture(G),K=G)}function re(G,_e,Me){Me===void 0&&(K===null?Me=s.TEXTURE0+F-1:Me=K);let Oe=W[Me];Oe===void 0&&(Oe={type:void 0,texture:void 0},W[Me]=Oe),(Oe.type!==G||Oe.texture!==_e)&&(K!==Me&&(s.activeTexture(Me),K=Me),s.bindTexture(G,_e||he[G]),Oe.type=G,Oe.texture=_e)}function Ae(){let G=W[K];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ge(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ye(G){Z.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Z.copy(G))}function mt(G){te.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),te.copy(G))}function Ct(G,_e){let Me=u.get(_e);Me===void 0&&(Me=new WeakMap,u.set(_e,Me));let Oe=Me.get(G);Oe===void 0&&(Oe=s.getUniformBlockIndex(_e,G.name),Me.set(G,Oe))}function Ke(G,_e){let Oe=u.get(_e).get(G);h.get(_e)!==Oe&&(s.uniformBlockBinding(_e,Oe,G.__bindingPointIndex),h.set(_e,Oe))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},K=null,W={},d={},g=new WeakMap,v=[],m=null,p=!1,y=null,x=null,b=null,A=null,w=null,E=null,S=null,_=new me(0,0,0),M=0,R=!1,U=null,z=null,T=null,P=null,N=null,Z.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ie,disable:ce,bindFramebuffer:Te,drawBuffers:k,useProgram:be,setBlending:ue,setMaterial:Ge,setFlipSided:Be,setCullFace:D,setLineWidth:C,setPolygonOffset:Y,setScissorTest:oe,activeTexture:ne,bindTexture:re,unbindTexture:Ae,compressedTexImage2D:ge,compressedTexImage3D:we,texImage2D:Ie,texImage3D:Re,updateUBOMapping:Ct,uniformBlockBinding:Ke,texStorage2D:nt,texStorage3D:We,texSubImage2D:De,texSubImage3D:qe,compressedTexSubImage2D:ae,compressedTexSubImage3D:gt,scissor:Ye,viewport:mt,reset:fe}}function tM(s,e,t,n,i,r,o){let a=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,C){return d?new OffscreenCanvas(D,C):Ho("canvas")}function v(D,C,Y,oe){let ne=1;if((D.width>oe||D.height>oe)&&(ne=oe/Math.max(D.width,D.height)),ne<1||C===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let re=C?lc:Math.floor,Ae=re(ne*D.width),ge=re(ne*D.height);u===void 0&&(u=g(Ae,ge));let we=Y?g(Ae,ge):u;return we.width=Ae,we.height=ge,we.getContext("2d").drawImage(D,0,0,Ae,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+Ae+"x"+ge+")."),we}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),D;return D}function m(D){return hh(D.width)&&hh(D.height)}function p(D){return a?!1:D.wrapS!==fn||D.wrapT!==fn||D.minFilter!==Ot&&D.minFilter!==Mt}function y(D,C){return D.generateMipmaps&&C&&D.minFilter!==Ot&&D.minFilter!==Mt}function x(D){s.generateMipmap(D)}function b(D,C,Y,oe,ne=!1){if(a===!1)return C;if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let re=C;if(C===s.RED&&(Y===s.FLOAT&&(re=s.R32F),Y===s.HALF_FLOAT&&(re=s.R16F),Y===s.UNSIGNED_BYTE&&(re=s.R8)),C===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(re=s.R8UI),Y===s.UNSIGNED_SHORT&&(re=s.R16UI),Y===s.UNSIGNED_INT&&(re=s.R32UI),Y===s.BYTE&&(re=s.R8I),Y===s.SHORT&&(re=s.R16I),Y===s.INT&&(re=s.R32I)),C===s.RG&&(Y===s.FLOAT&&(re=s.RG32F),Y===s.HALF_FLOAT&&(re=s.RG16F),Y===s.UNSIGNED_BYTE&&(re=s.RG8)),C===s.RGBA){let Ae=ne?rc:ut.getTransfer(oe);Y===s.FLOAT&&(re=s.RGBA32F),Y===s.HALF_FLOAT&&(re=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(re=Ae===St?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(re=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(re=s.RGB5_A1)}return(re===s.R16F||re===s.R32F||re===s.RG16F||re===s.RG32F||re===s.RGBA16F||re===s.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function A(D,C,Y){return y(D,Y)===!0||D.isFramebufferTexture&&D.minFilter!==Ot&&D.minFilter!==Mt?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function w(D){return D===Ot||D===sc||D===Do?s.NEAREST:s.LINEAR}function E(D){let C=D.target;C.removeEventListener("dispose",E),_(C),C.isVideoTexture&&h.delete(C)}function S(D){let C=D.target;C.removeEventListener("dispose",S),R(C)}function _(D){let C=n.get(D);if(C.__webglInit===void 0)return;let Y=D.source,oe=f.get(Y);if(oe){let ne=oe[C.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(D),Object.keys(oe).length===0&&f.delete(Y)}n.remove(D)}function M(D){let C=n.get(D);s.deleteTexture(C.__webglTexture);let Y=D.source,oe=f.get(Y);delete oe[C.__cacheKey],o.memory.textures--}function R(D){let C=D.texture,Y=n.get(D),oe=n.get(C);if(oe.__webglTexture!==void 0&&(s.deleteTexture(oe.__webglTexture),o.memory.textures--),D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(Y.__webglFramebuffer[ne]))for(let re=0;re<Y.__webglFramebuffer[ne].length;re++)s.deleteFramebuffer(Y.__webglFramebuffer[ne][re]);else s.deleteFramebuffer(Y.__webglFramebuffer[ne]);Y.__webglDepthbuffer&&s.deleteRenderbuffer(Y.__webglDepthbuffer[ne])}else{if(Array.isArray(Y.__webglFramebuffer))for(let ne=0;ne<Y.__webglFramebuffer.length;ne++)s.deleteFramebuffer(Y.__webglFramebuffer[ne]);else s.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&s.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let ne=0;ne<Y.__webglColorRenderbuffer.length;ne++)Y.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(Y.__webglColorRenderbuffer[ne]);Y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(D.isWebGLMultipleRenderTargets)for(let ne=0,re=C.length;ne<re;ne++){let Ae=n.get(C[ne]);Ae.__webglTexture&&(s.deleteTexture(Ae.__webglTexture),o.memory.textures--),n.remove(C[ne])}n.remove(C),n.remove(D)}let U=0;function z(){U=0}function T(){let D=U;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),U+=1,D}function P(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function N(D,C){let Y=n.get(D);if(D.isVideoTexture&&Ge(D),D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){let oe=D.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(Y,D,C);return}}t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+C)}function F(D,C){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){Z(Y,D,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+C)}function H(D,C){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){Z(Y,D,C);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+C)}function O(D,C){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){te(Y,D,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+C)}let V={[Ln]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[zo]:s.MIRRORED_REPEAT},K={[Ot]:s.NEAREST,[sc]:s.NEAREST_MIPMAP_NEAREST,[Do]:s.NEAREST_MIPMAP_LINEAR,[Mt]:s.LINEAR,[Hh]:s.LINEAR_MIPMAP_NEAREST,[Ui]:s.LINEAR_MIPMAP_LINEAR},W={[X0]:s.NEVER,[J0]:s.ALWAYS,[q0]:s.LESS,[hp]:s.LEQUAL,[Y0]:s.EQUAL,[Z0]:s.GEQUAL,[K0]:s.GREATER,[j0]:s.NOTEQUAL};function B(D,C,Y){if(Y?(s.texParameteri(D,s.TEXTURE_WRAP_S,V[C.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,V[C.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,V[C.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,K[C.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,K[C.minFilter])):(s.texParameteri(D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(C.wrapS!==fn||C.wrapT!==fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(D,s.TEXTURE_MAG_FILTER,w(C.magFilter)),s.texParameteri(D,s.TEXTURE_MIN_FILTER,w(C.minFilter)),C.minFilter!==Ot&&C.minFilter!==Mt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),C.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,W[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let oe=e.get("EXT_texture_filter_anisotropic");if(C.magFilter===Ot||C.minFilter!==Do&&C.minFilter!==Ui||C.type===Bn&&e.has("OES_texture_float_linear")===!1||a===!1&&C.type===Ht&&e.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||n.get(C).__currentAnisotropy)&&(s.texParameterf(D,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy)}}function q(D,C){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",E));let oe=C.source,ne=f.get(oe);ne===void 0&&(ne={},f.set(oe,ne));let re=P(C);if(re!==D.__cacheKey){ne[re]===void 0&&(ne[re]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ne[re].usedTimes++;let Ae=ne[D.__cacheKey];Ae!==void 0&&(ne[D.__cacheKey].usedTimes--,Ae.usedTimes===0&&M(C)),D.__cacheKey=re,D.__webglTexture=ne[re].texture}return Y}function Z(D,C,Y){let oe=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(oe=s.TEXTURE_3D);let ne=q(D,C),re=C.source;t.bindTexture(oe,D.__webglTexture,s.TEXTURE0+Y);let Ae=n.get(re);if(re.version!==Ae.__version||ne===!0){t.activeTexture(s.TEXTURE0+Y);let ge=ut.getPrimaries(ut.workingColorSpace),we=C.colorSpace===dn?null:ut.getPrimaries(C.colorSpace),De=C.colorSpace===dn||ge===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let qe=p(C)&&m(C.image)===!1,ae=v(C.image,qe,!1,i.maxTextureSize);ae=Be(C,ae);let gt=m(ae)||a,nt=r.convert(C.format,C.colorSpace),We=r.convert(C.type),Ie=b(C.internalFormat,nt,We,C.colorSpace,C.isVideoTexture);B(oe,C,gt);let Re,Ye=C.mipmaps,mt=a&&C.isVideoTexture!==!0&&Ie!==op,Ct=Ae.__version===void 0||ne===!0,Ke=A(C,ae,gt);if(C.isDepthTexture)Ie=s.DEPTH_COMPONENT,a?C.type===Bn?Ie=s.DEPTH_COMPONENT32F:C.type===as?Ie=s.DEPTH_COMPONENT24:C.type===Os?Ie=s.DEPTH24_STENCIL8:Ie=s.DEPTH_COMPONENT16:C.type===Bn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===zs&&Ie===s.DEPTH_COMPONENT&&C.type!==kh&&C.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=as,We=r.convert(C.type)),C.format===Or&&Ie===s.DEPTH_COMPONENT&&(Ie=s.DEPTH_STENCIL,C.type!==Os&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=Os,We=r.convert(C.type))),Ct&&(mt?t.texStorage2D(s.TEXTURE_2D,1,Ie,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,Ie,ae.width,ae.height,0,nt,We,null));else if(C.isDataTexture)if(Ye.length>0&&gt){mt&&Ct&&t.texStorage2D(s.TEXTURE_2D,Ke,Ie,Ye[0].width,Ye[0].height);for(let fe=0,G=Ye.length;fe<G;fe++)Re=Ye[fe],mt?t.texSubImage2D(s.TEXTURE_2D,fe,0,0,Re.width,Re.height,nt,We,Re.data):t.texImage2D(s.TEXTURE_2D,fe,Ie,Re.width,Re.height,0,nt,We,Re.data);C.generateMipmaps=!1}else mt?(Ct&&t.texStorage2D(s.TEXTURE_2D,Ke,Ie,ae.width,ae.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae.width,ae.height,nt,We,ae.data)):t.texImage2D(s.TEXTURE_2D,0,Ie,ae.width,ae.height,0,nt,We,ae.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){mt&&Ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,Ie,Ye[0].width,Ye[0].height,ae.depth);for(let fe=0,G=Ye.length;fe<G;fe++)Re=Ye[fe],C.format!==En?nt!==null?mt?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,Re.width,Re.height,ae.depth,nt,Re.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,Ie,Re.width,Re.height,ae.depth,0,Re.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,Re.width,Re.height,ae.depth,nt,We,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,Ie,Re.width,Re.height,ae.depth,0,nt,We,Re.data)}else{mt&&Ct&&t.texStorage2D(s.TEXTURE_2D,Ke,Ie,Ye[0].width,Ye[0].height);for(let fe=0,G=Ye.length;fe<G;fe++)Re=Ye[fe],C.format!==En?nt!==null?mt?t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,Re.width,Re.height,nt,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,Ie,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?t.texSubImage2D(s.TEXTURE_2D,fe,0,0,Re.width,Re.height,nt,We,Re.data):t.texImage2D(s.TEXTURE_2D,fe,Ie,Re.width,Re.height,0,nt,We,Re.data)}else if(C.isDataArrayTexture)mt?(Ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,Ie,ae.width,ae.height,ae.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,nt,We,ae.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ie,ae.width,ae.height,ae.depth,0,nt,We,ae.data);else if(C.isData3DTexture)mt?(Ct&&t.texStorage3D(s.TEXTURE_3D,Ke,Ie,ae.width,ae.height,ae.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,nt,We,ae.data)):t.texImage3D(s.TEXTURE_3D,0,Ie,ae.width,ae.height,ae.depth,0,nt,We,ae.data);else if(C.isFramebufferTexture){if(Ct)if(mt)t.texStorage2D(s.TEXTURE_2D,Ke,Ie,ae.width,ae.height);else{let fe=ae.width,G=ae.height;for(let _e=0;_e<Ke;_e++)t.texImage2D(s.TEXTURE_2D,_e,Ie,fe,G,0,nt,We,null),fe>>=1,G>>=1}}else if(Ye.length>0&&gt){mt&&Ct&&t.texStorage2D(s.TEXTURE_2D,Ke,Ie,Ye[0].width,Ye[0].height);for(let fe=0,G=Ye.length;fe<G;fe++)Re=Ye[fe],mt?t.texSubImage2D(s.TEXTURE_2D,fe,0,0,nt,We,Re):t.texImage2D(s.TEXTURE_2D,fe,Ie,nt,We,Re);C.generateMipmaps=!1}else mt?(Ct&&t.texStorage2D(s.TEXTURE_2D,Ke,Ie,ae.width,ae.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,nt,We,ae)):t.texImage2D(s.TEXTURE_2D,0,Ie,nt,We,ae);y(C,gt)&&x(oe),Ae.__version=re.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function te(D,C,Y){if(C.image.length!==6)return;let oe=q(D,C),ne=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+Y);let re=n.get(ne);if(ne.version!==re.__version||oe===!0){t.activeTexture(s.TEXTURE0+Y);let Ae=ut.getPrimaries(ut.workingColorSpace),ge=C.colorSpace===dn?null:ut.getPrimaries(C.colorSpace),we=C.colorSpace===dn||Ae===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let De=C.isCompressedTexture||C.image[0].isCompressedTexture,qe=C.image[0]&&C.image[0].isDataTexture,ae=[];for(let fe=0;fe<6;fe++)!De&&!qe?ae[fe]=v(C.image[fe],!1,!0,i.maxCubemapSize):ae[fe]=qe?C.image[fe].image:C.image[fe],ae[fe]=Be(C,ae[fe]);let gt=ae[0],nt=m(gt)||a,We=r.convert(C.format,C.colorSpace),Ie=r.convert(C.type),Re=b(C.internalFormat,We,Ie,C.colorSpace),Ye=a&&C.isVideoTexture!==!0,mt=re.__version===void 0||oe===!0,Ct=A(C,gt,nt);B(s.TEXTURE_CUBE_MAP,C,nt);let Ke;if(De){Ye&&mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Re,gt.width,gt.height);for(let fe=0;fe<6;fe++){Ke=ae[fe].mipmaps;for(let G=0;G<Ke.length;G++){let _e=Ke[G];C.format!==En?We!==null?Ye?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,0,0,_e.width,_e.height,We,_e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,Re,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,0,0,_e.width,_e.height,We,Ie,_e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,Re,_e.width,_e.height,0,We,Ie,_e.data)}}}else{Ke=C.mipmaps,Ye&&mt&&(Ke.length>0&&Ct++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Re,ae[0].width,ae[0].height));for(let fe=0;fe<6;fe++)if(qe){Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ae[fe].width,ae[fe].height,We,Ie,ae[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Re,ae[fe].width,ae[fe].height,0,We,Ie,ae[fe].data);for(let G=0;G<Ke.length;G++){let Me=Ke[G].image[fe].image;Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,0,0,Me.width,Me.height,We,Ie,Me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,Re,Me.width,Me.height,0,We,Ie,Me.data)}}else{Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,We,Ie,ae[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Re,We,Ie,ae[fe]);for(let G=0;G<Ke.length;G++){let _e=Ke[G];Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,0,0,We,Ie,_e.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,Re,We,Ie,_e.image[fe])}}}y(C,nt)&&x(s.TEXTURE_CUBE_MAP),re.__version=ne.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Q(D,C,Y,oe,ne,re){let Ae=r.convert(Y.format,Y.colorSpace),ge=r.convert(Y.type),we=b(Y.internalFormat,Ae,ge,Y.colorSpace);if(!n.get(C).__hasExternalTextures){let qe=Math.max(1,C.width>>re),ae=Math.max(1,C.height>>re);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,re,we,qe,ae,C.depth,0,Ae,ge,null):t.texImage2D(ne,re,we,qe,ae,0,Ae,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),ue(C)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,ne,n.get(Y).__webglTexture,0,Se(C)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,ne,n.get(Y).__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(D,C,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,D),C.depthBuffer&&!C.stencilBuffer){let oe=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(Y||ue(C)){let ne=C.depthTexture;ne&&ne.isDepthTexture&&(ne.type===Bn?oe=s.DEPTH_COMPONENT32F:ne.type===as&&(oe=s.DEPTH_COMPONENT24));let re=Se(C);ue(C)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,oe,C.width,C.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,re,oe,C.width,C.height)}else s.renderbufferStorage(s.RENDERBUFFER,oe,C.width,C.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,D)}else if(C.depthBuffer&&C.stencilBuffer){let oe=Se(C);Y&&ue(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,s.DEPTH24_STENCIL8,C.width,C.height):ue(C)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,s.DEPTH24_STENCIL8,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,D)}else{let oe=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ne=0;ne<oe.length;ne++){let re=oe[ne],Ae=r.convert(re.format,re.colorSpace),ge=r.convert(re.type),we=b(re.internalFormat,Ae,ge,re.colorSpace),De=Se(C);Y&&ue(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,De,we,C.width,C.height):ue(C)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De,we,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,we,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ie(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),N(C.depthTexture,0);let oe=n.get(C.depthTexture).__webglTexture,ne=Se(C);if(C.depthTexture.format===zs)ue(C)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(C.depthTexture.format===Or)ue(C)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function ce(D){let C=n.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");ie(C.__webglFramebuffer,D)}else if(Y){C.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[oe]),C.__webglDepthbuffer[oe]=s.createRenderbuffer(),he(C.__webglDepthbuffer[oe],D,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer=s.createRenderbuffer(),he(C.__webglDepthbuffer,D,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(D,C,Y){let oe=n.get(D);C!==void 0&&Q(oe.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&ce(D)}function k(D){let C=D.texture,Y=n.get(D),oe=n.get(C);D.addEventListener("dispose",S),D.isWebGLMultipleRenderTargets!==!0&&(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=C.version,o.memory.textures++);let ne=D.isWebGLCubeRenderTarget===!0,re=D.isWebGLMultipleRenderTargets===!0,Ae=m(D)||a;if(ne){Y.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(a&&C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer[ge]=[];for(let we=0;we<C.mipmaps.length;we++)Y.__webglFramebuffer[ge][we]=s.createFramebuffer()}else Y.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(a&&C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ge=0;ge<C.mipmaps.length;ge++)Y.__webglFramebuffer[ge]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(re)if(i.drawBuffers){let ge=D.texture;for(let we=0,De=ge.length;we<De;we++){let qe=n.get(ge[we]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&D.samples>0&&ue(D)===!1){let ge=re?C:[C];Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let we=0;we<ge.length;we++){let De=ge[we];Y.__webglColorRenderbuffer[we]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[we]);let qe=r.convert(De.format,De.colorSpace),ae=r.convert(De.type),gt=b(De.internalFormat,qe,ae,De.colorSpace,D.isXRRenderTarget===!0),nt=Se(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,gt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Y.__webglColorRenderbuffer[we])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),he(Y.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),B(s.TEXTURE_CUBE_MAP,C,Ae);for(let ge=0;ge<6;ge++)if(a&&C.mipmaps&&C.mipmaps.length>0)for(let we=0;we<C.mipmaps.length;we++)Q(Y.__webglFramebuffer[ge][we],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,we);else Q(Y.__webglFramebuffer[ge],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);y(C,Ae)&&x(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){let ge=D.texture;for(let we=0,De=ge.length;we<De;we++){let qe=ge[we],ae=n.get(qe);t.bindTexture(s.TEXTURE_2D,ae.__webglTexture),B(s.TEXTURE_2D,qe,Ae),Q(Y.__webglFramebuffer,D,qe,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,0),y(qe,Ae)&&x(s.TEXTURE_2D)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(a?ge=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ge,oe.__webglTexture),B(ge,C,Ae),a&&C.mipmaps&&C.mipmaps.length>0)for(let we=0;we<C.mipmaps.length;we++)Q(Y.__webglFramebuffer[we],D,C,s.COLOR_ATTACHMENT0,ge,we);else Q(Y.__webglFramebuffer,D,C,s.COLOR_ATTACHMENT0,ge,0);y(C,Ae)&&x(ge),t.unbindTexture()}D.depthBuffer&&ce(D)}function be(D){let C=m(D)||a,Y=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let oe=0,ne=Y.length;oe<ne;oe++){let re=Y[oe];if(y(re,C)){let Ae=D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ge=n.get(re).__webglTexture;t.bindTexture(Ae,ge),x(Ae),t.unbindTexture()}}}function se(D){if(a&&D.samples>0&&ue(D)===!1){let C=D.isWebGLMultipleRenderTargets?D.texture:[D.texture],Y=D.width,oe=D.height,ne=s.COLOR_BUFFER_BIT,re=[],Ae=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=n.get(D),we=D.isWebGLMultipleRenderTargets===!0;if(we)for(let De=0;De<C.length;De++)t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let De=0;De<C.length;De++){re.push(s.COLOR_ATTACHMENT0+De),D.depthBuffer&&re.push(Ae);let qe=ge.__ignoreDepthValues!==void 0?ge.__ignoreDepthValues:!1;if(qe===!1&&(D.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),we&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ge.__webglColorRenderbuffer[De]),qe===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Ae]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Ae])),we){let ae=n.get(C[De]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ae,0)}s.blitFramebuffer(0,0,Y,oe,0,0,Y,oe,ne,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,re)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),we)for(let De=0;De<C.length;De++){t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,ge.__webglColorRenderbuffer[De]);let qe=n.get(C[De]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}}function Se(D){return Math.min(i.maxSamples,D.samples)}function ue(D){let C=n.get(D);return a&&D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ge(D){let C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function Be(D,C){let Y=D.colorSpace,oe=D.format,ne=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===lh||Y!==Vt&&Y!==dn&&(ut.getTransfer(Y)===St?a===!1?e.has("EXT_sRGB")===!0&&oe===En?(D.format=lh,D.minFilter=Mt,D.generateMipmaps=!1):C=hc.sRGBToLinear(C):(oe!==En||ne!==hs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),C}this.allocateTextureUnit=T,this.resetTextureUnits=z,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=O,this.rebindTextures=Te,this.setupRenderTarget=k,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ue}function nM(s,e,t){let n=t.isWebGL2;function i(r,o=dn){let a,c=ut.getTransfer(o);if(r===hs)return s.UNSIGNED_BYTE;if(r===tp)return s.UNSIGNED_SHORT_4_4_4_4;if(r===np)return s.UNSIGNED_SHORT_5_5_5_1;if(r===D0)return s.BYTE;if(r===N0)return s.SHORT;if(r===kh)return s.UNSIGNED_SHORT;if(r===ep)return s.INT;if(r===as)return s.UNSIGNED_INT;if(r===Bn)return s.FLOAT;if(r===Ht)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===U0)return s.ALPHA;if(r===En)return s.RGBA;if(r===F0)return s.LUMINANCE;if(r===B0)return s.LUMINANCE_ALPHA;if(r===zs)return s.DEPTH_COMPONENT;if(r===Or)return s.DEPTH_STENCIL;if(r===lh)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===O0)return s.RED;if(r===ip)return s.RED_INTEGER;if(r===z0)return s.RG;if(r===sp)return s.RG_INTEGER;if(r===rp)return s.RGBA_INTEGER;if(r===El||r===Tl||r===Al||r===Rl)if(c===St)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===El)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Tl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Rl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===El)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Tl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Al)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Rl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===gf||r===xf||r===vf||r===yf)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===gf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===xf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===vf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===yf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===op)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===_f||r===Mf)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===_f)return c===St?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Mf)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===bf||r===Sf||r===wf||r===Ef||r===Tf||r===Af||r===Rf||r===Cf||r===Pf||r===Lf||r===If||r===Df||r===Nf||r===Uf)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===bf)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Sf)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===wf)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ef)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Tf)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Af)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Rf)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Cf)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Pf)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Lf)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===If)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Df)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Nf)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Uf)return c===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Cl||r===Ff||r===Bf)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Cl)return c===St?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ff)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Bf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===H0||r===Of||r===zf||r===Hf)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Cl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Of)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Hf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Os?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Mh=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},At=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},iM={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(iM)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bh=class extends us{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=t.getContextAttributes(),m=null,p=null,y=[],x=[],b=new pe,A=null,w=new zt;w.layers.enable(1),w.viewport=new pt;let E=new zt;E.layers.enable(2),E.viewport=new pt;let S=[w,E],_=new Mh;_.layers.enable(1),_.layers.enable(2);let M=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let q=y[B];return q===void 0&&(q=new Bo,y[B]=q),q.getTargetRaySpace()},this.getControllerGrip=function(B){let q=y[B];return q===void 0&&(q=new Bo,y[B]=q),q.getGripSpace()},this.getHand=function(B){let q=y[B];return q===void 0&&(q=new Bo,y[B]=q),q.getHandSpace()};function U(B){let q=x.indexOf(B.inputSource);if(q===-1)return;let Z=y[q];Z!==void 0&&(Z.update(B.inputSource,B.frame,l||o),Z.dispatchEvent({type:B.type,data:B.inputSource}))}function z(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",T);for(let B=0;B<y.length;B++){let q=x[B];q!==null&&(x[B]=null,y[B].disconnect(q))}M=null,R=null,e.setRenderTarget(m),d=null,f=null,u=null,i=null,p=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",z),i.addEventListener("inputsourceschange",T),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let q={antialias:i.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,q),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Kt(d.framebufferWidth,d.framebufferHeight,{format:En,type:hs,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let q=null,Z=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=v.stencil?Or:zs,Z=v.stencil?Os:as);let Q={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Q),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new Kt(f.textureWidth,f.textureHeight,{format:En,type:hs,depthTexture:new vc(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let he=e.properties.get(p);he.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function T(B){for(let q=0;q<B.removed.length;q++){let Z=B.removed[q],te=x.indexOf(Z);te>=0&&(x[te]=null,y[te].disconnect(Z))}for(let q=0;q<B.added.length;q++){let Z=B.added[q],te=x.indexOf(Z);if(te===-1){for(let he=0;he<y.length;he++)if(he>=x.length){x.push(Z),te=he;break}else if(x[he]===null){x[he]=Z,te=he;break}if(te===-1)break}let Q=y[te];Q&&Q.connect(Z)}}let P=new L,N=new L;function F(B,q,Z){P.setFromMatrixPosition(q.matrixWorld),N.setFromMatrixPosition(Z.matrixWorld);let te=P.distanceTo(N),Q=q.projectionMatrix.elements,he=Z.projectionMatrix.elements,ie=Q[14]/(Q[10]-1),ce=Q[14]/(Q[10]+1),Te=(Q[9]+1)/Q[5],k=(Q[9]-1)/Q[5],be=(Q[8]-1)/Q[0],se=(he[8]+1)/he[0],Se=ie*be,ue=ie*se,Ge=te/(-be+se),Be=Ge*-be;q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Be),B.translateZ(Ge),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();let D=ie+Ge,C=ce+Ge,Y=Se-Be,oe=ue+(te-Be),ne=Te*ce/C*D,re=k*ce/C*D;B.projectionMatrix.makePerspective(Y,oe,ne,re,D,C),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function H(B,q){q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;_.near=E.near=w.near=B.near,_.far=E.far=w.far=B.far,(M!==_.near||R!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,R=_.far);let q=B.parent,Z=_.cameras;H(_,q);for(let te=0;te<Z.length;te++)H(Z[te],q);Z.length===2?F(_,w,E):_.projectionMatrix.copy(w.projectionMatrix),O(B,_,q)};function O(B,q,Z){Z===null?B.matrix.copy(q.matrixWorld):(B.matrix.copy(Z.matrixWorld),B.matrix.invert(),B.matrix.multiply(q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Hr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)};let V=null;function K(B,q){if(h=q.getViewerPose(l||o),g=q,h!==null){let Z=h.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let te=!1;Z.length!==_.cameras.length&&(_.cameras.length=0,te=!0);for(let Q=0;Q<Z.length;Q++){let he=Z[Q],ie=null;if(d!==null)ie=d.getViewport(he);else{let Te=u.getViewSubImage(f,he);ie=Te.viewport,Q===0&&(e.setRenderTargetTextures(p,Te.colorTexture,f.ignoreDepthValues?void 0:Te.depthStencilTexture),e.setRenderTarget(p))}let ce=S[Q];ce===void 0&&(ce=new zt,ce.layers.enable(Q),ce.viewport=new pt,S[Q]=ce),ce.matrix.fromArray(he.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(he.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ie.x,ie.y,ie.width,ie.height),Q===0&&(_.matrix.copy(ce.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),te===!0&&_.cameras.push(ce)}}for(let Z=0;Z<y.length;Z++){let te=x[Z],Q=y[Z];te!==null&&Q!==void 0&&Q.update(te,q,l||o)}V&&V(B,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let W=new mp;W.setAnimationLoop(K),this.setAnimationLoop=function(B){V=B},this.dispose=function(){}}};function sM(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,pp(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function rM(s,e,t,n){let i={},r={},o=[],a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,x){let b=x.program;n.uniformBlockBinding(y,b)}function l(y,x){let b=i[y.id];b===void 0&&(g(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",m));let A=x.program;n.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function h(y){let x=u();y.__bindingPointIndex=x;let b=s.createBuffer(),A=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,A,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,b),b}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let x=i[y.id],b=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,E=b.length;w<E;w++){let S=Array.isArray(b[w])?b[w]:[b[w]];for(let _=0,M=S.length;_<M;_++){let R=S[_];if(d(R,w,_,A)===!0){let U=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],T=0;for(let P=0;P<z.length;P++){let N=z[P],F=v(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,U+T,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,x,b,A){let w=y.value,E=x+"_"+b;if(A[E]===void 0)return typeof w=="number"||typeof w=="boolean"?A[E]=w:A[E]=w.clone(),!0;{let S=A[E];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return A[E]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function g(y){let x=y.uniforms,b=0,A=16;for(let E=0,S=x.length;E<S;E++){let _=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,R=_.length;M<R;M++){let U=_[M],z=Array.isArray(U.value)?U.value:[U.value];for(let T=0,P=z.length;T<P;T++){let N=z[T],F=v(N),H=b%A;H!==0&&A-H<F.boundary&&(b+=A-H),U.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=F.storage}}}let w=b%A;return w>0&&(b+=A-w),y.__size=b,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Wo=class{constructor(e={}){let{canvas:t=fg(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dt,this._useLegacyLights=!1,this.toneMapping=ls,this.toneMappingExposure=1;let x=this,b=!1,A=0,w=0,E=null,S=-1,_=null,M=new pt,R=new pt,U=null,z=new me(0),T=0,P=t.width,N=t.height,F=1,H=null,O=null,V=new pt(0,0,P,N),K=new pt(0,0,P,N),W=!1,B=new Vo,q=!1,Z=!1,te=null,Q=new ve,he=new pe,ie=new L,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Te(){return E===null?F:1}let k=n;function be(I,j){for(let $=0;$<I.length;$++){let ee=I[$],J=t.getContext(ee,j);if(J!==null)return J}return null}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",G,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){let j=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&j.shift(),k=be(j,I),k===null)throw be(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let se,Se,ue,Ge,Be,D,C,Y,oe,ne,re,Ae,ge,we,De,qe,ae,gt,nt,We,Ie,Re,Ye,mt;function Ct(){se=new wy(k),Se=new vy(k,se,e),se.init(Se),Re=new nM(k,se,Se),ue=new eM(k,se,Se),Ge=new Ay(k),Be=new G_,D=new tM(k,se,ue,Be,Se,Re,Ge),C=new _y(x),Y=new Sy(x),oe=new Ug(k,Se),Ye=new gy(k,se,oe,Se),ne=new Ey(k,oe,Ge,Ye),re=new Ly(k,ne,oe,Ge),nt=new Py(k,Se,D),qe=new yy(Be),Ae=new k_(x,C,Y,se,Se,Ye,qe),ge=new sM(x,Be),we=new W_,De=new Z_(se,Se),gt=new my(x,C,Y,ue,re,f,c),ae=new $_(x,re,Se),mt=new rM(k,Ge,Se,ue),We=new xy(k,se,Ge,Se),Ie=new Ty(k,se,Ge,Se),Ge.programs=Ae.programs,x.capabilities=Se,x.extensions=se,x.properties=Be,x.renderLists=we,x.shadowMap=ae,x.state=ue,x.info=Ge}Ct();let Ke=new bh(x,k);this.xr=Ke,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=se.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=se.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(I){I!==void 0&&(F=I,this.setSize(P,N,!1))},this.getSize=function(I){return I.set(P,N)},this.setSize=function(I,j,$=!0){if(Ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=I,N=j,t.width=Math.floor(I*F),t.height=Math.floor(j*F),$===!0&&(t.style.width=I+"px",t.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(P*F,N*F).floor()},this.setDrawingBufferSize=function(I,j,$){P=I,N=j,F=$,t.width=Math.floor(I*$),t.height=Math.floor(j*$),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(M)},this.getViewport=function(I){return I.copy(V)},this.setViewport=function(I,j,$,ee){I.isVector4?V.set(I.x,I.y,I.z,I.w):V.set(I,j,$,ee),ue.viewport(M.copy(V).multiplyScalar(F).floor())},this.getScissor=function(I){return I.copy(K)},this.setScissor=function(I,j,$,ee){I.isVector4?K.set(I.x,I.y,I.z,I.w):K.set(I,j,$,ee),ue.scissor(R.copy(K).multiplyScalar(F).floor())},this.getScissorTest=function(){return W},this.setScissorTest=function(I){ue.setScissorTest(W=I)},this.setOpaqueSort=function(I){H=I},this.setTransparentSort=function(I){O=I},this.getClearColor=function(I){return I.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor.apply(gt,arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha.apply(gt,arguments)},this.clear=function(I=!0,j=!0,$=!0){let ee=0;if(I){let J=!1;if(E!==null){let Ee=E.texture.format;J=Ee===rp||Ee===sp||Ee===ip}if(J){let Ee=E.texture.type,Pe=Ee===hs||Ee===as||Ee===kh||Ee===Os||Ee===tp||Ee===np,Fe=gt.getClearColor(),ke=gt.getClearAlpha(),Ze=Fe.r,je=Fe.g,Xe=Fe.b;Pe?(d[0]=Ze,d[1]=je,d[2]=Xe,d[3]=ke,k.clearBufferuiv(k.COLOR,0,d)):(g[0]=Ze,g[1]=je,g[2]=Xe,g[3]=ke,k.clearBufferiv(k.COLOR,0,g))}else ee|=k.COLOR_BUFFER_BIT}j&&(ee|=k.DEPTH_BUFFER_BIT),$&&(ee|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),we.dispose(),De.dispose(),Be.dispose(),C.dispose(),Y.dispose(),re.dispose(),Ye.dispose(),mt.dispose(),Ae.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",Zt),Ke.removeEventListener("sessionend",xt),te&&(te.dispose(),te=null),Jt.stop()};function fe(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=Ge.autoReset,j=ae.enabled,$=ae.autoUpdate,ee=ae.needsUpdate,J=ae.type;Ct(),Ge.autoReset=I,ae.enabled=j,ae.autoUpdate=$,ae.needsUpdate=ee,ae.type=J}function _e(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Me(I){let j=I.target;j.removeEventListener("dispose",Me),Oe(j)}function Oe(I){Ne(I),Be.remove(I)}function Ne(I){let j=Be.get(I).programs;j!==void 0&&(j.forEach(function($){Ae.releaseProgram($)}),I.isShaderMaterial&&Ae.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,$,ee,J,Ee){j===null&&(j=ce);let Pe=J.isMesh&&J.matrixWorld.determinant()<0,Fe=_l(I,j,$,ee,J);ue.setMaterial(ee,Pe);let ke=$.index,Ze=1;if(ee.wireframe===!0){if(ke=ne.getWireframeAttribute($),ke===void 0)return;Ze=2}let je=$.drawRange,Xe=$.attributes.position,yt=je.start*Ze,vn=(je.start+je.count)*Ze;Ee!==null&&(yt=Math.max(yt,Ee.start*Ze),vn=Math.min(vn,(Ee.start+Ee.count)*Ze)),ke!==null?(yt=Math.max(yt,0),vn=Math.min(vn,ke.count)):Xe!=null&&(yt=Math.max(yt,0),vn=Math.min(vn,Xe.count));let Gt=vn-yt;if(Gt<0||Gt===1/0)return;Ye.setup(J,ee,Fe,$,ke);let yn,Pt=We;if(ke!==null&&(yn=oe.get(ke),Pt=Ie,Pt.setIndex(yn)),J.isMesh)ee.wireframe===!0?(ue.setLineWidth(ee.wireframeLinewidth*Te()),Pt.setMode(k.LINES)):Pt.setMode(k.TRIANGLES);else if(J.isLine){let $e=ee.linewidth;$e===void 0&&($e=1),ue.setLineWidth($e*Te()),J.isLineSegments?Pt.setMode(k.LINES):J.isLineLoop?Pt.setMode(k.LINE_LOOP):Pt.setMode(k.LINE_STRIP)}else J.isPoints?Pt.setMode(k.POINTS):J.isSprite&&Pt.setMode(k.TRIANGLES);if(J.isBatchedMesh)Pt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)Pt.renderInstances(yt,Gt,J.count);else if($.isInstancedBufferGeometry){let $e=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,mo=Math.min($.instanceCount,$e);Pt.renderInstances(yt,Gt,mo)}else Pt.render(yt,Gt)};function st(I,j,$){I.transparent===!0&&I.side===lt&&I.forceSinglePass===!1?(I.side=an,I.needsUpdate=!0,Si(I,j,$),I.side=fi,I.needsUpdate=!0,Si(I,j,$),I.side=lt):Si(I,j,$)}this.compile=function(I,j,$=null){$===null&&($=I),m=De.get($),m.init(),y.push(m),$.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),I!==$&&I.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights(x._useLegacyLights);let ee=new Set;return I.traverse(function(J){let Ee=J.material;if(Ee)if(Array.isArray(Ee))for(let Pe=0;Pe<Ee.length;Pe++){let Fe=Ee[Pe];st(Fe,$,J),ee.add(Fe)}else st(Ee,$,J),ee.add(Ee)}),y.pop(),m=null,ee},this.compileAsync=function(I,j,$=null){let ee=this.compile(I,j,$);return new Promise(J=>{function Ee(){if(ee.forEach(function(Pe){Be.get(Pe).currentProgram.isReady()&&ee.delete(Pe)}),ee.size===0){J(I);return}setTimeout(Ee,10)}se.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let vt=null;function Xt(I){vt&&vt(I)}function Zt(){Jt.stop()}function xt(){Jt.start()}let Jt=new mp;Jt.setAnimationLoop(Xt),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(I){vt=I,Ke.setAnimationLoop(I),I===null?Jt.stop():Jt.start()},Ke.addEventListener("sessionstart",Zt),Ke.addEventListener("sessionend",xt),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(j),j=Ke.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,j,E),m=De.get(I,y.length),m.init(),y.push(m),Q.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B.setFromProjectionMatrix(Q),Z=this.localClippingEnabled,q=qe.init(this.clippingPlanes,Z),v=we.get(I,p.length),v.init(),p.push(v),Dn(I,j,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(H,O),this.info.render.frame++,q===!0&&qe.beginShadows();let $=m.state.shadowsArray;if(ae.render($,I,j),q===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),gt.render(v,I),m.setupLights(x._useLegacyLights),j.isArrayCamera){let ee=j.cameras;for(let J=0,Ee=ee.length;J<Ee;J++){let Pe=ee[J];or(v,I,Pe,Pe.viewport)}}else or(v,I,j);E!==null&&(D.updateMultisampleRenderTarget(E),D.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(x,I,j),Ye.resetDefaultState(),S=-1,_=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Dn(I,j,$,ee){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||B.intersectsSprite(I)){ee&&ie.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Q);let Pe=re.update(I),Fe=I.material;Fe.visible&&v.push(I,Pe,Fe,$,ie.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||B.intersectsObject(I))){let Pe=re.update(I),Fe=I.material;if(ee&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ie.copy(I.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ie.copy(Pe.boundingSphere.center)),ie.applyMatrix4(I.matrixWorld).applyMatrix4(Q)),Array.isArray(Fe)){let ke=Pe.groups;for(let Ze=0,je=ke.length;Ze<je;Ze++){let Xe=ke[Ze],yt=Fe[Xe.materialIndex];yt&&yt.visible&&v.push(I,Pe,yt,$,ie.z,Xe)}}else Fe.visible&&v.push(I,Pe,Fe,$,ie.z,null)}}let Ee=I.children;for(let Pe=0,Fe=Ee.length;Pe<Fe;Pe++)Dn(Ee[Pe],j,$,ee)}function or(I,j,$,ee){let J=I.opaque,Ee=I.transmissive,Pe=I.transparent;m.setupLightsView($),q===!0&&qe.setGlobalState(x.clippingPlanes,$),Ee.length>0&&ar(J,Ee,j,$),ee&&ue.viewport(M.copy(ee)),J.length>0&&ci(J,j,$),Ee.length>0&&ci(Ee,j,$),Pe.length>0&&ci(Pe,j,$),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ar(I,j,$,ee){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let Ee=Se.isWebGL2;te===null&&(te=new Kt(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")?Ht:hs,minFilter:Ui,samples:Ee?4:0})),x.getDrawingBufferSize(he),Ee?te.setSize(he.x,he.y):te.setSize(lc(he.x),lc(he.y));let Pe=x.getRenderTarget();x.setRenderTarget(te),x.getClearColor(z),T=x.getClearAlpha(),T<1&&x.setClearColor(16777215,.5),x.clear();let Fe=x.toneMapping;x.toneMapping=ls,ci(I,$,ee),D.updateMultisampleRenderTarget(te),D.updateRenderTargetMipmap(te);let ke=!1;for(let Ze=0,je=j.length;Ze<je;Ze++){let Xe=j[Ze],yt=Xe.object,vn=Xe.geometry,Gt=Xe.material,yn=Xe.group;if(Gt.side===lt&&yt.layers.test(ee.layers)){let Pt=Gt.side;Gt.side=an,Gt.needsUpdate=!0,Zi(yt,$,ee,vn,Gt,yn),Gt.side=Pt,Gt.needsUpdate=!0,ke=!0}}ke===!0&&(D.updateMultisampleRenderTarget(te),D.updateRenderTargetMipmap(te)),x.setRenderTarget(Pe),x.setClearColor(z,T),x.toneMapping=Fe}function ci(I,j,$){let ee=j.isScene===!0?j.overrideMaterial:null;for(let J=0,Ee=I.length;J<Ee;J++){let Pe=I[J],Fe=Pe.object,ke=Pe.geometry,Ze=ee===null?Pe.material:ee,je=Pe.group;Fe.layers.test($.layers)&&Zi(Fe,j,$,ke,Ze,je)}}function Zi(I,j,$,ee,J,Ee){I.onBeforeRender(x,j,$,ee,J,Ee),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),J.onBeforeRender(x,j,$,ee,I,Ee),J.transparent===!0&&J.side===lt&&J.forceSinglePass===!1?(J.side=an,J.needsUpdate=!0,x.renderBufferDirect($,j,ee,J,I,Ee),J.side=fi,J.needsUpdate=!0,x.renderBufferDirect($,j,ee,J,I,Ee),J.side=lt):x.renderBufferDirect($,j,ee,J,I,Ee),I.onAfterRender(x,j,$,ee,J,Ee)}function Si(I,j,$){j.isScene!==!0&&(j=ce);let ee=Be.get(I),J=m.state.lights,Ee=m.state.shadowsArray,Pe=J.state.version,Fe=Ae.getParameters(I,J.state,Ee,j,$),ke=Ae.getProgramCacheKey(Fe),Ze=ee.programs;ee.environment=I.isMeshStandardMaterial?j.environment:null,ee.fog=j.fog,ee.envMap=(I.isMeshStandardMaterial?Y:C).get(I.envMap||ee.environment),Ze===void 0&&(I.addEventListener("dispose",Me),Ze=new Map,ee.programs=Ze);let je=Ze.get(ke);if(je!==void 0){if(ee.currentProgram===je&&ee.lightsStateVersion===Pe)return fo(I,Fe),je}else Fe.uniforms=Ae.getUniforms(I),I.onBuild($,Fe,x),I.onBeforeCompile(Fe,x),je=Ae.acquireProgram(Fe,ke),Ze.set(ke,je),ee.uniforms=Fe.uniforms;let Xe=ee.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Xe.clippingPlanes=qe.uniform),fo(I,Fe),ee.needsLights=po(I),ee.lightsStateVersion=Pe,ee.needsLights&&(Xe.ambientLightColor.value=J.state.ambient,Xe.lightProbe.value=J.state.probe,Xe.directionalLights.value=J.state.directional,Xe.directionalLightShadows.value=J.state.directionalShadow,Xe.spotLights.value=J.state.spot,Xe.spotLightShadows.value=J.state.spotShadow,Xe.rectAreaLights.value=J.state.rectArea,Xe.ltc_1.value=J.state.rectAreaLTC1,Xe.ltc_2.value=J.state.rectAreaLTC2,Xe.pointLights.value=J.state.point,Xe.pointLightShadows.value=J.state.pointShadow,Xe.hemisphereLights.value=J.state.hemi,Xe.directionalShadowMap.value=J.state.directionalShadowMap,Xe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xe.spotShadowMap.value=J.state.spotShadowMap,Xe.spotLightMatrix.value=J.state.spotLightMatrix,Xe.spotLightMap.value=J.state.spotLightMap,Xe.pointShadowMap.value=J.state.pointShadowMap,Xe.pointShadowMatrix.value=J.state.pointShadowMatrix),ee.currentProgram=je,ee.uniformsList=null,je}function uo(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=Ur.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function fo(I,j){let $=Be.get(I);$.outputColorSpace=j.outputColorSpace,$.batching=j.batching,$.instancing=j.instancing,$.instancingColor=j.instancingColor,$.skinning=j.skinning,$.morphTargets=j.morphTargets,$.morphNormals=j.morphNormals,$.morphColors=j.morphColors,$.morphTargetsCount=j.morphTargetsCount,$.numClippingPlanes=j.numClippingPlanes,$.numIntersection=j.numClipIntersection,$.vertexAlphas=j.vertexAlphas,$.vertexTangents=j.vertexTangents,$.toneMapping=j.toneMapping}function _l(I,j,$,ee,J){j.isScene!==!0&&(j=ce),D.resetTextureUnits();let Ee=j.fog,Pe=ee.isMeshStandardMaterial?j.environment:null,Fe=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Vt,ke=(ee.isMeshStandardMaterial?Y:C).get(ee.envMap||Pe),Ze=ee.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,je=!!$.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Xe=!!$.morphAttributes.position,yt=!!$.morphAttributes.normal,vn=!!$.morphAttributes.color,Gt=ls;ee.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Gt=x.toneMapping);let yn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pt=yn!==void 0?yn.length:0,$e=Be.get(ee),mo=m.state.lights;if(q===!0&&(Z===!0||I!==_)){let Pn=I===_&&ee.id===S;qe.setState(ee,I,Pn)}let Lt=!1;ee.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==mo.state.version||$e.outputColorSpace!==Fe||J.isBatchedMesh&&$e.batching===!1||!J.isBatchedMesh&&$e.batching===!0||J.isInstancedMesh&&$e.instancing===!1||!J.isInstancedMesh&&$e.instancing===!0||J.isSkinnedMesh&&$e.skinning===!1||!J.isSkinnedMesh&&$e.skinning===!0||J.isInstancedMesh&&$e.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$e.instancingColor===!1&&J.instanceColor!==null||$e.envMap!==ke||ee.fog===!0&&$e.fog!==Ee||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==qe.numPlanes||$e.numIntersection!==qe.numIntersection)||$e.vertexAlphas!==Ze||$e.vertexTangents!==je||$e.morphTargets!==Xe||$e.morphNormals!==yt||$e.morphColors!==vn||$e.toneMapping!==Gt||Se.isWebGL2===!0&&$e.morphTargetsCount!==Pt)&&(Lt=!0):(Lt=!0,$e.__version=ee.version);let kn=$e.currentProgram;Lt===!0&&(kn=Si(ee,j,J));let go=!1,Ji=!1,cr=!1,rt=kn.getUniforms(),wi=$e.uniforms;if(ue.useProgram(kn.program)&&(go=!0,Ji=!0,cr=!0),ee.id!==S&&(S=ee.id,Ji=!0),go||_!==I){rt.setValue(k,"projectionMatrix",I.projectionMatrix),rt.setValue(k,"viewMatrix",I.matrixWorldInverse);let Pn=rt.map.cameraPosition;Pn!==void 0&&Pn.setValue(k,ie.setFromMatrixPosition(I.matrixWorld)),Se.logarithmicDepthBuffer&&rt.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&rt.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,Ji=!0,cr=!0)}if(J.isSkinnedMesh){rt.setOptional(k,J,"bindMatrix"),rt.setOptional(k,J,"bindMatrixInverse");let Pn=J.skeleton;Pn&&(Se.floatVertexTextures?(Pn.boneTexture===null&&Pn.computeBoneTexture(),rt.setValue(k,"boneTexture",Pn.boneTexture,D)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}J.isBatchedMesh&&(rt.setOptional(k,J,"batchingTexture"),rt.setValue(k,"batchingTexture",J._matricesTexture,D));let xo=$.morphAttributes;if((xo.position!==void 0||xo.normal!==void 0||xo.color!==void 0&&Se.isWebGL2===!0)&&nt.update(J,$,kn),(Ji||$e.receiveShadow!==J.receiveShadow)&&($e.receiveShadow=J.receiveShadow,rt.setValue(k,"receiveShadow",J.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(wi.envMap.value=ke,wi.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),Ji&&(rt.setValue(k,"toneMappingExposure",x.toneMappingExposure),$e.needsLights&&Ml(wi,cr),Ee&&ee.fog===!0&&ge.refreshFogUniforms(wi,Ee),ge.refreshMaterialUniforms(wi,ee,F,N,te),Ur.upload(k,uo($e),wi,D)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ur.upload(k,uo($e),wi,D),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&rt.setValue(k,"center",J.center),rt.setValue(k,"modelViewMatrix",J.modelViewMatrix),rt.setValue(k,"normalMatrix",J.normalMatrix),rt.setValue(k,"modelMatrix",J.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Pn=ee.uniformsGroups;for(let vo=0,ga=Pn.length;vo<ga;vo++)if(Se.isWebGL2){let yo=Pn[vo];mt.update(yo,kn),mt.bind(yo,kn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return kn}function Ml(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function po(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,j,$){Be.get(I.texture).__webglTexture=j,Be.get(I.depthTexture).__webglTexture=$;let ee=Be.get(I);ee.__hasExternalTextures=!0,ee.__hasExternalTextures&&(ee.__autoAllocateDepthBuffer=$===void 0,ee.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,j){let $=Be.get(I);$.__webglFramebuffer=j,$.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,$=0){E=I,A=j,w=$;let ee=!0,J=null,Ee=!1,Pe=!1;if(I){let ke=Be.get(I);ke.__useDefaultFramebuffer!==void 0?(ue.bindFramebuffer(k.FRAMEBUFFER,null),ee=!1):ke.__webglFramebuffer===void 0?D.setupRenderTarget(I):ke.__hasExternalTextures&&D.rebindTextures(I,Be.get(I.texture).__webglTexture,Be.get(I.depthTexture).__webglTexture);let Ze=I.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Pe=!0);let je=Be.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(je[j])?J=je[j][$]:J=je[j],Ee=!0):Se.isWebGL2&&I.samples>0&&D.useMultisampledRTT(I)===!1?J=Be.get(I).__webglMultisampledFramebuffer:Array.isArray(je)?J=je[$]:J=je,M.copy(I.viewport),R.copy(I.scissor),U=I.scissorTest}else M.copy(V).multiplyScalar(F).floor(),R.copy(K).multiplyScalar(F).floor(),U=W;if(ue.bindFramebuffer(k.FRAMEBUFFER,J)&&Se.drawBuffers&&ee&&ue.drawBuffers(I,J),ue.viewport(M),ue.scissor(R),ue.setScissorTest(U),Ee){let ke=Be.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,ke.__webglTexture,$)}else if(Pe){let ke=Be.get(I.texture),Ze=j||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,ke.__webglTexture,$||0,Ze)}S=-1},this.readRenderTargetPixels=function(I,j,$,ee,J,Ee,Pe){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Be.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe){ue.bindFramebuffer(k.FRAMEBUFFER,Fe);try{let ke=I.texture,Ze=ke.format,je=ke.type;if(Ze!==En&&Re.convert(Ze)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Xe=je===Ht&&(se.has("EXT_color_buffer_half_float")||Se.isWebGL2&&se.has("EXT_color_buffer_float"));if(je!==hs&&Re.convert(je)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(je===Bn&&(Se.isWebGL2||se.has("OES_texture_float")||se.has("WEBGL_color_buffer_float")))&&!Xe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-ee&&$>=0&&$<=I.height-J&&k.readPixels(j,$,ee,J,Re.convert(Ze),Re.convert(je),Ee)}finally{let ke=E!==null?Be.get(E).__webglFramebuffer:null;ue.bindFramebuffer(k.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(I,j,$=0){let ee=Math.pow(2,-$),J=Math.floor(j.image.width*ee),Ee=Math.floor(j.image.height*ee);D.setTexture2D(j,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,I.x,I.y,J,Ee),ue.unbindTexture()},this.copyTextureToTexture=function(I,j,$,ee=0){let J=j.image.width,Ee=j.image.height,Pe=Re.convert($.format),Fe=Re.convert($.type);D.setTexture2D($,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment),j.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ee,I.x,I.y,J,Ee,Pe,Fe,j.image.data):j.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ee,I.x,I.y,j.mipmaps[0].width,j.mipmaps[0].height,Pe,j.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,ee,I.x,I.y,Pe,Fe,j.image),ee===0&&$.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),ue.unbindTexture()},this.copyTextureToTexture3D=function(I,j,$,ee,J=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ee=I.max.x-I.min.x+1,Pe=I.max.y-I.min.y+1,Fe=I.max.z-I.min.z+1,ke=Re.convert(ee.format),Ze=Re.convert(ee.type),je;if(ee.isData3DTexture)D.setTexture3D(ee,0),je=k.TEXTURE_3D;else if(ee.isDataArrayTexture||ee.isCompressedArrayTexture)D.setTexture2DArray(ee,0),je=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ee.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,ee.unpackAlignment);let Xe=k.getParameter(k.UNPACK_ROW_LENGTH),yt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),vn=k.getParameter(k.UNPACK_SKIP_PIXELS),Gt=k.getParameter(k.UNPACK_SKIP_ROWS),yn=k.getParameter(k.UNPACK_SKIP_IMAGES),Pt=$.isCompressedTexture?$.mipmaps[J]:$.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,Pt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,I.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,I.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,I.min.z),$.isDataTexture||$.isData3DTexture?k.texSubImage3D(je,J,j.x,j.y,j.z,Ee,Pe,Fe,ke,Ze,Pt.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(je,J,j.x,j.y,j.z,Ee,Pe,Fe,ke,Pt.data)):k.texSubImage3D(je,J,j.x,j.y,j.z,Ee,Pe,Fe,ke,Ze,Pt),k.pixelStorei(k.UNPACK_ROW_LENGTH,Xe),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,yt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,vn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Gt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,yn),J===0&&ee.generateMipmaps&&k.generateMipmap(je),ue.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?D.setTextureCube(I,0):I.isData3DTexture?D.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?D.setTexture2DArray(I,0):D.setTexture2D(I,0),ue.unbindTexture()},this.resetState=function(){A=0,w=0,E=null,ue.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Gh?"display-p3":"srgb",t.unpackColorSpace=ut.workingColorSpace===Oc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===dt?Hs:cp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Hs?dt:Vt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Sh=class extends Wo{};Sh.prototype.isWebGL1Renderer=!0;var yc=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new me(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ds=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ch,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new L,Vs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ue(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bi=class extends An{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ar,Ao=new L,Rr=new L,Cr=new L,Pr=new pe,Ro=new pe,Mp=new ve,Ka=new L,Co=new L,ja=new L,Pd=new pe,$l=new pe,Ld=new pe,ps=class extends Dt{constructor(e=new Bi){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new Ve;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vr(t,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Vs(n,3,0,!1)),Ar.setAttribute("uv",new Vs(n,2,3,!1))}this.geometry=Ar,this.material=e,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),Mp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Za(Ka.set(-.5,-.5,0),Cr,o,Rr,i,r),Za(Co.set(.5,-.5,0),Cr,o,Rr,i,r),Za(ja.set(.5,.5,0),Cr,o,Rr,i,r),Pd.set(0,0),$l.set(1,0),Ld.set(1,1);let a=e.ray.intersectTriangle(Ka,Co,ja,!1,Ao);if(a===null&&(Za(Co.set(-.5,.5,0),Cr,o,Rr,i,r),$l.set(0,1),a=e.ray.intersectTriangle(Ka,ja,Co,!1,Ao),a===null))return;let c=e.ray.origin.distanceTo(Ao);c<e.near||c>e.far||t.push({distance:c,point:Ao.clone(),uv:Bs.getInterpolation(Ao,Ka,Co,ja,Pd,$l,Ld,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Za(s,e,t,n,i,r){Pr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ro.x=r*Pr.x-i*Pr.y,Ro.y=i*Pr.x+r*Pr.y):Ro.copy(Pr),s.copy(e),s.x+=Ro.x,s.y+=Ro.y,s.applyMatrix4(Mp)}var Id=new L,Dd=new pt,Nd=new pt,oM=new L,Ud=new ve,Ja=new L,eh=new Wt,Fd=new ve,th=new kr,_c=class extends Ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mf,this.bindMatrix=new ve,this.bindMatrixInverse=new ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingBox.expandByPoint(Ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingSphere.expandByPoint(Ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eh.copy(this.boundingSphere),eh.applyMatrix4(i),e.ray.intersectsSphere(eh)!==!1&&(Fd.copy(i).invert(),th.copy(e.ray).applyMatrix4(Fd),!(this.boundingBox!==null&&th.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,th)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===I0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Dd.fromBufferAttribute(i.attributes.skinIndex,e),Nd.fromBufferAttribute(i.attributes.skinWeight,e),Id.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Nd.getComponent(r);if(o!==0){let a=Dd.getComponent(r);Ud.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(oM.copy(Id).applyMatrix4(Ud),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Xo=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mc=class extends Yt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Ot,h=Ot,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bd=new ve,aM=new ve,bc=class s{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:aM;Bd.multiplyMatrices(a,t[r]),Bd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Mc(t,e,e,En,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Xo),this.bones.push(o),this.boneInverses.push(new ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},en=class extends Ue{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new ve,Od=new ve,Qa=[],zd=new Wn,cM=new ve,Po=new Ce,Lo=new Wt,ms=class extends Ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new en(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,cM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),zd.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Lo.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Lo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Po.geometry=this.geometry,Po.material=this.material,Po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lo.copy(this.boundingSphere),Lo.applyMatrix4(n),e.ray.intersectsSphere(Lo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Lr),Od.multiplyMatrices(n,Lr),Po.matrixWorld=Od,Po.raycast(e,Qa);for(let o=0,a=Qa.length;o<a;o++){let c=Qa[o];c.instanceId=r,c.object=this,t.push(c)}Qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new en(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var qo=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hd=new L,kd=new L,Gd=new ve,nh=new kr,$a=new Wt,Wr=class extends Dt{constructor(e=new Ve,t=new qo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Hd.fromBufferAttribute(t,i-1),kd.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Hd.distanceTo(kd);e.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(i),$a.radius+=r,e.ray.intersectsSphere($a)===!1)return;Gd.copy(i).invert(),nh.copy(e.ray).applyMatrix4(Gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new L,h=new L,u=new L,f=new L,d=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let x=p,b=y-1;x<b;x+=d){let A=g.getX(x),w=g.getX(x+1);if(l.fromBufferAttribute(m,A),h.fromBufferAttribute(m,w),nh.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(f);S<e.near||S>e.far||t.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let x=p,b=y-1;x<b;x+=d){if(l.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),nh.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Vd=new L,Wd=new L,Sc=class extends Wr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Vd.fromBufferAttribute(t,i),Wd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Vd.distanceTo(Wd);e.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wc=class extends Wr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ws=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xd=new ve,wh=new kr,ec=new Wt,tc=new L,Xr=class extends Dt{constructor(e=new Ve,t=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(i),ec.radius+=r,e.ray.intersectsSphere(ec)===!1)return;Xd.copy(i).invert(),wh.copy(e.ray).applyMatrix4(Xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=l.getX(g);tc.fromBufferAttribute(u,m),qd(tc,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)tc.fromBufferAttribute(u,g),qd(tc,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qd(s,e,t,n,i,r,o){let a=wh.distanceSqToPoint(s);if(a<t){let c=new L;wh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}var cn=class extends Yt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ec=class s extends Ve{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,h=new pe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(a,3)),this.setAttribute("uv",new ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Oi=class s extends Ve{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(d,2));function y(){let b=new L,A=new L,w=0,E=(t-e)/n;for(let S=0;S<=r;S++){let _=[],M=S/r,R=M*(t-e)+e;for(let U=0;U<=i;U++){let z=U/i,T=z*c+a,P=Math.sin(T),N=Math.cos(T);A.x=R*P,A.y=-M*n+m,A.z=R*N,u.push(A.x,A.y,A.z),b.set(P,E,N).normalize(),f.push(b.x,b.y,b.z),d.push(z,1-M),_.push(g++)}v.push(_)}for(let S=0;S<i;S++)for(let _=0;_<r;_++){let M=v[_][S],R=v[_+1][S],U=v[_+1][S+1],z=v[_][S+1];h.push(M,R,z),h.push(R,U,z),w+=6}l.addGroup(p,w,0),p+=w}function x(b){let A=g,w=new pe,E=new L,S=0,_=b===!0?e:t,M=b===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let R=g;for(let U=0;U<=i;U++){let T=U/i*c+a,P=Math.cos(T),N=Math.sin(T);E.x=_*N,E.y=m*M,E.z=_*P,u.push(E.x,E.y,E.z),f.push(0,M,0),w.x=P*.5+.5,w.y=N*.5*M+.5,d.push(w.x,w.y),g++}for(let U=0;U<i;U++){let z=A+U,T=R+U;b===!0?h.push(T,T+1,z):h.push(T+1,T,z),S+=3}l.addGroup(p,S,b===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Eh=class s extends Ve{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new L,b=new L,A=new L;for(let w=0;w<t.length;w+=3)d(t[w+0],x),d(t[w+1],b),d(t[w+2],A),c(x,b,A,y)}function c(y,x,b,A){let w=A+1,E=[];for(let S=0;S<=w;S++){E[S]=[];let _=y.clone().lerp(b,S/w),M=x.clone().lerp(b,S/w),R=w-S;for(let U=0;U<=R;U++)U===0&&S===w?E[S][U]=_:E[S][U]=_.clone().lerp(M,U/R)}for(let S=0;S<w;S++)for(let _=0;_<2*(w-S)-1;_++){let M=Math.floor(_/2);_%2===0?(f(E[S][M+1]),f(E[S+1][M]),f(E[S][M])):(f(E[S][M+1]),f(E[S+1][M+1]),f(E[S+1][M]))}}function l(y){let x=new L;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(y),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function h(){let y=new L;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let b=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;o.push(b,1-A)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let x=o[y+0],b=o[y+2],A=o[y+4],w=Math.max(x,b,A),E=Math.min(x,b,A);w>.9&&E<.1&&(x<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,x){let b=y*3;x.x=e[b+0],x.y=e[b+1],x.z=e[b+2]}function g(){let y=new L,x=new L,b=new L,A=new L,w=new pe,E=new pe,S=new pe;for(let _=0,M=0;_<r.length;_+=9,M+=6){y.set(r[_+0],r[_+1],r[_+2]),x.set(r[_+3],r[_+4],r[_+5]),b.set(r[_+6],r[_+7],r[_+8]),w.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),A.copy(y).add(x).add(b).divideScalar(3);let R=m(A);v(w,M+0,y,R),v(E,M+2,x,R),v(S,M+4,b,R)}}function v(y,x,b,A){A<0&&y.x===1&&(o[x]=y.x-1),b.x===0&&b.z===0&&(o[x]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Tc=class s extends Eh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Ac=class s extends Ve{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],x=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(i+w*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+w*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(w+b,1-x),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let x=h[p][y+1],b=h[p][y],A=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(x,b,w),(p!==n-1||c<Math.PI)&&d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rc=class extends An{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new me(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Cc=class extends ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},it=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lp,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return un(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function nc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function lM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function hM(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Yd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function bp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var gs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Th=class extends gs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kf,endingEnd:kf}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gf:r=e,a=2*t-n;break;case Vf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gf:o=e,c=2*n-t;break;case Vf:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*v+.5*g,b=d*m-d*v;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+y*o[l+A]+x*o[c+A]+b*o[u+A];return r}},Ah=class extends gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Rh=class extends gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nc(t,this.TimeBufferType),this.values=nc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nc(e.times,Array),values:nc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Th(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case ks:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return ks;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&lM(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=ks;var xs=class extends Xn{};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=zr;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends Xn{};Pc.prototype.ValueTypeName="color";var zi=class extends Xn{};zi.prototype.ValueTypeName="number";var Ch=class extends gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Tn.slerpFlat(r,0,o,l-a,o,l,c);return r}},di=class extends Xn{InterpolantFactoryMethodLinear(e){return new Ch(this.times,this.values,this.getValueSize(),e)}};di.prototype.ValueTypeName="quaternion";di.prototype.DefaultInterpolation=ks;di.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Xn{};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=zr;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Xn{};Hi.prototype.ValueTypeName="vector";var Lc=class{constructor(e,t=-1,n,i=k0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ti(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(fM(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Xn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=hM(c);c=Yd(c,1,h),l=Yd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new zi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,v){if(d.length!==0){let m=[],p=[];bp(d,m,p,g),m.length!==0&&v.push(new u(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(let v in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let x=f[g];m.push(x.time),p.push(x.morphTarget===v?1:0)}i.push(new zi(".morphTargetInfluence["+v+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Hi,d+".position",f,"pos",i),n(di,d+".quaternion",f,"rot",i),n(Hi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function uM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zi;case"vector":case"vector2":case"vector3":case"vector4":return Hi;case"color":return Pc;case"quaternion":return di;case"bool":case"boolean":return xs;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function fM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=uM(s.type);if(s.times===void 0){let t=[],n=[];bp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var cs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Yo=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},dM=new Yo,pi=class{constructor(e){this.manager=e!==void 0?e:dM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},Ph=class extends Error{constructor(e,t){super(e),this.response=t}},qr=class extends pi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=cs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:i});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Li[e],u=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,v=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:x,value:b})=>{if(x)p.close();else{v+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let w=0,E=h.length;w<E;w++){let S=h[w];S.onProgress&&S.onProgress(A)}p.enqueue(b),y()}})}}});return new Response(m)}else throw new Ph(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{cs.add(e,l);let h=Li[e];delete Li[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Li[e];if(h===void 0)throw this.manager.itemError(e),l;delete Li[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Lh=class extends pi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=cs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ho("img");function c(){h(),cs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Ic=class extends pi{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Mc,a=new qr(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:fn,o.wrapT=l.wrapT!==void 0?l.wrapT:fn,o.magFilter=l.magFilter!==void 0?l.magFilter:Mt,o.minFilter=l.minFilter!==void 0?l.minFilter:Mt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0?o.colorSpace=l.colorSpace:l.encoding!==void 0&&(o.encoding=l.encoding),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Ui),l.mipmapCount===1&&(o.minFilter=Mt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},mi=class extends pi{constructor(e){super(e)}load(e,t,n,i){let r=new Yt,o=new Lh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Yr=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Kr=class extends Yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ih=new ve,Kd=new L,jd=new L,Ko=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vo,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kd),jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jd),t.updateMatrixWorld(),ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ih),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ih=class extends Ko{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Hr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ys=class extends Yr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Zd=new ve,Io=new L,sh=new L,Dh=class extends Ko{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Io.setFromMatrixPosition(e.matrixWorld),n.position.copy(Io),sh.copy(n.position),sh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(sh),n.updateMatrixWorld(),i.makeTranslation(-Io.x,-Io.y,-Io.z),Zd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zd)}},jr=class extends Yr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Nh=class extends Ko{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qn=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _s=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ms=class extends Ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Dc=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=cs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return cs.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),cs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});cs.add(e,c),r.manager.itemStart(e)}};var Nc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Jd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Jd(){return(typeof performance>"u"?Date:performance).now()}var Xh="\\[\\]\\.:\\/",pM=new RegExp("["+Xh+"]","g"),qh="[^"+Xh+"]",mM="[^"+Xh.replace("\\.","")+"]",gM=/((?:WC+[\/:])*)/.source.replace("WC",qh),xM=/(WCOD+)?/.source.replace("WCOD",mM),vM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),yM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),_M=new RegExp("^"+gM+xM+vM+yM+"$"),MM=["material","materials","bones","map"],Uh=class{constructor(e,t,n){let i=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pM,"")}static parseTrackName(e){let t=_M.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);MM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Uh;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Hc=class extends Ic{constructor(e){super(e),this.type=Ht}parse(e){let o=function(S,_){switch(S){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(_||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(_||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(_||""))}},u=function(S,_,M){_=_||1024;let U=S.pos,z=-1,T=0,P="",N=String.fromCharCode.apply(null,new Uint16Array(S.subarray(U,U+128)));for(;0>(z=N.indexOf(`
`))&&T<_&&U<S.byteLength;)P+=N,T+=N.length,U+=128,N+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(U,U+128)));return-1<z?(M!==!1&&(S.pos+=T+z+1),P+N.slice(0,z)):!1},f=function(S){let _=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,z=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,T={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},P,N;for((S.pos>=S.byteLength||!(P=u(S)))&&o(1,"no header found"),(N=P.match(_))||o(3,"bad initial token"),T.valid|=1,T.programtype=N[1],T.string+=P+`
`;P=u(S),P!==!1;){if(T.string+=P+`
`,P.charAt(0)==="#"){T.comments+=P+`
`;continue}if((N=P.match(M))&&(T.gamma=parseFloat(N[1])),(N=P.match(R))&&(T.exposure=parseFloat(N[1])),(N=P.match(U))&&(T.valid|=2,T.format=N[1]),(N=P.match(z))&&(T.valid|=4,T.height=parseInt(N[1],10),T.width=parseInt(N[2],10)),T.valid&2&&T.valid&4)break}return T.valid&2||o(3,"missing format specifier"),T.valid&4||o(3,"missing image size specifier"),T},d=function(S,_,M){let R=_;if(R<8||R>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);R!==(S[2]<<8|S[3])&&o(3,"wrong scanline width");let U=new Uint8Array(4*_*M);U.length||o(4,"unable to allocate buffer space");let z=0,T=0,P=4*R,N=new Uint8Array(4),F=new Uint8Array(P),H=M;for(;H>0&&T<S.byteLength;){T+4>S.byteLength&&o(1),N[0]=S[T++],N[1]=S[T++],N[2]=S[T++],N[3]=S[T++],(N[0]!=2||N[1]!=2||(N[2]<<8|N[3])!=R)&&o(3,"bad rgbe scanline format");let O=0,V;for(;O<P&&T<S.byteLength;){V=S[T++];let W=V>128;if(W&&(V-=128),(V===0||O+V>P)&&o(3,"bad scanline data"),W){let B=S[T++];for(let q=0;q<V;q++)F[O++]=B}else F.set(S.subarray(T,T+V),O),O+=V,T+=V}let K=R;for(let W=0;W<K;W++){let B=0;U[z]=F[W+B],B+=R,U[z+1]=F[W+B],B+=R,U[z+2]=F[W+B],B+=R,U[z+3]=F[W+B],z+=4}H--}return U},g=function(S,_,M,R){let U=S[_+3],z=Math.pow(2,U-128)/255;M[R+0]=S[_+0]*z,M[R+1]=S[_+1]*z,M[R+2]=S[_+2]*z,M[R+3]=1},v=function(S,_,M,R){let U=S[_+3],z=Math.pow(2,U-128)/255;M[R+0]=Jo.toHalfFloat(Math.min(S[_+0]*z,65504)),M[R+1]=Jo.toHalfFloat(Math.min(S[_+1]*z,65504)),M[R+2]=Jo.toHalfFloat(Math.min(S[_+2]*z,65504)),M[R+3]=Jo.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=f(m),y=p.width,x=p.height,b=d(m.subarray(m.pos),y,x),A,w,E;switch(this.type){case Bn:E=b.length/4;let S=new Float32Array(E*4);for(let M=0;M<E;M++)g(b,M*4,S,M*4);A=S,w=Bn;break;case Ht:E=b.length/4;let _=new Uint16Array(E*4);for(let M=0;M<E;M++)v(b,M*4,_,M*4);A=_,w=Ht;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:x,data:A,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(o,a){switch(o.type){case Bn:case Ht:o.colorSpace=Vt,o.minFilter=Mt,o.magFilter=Mt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,i)}};var kc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},bM=new fs(-1,1,1,-1,0,1),Yh=class extends Ve{constructor(){super(),this.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ye([0,2,0,0,2,0],2))}},SM=new Yh,gi=class{constructor(e){this._mesh=new Ce(SM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,bM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Xs=class extends Rn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ht?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Yn.clone(e.uniforms),this.material=new ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new gi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Qo=class extends Rn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Gc=class extends Rn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Vc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new pe);this._width=n.width,this._height=n.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ht}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xs(kc),this.copyPass.material.blending=ui,this.clock=new Nc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Qo!==void 0&&(o instanceof Qo?n=!0:o instanceof Gc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Wc=class extends Rn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new me}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Sp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Jr=class s extends Rn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new me(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(r,o,{type:Ht}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Kt(r,o,{type:Ht});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Kt(r,o,{type:Ht});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Sp;this.highPassUniforms=Yn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ht({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new pe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=kc;this.copyUniforms=Yn.clone(h.uniforms),this.blendMaterial=new ht({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:pn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new me,this.oldClearAlpha=1,this.basic=new Nt,this.fsQuad=new gi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new pe(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ht({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Jr.BlurDirectionX=new pe(1,0);Jr.BlurDirectionY=new pe(0,1);var wp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Xc=class extends Rn{constructor(){super();let e=wp;this.uniforms=Yn.clone(e.uniforms),this.material=new Cc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new gi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===jo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zh&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var $o={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new pe(1/1024,1/512)}},vertexShader:`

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

		}`},ea={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new pe(1/1024,1/512)}},vertexShader:`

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

		}`},qc={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new pe(1/1024,1/512)}},vertexShader:`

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

		}`};var Yc=class extends Rn{constructor(e,t){super(),this.edgesRT=new Kt(e,t,{depthBuffer:!1,type:Ht}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new Kt(e,t,{depthBuffer:!1,type:Ht}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,i=new Image;i.src=this.getAreaTexture(),i.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new Yt,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=i,this.areaTexture.minFilter=Mt,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let r=new Image;r.src=this.getSearchTexture(),r.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new Yt,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=r,this.searchTexture.magFilter=Ot,this.searchTexture.minFilter=Ot,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=Yn.clone($o.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new ht({defines:Object.assign({},$o.defines),uniforms:this.uniformsEdges,vertexShader:$o.vertexShader,fragmentShader:$o.fragmentShader}),this.uniformsWeights=Yn.clone(ea.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new ht({defines:Object.assign({},ea.defines),uniforms:this.uniformsWeights,vertexShader:ea.vertexShader,fragmentShader:ea.fragmentShader}),this.uniformsBlend=Yn.clone(qc.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new ht({uniforms:this.uniformsBlend,vertexShader:qc.vertexShader,fragmentShader:qc.fragmentShader}),this.fsQuad=new gi(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}};var On="assets/touge/textures/",xi="assets/touge/fuji/",Kh="assets/touge/models_opt/",Ep="assets/touge/1985_toyota_sprinter_trueno_ae86_project_d.glb",Tp="assets/touge/sky/kloofendal_misty_morning_puresky_4k.hdr",Ap=`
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
`,ft={uTime:{value:0},uRain:{value:1},uWet:{value:1},uPetal:{value:0},uGrassTint:{value:new me(1,1,1)},uBright:{value:0},uHeadlights:{value:1},uReflMap:{value:null},uReflMatrix:{value:new ve},uReflOrigin:{value:new L},uReflParams:{value:new pt(0,1,1,0)},uReflBoost:{value:0}};function Ut(s,e,t=!1,n=!0,i=8){let r=new mi(s).load(e);return r.colorSpace=t?dt:dn,n&&(r.wrapS=r.wrapT=Ln),r.anisotropy=i,r}function Rp(s){let e=Ut(s,On+"asphalt_03_Diffuse_2k.jpg",!0),t=Ut(s,On+"asphalt_03_nor_gl_2k.jpg",!1),n=Ut(s,On+"asphalt_03_arm_2k.jpg",!1),i=Ut(s,xi+"patches.webp",!0);i.anisotropy=4;let r=new it({map:e,normalMap:t,roughnessMap:n,color:7832207,roughness:1,metalness:0,envMapIntensity:1,normalScale:new pe(1.3,1.3)}),o={uTime:ft.uTime,uRain:ft.uRain,uWet:ft.uWet,uPetal:ft.uPetal,uBright:ft.uBright,uReflMap:ft.uReflMap,uReflMatrix:ft.uReflMatrix,uReflOrigin:ft.uReflOrigin,uReflParams:ft.uReflParams,uReflBoost:ft.uReflBoost,uPatches:{value:i}};return r.userData.uniforms=o,r.onBeforeCompile=a=>{for(let c of Object.keys(o))a.uniforms[c]=o[c];a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aRoad;
varying vec2 vRoad;
varying vec3 vReflW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRoad = aRoad;
vReflW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uRain, uWet, uPetal, uBright; uniform sampler2D uPatches;
uniform sampler2D uReflMap; uniform mat4 uReflMatrix; uniform vec3 uReflOrigin; uniform vec4 uReflParams; uniform float uReflBoost;
varying vec2 vRoad; varying vec3 vReflW;
float g_puddle, g_wet, g_paint, g_rut, g_edge, g_trk, g_halo, g_petal, g_tar;
${Ap}`).replace("#include <map_fragment>",`#include <map_fragment>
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
  }`)},r.customProgramCacheKey=()=>"touge-road-v15",r}function Cp(s){let e=Ut(s,On+"grass_ground_Diffuse_2k.jpg",!0),t=Ut(s,On+"grass_ground_nor_gl_2k.jpg",!1),n=Ut(s,On+"grass_ground_arm_2k.jpg",!1),i=Ut(s,On+"mossy_rock_Diffuse_2k.jpg",!0),r=Ut(s,On+"mossy_rock_nor_gl_2k.jpg",!1),o=Ut(s,On+"mossy_rock_arm_2k.jpg",!1),a=Ut(s,On+"forest_floor_Diffuse_2k.jpg",!0),c=Ut(s,xi+"turf.webp",!0),l=Ut(s,xi+"duff.webp",!0),h=Ut(s,xi+"ochiba.webp",!0),u=Ut(s,xi+"scree.webp",!0);for(let g of[c,l,h,u])g.anisotropy=4;let f=new it({map:e,normalMap:t,roughnessMap:n,roughness:1,metalness:0,envMapIntensity:.38,normalScale:new pe(1.45,1.45)}),d={uRockMap:{value:i},uRockNor:{value:r},uRockArm:{value:o},uFloorMap:{value:a},uTurf:{value:c},uDuff:{value:l},uOchiba:{value:h},uScree:{value:u},uTime:ft.uTime,uPetal:ft.uPetal,uGrassTint:ft.uGrassTint,uBright:ft.uBright,uWet:ft.uWet};return f.onBeforeCompile=g=>{for(let v of Object.keys(d))g.uniforms[v]=d[v];g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aMix;
varying vec3 vMix;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uRockMap; uniform sampler2D uRockNor; uniform sampler2D uRockArm; uniform sampler2D uFloorMap;
uniform sampler2D uTurf; uniform sampler2D uDuff; uniform sampler2D uOchiba; uniform sampler2D uScree;
uniform float uTime, uPetal, uBright, uWet; uniform vec3 uGrassTint; varying vec3 vMix;
float g_rm, g_floorMix, g_toe, g_roughRock, g_petal;
${Ap}`).replace("#include <map_fragment>",`#include <map_fragment>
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
}`)},f.customProgramCacheKey=()=>"touge-terrain-v8",f}function Pp(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d"),r=90210,o=()=>(r=Math.imul(r,1664525)+1013904223|0,(r>>>8&16777215)/16777215),a=d=>Math.max(0,Math.min(255,d|0));t.fillStyle="#1d1c18",t.fillRect(0,0,256,256),i.fillStyle="#3c3c3c",i.fillRect(0,0,256,256);let c=[[0,0],[256,0],[-256,0],[0,256],[0,-256]];for(let d=0;d<1500;d++){let g=o()*256,v=o()*256,m=1.3+o()*o()*6.6,p=40+o()*76,y=o()*12,x=[a(p+62+y),a(p+57+y*.4),a(p+48)],b=[a(p+24+y),a(p+22+y*.4),a(p+18)],A=[a(p*.52),a(p*.5),a(p*.46)];for(let[w,E]of c){let S=t.createRadialGradient(g+w-m*.32,v+E-m*.36,m*.08,g+w,v+E,m);S.addColorStop(0,`rgb(${x[0]},${x[1]},${x[2]})`),S.addColorStop(.62,`rgb(${b[0]},${b[1]},${b[2]})`),S.addColorStop(1,`rgb(${A[0]},${A[1]},${A[2]})`),t.fillStyle=S,t.beginPath(),t.arc(g+w,v+E,m,0,6.2832),t.fill();let _=i.createRadialGradient(g+w,v+E,0,g+w,v+E,m);_.addColorStop(0,"#e6e6e6"),_.addColorStop(.68,"#8e8e8e"),_.addColorStop(1,"#343434"),i.fillStyle=_,i.beginPath(),i.arc(g+w,v+E,m,0,6.2832),i.fill()}}let l=t.getImageData(0,0,256,256);for(let d=0;d<l.data.length;d+=4){let g=(o()-.5)*30;l.data[d]=a(l.data[d]+g),l.data[d+1]=a(l.data[d+1]+g),l.data[d+2]=a(l.data[d+2]+g)}t.putImageData(l,0,0);let h=new cn(e);h.colorSpace=dt,h.wrapS=h.wrapT=Ln,h.anisotropy=4;let u=new cn(n);u.colorSpace=dn,u.wrapS=u.wrapT=Ln;let f=new it({map:h,bumpMap:u,bumpScale:.045,color:10133660,roughness:.82,metalness:0,envMapIntensity:.42});return f.userData.owned=!0,f}function Lp(s){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d"),n=t.createImageData(128,128),i=1234567,r=()=>(i=Math.imul(i,1664525)+1013904223|0,(i>>>8&65535)/65535);for(let c=0;c<128;c++)for(let l=0;l<128;l++){let h=(c*128+l)*4,u=(Math.sin(c*.9+Math.sin(l*.11)*3)*.5+.5)*.25,f=Math.max(0,Math.min(1,.62+u+(r()-.5)*.35));n.data[h]=255,n.data[h+1]=Math.round(f*255),n.data[h+2]=255,n.data[h+3]=255}t.putImageData(n,0,0);let o=new cn(e);o.wrapS=o.wrapT=Ln,o.repeat.set(1,3);let a=new it({color:8358801,metalness:.82,roughness:.62,roughnessMap:o,envMapIntensity:1,side:lt});return a.userData.owned=!0,a}function Ip(s){let e=On+"foliage/",t=Ut(s,e+"fir_tree_01_twig_diff_2k.jpg",!0,!1),n=Ut(s,e+"fir_tree_01_twig_nor_gl_2k.jpg",!1,!1),i=Ut(s,e+"fir_tree_01_twig_alpha_2k.jpg",!1,!1),r=new it({map:t,normalMap:n,alphaMap:i,alphaTest:.42,side:lt,roughness:.9,metalness:0,color:9282958,envMapIntensity:.36,normalScale:new pe(.7,.7)});return r.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aShade;
varying float vShade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShade = aShade;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vShade;`).replace("#include <map_fragment>",`#include <map_fragment>
  {

    float l = dot(diffuseColor.rgb, vec3(0.25, 0.55, 0.2));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.56, 0.84, 0.55), 0.44);
    diffuseColor.rgb *= mix(0.68, 1.24, vShade);
  }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>

  totalEmissiveRadiance += diffuseColor.rgb * (0.07 + 0.12 * clamp(vShade, 0.0, 1.0));`)},r.customProgramCacheKey=()=>"touge-foliage-v5",r}function Dp(s){let e=On+"foliage/",t=Ut(s,e+"fir_tree_01_bark_diff_2k.jpg",!0),n=Ut(s,e+"fir_tree_01_bark_nor_gl_2k.jpg",!1);return new it({map:t,normalMap:n,roughness:.9,metalness:0,color:7629407,envMapIntensity:.4})}function Np(s){let e=Ut(s,xi+"somei.webp",!0,!1),t=new it({map:e,alphaTest:.36,side:lt,roughness:.86,metalness:0,color:16777215,envMapIntensity:.34,emissive:3286058,emissiveIntensity:.42});return t.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aShade;
varying float vShade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShade = aShade;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vShade;`).replace("#include <map_fragment>",`#include <map_fragment>
  {

    float l = dot(diffuseColor.rgb, vec3(0.32, 0.5, 0.18));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(1.06, 0.82, 0.88), 0.22);
    diffuseColor.rgb *= mix(0.62, 1.10, clamp(vShade, 0.0, 1.2));

    diffuseColor.rgb += vec3(0.055, 0.036, 0.042);
  }`)},t.customProgramCacheKey=()=>"touge-blossom-v1",t}function Up(s){let e=Ut(s,xi+"yamazakura.webp",!0);return e.repeat.set(1.4,1.4),new it({map:e,roughness:.88,metalness:0,color:15786196,envMapIntensity:.3,emissive:1708560,emissiveIntensity:1})}function Fp(){let s=new it({vertexColors:!0,roughness:.92,metalness:0,color:16777215,envMapIntensity:.26,side:lt,emissive:2759970,emissiveIntensity:.35});return s.customProgramCacheKey=()=>"touge-farblossom-v1",s}function Bp(s){let e=Ut(s,xi+"tufts.webp",!0,!1),t=new it({map:e,alphaTest:.42,side:lt,roughness:.92,metalness:0,color:13226690,envMapIntensity:.3});return t.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      {
        float l = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.62, 0.86, 0.56), 0.30);
      }`)},t.customProgramCacheKey=()=>"touge-tuft-v1",t}function Op(s){let e=On+"foliage/",t=Ut(s,e+"fir_tree_01_twig_diff_2k.jpg",!0,!1),n=new it({map:t,roughness:.95,metalness:0,color:5005651,envMapIntensity:.3,vertexColors:!0,side:lt});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      {
        float l = dot(diffuseColor.rgb, vec3(0.25, 0.55, 0.2));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.46, 0.76, 0.50), 0.5);
      }`),i.fragmentShader=i.fragmentShader.replace("#include <fog_fragment>",`#ifdef USE_FOG
      float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
      fogFactor *= 0.78;
      gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
    #endif`)},n.customProgramCacheKey=()=>"touge-farconifer-v6",n}function zp(){return new it({vertexColors:!0,roughness:.58,metalness:.08,envMapIntensity:.5})}function Hp(s){return s.envMapIntensity=.5,s.map&&(s.map.anisotropy=8),s.roughness=.88,s.metalness=0,s.color.multiply(new me(.72,.75,.72)),s}var Jh=8885914,Qh=.0058,Qr=new L,Kc=new L(0,1,0),jh=new L,kp=new L,Gp=new L,Vp=new L,Zh=new ve,ta=new ei,ki=new pt,na=new pt,$r=new L,wM={uniforms:{uTime:{value:0},uTop:{value:new me(3359309)},uMid:{value:new me(6583421)},uHorizon:{value:new me(10464686)},uSunDir:{value:new L(-.42,.52,.74).normalize()},uClear:{value:0},uGlow:{value:1},uGlowTint:{value:new me(.95,.88,.76)}},vertexShader:`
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
  `},EM={uniforms:{tDiffuse:{value:null},uSun:{value:new pe(.5,.5)},uStrength:{value:0},uMist:{value:.6},uTime:{value:0},uAspect:{value:16/9}},vertexShader:`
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
  `},TM={uniforms:{tDiffuse:{value:null},uTime:{value:0},uSpeed:{value:0},uFlash:{value:0},uGrain:{value:.022},uVignette:{value:1},uAspect:{value:16/9},uSat:{value:1.1},uShadowTint:{value:new L(.9,.985,1.075)},uHighTint:{value:new L(1.045,1.012,.955)},uLift:{value:new L(.004,.008,.01)},uContrast:{value:1.045},uVig:{value:.76},uBloom:{value:0},uAberration:{value:.55},uStreak:{value:0},uRes:{value:new pe(1280,720)}},vertexShader:`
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
  `},jc=class{constructor(e){this.container=e;let t=this.renderer=new Wo({antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,depth:!0,preserveDrawingBuffer:!1});t.outputColorSpace=dt,t.toneMapping=jo,t.toneMappingExposure=.8,t.shadowMap.enabled=!0,t.shadowMap.type=Uc,t.info.autoReset=!1,t.debug.checkShaderErrors=!1,e.appendChild(t.domElement),this.pixelRatio=Math.min(window.devicePixelRatio||1,1),this.quality=2,this.width=1,this.height=1,this.effects=[],this.scene=new ds,this.scene.fog=new yc(Jh,Qh),this.camera=new zt(57,16/9,.12,1900),this.camera.position.set(0,3,8),this.sky=new Ce(new Ac(1200,48,24),new ht({...wM,side:an,depthWrite:!1,depthTest:!0,fog:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.sky.name="sky",this.scene.add(this.sky);let n=this.hemi=new Kr(13031648,2897447,1.22);this.scene.add(n);let i=this.sun=new qn(15134448,.58);i.castShadow=!0,i.shadow.mapSize.set(2048,2048);let r=i.shadow.camera;r.near=1,r.far=112,r.left=-26,r.right=26,r.top=26,r.bottom=-26,i.shadow.bias=-7e-4,i.shadow.normalBias=.09,i.shadow.radius=2.2,this.scene.add(i),this.scene.add(i.target),this.rim=new qn(9678268,.3),this.rim.position.set(18,10,-24),this.scene.add(this.rim),this.sunOffset=new L(-17,52,15),this.hemi=n,this.grade=new Xs(TM),this.volPass=null,this.composer=null,this.bloomPass=null,this.smaaPass=null,this._mist=.6,this._sunDirW=new L(-.42,.52,.74).normalize(),this.envRT=null,this.envTexture=null,this.reflection={enabled:!1,rt:null,w:0,h:0,scale:.42,every:1,frame:0,updates:0,cam:new zt(57,16/9,.12,250),matrix:new ve,planeY:0,ox:0,oz:0,strength:1,far:250,hide:[],onHide:null,lastMs:0},this.probe={ready:!1,cubeRT:null,cam:null,pmrem:null,rt:null,texture:null,size:64,interval:.65,timer:0,lastX:1e9,lastY:1e9,lastZ:1e9,hide:[],onHide:null,updates:0,lastMs:0,enabled:!1}}async loadEnvironment(e,t){let n=await new Promise((o,a)=>new Hc(t).load(e,o,void 0,a));n.mapping=Oo;let i=new Fi(this.renderer);i.compileEquirectangularShader();let r=i.fromEquirectangular(n);return this.envRT=r,this.envTexture=r.texture,this.scene.environment=r.texture,this.scene.background=null,n.dispose(),i.dispose(),r.texture}_buildComposer(){let e=this.renderer,t=this.width,n=this.height;this.composer&&(this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.composer=null);let i=this.composer=new Vc(e);i.setPixelRatio(this.pixelRatio),i.setSize(t,n),i.addPass(new Wc(this.scene,this.camera)),this.volPass=new Xs(EM),i.addPass(this.volPass);let r=this.bloomPass=new Jr(new pe(t,n),.34,.62,1);i.addPass(r),i.addPass(new Xc),this.grade.uniforms.uAspect.value=t/Math.max(1,n),this.grade.uniforms.uRes.value.set(t,n),this.volPass.uniforms.uAspect.value=t/Math.max(1,n),i.addPass(this.grade);try{let o=this.smaaPass=new Yc(t,n);i.addPass(o)}catch(o){console.warn("SMAA unavailable",o),this.smaaPass=null}this._applyQuality()}_applyQuality(){let e=this.quality,t=this.reflection;if(this.bloomPass&&(this.bloomPass.threshold=e===2?.86:1,this.bloomPass.strength=(e===2?.48:e===1?.34:0)*(this.bloomBase??1),this.bloomPass.radius=e===2?.84:.62,this.bloomPass.enabled=e>=1,this.bloomPass.visible=e>=1),this.smaaPass&&(this.smaaPass.enabled=e>=1),this.grade&&(this.grade.enabled=e>=1,this.grade.uniforms.uGrain.value=e===2?.026:.02,this.grade.uniforms.uAberration.value=e===2?.85:.38,this.grade.uniforms.uStreak.value=e===2?1.35:.7),this.volPass&&(this.volPass.enabled=e>=1,this.volPass.uniforms.uMist.value=(this._mist??.6)*(e===2?1.35:1)),this.renderer.shadowMap.enabled=!0,this.sun){this.sun.castShadow=!0;let n=e===2?2048:e===1?1024:512;this._shadowSize!==n&&(this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this._shadowSize=n),this.sun.shadow.mapSize.set(n,n)}ft.uReflBoost.value=e===2?1:0,t&&(t.scale=e===2?1:e===1?.4:.3,t.every=e===2?1:e===1?2:4,this.width>2&&this._sizeReflection())}setQuality(e){this.quality=Math.max(0,Math.min(2,e)),this._applyQuality()}setMode(e){if(!e)return;this.mode=e;let t=this.sky.material.uniforms;t.uTop.value.set(e.sky.top),t.uMid.value.set(e.sky.mid),t.uHorizon.value.set(e.sky.horizon),t.uClear.value=e.sky.clear,t.uGlow.value=e.sky.glow,t.uGlowTint.value.setRGB(e.sky.glowTint[0],e.sky.glowTint[1],e.sky.glowTint[2]),t.uSunDir.value.set(e.sky.sunDir[0],e.sky.sunDir[1],e.sky.sunDir[2]).normalize(),this.scene.fog.color.set(e.fog),this.scene.fog.density=e.fogDensity,this.renderer.toneMappingExposure=e.exposure,this.hemi.color.set(e.hemi.sky),this.hemi.groundColor.set(e.hemi.ground),this.hemi.intensity=e.hemi.intensity,this.sun.color.set(e.sun.color),this.sun.intensity=e.sun.intensity,this.sunOffset.set(e.sun.offset[0],e.sun.offset[1],e.sun.offset[2]),this.rim.color.set(e.rim.color),this.rim.intensity=e.rim.intensity,this.rim.position.set(-e.sun.offset[0]*.9,12,-24);let n=this.grade.uniforms;n.uSat.value=e.grade.sat,n.uShadowTint.value.set(e.grade.shadow[0],e.grade.shadow[1],e.grade.shadow[2]),n.uHighTint.value.set(e.grade.high[0],e.grade.high[1],e.grade.high[2]);let i=e.grade.lift||[.004,.008,.01];n.uLift.value.set(i[0],i[1],i[2]),n.uContrast.value=e.grade.contrast??1.045,n.uVig.value=e.grade.vig??.76,this.bloomBase=e.bloom??1,this._mist=e.mistScale!=null?e.mistScale:.6,this._sunDirW.set(e.sky.sunDir[0],e.sky.sunDir[1],e.sky.sunDir[2]).normalize(),this._applyQuality()}_sizeReflection(){let e=this.reflection;if(!e)return;let t=this.renderer.getDrawingBufferSize(new pe),n=Math.max(96,Math.round(t.x*e.scale)),i=Math.max(64,Math.round(t.y*e.scale));e.rt&&e.w===n&&e.h===i||(e.rt&&e.rt.dispose(),e.rt=new Kt(n,i,{type:Ht,format:En,minFilter:Mt,magFilter:Mt,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),e.rt.texture.name="planarReflection",e.w=n,e.h=i,ft.uReflMap.value=e.rt.texture)}_renderReflection(){let e=this.reflection,t=this.camera,n=e.cam,i=this.renderer;if(e.rt||this._sizeReflection(),!e.rt)return;t.updateMatrixWorld(),Qr.set(e.ox,e.planeY,e.oz),t.getWorldPosition(jh),Zh.extractRotation(t.matrixWorld),Vp.subVectors(Qr,jh).reflect(Kc).negate().add(Qr),kp.set(0,0,-1).applyMatrix4(Zh).add(jh),Gp.subVectors(Qr,kp).reflect(Kc).negate().add(Qr),n.position.copy(Vp),n.up.set(0,1,0).applyMatrix4(Zh).reflect(Kc),n.lookAt(Gp),n.near=t.near,n.far=e.far,n.updateMatrixWorld(),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.projectionMatrix.copy(t.projectionMatrix),ta.setFromNormalAndCoplanarPoint(Kc,Qr).applyMatrix4(n.matrixWorldInverse),ki.set(ta.normal.x,ta.normal.y,ta.normal.z,ta.constant);let r=n.projectionMatrix.elements;na.x=(Math.sign(ki.x)+r[8])/r[0],na.y=(Math.sign(ki.y)+r[9])/r[5],na.z=-1,na.w=(1+r[10])/r[14],ki.multiplyScalar(2/ki.dot(na)),r[2]=ki.x,r[6]=ki.y,r[10]=ki.z+1-.003,r[14]=ki.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let o=[];for(let l of e.hide)l&&l.visible&&(l.visible=!1,o.push(l));e.onHide&&e.onHide(!0);let a=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1;let c=performance.now();i.setRenderTarget(e.rt),i.render(this.scene,n),i.setRenderTarget(null),i.shadowMap.autoUpdate=a,e.onHide&&e.onHide(!1);for(let l of o)l.visible=!0;e.lastMs=performance.now()-c,e.updates++,e.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),e.matrix.multiply(n.projectionMatrix),e.matrix.multiply(n.matrixWorldInverse),ft.uReflMatrix.value.copy(e.matrix),ft.uReflOrigin.value.set(e.ox,e.planeY,e.oz),ft.uReflParams.value.set(e.strength,1/e.w,1/e.h,e.planeY)}initProbe(){let e=this.probe;if(e.ready)return e.texture;let t=this.renderer,n=e.size;e.cubeRT=new Go(n,{type:Ht,format:En,generateMipmaps:!1,minFilter:Mt,magFilter:Mt}),e.cubeRT.texture.name="probeCube",e.cam=new ko(.35,320,e.cubeRT),e.pmrem=new Fi(t);let i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(e.cubeRT,r),t.clear(!0,!0,!0);return t.setRenderTarget(i),e.rt=e.pmrem.fromCubemap(e.cubeRT.texture),e.texture=e.rt.texture,e.texture.name="probePMREM",e.ready=!0,e.texture}updateProbe(e,t,n,i){let r=this.probe,o=this.renderer;if(!r.ready)return!1;let a=performance.now();r.cam.position.set(t,n,i),r.cam.updateMatrixWorld(!0);let c=[];for(let f of r.hide)f&&f.visible&&(f.visible=!1,c.push(f));r.onHide&&r.onHide(!0);let l=o.shadowMap.autoUpdate;o.shadowMap.autoUpdate=!1;let h=this.sky.position.x,u=this.sky.position.z;this.sky.position.set(t,0,i),r.cam.update(o,e),this.sky.position.set(h,0,u),o.shadowMap.autoUpdate=l,r.onHide&&r.onHide(!1);for(let f of c)f.visible=!0;return r.rt=r.pmrem.fromCubemap(r.cubeRT.texture,r.rt),r.texture=r.rt.texture,r.lastX=t,r.lastY=n,r.lastZ=i,r.updates++,r.lastMs=performance.now()-a,!0}resize(e,t){this.width=e,this.height=t,this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(e,t,!1),this.composer?(this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(e,t),this.grade.uniforms.uAspect.value=e/Math.max(1,t)):this._buildComposer(),this.volPass&&(this.volPass.uniforms.uAspect.value=e/Math.max(1,t)),this._sizeReflection()}setPixelRatio(e){this.pixelRatio=e,this.resize(this.width,this.height)}updateShadow(e){let t=this.sun,n=this.sunOffset;t.target.position.set(e.x,e.y,e.z),t.position.set(e.x+n.x,e.y+n.y,e.z+n.z),t.target.updateMatrixWorld()}render(e){this.composer||this._buildComposer();let t=performance.now()*.001;if(this.sky.material.uniforms.uTime.value=t,this.sky.position.set(this.camera.position.x,0,this.camera.position.z),this.volPass){this.volPass.uniforms.uTime.value=t;let i=this.camera;i.updateMatrixWorld(),$r.copy(this._sunDirW).transformDirection(i.matrixWorldInverse);let r=this.volPass.uniforms;if($r.z<-.05){let o=1/Math.max(.35,-$r.z);r.uSun.value.set($r.x*o*.5+.5,$r.y*o*.5+.5);let a=Math.min(1,Math.max(0,-$r.z*2.2));r.uStrength.value=.34*a*(.35+.65*(this._mist??.6))}else r.uStrength.value=0}this.renderer.info.reset(),this.composer.render(e);let n=this.reflection;if(n&&n.enabled&&n.rt){let i=this.renderer.info.render,r=i.calls,o=i.triangles,a=i.points,c=i.lines;(n.every<=1||n.frame%n.every===0)&&this._renderReflection(),n.frame++,i.calls=r,i.triangles=o,i.points=a,i.lines=c}}};function Xp(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Ve,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Wp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let g=Wp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Wp(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new e(r),a=0;for(let l=0;l<s.length;++l)o.set(s[l].array,a),a+=s[l].array.length;let c=new Ue(o,t,n);return i!==void 0&&(c.gpuType=i),c}function $h(s,e){if(e===ap)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Zo||e===Bc){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Zo)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var ws=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ou(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new yu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=_s.extractUrlBase(e);o=_s.resolveURL(l,this.path)}else o=_s.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new qr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Zp){try{o[at.KHR_BINARY_GLTF]=new _u(e)}catch(u){i&&i(u);return}r=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Au(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:o[u]=new su;break;case at.KHR_DRACO_MESH_COMPRESSION:o[u]=new Mu(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[u]=new bu;break;case at.KHR_MESH_QUANTIZATION:o[u]=new Su;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function AM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},iu=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new me(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Vt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new qn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new jr(h),l.distance=u;break;case"spot":l=new ys(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ss(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},su=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let i=[];e.color=new me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Vt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(i)}},ru=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(a,a)}return Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Vt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(a[0],a[1],a[2],Vt),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},fu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(a[0],a[1],a[2],Vt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,dt)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},gu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},xu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},vu=class{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},yu=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==jn.TRIANGLES&&l.mode!==jn.TRIANGLE_STRIP&&l.mode!==jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let v=new ve,m=new L,p=new Tn,y=new L(1,1,1),x=new ms(g.geometry,g.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),x.setMatrixAt(b,v.compose(m,p,y));for(let b in c)if(b==="_COLOR_0"){let A=c[b];x.instanceColor=new en(A.array,A.itemSize,A.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);Dt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Zp="glTF",ia=12,qp={JSON:1313821514,BIN:5130562},_u=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ia),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ia,r=new DataView(e,ia),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===qp.JSON){let l=new Uint8Array(e,ia+o,a);this.content=n.decode(l)}else if(c===qp.BIN){let l=ia+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Eu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Eu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=eo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let v=d.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}u(d)},a,l,Vt,f)})})}},bu=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Su=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Zc=class extends gs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,v=g-l,m=-2*d+3*f,p=d-f,y=1-m,x=p-f+u;for(let b=0;b!==a;b++){let A=o[v+b+a],w=o[v+b+c]*h,E=o[g+b+a],S=o[g+b]*h;r[b]=y*A+x*w+m*E+p*S}return r}},RM=new Tn,wu=class extends Zc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return RM.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},eo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yp={9728:Ot,9729:Mt,9984:sc,9985:Hh,9986:Do,9987:Ui},Kp={33071:fn,33648:zo,10497:Ln},eu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Eu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},CM={CUBICSPLINE:void 0,LINEAR:ks,STEP:zr},tu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function PM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new it({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fi})),s.DefaultMaterial}function qs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ss(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function LM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function IM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function DM(s){let e,t=s.extensions&&s.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nu(t.attributes):e=s.indices+":"+nu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+nu(s.targets[n]);return e}function nu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Tu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function NM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var UM=new ve,Au=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new AM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new mi(this.options.manager):this.textureLoader=new Dc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return qs(r,a,i),Ss(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(_s.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=eu[i.type],a=eo[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ue(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=eu[i.type],l=eo[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=t.cache.get(y);x||(v=new l(a,p*d,i.count*d/h),x=new Vr(v,d/h),t.cache.add(y,x)),m=new Vs(x,c,f%d/h,g)}else a===null?v=new l(i.count*c):v=new l(a,f,i.count*c),m=new Ue(v,c,g);if(i.sparse!==void 0){let p=eu.SCALAR,y=eo[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,A=new y(o[1],x,i.sparse.count*p),w=new l(o[2],b,i.sparse.count*c);a!==null&&(m=new Ue(m.array.slice(),m.itemSize,m.normalized));for(let E=0,S=A.length;E<S;E++){let _=A[E];if(m.setX(_,w[E*c]),c>=2&&m.setY(_,w[E*c+1]),c>=3&&m.setZ(_,w[E*c+2]),c>=4&&m.setW(_,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Yp[f.magFilter]||Mt,h.minFilter=Yp[f.minFilter]||Ui,h.wrapS=Kp[f.wrapS]||Ln,h.wrapT=Kp[f.wrapT]||Ln,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Yt(v);m.needsUpdate=!0,f(m)}),t.load(_s.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),u.userData.mimeType=o.mimeType||NM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ws,An.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new qo,An.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return it}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let u=i[at.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new me(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Vt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,dt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=lt);let h=r.alphaMode||tu.OPAQUE;if(h===tu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===tu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Nt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Nt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Nt){let u=r.emissiveFactor;a.emissive=new me().setRGB(u[0],u[1],u[2],Vt)}return r.emissiveTexture!==void 0&&o!==Nt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,dt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ss(u,r),t.associations.set(u,{materials:e}),r.extensions&&qs(i,u,r),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return jp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=DM(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=jp(new Ve,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?PM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let v=h[d],m=o[d],p,y=l[d];if(m.mode===jn.TRIANGLES||m.mode===jn.TRIANGLE_STRIP||m.mode===jn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new _c(v,y):new Ce(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===jn.TRIANGLE_STRIP?p.geometry=$h(p.geometry,Bc):m.mode===jn.TRIANGLE_FAN&&(p.geometry=$h(p.geometry,Zo));else if(m.mode===jn.LINES)p=new Sc(v,y);else if(m.mode===jn.LINE_STRIP)p=new Wr(v,y);else if(m.mode===jn.LINE_LOOP)p=new wc(v,y);else if(m.mode===jn.POINTS)p=new Xr(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&IM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ss(p,r),m.extensions&&qs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&qs(i,u[0],r),u[0];let f=new At;r.extensions&&qs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(up.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new fs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ss(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new ve;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new bc(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],v=d.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let y=0,x=f.length;y<x;y++){let b=f[y],A=d[y],w=g[y],E=v[y],S=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let _=n._createAnimationTracks(b,A,w,E,S);if(_)for(let M=0;M<_.length;M++)p.push(_[M])}return new Lc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,UM)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Xo:l.length>1?h=new At:l.length===1?h=l[0]:h=new Dt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ss(h,r),r.extensions&&qs(n,h,r),r.matrix!==void 0){let u=new ve;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new At;n.name&&(r.name=i.createUniqueName(n.name)),Ss(r,n),n.extensions&&qs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof An||f instanceof Yt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];bs[r.path]===bs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(bs[r.path]){case bs.weights:l=zi;break;case bs.rotation:l=di;break;case bs.position:case bs.scale:l=Hi;break;default:n.itemSize===1?l=zi:l=Hi;break}let h=i.interpolation!==void 0?CM[i.interpolation]:ks,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+bs[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Tu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof di?wu:Zc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function FM(s,e,t){let n=e.attributes,i=new Wn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let h=Tu(eo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=Tu(eo[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Wt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function jp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Eu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ut.workingColorSpace!==Vt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Ss(s,e),FM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?LM(s,e.targets,t):s})}function BM(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Cu=Math.PI/180,sa=(s,e,t)=>s<e?e:s>t?t:s,OM=(s,e,t)=>{let n=sa((t-s)/(e-s),0,1);return n*n*(3-2*n)},zM={ds:.5,leadIn:46,startGrade:.1,minGrade:.08,maxGrade:.14,firstLeg:132,maxHeading:1.38,sweepRMin:34,sweepRMax:82,sweepAMin:.28,sweepAMax:.92,bendRMin:15,bendRMax:36,bendAMin:.1,bendAMax:.5,sRMin:18,sRMax:42,sAMin:.22,sAMax:.58,hairpinRMin:9.6,hairpinRMax:14.2,legDeltaMin:24*Cu,legDeltaMax:32*Cu,approachRMin:28,approachRMax:34,cutSlope:.68,fillSlope:.76,slope:.15,tilt:.018},Ru={lead:0,approach:1,leg:2,hairpin:3,sweeper:4,bend:5,s:6},Jc=30,HM=2,ra=5.2,Jp=.18;var vi={lo:0,hi:0},kM={},Qp=ra+24.4,GM=Qp*Qp,Qc=class{constructor(e=19860708,t={}){this.seed=e>>>0,this.opt=Object.assign({},zM,t),this.ds=this.opt.ds,this.rng=BM(this.seed),this._nx=this.rng()*200-100,this._nz=this.rng()*200-100,this.x=[0],this.z=[0],this.y=[0],this.h=[0],this.k=[0],this.g=[this.opt.startGrade],this.kind=[Ru.lead],this.vscore=[0],this.vside=[1],this._vs=1,this._h=0,this._x=0,this._z=0,this._y=0,this._s=0,this._k=0,this._count=0,this._plan=[],this._planH=0,this._deltaCur=28*Cu,this._planned=!1,this._sinceHairpin=0,this._afterHairpin=!1,this._needStraight=!1,this._firstTurn=!0,this._planLog=[],this._target=this.opt.startGrade,this._segFrom=this.opt.startGrade,this._easeT=0,this._easeLen=1,this._segLeft=0,this._curKind=0,this._grid=new Map,this._parts=new Map,this._gridAdd(0),this._planInitial(),this._beginNext(),this.ensure(260)}get length(){return this._s}_pushPiece(e,t,n,i,r){let o=this.opt,a,c;Math.abs(t)<1e-9?(a=Math.sin(i),c=Math.cos(i)):(a=(Math.cos(i)-Math.cos(r))/(t*n),c=(Math.sin(r)-Math.sin(i))/(t*n));let l=sa(o.slope*c-o.tilt*a,.03,.22),h;e==="lead"?h=-.022:e==="approach"?h=-.012:e==="hairpin"?h=(this.rng()-.55)*.03:e==="sweeper"?h=(this.rng()-.5)*.022+.006:e==="bend"||e==="s"?h=(this.rng()-.5)*.028+.007:h=(this.rng()-.5)*.034+.004;let u=sa(l+h,o.minGrade,o.maxGrade),f=this._plannedS||0;this._plan.push({kind:Ru[e],k:t,len:n,grade:u}),this._plannedS=f+n,this._planLog.push({kind:e,s0:f,s1:f+n,h0:i,h1:r,R:Math.abs(t)>1e-9?1/Math.abs(t):0}),this._planH=r}_planInitial(){let e=this.opt,t=this.rng;this._pushPiece("lead",0,e.leadIn,0,0),this._deltaCur=e.legDeltaMin+t()*(e.legDeltaMax-e.legDeltaMin);let n=Math.PI/2-this._deltaCur,i=e.approachRMin+t()*(e.approachRMax-e.approachRMin);this._pushPiece("approach",-1/i,n*i,0,-n),this._pushPiece("leg",0,e.firstLeg,-n,-n),this._planned=!0,this._sinceHairpin=0,this._needStraight=!1}_planNext(){let e=this.opt,t=this.rng,n=e.maxHeading,i=this._planH,r=Math.abs(i),o=n-i,a=n+i,c=i>1e-6?-1:i<-1e-6||t()<.5?1:-1;if(this._needStraight){let T;if(this._afterHairpin)T=26+t()*42,this._afterHairpin=!1;else{let P=t();T=P<.2?5+t()*14:P<.62?24+t()*36:64+t()*48}this._pushPiece("leg",0,T,i,i),this._sinceHairpin+=T}this._needStraight=!0;let l=Math.min(n,Math.PI-.85-r),h=r>=.62&&l>=.85&&(c>0?o:a)>=.62+.85,u=.26*sa(.26+this._sinceHairpin/62,.26,1.75),f=this._firstTurn?h:h&&this._sinceHairpin>165;this._firstTurn=!1;let d=()=>{let T=c,P=.85+t()*Math.min(.3,l-.85),N=r+P,F=e.hairpinRMin+t()*(e.hairpinRMax-e.hairpinRMin),H=i+T*N;this._pushPiece("hairpin",T/F,N*F,i,H),this._sinceHairpin=0,this._afterHairpin=!0};if(f){d();return}let g=h?u:0,v=.25,m=.23,p=.25;Math.max(o,a)<.62&&(v*=.5,m*=1.25,p*=.8);let y=g+v+m+p,x=t()*y;if(x<g){d();return}x-=g;let b=t()<.74?c:-c,A=T=>b>0&&o>=T?1:b<0&&a>=T?-1:-b>0&&o>=T?1:-b<0&&a>=T?-1:0;if(x<v){let T=A(.2);if(!T){this._planNextFallback(i);return}let P=T>0?o:a,N=Math.min(P-.04,e.sweepAMin+t()*(e.sweepAMax-e.sweepAMin));if(N<.16){this._planNextFallback(i);return}let F=sa(N*78+t()*14,e.sweepRMin,e.sweepRMax);this._pushPiece("sweeper",T/F,N*F,i,i+T*N),this._sinceHairpin+=N*F;return}if(x-=v,x<m){let T=A(.07);if(!T){this._planNextFallback(i);return}let P=T>0?o:a,N=t()<.34,F,H;if(N?(F=24+t()*20,H=.07+t()*.1):(F=e.bendRMin+t()*(e.bendRMax-e.bendRMin),H=e.bendAMin+Math.pow(t(),1.3)*(e.bendAMax-e.bendAMin)),H=Math.min(P-.03,H),H<.05){this._planNextFallback(i);return}this._pushPiece("bend",T/F,H*F,i,i+T*H),this._sinceHairpin+=H*F;return}let w=A(.2);if(!w){this._planNextFallback(i);return}let E=w>0?o:a,S=Math.min(E-.05,e.sAMin+t()*(e.sAMax-e.sAMin));if(S<.14){this._planNextFallback(i);return}let _=e.sRMin+t()*(e.sRMax-e.sRMin),M=i+w*S;this._pushPiece("s",w/_,S*_,i,M);let R=w>0?n+M:n-M,U=Math.min(R-.04,.24+t()*.36),z=e.sRMin+t()*(e.sRMax-e.sRMin);this._pushPiece("s",-w/z,U*z,M,M-w*U),this._sinceHairpin+=S*_+U*z,t()<.45&&this._pushPiece("leg",0,8+t()*20,M-w*U,M-w*U)}_planNextFallback(e){let t=this.rng,n=18+t()*26;this._pushPiece("leg",0,n,e,e),this._sinceHairpin+=n;let i=this.opt.maxHeading-e,r=this.opt.maxHeading+e,o=i>r?1:-1,a=Math.max(i,r),c=Math.min(a-.04,.3+t()*.34),l=22+t()*16;c>.06&&(this._pushPiece("bend",o/l,c*l,e,e+o*c),this._sinceHairpin+=c*l)}_beginNext(){this._plan.length||this._planNext();let e=this._plan.shift();this._k=e.k,this._segLeft=e.len,this._curKind=e.kind,this._segFrom=this._target,this._target=e.grade,this._easeT=0,this._easeLen=Math.min(14,e.len*.5),e.kind===Ru.lead&&(this.g[0]=this._segFrom)}ensure(e){for(;this._s<e;)this._segLeft<=1e-9&&this._beginNext(),this._advance()}_advance(){let t=this.ds,n=this._target;for(;t>1e-9;){this._segLeft<=1e-9&&this._beginNext();let l=Math.min(t,this._segLeft),h=this._k,u=this._h+h*l*.5;this._x+=Math.sin(u)*l,this._z+=Math.cos(u)*l;let f=this._target;if(this._easeT<this._easeLen){let d=Math.min(1,(this._easeT+l)/this._easeLen);f=this._segFrom+(this._target-this._segFrom)*(d*d*(3-2*d)),this._easeT+=l,d>=1&&(f=this._target)}this._y-=f*l,this._h+=h*l,this._s+=l,this._segLeft-=l,t-=l,n=f}this._count++,this.x.push(this._x),this.z.push(this._z),this.y.push(this._y),this.h.push(this._h),this.k.push(this._k),this.g.push(n),this.kind.push(this._curKind);let i=this._count,r=-Math.cos(this._h),o=Math.sin(this._h),a=this.naturalHeight(this._x+r*9,this._z+o*9)-this.naturalHeight(this._x-r*9,this._z-o*9),c=this.vscore[i-1]+.07*(a-this.vscore[i-1]);c>1.1?this._vs=-1:c<-1.1&&(this._vs=1),this.vscore.push(c),this.vside.push(this._vs),i%HM===0&&this._gridAdd(i)}valleySide(e){this.ensure(e+1);let t=Math.round(e/this.ds);return t<0?t=0:t>=this.vside.length&&(t=this.vside.length-1),this.vside[t]}_gridAdd(e){let t=this._cellKey(Math.floor(this.x[e]/Jc),Math.floor(this.z[e]/Jc)),n=this._grid.get(t);n||(n=[],this._grid.set(t,n)),n.push(e)}_cellKey(e,t){return(e+4096)*16384+(t+4096)}frameAt(e,t={}){let n=this.ds;if(e<0){let c=this.g[0],l=Math.sin(0),h=Math.cos(0);t.x=this.x[0]+l*e,t.z=this.z[0]+h*e,t.y=this.y[0]-c*e,t.h=0,t.k=0,t.grade=c}else{this.ensure(e+n*2);let a=e/n,c=Math.floor(a);c>=this.x.length-1&&(c=this.x.length-2);let l=(e-c*n)/n;t.x=this.x[c]+(this.x[c+1]-this.x[c])*l,t.z=this.z[c]+(this.z[c+1]-this.z[c])*l,t.y=this.y[c]+(this.y[c+1]-this.y[c])*l,t.h=this.h[c]+(this.h[c+1]-this.h[c])*l,t.k=this.k[c]+(this.k[c+1]-this.k[c])*l,t.grade=this.g[c]+(this.g[c+1]-this.g[c])*l}let i=Math.cos(t.h),r=Math.sin(t.h),o=1/Math.hypot(1,t.grade);return t.tx=r*o,t.ty=-t.grade*o,t.tz=i*o,t.rx=-i,t.rz=r,t.yaw=t.h,t}locate(e,t,n=0,i={}){let r=n,o=i.frame||(i.frame={});for(let a=0;a<4;a++){this.frameAt(r,o);let c=e-o.x,l=t-o.z,h=c*Math.sin(o.h)+l*Math.cos(o.h);if(Math.abs(h)<.02)break;if(r+=Math.max(-14,Math.min(14,h)),r<0){r=0;break}}return this.frameAt(r,o),i.s=r,i.d=(e-o.x)*o.rx+(t-o.z)*o.rz,i.x=o.x,i.z=o.z,i.y=o.y,i.h=o.h,i}_vn2(e,t){let n=Math.floor(e),i=Math.floor(t),r=e-n,o=t-i,a=r*r*(3-2*r),c=o*o*(3-2*o),l=(g,v)=>{let m=Math.imul(g,374761393)+Math.imul(v,668265263)+Math.imul(this.seed|1,1442695041);return m=Math.imul(m^m>>>13,1274126177),((m^m>>>16)>>>0)/4294967296},h=l(n,i),u=l(n+1,i),f=l(n,i+1),d=l(n+1,i+1);return h+(u-h)*a+(f-h)*c+(h-u-f+d)*a*c}naturalHeight(e,t){let n=this.opt,i=e+this._nx,r=t+this._nz,o=-n.slope*t+n.tilt*e;return o+=(this._vn2(i*.011+11.3,r*.011+4.7)-.5)*13,o+=(this._vn2(i*.031+3.3,r*.031+8.1)-.5)*4.2,o+=(this._vn2(i*.09+1.7,r*.09+2.2)-.5)*.85,o}_locateAt(e,t,n,i){let r=this.h[e],o=Math.sin(r),a=Math.cos(r),c=t-this.x[e],l=n-this.z[e],h=c*o+l*a;return i.s=e*this.ds,i.x=this.x[e],i.z=this.z[e],i.y=this.y[e]-this.g[e]*h,i.h=r,i.k=this.k[e],i.d=c*-a+l*o,i.dist=Math.sqrt(c*c+l*l),i}_boundsAt(e,t,n,i,r,o,a){let c=t-this.x[e],l=n-this.z[e],h=Math.sqrt(c*c+l*l),u=this.y[e]-this.g[e]*(c*r+l*o)-Jp;if(h<=ra){a.lo=u,a.hi=u;return}let f=h-ra,d=this.opt,g=d.cutSlope*(f-1.15+(f<6?1.15*Math.exp(-f/1.15):0)),v=d.fillSlope*(f-1.25+(f<6?1.25*Math.exp(-f/1.25):0)),m=u+g,p=u-v,y=m<i?m:i,x=p>i?p:i,b=OM(12.4,24.4,f);a.hi=y+(i-y)*b,a.lo=x+(i-x)*b}terrainAt(e,t,n={}){let i=this.naturalHeight(e,t);n.hn=i;let r=Math.floor(e/Jc),o=Math.floor(t/Jc),a=-1,c=1e18;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){let b=this._grid.get(this._cellKey(r+x,o+y));if(b)for(let A=0;A<b.length;A++){let w=b[A],E=this.x[w]-e,S=this.z[w]-t,_=E*E+S*S;_<c&&(c=_,a=w)}}if(a<0)return n.y=i,n.near=!1,n.s=-1,n.d=1e6,n.dist=1e6,n.roadY=i,n.dy=0,n.k=0,n.h=0,n.legs=0,n.seam=0,n;let l=this._locateAt(a,e,t,kM),h=Math.sin(this.h[a]),u=Math.cos(this.h[a]),f=l.y-Jp,d=-1e9,g=1e9,v=0;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){let b=this._grid.get(this._cellKey(r+x,o+y));if(b)for(let A=0;A<b.length;A++){let w=b[A],E=this.x[w]-e,S=this.z[w]-t,_=E*E+S*S;if(_>GM)continue;Math.sqrt(_)<=ra?(f>d&&(d=f),f<g&&(g=f)):(this._boundsAt(w,e,t,i,h,u,vi),vi.lo>d&&(d=vi.lo),vi.hi<g&&(g=vi.hi)),v++}}n.near=!0,n.s=l.s,n.d=l.d,n.dist=l.dist,n.roadY=l.y,n.dy=i-l.y,n.k=l.k,n.h=l.h;let m=g<i?g:d>i?d:i;this._boundsAt(a,e,t,i,h,u,vi);let p=l.dist<=ra?f:vi.hi<i?vi.hi:vi.lo>i?vi.lo:i;return n.seam=Math.abs(m-p)>.05?1:0,n.legs=v,n.y=m,n}};var si={pine:{id:"pine",idx:0,num:"01",name:"RAINY PINES",fog:8885914,fogDensity:.0058,exposure:.8,sky:{top:3359309,mid:6583421,horizon:10464686,clear:0,glow:1,glowTint:[.95,.88,.76],sunDir:[-.42,.52,.74]},hemi:{sky:13031648,ground:2897447,intensity:1.22},sun:{color:15134448,intensity:.58,offset:[-17,52,15]},rim:{color:9678268,intensity:.3},rain:1,wet:1,refl:1,petals:0,petalFloor:0,sakura:0,fuji:!1,mist:14673380,mistScale:1,floor:6453114,ridgeTint:[1,1,1],ridgeScale:1,terrainTint:[.64,.72,.62],bright:0,bloom:1,grade:{sat:1.1,shadow:[.9,.985,1.075],high:[1.045,1.012,.955],lift:[.004,.008,.01],contrast:1.045,vig:.76}},sakura:{id:"sakura",idx:1,num:"02",name:"CHERRY BLOSSOM",fog:11773099,fogDensity:.0051,exposure:.85,sky:{top:4674415,mid:9079204,horizon:14994384,clear:.22,glow:.82,glowTint:[1,.86,.8],sunDir:[-.3,.46,.83]},hemi:{sky:14932196,ground:3813432,intensity:1.3},sun:{color:16770274,intensity:.78,offset:[-20,48,18]},rim:{color:13216710,intensity:.34},rain:.3,wet:.86,refl:.92,petals:1,petalFloor:1,sakura:1,fuji:!1,mist:15785956,mistScale:.72,floor:9142153,ridgeTint:[1.06,.94,1.02],ridgeScale:.94,terrainTint:[1,.95,.97],bright:.14,bloom:1.25,grade:{sat:1.08,shadow:[.95,.965,1.055],high:[1.06,1,.965],lift:[.008,.007,.01],contrast:1.02,vig:.72}},fuji:{id:"fuji",idx:2,num:"03",name:"FUJI VISTA",fog:10336719,fogDensity:.0029,exposure:.9,sky:{top:1728446,mid:5609693,horizon:13821684,clear:1,glow:.72,glowTint:[1,.95,.84],sunDir:[.34,.52,.78]},hemi:{sky:14084351,ground:4016694,intensity:1.34},sun:{color:16773596,intensity:1.04,offset:[22,58,14]},rim:{color:10471167,intensity:.26},rain:0,wet:.62,refl:.74,petals:.24,petalFloor:.3,sakura:0,fuji:!0,mist:15397624,mistScale:.42,floor:10468048,ridgeTint:[2.15,2.42,2.85],ridgeScale:.78,terrainTint:[1.04,1.03,.94],bright:.42,bloom:.9,grade:{sat:1.12,shadow:[.94,.985,1.07],high:[1.03,1.015,.97],lift:[.006,.01,.014],contrast:1.035,vig:.66}}},Pu=["pine","sakura","fuji"];function Lu(s,e=!0){let t=s.geometry,n=t.attributes.position,i=t.attributes.normal,r=t.attributes.uv;if(!n)return null;let o;e&&e.isMatrix4?o=e:e?(s.updateWorldMatrix(!0,!1),o=s.matrixWorld):o=new ve;let a=e===!0||e&&e.isMatrix4,c=new Float32Array(n.count*3),l=new Float32Array(n.count*3),h=new L,u=new Je().getNormalMatrix(o);for(let d=0;d<n.count;d++)h.fromBufferAttribute(n,d),a&&h.applyMatrix4(o),c[d*3]=h.x,c[d*3+1]=h.y,c[d*3+2]=h.z,i?(h.fromBufferAttribute(i,d),a&&h.applyMatrix3(u),h.normalize(),l[d*3]=h.x,l[d*3+1]=h.y,l[d*3+2]=h.z):l[d*3+1]=1;let f=new Ve;if(f.setAttribute("position",new Ue(c,3)),f.setAttribute("normal",new Ue(l,3)),r){let d=new Float32Array(n.count*2);for(let g=0;g<n.count;g++)d[g*2]=r.getX(g),d[g*2+1]=r.getY(g);f.setAttribute("uv",new Ue(d,2))}if(t.index){let d=t.index.array;f.setIndex(new Ue(d.slice(),1))}else{let d=n.count>65535?new Uint32Array(n.count):new Uint16Array(n.count);for(let g=0;g<n.count;g++)d[g]=g;f.setIndex(new Ue(d,1))}return f.index.array.length>65535&&!(f.index.array instanceof Uint32Array)&&f.setIndex(new Ue(new Uint32Array(f.index.array),1)),f}function VM(s){if(s.index)return s;let e=s.attributes.position.count,t=e>65535?new Uint32Array(e):new Uint16Array(e);for(let n=0;n<e;n++)t[n]=n;return s.setIndex(new Ue(t,1)),s}function Ys(s){if(!s.length)return null;let e=s.map(n=>VM(n));for(let n of e){let i=n.index.array;i instanceof Uint32Array||n.setIndex(new Ue(new Uint32Array(i),1))}let t=Xp(e,!1);return t&&t.index&&!(t.index.array instanceof Uint32Array)&&t.attributes.position.count>65535&&t.setIndex(new Ue(new Uint32Array(t.index.array),1)),t}function Iu(s){s.computeBoundingBox();let e=s.boundingBox,t=new L;e.getSize(t);let n=new L;e.getCenter(n);let i=1/Math.max(t.x,t.y,t.z,1e-6),r=new ve().makeScale(i,i,i).multiply(new ve().makeTranslation(-n.x,-e.min.y,-n.z));return s.applyMatrix4(r),{sx:t.x*i,sy:t.y*i,sz:t.z*i}}function Du(s,{dropNames:e=null}={}){s.updateMatrixWorld(!0);let t=new Map,n=[];s.traverse(r=>{if(!r.isMesh||e&&e(r))return;let o=Lu(r,!0);if(!o)return;n.push({name:r.name,geo:o,mat:r.material});let a=r.material.uuid;t.has(a)||t.set(a,{mat:r.material,list:[]}),t.get(a).list.push(o)});let i=[];for(let{mat:r,list:o}of t.values()){let a=o.length===1?o[0]:Ys(o);a&&i.push({geo:a,mat:r})}return{merged:i,meshes:n}}function hn(s){let e=(s|0)>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Gi(s,e){let t=Math.imul(s|0,374761393)^Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}function ri(s,e,t){let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)}function zn(s,e,t){return s+(e-s)*t}function ze(s,e,t){return Math.min(t,Math.max(e,s))}var el={u0:.298,u1:.648,vBot:.192,vTop:.603},Nu={u0:.612,u1:.966,vBot:.192,vTop:.603},$p={u0:.528,u1:.594,vBot:.754,vTop:.918};function oa(s,e,t,n,i,r,o,a,c,l){let h=s.length/3,u=new L;for(let f=0;f<4;f++)u.copy(r[f]).applyMatrix4(o),s.push(u.x,u.y,u.z),e.push(a.x,a.y,a.z),n.push(l);t.push(c.u0,c.vBot,c.u1,c.vBot,c.u1,c.vTop,c.u0,c.vTop),i.push(h,h+1,h+2,h,h+2,h+3)}function em(s=7){let e=hn(s),t=[],n=[],i=[],r=[],o=[],a=[],c=[],l=[],h=[],u=new ve,f=new ve,d=new ve,g=new ve,v=new ve,m=[new L,new L,new L,new L],p=new L;function y(M,R,U,z,T,P,N){let F=U*1.22;m[0].set(0,-F*.5,0),m[1].set(0,F*.5,0),m[2].set(U,F*.5,0),m[3].set(U,-F*.5,0),u.makeTranslation(0,M,0),f.makeRotationY(R),d.makeRotationZ(-z),g.makeRotationX(T),v.copy(u).multiply(f).multiply(d).multiply(g),p.set(.16,.86,.28).applyMatrix4(g),p.applyMatrix4(d),p.applyMatrix4(f).normalize(),oa(t,n,i,r,o,m,v,p,P,N)}let x=11;for(let M=0;M<x;M++){let R=M/(x-1),U=.06+.92*Math.pow(R,.97),z=.2*Math.pow(1-R*.93,.82)*(.88+.12*(1-R)),T=M<2?7:M<6?6:M<9?5:4,P=M*1.17+e()*.7;for(let N=0;N<T;N++){let F=P+N/T*Math.PI*2+(e()-.5)*.36,H=z*(.94+.32*e()),O=.1+.18*e()+.25*R+(M===0?.1:0),V=.68+.36*e(),K=e()<.5?el:Nu,W=.52+.42*Math.min(1,R*1.55)+(e()-.5)*.16;y(U+(e()-.5)*.022,F,H,O,V,K,W),y(U+(e()-.5)*.022,F+.11,H*(.86+.18*e()),O+.09,-V,K,W*.9)}}for(let M=0;M<2;M++){let R=M*Math.PI*.5+.3;m[0].set(0,0,-.06),m[1].set(0,0,.06),m[2].set(.005,.26,.052),m[3].set(.005,.26,-.052),u.makeTranslation(0,.755,0),f.makeRotationY(R),v.copy(u).multiply(f),p.set(0,.72,.69).applyMatrix4(f).normalize(),oa(t,n,i,r,o,m,v,p,$p,1.05)}let b=7,A=6,w=[.046,.032,.023,.016,.011,.006,.0035],E=[0,.14,.34,.55,.74,.9,1];for(let M=0;M<=A;M++){let R=E[M],U=w[M],z=Math.sin(R*2.1)*.008,T=Math.cos(R*1.7)*.006;for(let P=0;P<=b;P++){let N=P/b*Math.PI*2,F=Math.cos(N),H=Math.sin(N);a.push(F*U+z,R,H*U+T),c.push(F,.15,H),l.push(P/b*2,R*3.2)}}for(let M=0;M<A;M++)for(let R=0;R<b;R++){let U=M*(b+1)+R,z=U+b+1;h.push(U,z,U+1,U+1,z,z+1)}let S=new Ve;S.setAttribute("position",new ye(t,3)),S.setAttribute("normal",new ye(n,3)),S.setAttribute("uv",new ye(i,2)),S.setAttribute("aShade",new ye(r,1)),S.setIndex(o),S.computeBoundingSphere();let _=new Ve;return _.setAttribute("position",new ye(a,3)),_.setAttribute("normal",new ye(c,3)),_.setAttribute("uv",new ye(l,2)),_.setIndex(h),_.normalizeNormals(),_.computeBoundingSphere(),{foliage:S,trunk:_}}function tm(s=9){let e=hn(s),t=[],n=[],i=[],r=[],o=[],a=new ve,c=new ve,l=new ve,h=new ve,u=new ve,f=[new L,new L,new L,new L],d=new L;function g(p,y,x,b,A,w,E){let S=x*1.42;f[0].set(0,-S*.5,0),f[1].set(0,S*.5,0),f[2].set(x,S*.5,0),f[3].set(x,-S*.5,0),a.makeTranslation(0,p,0),c.makeRotationY(y),l.makeRotationZ(-b),h.makeRotationX(A),u.copy(a).multiply(c).multiply(l).multiply(h),d.set(.16,.86,.28).applyMatrix4(h),d.applyMatrix4(l),d.applyMatrix4(c).normalize(),oa(t,n,i,r,o,f,u,d,w,E)}let v=7;for(let p=0;p<v;p++){let y=p/(v-1),x=.065+.905*Math.pow(y,.97),b=.232*Math.pow(1-y*.93,.82)*(.9+.12*(1-y)),A=p<3?4:3,w=p*1.37+e()*.7;for(let E=0;E<A;E++){let S=w+E/A*Math.PI*2+(e()-.5)*.4,_=b*(.98+.3*e()),M=.1+.16*e()+.25*y+(p===0?.1:0),R=.66+.34*e(),U=e()<.5?el:Nu,z=.5+.44*Math.min(1,y*1.55)+(e()-.5)*.16;g(x+(e()-.5)*.02,S,_,M,R,U,z)}}for(let p=0;p<2;p++){let y=p*Math.PI*.5+.3;f[0].set(0,0,-.07),f[1].set(0,0,.07),f[2].set(.005,.27,.06),f[3].set(.005,.27,-.06),a.makeTranslation(0,.755,0),c.makeRotationY(y),u.copy(a).multiply(c),d.set(0,.72,.69).applyMatrix4(c).normalize(),oa(t,n,i,r,o,f,u,d,$p,1.05)}let m=new Ve;return m.setAttribute("position",new ye(t,3)),m.setAttribute("normal",new ye(n,3)),m.setAttribute("uv",new ye(i,2)),m.setAttribute("aShade",new ye(r,1)),m.setIndex(o),m.computeBoundingSphere(),{foliage:m}}function nm(s=11){let e=hn(s),t=[],n=[],i=[],r=[],o=[],a=6,c=6;for(let h=0;h<c;h++){let u=h/(c-1),f=.06+.86*u,d=f+.235,g=.205*Math.pow(1-.9*u,.92)*(.9+.16*(1-u)),v=g*.22,m=t.length/3,p=.42+.34*u,y=.68+.32*u;for(let b=0;b<=a;b++){let A=(h*.52+b/a)*Math.PI*2,w=Math.cos(A),E=Math.sin(A),S=g*(.86+.24*e()),_=.02+.04*e();t.push(w*S,f-_,E*S),n.push(w*.85,.5,E*.85),i.push(b/a*1.6+h*.37,.25+u*.55),r.push(p*.86,p*.98,p*.82),t.push(w*v,d-_*.3,E*v),n.push(w*.55,.85,E*.55),i.push(b/a*1.1+h*.37,.5+u*.5),r.push(y,y*1.04,y*.88)}for(let b=0;b<a;b++){let A=m+b*2,w=A+1,E=A+2,S=A+3;o.push(A,E,w,w,E,S)}let x=t.length/3;t.push(0,d+(h===c-1?.045:0),0),n.push(0,1,0),i.push(.5,.9+u*.3),r.push(y,y*1.04,y*.88);for(let b=0;b<a;b++)o.push(m+b*2+1,m+(b+1)*2+1,x)}let l=new Ve;return l.setAttribute("position",new ye(t,3)),l.setAttribute("normal",new ye(n,3)),l.setAttribute("uv",new ye(i,2)),l.setAttribute("color",new ye(r,3)),l.setIndex(o),l.normalizeNormals(),l.computeBoundingSphere(),l}var $c=[{vBot:.505,vTop:.995},{vBot:.005,vTop:.495}];function WM(s,e,t,n,i,r,o,a,c,l,h,u){let f=s.length/3,d=new L,g=[0,.5,1];for(let v=0;v<3;v++){let m=g[v],p=a*r*Math.sin(Math.PI*m*.85);for(let y=0;y<2;y++){let x=y===0?-o*.24:o*.76;d.set(m*r,x+p,0).applyMatrix4(c),s.push(d.x,d.y,d.z),e.push(l.x,l.y,l.z),n.push(u)}}t.push(0,h.vBot,0,h.vTop,.5,h.vBot,.5,h.vTop,1,h.vBot,1,h.vTop);for(let v=0;v<2;v++){let m=f+v*2,p=m+1,y=m+2,x=m+3;i.push(m,y,p,p,y,x)}}function im(s,e,t,n,i,r,o,a,c){let l=new ve,h=new ve,u=new ve,f=new ve,d=new ve,g=new L,v=(p,y,x,b,A,w,E)=>{l.makeTranslation(0,p,0),h.makeRotationY(y),u.makeRotationZ(-b),f.makeRotationX(A),d.copy(l).multiply(h).multiply(u).multiply(f),g.set(.12,.8,.38).applyMatrix4(f),g.applyMatrix4(u),g.applyMatrix4(h).normalize();let S=x*(.86+.24*s());WM(e,t,n,i,r,x,S,.2+c*.18,d,g,w,E)};for(let p=0;p<o;p++){let y=p/(o-1),x=.4+.44*Math.pow(y,.92)+(s()-.5)*.035,b=a*(.34+.66*(1-y))*(.86+.22*(1-y)),A=p*2.39996+s()*.5,w=b*(.84+.34*s()),E=.02+.2*s()+.12*(y-.42),S=(s()<.5?-1:1)*(.42+.46*s()),_=p%3===0?$c[1]:$c[0],M=.52+.46*y+(s()-.5)*.16;v(x,A,w,E,S,_,M)}let m=Math.max(3,Math.round(o*.22));for(let p=0;p<m;p++){let y=p*2.1+.4+s()*.5,x=a*(.34+.16*s());v(.8+.09*s(),y,x,-.52-.2*s(),(s()-.5)*.5,p%2?$c[1]:$c[0],1.02+.12*s())}}function sm(s,e,t,n,i,r,o,a,c){let l=i.length-1;for(let h=0;h<=l;h++){let u=i[h],f=r[h],d=Math.sin(u*3.3)*a,g=Math.cos(u*2.4)*c;for(let v=0;v<=o;v++){let m=v/o*Math.PI*2,p=Math.cos(m),y=Math.sin(m),x=h===0?1+.22*Math.sin(m*5+.7):1;s.push(p*f*x+d,u,y*f*x+g),e.push(p,.12,y),t.push(v/o*2.2,u*3.8)}}for(let h=0;h<l;h++)for(let u=0;u<o;u++){let f=h*(o+1)+u,d=f+o+1;n.push(f,d,f+1,f+1,d,d+1)}}function rm(s=21){let e=hn(s),t=[],n=[],i=[],r=[],o=[],a=[],c=[],l=[],h=[];im(e,t,n,i,r,o,20,.43,0),sm(a,c,l,h,[0,.09,.2,.31,.42,.52,.6],[.074,.06,.051,.044,.037,.031,.024],8,.032,.02);let u=new Ve;u.setAttribute("position",new ye(t,3)),u.setAttribute("normal",new ye(n,3)),u.setAttribute("uv",new ye(i,2)),u.setAttribute("aShade",new ye(r,1)),u.setIndex(o),u.computeBoundingSphere();let f=new Ve;return f.setAttribute("position",new ye(a,3)),f.setAttribute("normal",new ye(c,3)),f.setAttribute("uv",new ye(l,2)),f.setIndex(h),f.normalizeNormals(),f.computeBoundingSphere(),{foliage:u,trunk:f}}function om(s=23){let e=hn(s),t=[],n=[],i=[],r=[],o=[],a=[],c=[],l=[],h=[];im(e,t,n,i,r,o,11,.46,1),sm(a,c,l,h,[0,.2,.42,.56],[.07,.05,.038,.028],5,.03,.02);let u=new Ve;u.setAttribute("position",new ye(t,3)),u.setAttribute("normal",new ye(n,3)),u.setAttribute("uv",new ye(i,2)),u.setAttribute("aShade",new ye(r,1)),u.setIndex(o),u.computeBoundingSphere();let f=new Ve;return f.setAttribute("position",new ye(a,3)),f.setAttribute("normal",new ye(c,3)),f.setAttribute("uv",new ye(l,2)),f.setIndex(h),f.normalizeNormals(),f.computeBoundingSphere(),{foliage:u,trunk:f}}function am(s=27){let e=hn(s),t=[],n=[],i=[],r=[],o=[],a=10,c=5;for(let h=0;h<c;h++){let u=h/(c-1),f=.43+.5*u,d=.5*Math.pow(1-.82*u,.62),g=f-.055,v=f+.085,m=t.length/3;for(let y=0;y<=a;y++){let x=(h*.57+y/a)*Math.PI*2,b=Math.cos(x),A=Math.sin(x),w=d*(.82+.3*e()),E=w*.72;t.push(b*w,g-.025*e(),A*w),n.push(b*.86,-.32,A*.86),i.push(y/a*1.4+h*.31,.2+u*.5);let S=.56+.34*u+(e()-.5)*.14;r.push(.62*S,.42*S,.5*S),t.push(b*E,v+.022*e(),A*E),n.push(b*.46,.88,A*.46),i.push(y/a*1+h*.31,.5+u*.5),r.push(.97*S,.82*S,.89*S)}for(let y=0;y<a;y++){let x=m+y*2,b=x+1,A=x+2,w=x+3;o.push(x,A,b,b,A,w)}let p=t.length/3;t.push(0,f+.135,0),n.push(0,1,0),i.push(.5,.8+u*.2),r.push(.92,.74,.82);for(let y=0;y<a;y++)o.push(m+y*2+1,m+(y+1)*2+1,p)}for(let h=0;h<=a;h++){let u=h/a*Math.PI*2,f=Math.cos(u),d=Math.sin(u);t.push(f*.3,.46,d*.3),n.push(f*.2,-1,d*.2),i.push(h/a,.1),r.push(.3,.17,.22)}{let h=t.length/3-(a+1),u=h;t.push(0,.415,0),n.push(0,-1,0),i.push(.5,.1),r.push(.26,.14,.19);for(let f=0;f<a;f++)o.push(u+a+1,h+f+1,h+f)}let l=new Ve;return l.setAttribute("position",new ye(t,3)),l.setAttribute("normal",new ye(n,3)),l.setAttribute("uv",new ye(i,2)),l.setAttribute("color",new ye(r,3)),l.setIndex(o),l.normalizeNormals(),l.computeBoundingSphere(),l}function cm(){let s=[],e=[],t=[],n=[],i=[],r=[new L,new L,new L,new L],o=new ve,a=new ve,c=new ve,l=new L(.1,.92,.35).normalize(),h=[[.2,.55,.95,.16,el],[.2+Math.PI/2,.55,.9,.14,Nu],[-.7,.42,.78,.1,el]];for(let[f,d,g,v,m]of h){r[0].set(-d,0,0),r[1].set(d,0,0),r[2].set(d*.9,g,.05),r[3].set(-d*.9,g,.05),c.makeTranslation(0,0,0),a.makeRotationY(f),o.copy(c).multiply(a);let p=new ve().makeRotationZ(v*(f>.5?-1:1));o.multiply(p),oa(s,e,t,n,i,r,o,l,m,.95)}let u=new Ve;return u.setAttribute("position",new ye(s,3)),u.setAttribute("normal",new ye(e,3)),u.setAttribute("uv",new ye(t,2)),u.setAttribute("aShade",new ye(n,1)),u.setIndex(i),u.computeBoundingSphere(),u}var ai=4.3,kt=4.5,tt=32,aa=8*tt;var io=48,yi=64,oi=2,to=54,In=128,mn=8,no=384,js=(s,e)=>(s+4096)*16384+(e+4096),gm=s=>Math.floor(s/16384)-4096,xm=s=>s%16384-4096,XM=(s,e)=>-js(s,e)-1,lm=s=>gm(-(s+1)),hm=s=>xm(-(s+1)),um=(s,e,t)=>{let n=0;for(let i=0;i<4;i++){let r=s*2+(i&1),o=e*2+(i>>1);t.has(js(r,o))&&(n|=1<<i)}return n};function fm(s,e,t,n,i){let r=n<s?s-n:n>s+t?n-s-t:0,o=i<e?e-i:i>e+t?i-e-t:0;return r*r+o*o}function _i(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,o=i*i*(3-2*i),a=r*r*(3-2*r),c=Gi(t,n),l=Gi(t+1,n),h=Gi(t,n+1),u=Gi(t+1,n+1);return c+(l-c)*o+(h-c)*a+(c-l-h+u)*o*a}async function vm(s){let e=new ws(s),t=i=>new Promise((r,o)=>e.load(i,r,void 0,o)),n={rockSets:[],fern:null,grass:null};for(let[i,r]of[["rock_moss_set_01.glb","set01"],["rock_moss_set_02.glb","set02"],["rock_face_01.glb","face"]]){let o=await t(Kh+i),a=Du(o.scene),c=[],l=null;for(let h of a.meshes){l=h.mat;let u=h.geo;Iu(u),c.push(u)}l&&Hp(l),n.rockSets.push({kind:r,mat:l,variants:c})}for(let[i,r]of[["fern_02.glb","fern"],["grass_medium_01.glb","grass"]]){let o=await t(Kh+i),a=Du(o.scene),c=[],l=null;for(let h of a.meshes){l=h.mat;let u=h.geo;u.computeBoundingBox();let f=new L;u.boundingBox.getSize(f),!(Math.max(f.x,f.y,f.z)<.006)&&(Iu(u),c.push(u))}l&&(l.side=lt,l.envMapIntensity=.55,l.color.multiplyScalar(.8),l.map&&(l.map.anisotropy=8)),n[r]={mat:l,variants:c}}return n}function Uu(s,e,t,n,i,r,o=192){let a=[],c=[],l=[],h=new me(n),u=new me(i),f=[0,.36,.72,1];for(let p=0;p<=o;p++){let y=p%o,x=y/o*Math.PI*2,b=.52+.3*Math.sin(x*2+r*1.3)+.22*Math.sin(x*5+r*.71)+.34*(_i(Math.cos(x)*2.6+r*3.1+10,Math.sin(x)*2.6+r*1.7+5)-.5)+.1*(_i(x*9+r,r*2.3)-.5);b=ze(b,.14,1.34);let A=(_i(y*1.37+r*7,3.7)-.5)*.045+(_i(y*3.9+r*2,8.3)-.5)*.055,w=e+t*b+A*s*.15,E=Math.sin(x)*s,S=Math.cos(x)*s;for(let _=0;_<f.length;_++){let M=f[_],R=_===0?-170:w*M;a.push(E,R,S);let U;_===0?U=h.clone().lerp(u,.12):_===1?U=h.clone().lerp(u,.52):_===2?U=u.clone():U=u.clone().lerp(h,.3);let z=.88+.22*_i(y*2.3+r,M*9+1);U.multiplyScalar(z),c.push(U.r,U.g,U.b)}}let d=f.length;for(let p=0;p<o;p++)for(let y=0;y<d-1;y++){let x=p*d+y,b=x+1,A=x+d,w=A+1;l.push(x,b,A,b,w,A)}let g=new Ve;g.setAttribute("position",new ye(a,3)),g.setAttribute("color",new ye(c,3)),g.setIndex(l);let v=new Nt({vertexColors:!0,fog:!1,side:lt,depthWrite:!0}),m=new Ce(g,v);return m.frustumCulled=!1,m.renderOrder=-4,m}function qM(s){return new ht({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,side:lt,uniforms:{uMap:{value:s},uHaze:{value:new me(13821684)}},vertexShader:`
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
    `})}var dm=new ni(1,1,1),YM=[0,1,2].map(s=>{let e=hn(9001+s*77),t=new Tc(1,0),n=t.attributes.position,i=new Map;for(let r=0;r<n.count;r++){let o=`${n.getX(r).toFixed(2)},${n.getY(r).toFixed(2)},${n.getZ(r).toFixed(2)}`,a=i.get(o);a||(a=[.78+e()*.42,.62+e()*.42,.78+e()*.42],i.set(o,a)),n.setXYZ(r,n.getX(r)*a[0],n.getY(r)*a[1],n.getZ(r)*a[2])}return t.computeVertexNormals(),t}),pm=new Oi(.5,.5,1,7,1,!1),KM=new Oi(.36,.5,1,6,1,!1),jM=new Oi(.44,.5,1,7,1,!1),mm=new Oi(.5,.5,1,16,1,!1),Ks=34;function ZM(s,e,t){let n=t*Ks+11+(Gi(e&65535,t*7+3)-.5)*5,i=s.frameAt(n,{}),r=-s.valleySide(n)||1,o=r*(6.35+Gi(e&65535,t*13+1)*.9),a=i.x+i.rx*o,c=i.z+i.rz*o,l=s.terrainAt(a,c,{});return l.near&&l.dist<6||Math.abs(l.y-i.y)>4.2?null:{s:n,x:a,z:c,y:l.y,f:i,side:r,h:8.1+Gi(e&65535,t*5+9)*1.2}}var JM=new L;function tl(s,e,t,n,i,r){let o=e.attributes.position,a=e.attributes.normal,c=new Je().getNormalMatrix(t),l=s.pos.length/3,h=new L;for(let u=0;u<o.count;u++)h.fromBufferAttribute(o,u).applyMatrix4(t),s.pos.push(h.x,h.y,h.z),h.fromBufferAttribute(a,u).applyMatrix3(c).normalize(),s.nor.push(h.x,h.y,h.z),s.col.push(n,i,r);if(e.index){let u=e.index.array;for(let f=0;f<u.length;f++)s.idx.push(l+u[f])}else for(let u=0;u<o.count;u++)s.idx.push(l+u)}var Hn=[{u0:0,u1:.5,v0:.75,v1:1},{u0:.5,u1:1,v0:.75,v1:1},{u0:.5,u1:1,v0:.5,v1:.75},{u0:0,u1:.5,v0:.25,v1:.5},{u0:.5,u1:1,v0:.25,v1:.5},{u0:.5,u1:1,v0:0,v1:.25}];function QM(s,e,t,n,i,r,o,a,c){let l=s.length/3,h=new L,u=[[-r*.5,0,0],[r*.5,0,0],[r*.5,o,0],[-r*.5,o,0]];for(let f=0;f<4;f++)h.set(u[f][0]+(f>=2?r*.06:0),u[f][1],u[f][2]).applyMatrix4(i),s.push(h.x,h.y,h.z),e.push(c.x,c.y,c.z);t.push(a.u0,a.v0,a.u1,a.v0,a.u1,a.v1,a.u0,a.v1),n.push(l,l+1,l+2,l,l+2,l+3)}function $M(s,e){return s.y+.012-Math.abs(e)*.006+(1-Math.min(1,Math.abs(e)/ai))*.035}function ym(s,e){let t=new mi(s).load(xi+"fuji.webp");t.colorSpace=dt,t.wrapS=t.wrapT=fn,t.anisotropy=4;let n={roadMat:Rp(s),terrainMat:Cp(s),gravelMat:Pp(),metalMat:Lp(s),foliageMat:Ip(s),barkMat:Dp(s),farMat:Op(s),blossomMat:Np(s),sakuraBarkMat:Up(s),farBlossomMat:Fp(),tuftMat:Bp(s),propsMat:zp(),fujiTex:t,near:em(7),mid:tm(9),far:nm(11),shrub:cm(),sakuraNear:rm(21),sakuraMid:om(23),sakuraFar:am(27)};return n.metalDS=n.metalMat.clone(),n.metalDS.side=lt,n.metalDS.envMap=n.metalMat.envMap,n.reflMat=new it({color:14278112,roughness:.35,metalness:.2,emissive:2237478}),n.near.foliage.userData.owned=!1,n.near.trunk.userData.owned=!1,n.mid.foliage.userData.owned=!1,n.far.userData.owned=!1,n.shrub.userData.owned=!1,n.sakuraNear.foliage.userData.owned=!1,n.sakuraNear.trunk.userData.owned=!1,n.sakuraMid.foliage.userData.owned=!1,n.sakuraMid.trunk.userData.owned=!1,n.sakuraFar.userData.owned=!1,n._baseGravel=n.gravelMat.color.clone(),n._baseFoliage=n.foliageMat.color.clone(),n._baseFar=n.farMat.color.clone(),n._baseBark=n.barkMat.color.clone(),n._baseBlossom=n.blossomMat.color.clone(),n}var nl=class{constructor(e,t,n){this.scene=e,this.kit=t,this.assets=n,this.mode="pine",this.group=new At,this.group.name="world",e.add(this.group),this.chunks=new Map,this.queue=[],this.roadMeshes=new Set,this._reflectionRoadVisibility=null,this.seed=0,this.road=null,this._rf={},this._rf2={},this._m=new ve,this._q=new Tn,this._v=new L,this._s=new L,this._e=new Gs,this.lodNearS=50,this.quality={treeChance:1,fernChance:1},this.buildCount=0,this.buildMs=0,this._tileMs=0,this._initTerrain(),this.ridges=new At,this.ridges.name="ridges",e.add(this.ridges);let i=Uu(520,44,58,7440010,2900291,3,224),r=Uu(820,88,98,8492439,4018773,7,192),o=Uu(1160,152,150,9676198,5663342,13,160);this.ridgeMats=[i.material,r.material,o.material],this.ridges.add(i,r,o);let a=new Ce(new Ec(1500,40),new Nt({color:6453114,fog:!1,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=-150,a.renderOrder=-5,this.ridges.add(a),this.floor=a,this.fuji=new Ce(new jt(1780,800),qM(t.fujiTex)),this.fuji.position.set(180,262,1230),this.fuji.frustumCulled=!1,this.fuji.renderOrder=-6,this.fuji.visible=!1,this.fuji.name="fujiVista",this.ridges.add(this.fuji),this._applyBackdrop("pine")}updateBackdrop(e){this.ridges&&this.ridges.position.set(e.position.x,e.position.y-12,e.position.z)}_applyBackdrop(e){let t=si[e]||si.pine,n=this.kit,i=t.ridgeTint||[1,1,1];for(let c of this.ridgeMats)c.color.setRGB(i[0],i[1],i[2]);this.ridges.scale.set(1,t.ridgeScale??1,1),this.floor.material.color.set(t.floor??6453114),this.fuji&&(this.fuji.visible=!!t.fuji,this.fuji.material.uniforms.uHaze.value.set(t.fog));let r=t.terrainTint||[1,1,1],o=t.bright||0;n.gravelMat.color.copy(n._baseGravel).multiply(new me(r[0],r[1],r[2])).multiplyScalar(1+.42*o);let a=1+.2*o;n.foliageMat.color.copy(n._baseFoliage).multiplyScalar(a),n.farMat.color.copy(n._baseFar).multiplyScalar(a),n.barkMat.color.copy(n._baseBark).multiplyScalar(1+.25*o),n.blossomMat.color.copy(n._baseBlossom)}setMode(e,t=io){if(!si[e])return;let n=this.mode!==e;if(this.mode=e,this._applyBackdrop(e),!n||!this.road)return;for(let r of this.chunks.values())this._disposeChunk(r);this.chunks.clear(),this.queue.length=0;let i=Math.floor(t/tt);for(let r=Math.max(0,i-2);r<=i+Math.ceil(aa/tt)+1;r++)this._buildChunk(r);this.updateLOD(t,!0)}setSeed(e,t=io){this.seed=e>>>0,this.road=new Qc(this.seed),this.road.ensure(aa+t+420);for(let o of this.chunks.values())this._disposeChunk(o);this.chunks.clear(),this.queue.length=0,this._clearTerrain(),this._tileMs=0;let n=Math.floor(t/tt),i=Math.max(0,n-2),r=n+Math.ceil(aa/tt)+1;for(let o=i;o<=r;o++)this._buildChunk(o);this._syncTiles(Math.max(0,i*tt-16),(r+1)*tt+16,!1),this._terrainRange=[Math.floor((t-82)/tt),Math.floor((t+aa)/tt)+1],this.updateLOD(t,!0)}update(e,t){if(!this.road)return;let n=!1,i=Math.floor((e+aa)/tt)+1;for(let a=Math.max(0,Math.floor(e/tt));a<=i;a++)!this.chunks.has(a)&&!this.queue.includes(a)&&this.queue.push(a);if(this.queue.length){let a=this.queue.shift();this.chunks.has(a)||(this._buildChunk(a),n=!0)}let r=Math.floor((e-82)/tt);for(let[a,c]of this.chunks)(a<r||a>i+2)&&(this._disposeChunk(c),this.chunks.delete(a),n=!0);let o=this._terrainRange;(n||!o||o[0]!==r||o[1]!==i)&&(this._terrainRange=[r,i],this.road.ensure((i+3)*tt+240),this._syncTiles(Math.max(0,r*tt-16),(i+2)*tt+16,!1));for(let a=0;a<2&&this._pumpTile();a++);this.updateLOD(e,!1)}updateLOD(e){for(let[t,n]of this.chunks){let i=n.c1>e-22&&n.c0<e+52,r=n.c1>e-60&&n.c0<e+136,o=n.c1>e-26&&n.c0<e+38;if(n.lods)for(let a of n.lods){for(let c of a.near)c.im.visible=i,c.cast&&(c.im.castShadow=o);for(let c of a.mid)c.im.visible=!i&&r;for(let c of a.far)c.im.visible=!i&&!r}for(let a of n.nearOnly)a.visible=i;n.nearFlag=i,n.midFlag=r}}_applyAuxLods(e){for(let[,t]of this.chunks){for(let n of t.nearOnly)n.visible=e?!1:!!t.nearFlag;if(t.lods)for(let n of t.lods){for(let i of n.near)i.im.visible=e?!1:!!t.nearFlag;for(let i of n.mid)i.im.visible=(e||!t.nearFlag)&&!!t.midFlag;for(let i of n.far)i.im.visible=(e||!t.nearFlag)&&!t.midFlag}}}_initTerrain(){this.terrainGroup=new At,this.terrainGroup.name="terrainTiles",this.group.add(this.terrainGroup),this.tiles=new Map,this._farQueue=[],this._terrainRange=null}_disposeTile(e){let t=this.tiles.get(e);t&&(this.terrainGroup.remove(t.mesh),t.mesh.geometry.dispose(),this.tiles.delete(e))}_clearTerrain(){for(let e of[...this.tiles.keys()])this._disposeTile(e);this._farQueue.length=0}_snapFor(e,t,n){return{l:!n.has(js(e-1,t)),r:!n.has(js(e+1,t)),b:!n.has(js(e,t-1)),t:!n.has(js(e,t+1))}}_buildNearTile(e,t,n){let i=performance.now(),r=this.road,o={},a=yi/oi,c=a+3,l=e*yi,h=t*yi,u=new Float32Array(c*c),f=new Float32Array(c*c),d=new Float32Array(c*c),g=new Float32Array(c*c);for(let w=0;w<c;w++){let E=h+(w-1)*oi;for(let S=0;S<c;S++){let _=l+(S-1)*oi,M=r.terrainAt(_,E,o),R=w*c+S;if(u[R]=M.y,M.near){g[R]=M.dy>=0?M.dist:-M.dist;let U=M.dist-5.2;U>0&&(M.dy>0?f[R]=(1-ri(.6,4.6,U))*.4:d[R]=ri(.4,2.6,-M.dy)*(1-ri(.8,7.5,U))*.5)}else g[R]=1e3}}if(n.b||n.t){let w=n.b?1:a+1,E=h+(w-1)*oi;for(let S=1;S<=a+1;S++){let _=l+(S-1)*oi,M=Math.floor(_/mn)*mn,R=(_-M)/mn;R>1e-9&&R<1-1e-9&&(u[w*c+S]=r.naturalHeight(M,E)*(1-R)+r.naturalHeight(M+mn,E)*R)}}if(n.l||n.r){let w=n.l?1:a+1,E=l+(w-1)*oi;for(let S=1;S<=a+1;S++){let _=h+(S-1)*oi,M=Math.floor(_/mn)*mn,R=(_-M)/mn;R>1e-9&&R<1-1e-9&&(u[S*c+w]=r.naturalHeight(E,M)*(1-R)+r.naturalHeight(E,M+mn)*R)}}let v=new Float32Array(c*c*3),m=new Float32Array(c*c*2),p=new Float32Array(c*c*3);for(let w=0;w<c;w++){let E=h+(w-1)*oi;for(let S=0;S<c;S++){let _=l+(S-1)*oi,M=w*c+S;v[M*3]=_,v[M*3+1]=u[M],v[M*3+2]=E,m[M*2]=_*.3,m[M*2+1]=E*.3;let R=w>0?w-1:w,U=w<c-1?w+1:w,z=S>0?S-1:S,T=S<c-1?S+1:S,P=(u[w*c+T]-u[w*c+z])/((T-z)*oi),N=(u[U*c+S]-u[R*c+S])/((U-R)*oi),F=Math.hypot(P,N),H=ze((F-.85)/1.2,0,1)*.34+ri(.62,.9,_i(_*.075+31,E*.075+7))*.44,O=w<1?1:w>a+1?a+1:w,V=S<1?1:S>a+1?a+1:S,K=O*c+V;p[M*3]=ze(H+f[K],0,1),p[M*3+1]=d[K],p[M*3+2]=g[K]}}let y=new Uint16Array(a*a*6),x=0;for(let w=1;w<=a;w++)for(let E=1;E<=a;E++){let S=w*c+E,_=S+1,M=S+c,R=M+1;y[x++]=S,y[x++]=M,y[x++]=_,y[x++]=_,y[x++]=M,y[x++]=R}let b=new Ve;b.setAttribute("position",new Ue(v,3)),b.setAttribute("uv",new Ue(m,2)),b.setAttribute("aMix",new Ue(p,3)),b.setIndex(new Ue(y,1)),b.computeVertexNormals(),b.computeBoundingSphere();let A=new Ce(b,this.kit.terrainMat);return A.receiveShadow=!0,A.matrixAutoUpdate=!1,A.name="terrain",this.terrainGroup.add(A),this._tileMs+=performance.now()-i,{kind:"near",tx:e,tz:t,mesh:A,snap:n}}_buildFarTile(e,t,n=0){let i=performance.now(),r=this.road,o=In/mn,a=o+3,c=e*In,l=t*In,h=new Float32Array(a*a);for(let y=0;y<a;y++){let x=l+(y-1)*mn;for(let b=0;b<a;b++)h[y*a+b]=r.naturalHeight(c+(b-1)*mn,x)}let u=new Float32Array(a*a*3),f=new Float32Array(a*a*2),d=new Float32Array(a*a*3);for(let y=0;y<a;y++){let x=l+(y-1)*mn;for(let b=0;b<a;b++){let A=c+(b-1)*mn,w=y*a+b;u[w*3]=A,u[w*3+1]=h[w],u[w*3+2]=x,f[w*2]=A*.3,f[w*2+1]=x*.3;let E=y>0?y-1:y,S=y<a-1?y+1:y,_=b>0?b-1:b,M=b<a-1?b+1:b,R=(h[y*a+M]-h[y*a+_])/((M-_)*mn),U=(h[S*a+b]-h[E*a+b])/((S-E)*mn),z=Math.hypot(R,U),T=ze((z-.8)/1.2,0,1)*.42+ri(.6,.9,_i(A*.075+31,x*.075+7))*.5;d[w*3]=ze(T,0,1),d[w*3+1]=0,d[w*3+2]=1e3}}let g=n?[]:new Uint16Array(o*o*6),v=0;for(let y=1;y<=o;y++)for(let x=1;x<=o;x++){if(n){let S=(x-.5)*mn,M=((y-.5)*mn>=In/2?2:0)+(S>=In/2?1:0);if(n&1<<M)continue}let b=y*a+x,A=b+1,w=b+a,E=w+1;n?g.push(b,w,A,A,w,E):(g[v++]=b,g[v++]=w,g[v++]=A,g[v++]=A,g[v++]=w,g[v++]=E)}let m=new Ve;m.setAttribute("position",new Ue(u,3)),m.setAttribute("uv",new Ue(f,2)),m.setAttribute("aMix",new Ue(d,3)),m.setIndex(new Ue(n?new Uint16Array(g):g,1)),m.computeVertexNormals(),m.computeBoundingSphere();let p=new Ce(m,this.kit.terrainMat);return p.receiveShadow=!0,p.matrixAutoUpdate=!1,p.name="terrainFar",this.terrainGroup.add(p),this._tileMs+=performance.now()-i,{kind:"far",tx:e,tz:t,mesh:p,mask:n}}_syncTiles(e,t,n){let i=this.road,r=new Set,o=new Set,a={};for(let d=e;d<=t+.01;d+=3){i.frameAt(d,a);let g=Math.floor((a.x-no)/In),v=Math.floor((a.x+no)/In),m=Math.floor((a.z-no)/In),p=Math.floor((a.z+no)/In);for(let y=m;y<=p;y++)for(let x=g;x<=v;x++){let b=XM(x,y);o.has(b)||fm(x*In,y*In,In,a.x,a.z)<=no*no&&o.add(b)}g=Math.floor((a.x-to)/yi),v=Math.floor((a.x+to)/yi),m=Math.floor((a.z-to)/yi),p=Math.floor((a.z+to)/yi);for(let y=m;y<=p;y++)for(let x=g;x<=v;x++){let b=js(x,y);r.has(b)||fm(x*yi,y*yi,yi,a.x,a.z)<=to*to&&r.add(b)}}this._nearKeys=r;for(let[d,g]of[...this.tiles])if(g.kind==="near"){if(!r.has(d)){this._disposeTile(d);continue}let v=this._snapFor(g.tx,g.tz,r);(v.l!==g.snap.l||v.r!==g.snap.r||v.b!==g.snap.b||v.t!==g.snap.t)&&this._disposeTile(d)}else(!o.has(d)||g.mask!==um(g.tx,g.tz,r))&&this._disposeTile(d);for(let d of r){if(this.tiles.has(d))continue;let g=gm(d),v=xm(d);this.tiles.set(d,this._buildNearTile(g,v,this._snapFor(g,v,r)))}let c=this._farQueue;c.length=0;let l=(e+t)*.5;i.frameAt(l,a);for(let d of o)this.tiles.has(d)||c.push(d);let h=a.x,u=a.z,f=d=>{let g=(lm(d)+.5)*In-h,v=(hm(d)+.5)*In-u;return g*g+v*v};if(c.sort((d,g)=>f(g)-f(d)),n)for(;this._pumpTile(););}_farMaskNow(e,t){return um(e,t,this._nearKeys||new Set)}_pumpTile(){let e=this._farQueue;for(;e.length;){let t=e.pop();if(this.tiles.has(t))continue;let n=lm(t),i=hm(t);return this.tiles.set(t,this._buildFarTile(n,i,this._farMaskNow(n,i))),!0}return!1}_disposeChunk(e){this.group.remove(e.group),e.group.traverse(t=>{t.name==="road"&&this.roadMeshes.delete(t),t.isInstancedMesh&&t.dispose(),t.isMesh&&t.geometry&&t.geometry.userData&&t.geometry.userData.owned!==!1&&!t.geometry.userData.shared&&t.geometry.dispose()})}setReflectionPass(e){if(this._applyAuxLods(e),e){this._reflectionRoadVisibility||(this._reflectionRoadVisibility=new Map);for(let t of this.roadMeshes)this._reflectionRoadVisibility.has(t)||this._reflectionRoadVisibility.set(t,t.visible),t.visible=!1;this.auxRefl=!0;return}if(this._reflectionRoadVisibility){for(let[t,n]of this._reflectionRoadVisibility)this.roadMeshes.has(t)&&(t.visible=n);this._reflectionRoadVisibility.clear()}this.auxRefl=!1}setProbePass(e){this._applyAuxLods(e)}_addTreeSet(e,t,n){let i=t.length;if(!i)return null;let r=this._m,o=this._q,a=this._e,c=this._v,l=this._s,h=(v,m,p)=>{let y=new ms(v,m,i);return y.castShadow=!!p,y.receiveShadow=!1,y},u=(n.near||[]).map(v=>({im:h(v.geo,v.mat,n.castShadow&&v.cast!==!1),cast:!!(n.castShadow&&v.cast!==!1)})),f=(n.mid||[]).map(v=>({im:h(v.geo,v.mat,!1)})),d=n.far?[{im:h(n.far.geo,n.far.mat,!1)}]:[],g=[...u,...f,...d];for(let v=0;v<i;v++){let m=t[v];o.setFromEuler(a.set(m.tx,m.rot,m.tz,"YXZ")),c.set(m.x,m.y,m.z),l.set(m.h*m.w,m.h,m.h*m.w),r.compose(c,o,l);for(let p of g)p.im.setMatrixAt(v,r)}for(let v of g)v.im.instanceMatrix.needsUpdate=!0,v.im.computeBoundingSphere?.(),v.im.visible=!1,e.add(v.im);return{near:u,mid:f,far:d}}_buildChunk(e){let t=performance.now(),n=t,i=this.timing||(this.timing={}),r=E=>{let S=performance.now();i[E]=(i[E]||0)+(S-n),n=S},o=this.road,a=this.kit,c=e*tt,l=c+tt,h=new At;h.name="chunk"+e;let u=[],f=[],d=hn((this.seed^2654435769)+Math.imul(e+1,2246822507)>>>0);o.ensure(l+240);let g=this.mode,v=g==="sakura",m=g==="fuji",p={},y={x:0,y:0,z:0,dist:0,dy:0,near:!1},x=(E,S)=>{let _=S.x+S.rx*E,M=S.z+S.rz*E,R=o.terrainAt(_,M,p);return y.x=_,y.z=M,y.y=R.y,y.dist=R.near?R.dist:1e9,y.dy=R.dy,y.near=R.near,y},b=E=>-o.valleySide(E),A={},w=(E,S)=>{let M=o.terrainAt(E+.9,S,A).y-o.terrainAt(E-.9,S,A).y,R=o.terrainAt(E,S+.9,A).y-o.terrainAt(E,S-.9,A).y;return Math.hypot(M,R)/(2*.9)};{let S=Math.ceil(tt/1.6),_=[-ai,-ai*.74,-ai*.38,0,ai*.38,ai*.74,ai],M=_.length,R=S+1,U=new Float32Array(R*M*3),z=new Float32Array(R*M*2),T=new Float32Array(R*M*2),P=[],N={};for(let O=0;O<R;O++){let V=c+O/S*tt;o.frameAt(V,N);for(let K=0;K<M;K++){let W=_[K],B=O*M+K;U[B*3]=N.x+N.rx*W,U[B*3+1]=N.y+.012-Math.abs(W)*.006,U[B*3+2]=N.z+N.rz*W,U[B*3+1]+=(1-Math.abs(W)/ai)*.035,z[B*2]=W/4.6+.5,z[B*2+1]=V/4.6,T[B*2]=W,T[B*2+1]=V}}for(let O=0;O<S;O++)for(let V=0;V<M-1;V++){let K=O*M+V,W=K+1,B=K+M,q=B+1;P.push(K,W,B,W,q,B)}let F=new Ve;F.setAttribute("position",new Ue(U,3)),F.setAttribute("uv",new Ue(z,2)),F.setAttribute("aRoad",new Ue(T,2)),F.setIndex(P),F.computeVertexNormals();let H=new Ce(F,a.roadMat);H.receiveShadow=!0,H.name="road",h.add(H),this.roadMeshes.add(H)}r("road");{let S=Math.ceil(tt/1.6),_=S+3,M={};for(let R of[-1,1]){let U=[],z=[],T=[];for(let F=0;F<_;F++){let H=c+(F-1)*1.6;o.frameAt(H,M);let O=(_i(H*.37+R*7.1,3.3)-.5)*.3,V=(_i(H*.23+R*2.9,8.7)-.5)*.5,K=[ai-.02,ai+.15,5.02+O,5.66+V+O*.6],W=[0,.17,.42,.86];for(let B=0;B<4;B++){let q=R*K[B],Z,te,Q;if(B===0)Z=M.x+M.rx*q,Q=M.z+M.rz*q,te=M.y+.012-Math.abs(q)*.006-.002;else if(B===1)Z=M.x+M.rx*q,Q=M.z+M.rz*q,te=M.y-.028+(_i(H*1.1,R*4.4)-.5)*.02;else{let he=x(q,M);Z=he.x,Q=he.z,te=Math.max(he.y+.045,M.y-.15)}U.push(Z,te,Q),z.push(W[B]*1.25,H*.95)}}for(let F=0;F<_-1;F++)for(let H=0;H<3;H++){let O=F*4+H,V=O+1,K=O+4,W=K+1;R>0?T.push(O,K,V,V,K,W):T.push(O,V,K,V,W,K)}let P=new Ve;P.setAttribute("position",new ye(U,3)),P.setAttribute("uv",new ye(z,2)),P.setIndex(T),P.computeVertexNormals();let N=new Ce(P,a.gravelMat);N.receiveShadow=!0,N.name="shoulder",h.add(N)}}r("shoulder");{let S=[[0,0],[.08,.05],[.22,.082],[.36,.058],[.5,.014],[.64,.058],[.78,.082],[.92,.05],[1,0]],_=1,M=4,R=Math.ceil(tt/_),U=-M-2,z=R+M+2,T=z-U+1,P=ie=>ie-U,N=new Array(T),F=new Int8Array(T),H=new Int8Array(T),O=new Int16Array(T),V=new Int16Array(T);for(let ie=0;ie<T;ie++){let ce=c+(U+ie)*_;N[ie]=ce,F[ie]=o.valleySide(ce)>0?1:-1}let K=S.length,W=[],B=[],q=[],Z=[],te=[],Q={},he=(ie,ce,Te)=>{o.frameAt(ce,Q);for(let k=0;k<K;k++){let be=S[k][0],se=S[k][1]*(Te?.5:1),Se=ie*(4.27-se),ue=Te?.045+be*.07:.4+be*.33;W.push(Q.x+Q.rx*Se,Q.y+ue,Q.z+Q.rz*Se),B.push(ce*.4,be*(Te?.22:1))}};for(let ie of[-1,1]){let ce=-1e9;for(let k=0;k<T;k++)F[k]===ie&&(ce=k),O[k]=ce;ce=1e9;for(let k=T-1;k>=0;k--)F[k]===ie&&(ce=k),V[k]=ce;for(let k=0;k<T;k++)H[k]=k-O[k]<=M||V[k]-k<=M?1:0;let Te=0;for(;Te<T;){if(!H[Te]){Te++;continue}let k=Te;for(;k+1<T&&H[k+1];)k++;let be=Math.max(Te,P(-1)),se=Math.min(k,P(R+1));if(se-be>=1){let Se=W.length/3,ue=[],Ge=Te>=P(2),Be=k<=P(R-2);Ge&&ue.push([N[be]-_,!0]);for(let Y=be;Y<=se;Y++)ue.push([N[Y],!1]);Be&&ue.push([N[se]+_,!0]);for(let Y=0;Y<ue.length;Y++)he(ie,ue[Y][0],ue[Y][1]);for(let Y=0;Y<ue.length-1;Y++)for(let oe=0;oe<K-1;oe++){let ne=Se+Y*K+oe,re=ne+1,Ae=ne+K,ge=Ae+1;ie<0?q.push(ne,re,Ae,re,ge,Ae):q.push(ne,Ae,re,re,Ae,ge)}let D=N[be],C=N[se];for(let Y=D+.35;Y<=C-.05;Y+=4)o.frameAt(Y,Q),Z.push(Q.x+Q.rx*ie*(4.27+.075),Q.y+.27,Q.z+Q.rz*ie*(4.27+.075),Q.h);for(let Y=D+1.2;Y<=C-.4;Y+=16)o.frameAt(Y,Q),te.push(Q.x+Q.rx*ie*(4.27-.085),Q.y+.62,Q.z+Q.rz*ie*(4.27-.085),Q.h)}Te=k+1}}if(W.length){let ie=new Ve;ie.setAttribute("position",new ye(W,3)),ie.setAttribute("uv",new ye(B,2)),ie.setIndex(q),ie.computeVertexNormals();let ce=new Ce(ie,a.metalDS);ce.castShadow=!0,ce.receiveShadow=!0,ce.name="guardrail",h.add(ce);let Te=new ni(.085,.86,.15),k=new ms(Te,a.metalMat,Z.length),be=this._m;for(let ue=0;ue<Z.length;ue++){let Ge=Z[ue];this._q.setFromEuler(this._e.set(0,Ge[3],0)),be.compose(this._v.set(Ge[0],Ge[1],Ge[2]),this._q,this._s.set(1,1,1)),k.setMatrixAt(ue,be)}k.instanceMatrix.needsUpdate=!0,k.castShadow=!0,k.receiveShadow=!0,k.computeBoundingSphere?.(),k.name="railPosts",h.add(k);let se=new ni(.06,.09,.03),Se=new ms(se,a.reflMat,te.length);for(let ue=0;ue<te.length;ue++){let Ge=te[ue];this._q.setFromEuler(this._e.set(0,Ge[3],0)),be.compose(this._v.set(Ge[0],Ge[1],Ge[2]),this._q,this._s.set(1,1,1)),Se.setMatrixAt(ue,be)}Se.instanceMatrix.needsUpdate=!0,Se.computeBoundingSphere?.(),h.add(Se)}}r("rail");{let E={pos:[],nor:[],col:[],idx:[]},S={},_=new ve,M=new ve,R=new ve,U=new L,z=new L(0,1,0),T=new L,P=new L,N=new Tn,F=new L(1,1,1),H=W=>(U.set(W.rx,0,W.rz),T.set(-Math.sin(W.h),0,-Math.cos(W.h)),_.makeBasis(U,z,T),_),O=(W,B,q,Z,te,Q,he,ie,ce,Te,k,be,se=dm,Se=0,ue=0)=>{H(W),P.set(B,q,Z),_.setPosition(P),M.compose(new L(te,Q,he),new Tn().setFromEuler(new Gs(ue||0,Se||0,k||0,"YXZ")),new L(ie,ce,Te)),R.multiplyMatrices(_,M),tl(E,se,R,be[0],be[1],be[2])},V=(W,B,q,Z,te,Q,he,ie)=>{let ce=Z-W,Te=te-B,k=Q-q,be=Math.hypot(ce,Te,k);if(be<1e-4)return;U.set(ce/be,Te/be,k/be),T.crossVectors(U,z),T.lengthSq()<1e-8&&T.set(1,0,0),T.normalize();let se=JM.crossVectors(T,U).normalize();_.makeBasis(U,se,T),_.setPosition((W+Z)*.5,(B+te)*.5,(q+Q)*.5),M.makeScale(be,he,he),R.multiplyMatrices(_,M),tl(E,dm,R,ie[0],ie[1],ie[2])},K=-1e9;for(let W=c-3;W<=l+3;W+=1.5){if(o.frameAt(W,S),Math.abs(S.k)<.044||W-K<5.6)continue;K=W;let B=S.k>0,Z=(B?1:-1)*5.45,te=x(Z,S),Q=te.x,he=te.z,ie=Math.max(te.y,S.y-.09)+1.16;O(S,Q,ie,he,0,0,0,.98,.52,.05,0,[.78,.78,.74]),O(S,Q,ie,he,-.33,-.55,-.02,.06,1.35,.06,0,[.3,.31,.32]),O(S,Q,ie,he,.33,-.55,-.02,.06,1.35,.06,0,[.3,.31,.32]),O(S,Q,ie,he,0,.245,.028,.96,.035,.012,0,[.06,.06,.06]),O(S,Q,ie,he,0,-.245,.028,.96,.035,.012,0,[.06,.06,.06]);let ce=B?1:-1;for(let Te=0;Te<3;Te++){let k=-.29+Te*.29;O(S,Q,ie,he,k-ce*.045,.072,.034,.25,.062,.014,.86*ce,[1.05,.36,.02]),O(S,Q,ie,he,k-ce*.045,-.072,.034,.25,.062,.014,-.86*ce,[1.05,.36,.02])}}for(let W=0;W<Math.ceil(tt/16);W++){let B=c+6+W*16;o.frameAt(B,S);let q=b(B)*4.86,Z=x(q,S),te=Math.max(Z.y,S.y-.09),Q=Z.x,he=Z.z;O(S,Q,te+.33,he,0,0,0,.075,.86,.075,0,[.8,.81,.78]),O(S,Q,te+.6,he,0,0,.04,.078,.1,.012,0,[1,.3,.02]),O(S,Q,te+.6,he,0,0,0,.08,.03,.082,0,[.1,.1,.1])}for(let W=0;W<4;W++){let B=c+3.2+W*9+(d()-.5)*1.5;o.frameAt(B,S);let q=b(B)*3.94,Z=S.x+S.rx*q,te=S.z+S.rz*q,Q=$M(S,q)+.008;O(S,Z,Q,te,0,0,0,.46,.016,.32,0,[.16,.165,.175]);for(let he=0;he<4;he++)O(S,Z,Q,te,0,.01,-.105+he*.07,.36,.01,.032,0,[.025,.027,.03])}for(let W=0;W<15;W++){let B=c+d()*tt,q=d()<.64?b(B):-b(B),Z=.14+d()*d()*1.15,te=q*(ai+Z*.55);o.frameAt(B,S);let Q=x(te,S),he=Math.max(Q.y,S.y-.1)-.005+(Z<.35?.03:0),ie=.045+d()*d()*.13;this._q.setFromEuler(this._e.set(d()*6.28,d()*6.28,d()*6.28)),this._m.compose(this._v.set(Q.x,he,Q.z),this._q,this._s.set(ie,ie*(.55+d()*.35),ie*(.8+d()*.4)));let ce=.2+d()*.26;tl(E,YM[W%3],this._m,ce*1.06,ce,ce*.9)}{let W=[.21,.185,.155],B=[.18,.165,.15],q=[.6,.61,.58],Z=[.032,.036,.044],te=new Map,Q=be=>{if(te.has(be))return te.get(be);let se=ZM(o,this.seed,be),Se=se?Object.assign(se,{fr:se.f,top:se.y+se.h}):null;return te.set(be,Se),Se},he=(be,se)=>({x:be.x+be.fr.rx*se,y:be.top-.62,z:be.z+be.fr.rz*se}),ie=Math.ceil((c-14)/Ks),ce=Math.floor((l+14)/Ks);for(let be=ie;be<=ce;be++){let se=Q(be),Se=se&&se.fr;if(!(!se||se.s<c||se.s>=l)){O(Se,se.x,se.y-.3,se.z,0,(se.h+.3)*.5,0,.26,se.h+.3,.26,0,W,KM),O(Se,se.x,se.y,se.z,0,se.h-.72,0,2.04,.11,.1,0,B);for(let ue of[-.86,-.3,.3,.86])O(Se,se.x,se.y,se.z,ue,se.h-.65,0,.09,.18,.09,0,q,pm)}}let Te=Math.floor((c-Ks-40)/Ks),k=Math.ceil((l+40)/Ks);for(let be=Te;be<k;be++){let se=(be+.5)*Ks+11;if(se<c||se>=l)continue;let Se=Q(be),ue=Q(be+1);if(!(!Se||!ue))for(let Ge=0;Ge<4;Ge++){let Be=[-.86,-.3,.3,.86][Ge],D=he(Se,Be),C=he(ue,Be),Y=.5+Gi(be*11+7+Ge*3,Ge*13+2)*.4,oe=7,ne=D.x,re=D.y,Ae=D.z;for(let ge=1;ge<=oe;ge++){let we=ge/oe,De=D.x+(C.x-D.x)*we,qe=D.z+(C.z-D.z)*we,ae=D.y+(C.y-D.y)*we-4*Y*we*(1-we);V(ne,re,Ae,De,ae,qe,.024,Z),ne=De,re=ae,Ae=qe}}}}if(o._planLog)for(let W of o._planLog){if(W.kind!=="hairpin")continue;let B=(W.s0+W.s1)*.5;if(B<c||B>=l)continue;o.frameAt(Math.max(4,W.s0-3.5),S);let q=W.h1>W.h0?1:-1,Z=x(q*5.5,S);if(Z.dist<5.2||Math.abs(Z.y-S.y)>2.4)continue;let te=Math.max(Z.y,S.y-.1),Q=Z.x,he=Z.z;O(S,Q,te,he,0,1.42,0,.085,2.95,.085,0,[.5,.52,.52],pm);let ie=-q*.58;O(S,Q,te,he,0,2.3,.03,.84,.84,.05,0,[.86,.3,.05],mm,ie,Math.PI/2),O(S,Q,te,he,0,2.3,.058,.65,.65,.04,0,[.66,.72,.78],mm,ie,Math.PI/2)}for(let W=Math.ceil((c-60)/100);W<=Math.floor((l-60)/100);W++){let B=60+W*100;if(B<c||B>=l)continue;o.frameAt(B,S);let q=x(b(B)*5.02,S);if(q.dist<4.9||Math.abs(q.y-S.y)>1.2)continue;let Z=Math.min(Math.max(q.y,S.y-.1),S.y+1.1),te=q.x,Q=q.z;O(S,te,Z,Q,0,.36,0,.17,.8,.13,0,[.74,.75,.71]),O(S,te,Z,Q,0,.8,0,.19,.1,.15,0,[.62,.14,.06]),O(S,te,Z,Q,0,.42,.068,.11,.34,.012,0,[.15,.16,.17])}for(let W=0;W<3;W++){let B=c+d()*tt;o.frameAt(B,S);let q=d()<.6?b(B):-b(B),Z=x(q*(kt+1.5+d()*6.2),S);if(Z.dist<5.9||Math.abs(Z.y-S.y)>5||w(Z.x,Z.z)>.86)continue;let te=.9,Q=(o.terrainAt(Z.x+te,Z.z,A).y-o.terrainAt(Z.x-te,Z.z,A).y)/(2*te),he=(o.terrainAt(Z.x,Z.z+te,A).y-o.terrainAt(Z.x,Z.z-te,A).y)/(2*te),ie=Math.atan2(Q,he)+(d()-.5)*.55,ce=2.1+d()*2.7,Te=.17+d()*.13,k=.2+d()*.1;this._q.setFromEuler(this._e.set((d()-.5)*.12,ie,Math.PI/2,"YXZ")),this._m.compose(this._v.set(Z.x,Z.y+Te*.52,Z.z),this._q,this._s.set(Te*2,ce,Te*2)),tl(E,jM,this._m,k*1.12,k*.98,k*.84)}if(E.idx.length){let W=new Ve;W.setAttribute("position",new ye(E.pos,3)),W.setAttribute("normal",new ye(E.nor,3)),W.setAttribute("color",new ye(E.col,3)),W.setIndex(E.idx);let B=new Ce(W,a.propsMat);B.castShadow=!1,B.receiveShadow=!0,B.name="props",h.add(B)}}r("props");{let E=new Map,S={},_=(U,z,T,P,N,F,H,O,V,K,W,B)=>{o.frameAt(T,S);let q=x(P,S);if(q.dist<K||W!==void 0&&q.dy<W||B!==void 0&&w(q.x,q.z)>B)return!1;let Z=this.assets.rockSets[U],te=Z.variants[z%Z.variants.length];this._q.setFromEuler(this._e.set(H,F,O,"YXZ")),this._m.compose(this._v.set(q.x,q.y-V,q.z),this._q,this._s.set(N,N*(.85+.3*d()),N));let Q=te.clone().applyMatrix4(this._m);return Q.userData={},E.has(Z.mat)||E.set(Z.mat,[]),E.get(Z.mat).push(Q),!0},M=d()<.72?1:2;for(let U=0;U<M;U++){let z=c+2+d()*(tt-4),T=b(z),P=1.4+d()*5.4,N=d()<.6?0:1,F=N===0?d()<.62?2:1:d()<.5?1:3,H=2+d()*2.8;_(N,F,z,T*(kt+P),H,d()*6.28,(d()-.5)*.4,(d()-.5)*.4,.55+H*.12,5.7,.2)}if(d()<.22){let U=c+8+d()*(tt-16),T=this.assets.rockSets[2];o.frameAt(U,S);let N=b(U)*(kt+4.2),F=x(N,S);if(F.dist>7.2&&F.dy>1.4&&F.dy<5.5&&w(F.x,F.z)<.95){let H=2.2+d()*1.2;this._q.setFromEuler(this._e.set((d()-.5)*.2,-S.h+Math.PI*.5+(d()-.5)*.5,0,"YXZ")),this._m.compose(this._v.set(F.x,F.y-H*.46,F.z),this._q,this._s.set(H*1.2,H*.72,H*.8));let O=T.variants[0].clone().applyMatrix4(this._m);E.has(T.mat)||E.set(T.mat,[]),E.get(T.mat).push(O)}}let R=3+Math.floor(d()*2);for(let U=0;U<R;U++){let z=c+d()*tt,T=b(z),P=d()<.7,N=P?.45+d()*7.5:.8+d()*4.5,F=P?T*(kt+N):-T*(kt+N),H=.5+d()*d()*1.9,O=d()<.55?0:1,V=O===0?2:d()<.5?1:3;_(O,V,z,F,H,d()*6.28,(d()-.5)*.5,(d()-.5)*.5,H*.22+.08,5.4,void 0,1.02)}for(let[U,z]of E){let T=Ys(z);if(z.forEach(N=>N.dispose()),!T)continue;let P=new Ce(T,U);P.castShadow=!1,P.receiveShadow=!0,P.name="rocks",h.add(P)}}r("rocks");{let E={},S=(z,T,P,N,F,H)=>{if(!z||!z.variants.length||T<=0)return;let O=z.variants.filter(q=>(q.index?q.index.count:q.attributes.position.count)/3<360),V=O.length?O:z.variants,K=[];for(let q=0;q<T;q++){let Z=c+d()*tt,te=P[Math.floor(d()*P.length)],Q=b(Z),he=d()<.62?Q:-Q,ie=(d()-.5)*2.6,ce=Math.max(.25,te+ie*.5+.2),Te=he>0?kt+ce:-(kt+ce*.92);o.frameAt(Z,E);let k=x(Te,E),be=F*(.7+d()*.7)*H,se=V[Math.floor(d()*V.length)],Se=d()*6.28,ue=he===Q?-.25-d()*.25:.18+d()*.25;k.dist<5.35||Math.abs(k.y-E.y)>7||w(k.x,k.z)>.86||(this._q.setFromEuler(this._e.set(ue*.8,Se,ue*.5,"YXZ")),this._m.compose(this._v.set(k.x,k.y-.04,k.z),this._q,this._s.set(be,be,be)),K.push(se.clone().applyMatrix4(this._m)))}let W=Ys(K);if(K.forEach(q=>q.dispose()),!W)return;let B=new Ce(W,z.mat);B.castShadow=!1,B.receiveShadow=!0,B.name="veg",B.visible=!1,h.add(B),u.push(B)},_=this.quality.fernChance*(v?.75:1);S(this.assets.fern,Math.round((10+Math.floor(d()*5))*_),[.35,1.2,2.4,3.8,5.4,7.2],0,1,1),S(this.assets.grass,Math.round((18+Math.floor(d()*7))*_),[.15,.6,1.3,2.2,3.5,5.2],0,.66,1);let M=v?3:7,R=[];for(let z=0;z<M;z++){let T=c+d()*tt,P=b(T),N=d()<.66?P:-P,F=.3+d()*1.8,H=N>0?kt+F:-(kt+F);o.frameAt(T,E);let O=x(H,E),V=.8+d()*1.1,K=d()*6.28,W=(d()-.5)*.3;O.dist<5.25||w(O.x,O.z)>.88||(this._q.setFromEuler(this._e.set(0,K,W,"YXZ")),this._m.compose(this._v.set(O.x,O.y-.06,O.z),this._q,this._s.set(V,V,V)),R.push(a.shrub.clone().applyMatrix4(this._m)))}let U=Ys(R);if(R.forEach(z=>z.dispose()),U){let z=new Ce(U,a.foliageMat);z.visible=!1,z.name="shrubs",h.add(z),u.push(z)}{let z=[],T=[],P=[],N=[],F=new ve,H=new ve,O=new L,V=v||m?[Hn[0],Hn[1],Hn[2],Hn[3],Hn[4],Hn[4],Hn[5]]:[Hn[0],Hn[1],Hn[1],Hn[2],Hn[2],Hn[4]],K=v?16:m?Math.round(9+d()*4):7;for(let q=0;q<K;q++){let Z=c+d()*tt,te=d()<.7?b(Z):-b(Z),Q=.35+d()*d()*4.4,he=te>0?kt+Q:-(kt+Q*.9);o.frameAt(Z,E);let ie=x(he,E),ce=ie.y-.03,Te=.55+d()*.5,k=V[Math.floor(d()*V.length)],be=d()*6.28;if(ie.dist<5.3||w(ie.x,ie.z)>.86)continue;let se=ie.x,Se=ie.z;for(let ue=0;ue<2;ue++){let Ge=be+ue*1.5708;F.makeTranslation(se,ce,Se),H.makeRotationY(Ge),F.multiply(H),O.set(Math.sin(Ge)*.25,.92,Math.cos(Ge)*.25).normalize(),QM(z,T,P,N,F,Te*1.15,Te,k,O)}}let W=new Ve;W.setAttribute("position",new ye(z,3)),W.setAttribute("normal",new ye(T,3)),W.setAttribute("uv",new ye(P,2)),W.setIndex(N);let B=new Ce(W,a.tuftMat);B.castShadow=!1,B.receiveShadow=!0,B.name="tufts",B.visible=!1,h.add(B),u.push(B)}}r("veg");{let E={},S=[],_=(z,T,P,N=1)=>{let F=.3*P*N,H=T<0?-1:1,O=Math.max(Math.abs(T),5+F);o.frameAt(z,E);let V=x(H*O,E);return V.dist<4.85+F*.9||w(V.x,V.z)>.86?!1:(S.push({x:V.x,y:V.y-.28,z:V.z,h:P,w:N,rot:d()*6.28,tx:(d()-.5)*.07,tz:(d()-.5)*.07}),!0)},M=this.quality.treeChance;if(v){let z=Math.round(8*M),T=Math.round(7*M);for(let P=0;P<z;P++){let N=c+d()*tt,F=6.5+Math.pow(d(),1.3)*62;_(N,b(N)*(kt+F),12+d()*9,1+d()*.24)}for(let P=0;P<T;P++){let N=c+d()*tt,F=9+Math.pow(d(),1.35)*104;_(N,-b(N)*(kt+F),16+d()*11+ri(10,46,F)*6,1+d()*.24)}}else{let z=Math.round((m?22:25)*M);for(let P=0;P<z;P++){let N=c+d()*tt,F=b(N),H=3.1+Math.pow(d(),1.5)*68,O=11.5+d()*10+ri(14,55,H)*2.5;_(N,F*(kt+H),O,1+d()*.28)}let T=Math.round((m?20:27)*M);for(let P=0;P<T;P++){let N=c+d()*tt,F=b(N),H=3+Math.pow(d(),1.42)*112,O=ri(8,46,H),V=15+d()*11+O*8;_(N,-F*(kt+H),V,1+d()*.28)}for(let P=0;P<3;P++){let N=c+d()*tt,F=b(N),H=P<2?F:-F,O=2.8+d()*4.2;_(N,H*(kt+O),13+d()*8,1.05+d()*.25)}}let R=this._addTreeSet(h,S,{near:[{geo:a.near.foliage,mat:a.foliageMat},{geo:a.near.trunk,mat:a.barkMat}],castShadow:!0,mid:[{geo:a.mid.foliage,mat:a.foliageMat}],far:{geo:a.far,mat:a.farMat}});if(R&&f.push(R),v||m){let z=[],T=(N,F,H,O=1)=>{let V=.58*H*O,K=F<0?-1:1,W=Math.max(Math.abs(F),5.5+V*.62);o.frameAt(N,E);let B=x(K*W,E);return B.dist<5.2+V*.55||w(B.x,B.z)>.86?!1:(z.push({x:B.x,y:B.y-.14,z:B.z,h:H,w:O,rot:d()*6.28,tx:(d()-.5)*.08,tz:(d()-.5)*.08}),!0)};if(v){let N=Math.round(21*M),F=Math.round(23*M);for(let H=0;H<N;H++){let O=c+d()*tt,V=b(O),K=2.5+Math.pow(d(),1.45)*54;T(O,V*(kt+K),7.2+d()*4.2+ri(12,50,K)*1.8,.92+d()*.32)}for(let H=0;H<F;H++){let O=c+d()*tt,V=b(O),K=2.3+Math.pow(d(),1.4)*92;T(O,-V*(kt+K),8.4+d()*4.6+ri(8,46,K)*3.4,.92+d()*.32)}for(let H=0;H<4;H++){let O=c+(H+.22+d()*.6)*(tt/4.2),V=b(O),K=H<3?-V:V,W=1.75+d()*2.1;T(O,K*(kt+W),8.6+d()*2.6,1.02+d()*.24)}}else{for(let N=0;N<6;N++){let F=c+d()*tt,H=b(F),O=N<4,V=2.4+d()*(O?24:42);T(F,O?H*(kt+V):-H*(kt+V),6.8+d()*3.6,.9+d()*.28)}for(let N=0;N<2;N++){let F=c+d()*tt,H=b(F),O=N===0?H:-H,V=2+d()*2.2;T(F,O*(kt+V),7.6+d()*2.4,1+d()*.22)}}let P=this._addTreeSet(h,z,{near:[{geo:a.sakuraNear.foliage,mat:a.blossomMat},{geo:a.sakuraNear.trunk,mat:a.sakuraBarkMat}],castShadow:!0,mid:[{geo:a.sakuraMid.foliage,mat:a.blossomMat},{geo:a.sakuraMid.trunk,mat:a.sakuraBarkMat}],far:{geo:a.sakuraFar,mat:a.farBlossomMat}});P&&f.push(P)}let U={ci:e,c0:c,c1:l,group:h,nearOnly:u,lods:f};this.chunks.set(e,U)}r("trees"),this.group.add(h),this.buildCount++,this.buildMs+=performance.now()-t}};var il=null;function Fu(){if(il)return il;let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.16,"rgba(255,255,255,0.92)"),t.addColorStop(.34,"rgba(255,255,255,0.44)"),t.addColorStop(.62,"rgba(255,255,255,0.11)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),il=new cn(s),il}function e1(s,e,t){let n=new Bi({map:Fu(),color:s,blending:pn,depthWrite:!1,transparent:!0,opacity:t,fog:!1}),i=new ps(n);return i.scale.set(e,e,1),i}function Bu(s=16771524){let t=new Oi(.09,2.35,17,22,6,!0);t.translate(0,-17/2,0),t.rotateX(-Math.PI/2);let n=t.attributes.position,i=new Float32Array(n.count*3),r=new me(s);for(let c=0;c<n.count;c++){let l=n.getZ(c),h=Math.min(1,Math.max(0,l/17)),u=Math.pow(1-h,1.6)*Math.sin(Math.min(1,h*1.25)*Math.PI*.5)*.9;i[c*3]=r.r*u,i[c*3+1]=r.g*u,i[c*3+2]=r.b*u}t.setAttribute("color",new Ue(i,3));let o=new Nt({vertexColors:!0,transparent:!0,opacity:.1,blending:pn,depthWrite:!1,side:lt,fog:!1}),a=new Ce(t,o);return a.renderOrder=6,a.frustumCulled=!1,a}function Ou(s,e,t){let n=t.x-e.x,i=t.y-e.y,r=t.z-e.z,o=Math.hypot(n,i,r)||1;s.position.copy(e),s.rotation.order="YXZ",s.rotation.y=Math.atan2(n,r),s.rotation.x=-Math.asin(i/o)}var sl={FL:new L(.68,.305,1.275),FR:new L(-.68,.305,1.275),RL:new L(.695,.305,-1.135),RR:new L(-.695,.305,-1.135)};function Mm(s){return(s||"").replace(/^(sprinterMAT_|truenoMAT_|tireMAT_)/,"")}function t1(s){return/Tyre_0014|Tire_Brake_265|Tire_Disk_089|Tire_Hub_07/.test(s)}function _m(s,e){let t=e.map||null;switch(s){case"paint":return new ln({map:t,normalMap:e.normalMap||null,color:t?12829115:12368565,metalness:.06,roughness:.38,clearcoat:.85,clearcoatRoughness:.07,envMapIntensity:.5,normalScale:e.normalScale?e.normalScale.clone():new pe(1,1)});case"trim":return new it({map:t,color:11842221,roughness:.62,metalness:.1,envMapIntensity:.46});case"carbon":return new it({map:t,color:9079434,roughness:.36,metalness:.25,envMapIntensity:1.1});case"glass":return new ln({color:726040,roughness:.03,metalness:0,transparent:!0,opacity:.58,envMapIntensity:2,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1,side:lt});case"glassClear":return new ln({map:t,color:7306372,roughness:.06,metalness:0,transparent:!0,opacity:.42,envMapIntensity:2,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1,side:lt});case"frontLamp":return new it({map:t,color:16052970,emissive:16773590,emissiveMap:t,emissiveIntensity:1.6,roughness:.16,metalness:.15,envMapIntensity:1.4});case"frontAmber":return new it({map:t,color:16758088,emissive:16747034,emissiveMap:t,emissiveIntensity:.85,roughness:.2,metalness:0,envMapIntensity:1.2});case"frontFog":return new it({map:t,color:16766596,emissive:16757818,emissiveMap:t,emissiveIntensity:1.5,roughness:.22,metalness:0,envMapIntensity:1.1});case"tailLamp":return new it({map:t,color:3802373,emissive:16718864,emissiveIntensity:.65,roughness:.18,metalness:0,envMapIntensity:1.3});case"tailAmber":return new it({map:t,color:4856836,emissive:16734740,emissiveIntensity:.15,roughness:.2,metalness:0,envMapIntensity:1.2});case"tire":return new it({map:t,color:8026746,roughness:.93,metalness:0,envMapIntensity:.32});case"rim":return new it({map:t,color:11843772,metalness:.72,roughness:.34,envMapIntensity:1.6});case"brake":return new it({map:t,color:8290950,metalness:.65,roughness:.46,envMapIntensity:1.2});case"interior":return new it({map:t,color:4867650,roughness:.85,metalness:0,envMapIntensity:.35});default:return new it({map:t,color:16777215,roughness:.5,metalness:.25,envMapIntensity:1})}}function n1(s,e){let t=s,n=Mm(e);return/Lights_093/.test(n)?/RearKit/.test(t)?"tailLamp":"frontLamp":n==="orange_glass"?/RearKit/.test(t)?"tailAmber":"frontAmber":n==="yellow"?"frontFog":n==="phong3"?"tailLamp":/Carpaint_004/.test(n)?/SM_Interior/.test(t)?"interior":"paint":/Glass_203/.test(n)?"glassClear":/Glass_056/.test(n)?"glass":/Carbon1/.test(n)?"carbon":"trim"}function i1(s){return/Tyre_0014/.test(s)?"tire":/Tire_Hub_07/.test(s)?"rim":(/Tire_Brake_265/.test(s),"brake")}async function bm(s){let e=await new Promise((R,U)=>new ws(s).load(Ep,R,void 0,U));e.scene.updateMatrixWorld(!0);let t=new ve().makeScale(100,100,100),n=new Map,i=(R,U,z)=>{let T=R+"|"+(U?U.uuid:"x");if(!n.has(T)){let P=z(R,U||{});P.name=R,n.set(T,P)}return n.get(T)},r=new Map,o={FL:new Map,FR:new Map,RL:new Map,RR:new Map},a=new L;e.scene.traverse(R=>{if(!R.isMesh)return;let U=new ve().multiplyMatrices(t,R.matrixWorld),z=R.material&&R.material.name||"",T=Lu(R,U);if(T.computeBoundingBox(),t1(z)){a.setFromMatrixPosition(U);let P="FL",N=1e9;for(let K of["FL","FR","RL","RR"]){let W=Math.abs(a.x-sl[K].x)+Math.abs(a.z-sl[K].z);W<N&&(N=W,P=K)}z.includes("Tyre")&&T.boundingBox.max.z-T.boundingBox.min.z>.9;let F=sl[P];T.translate(-F.x,-F.y,-F.z),T.computeBoundingBox();let H=i1(Mm(z)),O=i(H,R.material,_m),V=o[P];V.has(O)||V.set(O,[]),V.get(O).push(T)}else{let P=(R.name||"")+"|"+(R.parent&&R.parent.name||""),N=n1(P,z),F=i(N,R.material,_m);r.has(F)||r.set(F,[]),r.get(F).push(T)}});let c=new At;c.name="ae86";let l=new At;l.name="bodyModel",c.add(l);let h=0,u=(R,U)=>{for(let[z,T]of R){let P=Ys(T);if(T.forEach(F=>F.dispose()),!P)continue;let N=new Ce(P,z);N.castShadow=!0,N.receiveShadow=!0,(z.name==="glass"||z.name==="glassClear")&&(N.renderOrder=4,N.castShadow=!1,N.receiveShadow=!1),U.add(N),h+=P.index.count/3}};u(r,l);let f={};for(let R of["FL","FR","RL","RR"]){let U=sl[R].clone(),z=new At;z.position.copy(U),z.name="steer_"+R,l.add(z);let T=new At;T.name="spin_"+R,z.add(T),u(o[R],T),f[R]={steer:z,spin:T,center:U,isFront:R[0]==="F"}}let d={};for(let R of n.values())(R.name==="frontLamp"||R.name==="frontAmber"||R.name==="frontFog"||R.name==="tailLamp")&&(d[R.name]=R);l.updateMatrixWorld(!0);let g=[new L(.49,.555,1.955),new L(-.49,.555,1.955)],v=[new L(.305,.262,2.07),new L(-.305,.262,2.07)],m=[new L(.66,.45,2.035),new L(-.66,.45,2.035)],p=[new L(.6,.705,-2.02),new L(-.6,.705,-2.02)],y={head:[],fog:[],ind:[],tail:[]},x=(R,U,z,T,P)=>{let N=e1(z,T,P);return N.position.copy(U),l.add(N),R.push(N),N};for(let R of g)x(y.head,R,16773850,.78,.95),x(y.head,R,16775920,.3,1);for(let R of v)x(y.fog,R,16756800,.36,.85);for(let R of m)x(y.ind,R,16752688,.22,.5);for(let R of p)x(y.tail,R,16722452,.36,.5);let b=[];for(let R=0;R<2;R++){let U=R===0?1:-1,z=new L(U*.49,.56,1.98),T=new L(U*.49,.02,16),P=new ys(16773334,26,42,.52,.85,1.4);P.position.copy(z),P.target.position.copy(T),l.add(P),l.add(P.target);let N=Bu(16771528);Ou(N,z,T),l.add(N),b.push({spot:P,beam:N})}let A=document.createElement("canvas");A.width=A.height=128;let w=A.getContext("2d"),E=w.createRadialGradient(64,64,8,64,64,64);E.addColorStop(0,"rgba(0,0,0,0.85)"),E.addColorStop(.55,"rgba(0,0,0,0.55)"),E.addColorStop(1,"rgba(0,0,0,0)"),w.fillStyle=E,w.fillRect(0,0,128,128);let S=new Ce(new jt(3.2,5.6),new Nt({map:new cn(A),transparent:!0,depthWrite:!1,opacity:.62,fog:!1}));S.rotation.x=-Math.PI/2,S.position.y=.028,S.renderOrder=1,c.add(S);let _=[...n.values()];return{root:c,model:l,wheels:f,headlights:b,blob:S,triCount:h,mats:_,tailMats:_.filter(R=>R.name==="tailLamp"||R.name==="tailAmber"),headMats:_.filter(R=>R.name==="frontLamp"||R.name==="frontAmber"||R.name==="frontFog"),sprites:y,paintMat:_.find(R=>R.name==="paint")||null,steerVis:0,wheelSpin:0,lampPositions:{headPos:g,fogPos:v,indPos:m,tailPos:p}}}function zu(s,e,t){s.steerVis+=((t.steer||0)-s.steerVis)*Math.min(1,e*20),s.wheelSpin+=(t.vLong||0)/.29*e;for(let r of["FL","FR","RL","RR"]){let o=s.wheels[r];o.isFront&&(o.steer.rotation.y=-s.steerVis),o.spin.rotation.x=s.wheelSpin+((r==="RL"||r==="RR")&&s.rearSpin||0)}let n=Math.max(t.brake||0,(t.hand||0)*.85);for(let r of s.tailMats)r.userData.baseEm===void 0&&(r.userData.baseEm=r.emissiveIntensity),r.emissiveIntensity=r.userData.baseEm*(.85+n*3.6)*1.7;for(let r of s.sprites.tail){r.userData.baseOp===void 0&&(r.userData.baseOp=r.material.opacity),r.material.opacity=r.userData.baseOp*(.75+n*1.1);let o=.78+n*.35;r.scale.set(o,o,1)}let i=t.headlights!==!1;for(let r of s.headlights)r.spot.visible=i,r.beam.visible=i;for(let r of s.sprites.head)r.visible=i;for(let r of s.sprites.fog)r.visible=i;for(let r of s.headMats)r.name!=="frontAmber"&&(r.visible=!0)}var Sm="./assets/touge/r34/",s1=.3266;function r1(s,e,t){let n=new Bi({map:Fu(),color:s,blending:pn,depthWrite:!1,transparent:!0,opacity:t,fog:!1}),i=new ps(n);return i.scale.set(e,e,1),i}function rl(s,e,t){let n=new mi(s).load(Sm+e);return n.colorSpace=dn,n.anisotropy=4,t&&(n.wrapS=n.wrapT=Ln),n}function o1(s,e){let t=new Map,n=[],i=[],r=new Set,o=(a,c)=>{let l=!!c.vertexColors,h=c.map||null,u=d=>new it(Object.assign({name:a},d)),f=d=>new ln(Object.assign({name:a},d));switch(a){case"TV2 \u2022 Bayside blue":case"TV2 \u2022 shoulder":return f({name:"r34_paint",vertexColors:l,color:new me(.022,.105,.44),metalness:1,roughness:1,metalnessMap:e.metallic,roughnessMap:e.metallic,clearcoat:1,clearcoatRoughness:.105,clearcoatNormalMap:e.lacquer,clearcoatNormalScale:new pe(.014,.014),envMapIntensity:.86});case"Smoked glass":return f({name:a,color:1452092,roughness:.055,metalness:0,transparent:!0,opacity:.52,depthWrite:!1,side:lt,envMapIntensity:2.1,clearcoat:1,clearcoatRoughness:.03});case"Headlamp glass":return u({name:a,color:1778994,roughness:.07,metalness:.2,transparent:!0,opacity:.3,depthWrite:!1,envMapIntensity:2.6});case"Reflector bowls":{let d=u({name:a,color:15002095,metalness:.95,roughness:.15,envMapIntensity:1.6,emissive:16773592,emissiveIntensity:.45});return i.push(d),d}case"Clear optics":{let d=u({name:a,map:h,vertexColors:l,color:16777215,roughness:.13,metalness:.15,envMapIntensity:1.4,emissive:16774110,emissiveMap:h,emissiveIntensity:.62});return i.push(d),d}case"Stop \u2022 lens":{let d=u({name:a,map:h,vertexColors:l,color:16777215,roughness:.17,metalness:0,envMapIntensity:1.3,emissive:16716296,emissiveMap:h,emissiveIntensity:.3});return n.push([d,.3]),d}case"Brake optics":case"Ruby optics":{let d=u({name:a,map:h,vertexColors:l,color:16777215,roughness:.16,metalness:0,envMapIntensity:1.3,emissive:16717320,emissiveMap:h,emissiveIntensity:.34});return n.push([d,.34]),d}case"High stop":{let d=u({name:a,color:8127752,roughness:.2,metalness:0,envMapIntensity:1.1,emissive:16716808,emissiveIntensity:.22});return n.push([d,.22]),d}case"Indicator":return u({name:a,map:h,color:16777215,roughness:.2,metalness:0,envMapIntensity:1.2,emissive:16747034,emissiveMap:h,emissiveIntensity:.2});case"Mirror silver":return u({name:a,color:14411500,metalness:1,roughness:.06,envMapIntensity:1.8});case"Badge chrome":return u({name:a,color:16184818,metalness:.96,roughness:.125,envMapIntensity:1.8});case"Machined alloy":return u({name:a,color:13027787,metalness:.9,roughness:.2,envMapIntensity:1.6,normalMap:e.lacquer,normalScale:new pe(.015,.015)});case"Gunmetal":return u({name:a,color:9407879,metalness:.8,roughness:.3,envMapIntensity:1.4});case"Stainless exhaust":return u({name:a,color:12893358,metalness:.9,roughness:.22,envMapIntensity:1.5});case"Exhaust liner":return u({name:a,color:2630430,metalness:.37,roughness:.51,envMapIntensity:.8});case"Brembo \u2022 gold":return u({name:a,color:15111973,emissive:3283456,emissiveIntensity:.6,metalness:.52,roughness:.3,envMapIntensity:1.2});case"Brake disc":return u({name:a,color:9276294,metalness:.8,roughness:.42,envMapIntensity:1.3});case"Carbon twill":return f({name:a,vertexColors:l,color:3488066,metalness:.5,roughness:.34,normalMap:e.twill,normalScale:new pe(.3,.3),clearcoat:.76,clearcoatRoughness:.17,envMapIntensity:1});case"Sidewalls":return u({name:a,map:h,vertexColors:l,bumpMap:h,bumpScale:.0016,roughness:.72,metalness:0,color:10263708,envMapIntensity:.42});case"Rubber \u2022 tread":return u({name:a,color:2763049,roughness:.82,metalness:0,vertexColors:l,normalMap:e.tread,normalScale:new pe(.85,.85),envMapIntensity:.36});case"Graphite \u2022 aero":return u({name:a,color:2631722,roughness:.36,metalness:.15,vertexColors:l,envMapIntensity:.95});case"Rubber \u2022 seals":return u({name:a,color:1052948,roughness:.68,metalness:0,envMapIntensity:.5});case"Window frames":return u({name:a,color:1119516,roughness:.2,metalness:.2,envMapIntensity:1.25});case"Intake \u2022 shadow":return u({name:a,color:329223,roughness:.9,metalness:0,envMapIntensity:.3});case"Seat cloth":return u({name:a,color:1842465,roughness:.9,metalness:0,envMapIntensity:.35});case"Plate \u2022 porcelain":case"Plate \u2022 enamel":return u({name:a,map:h,color:16777215,roughness:.45,metalness:0,emissive:16777215,emissiveMap:h,emissiveIntensity:.08,envMapIntensity:.7});default:return"envMapIntensity"in c&&(c.envMapIntensity=1),c}};return s.traverse(a=>{if(!a.isMesh)return;let c=a.material;if(!c)return;let l=c.name||"";r.add(l);let h=t.get(l);h||(h=o(l,c),t.set(l,h)),a.material=h,a.castShadow=!0,a.receiveShadow=!0,(l==="Smoked glass"||l==="Headlamp glass")&&(a.castShadow=!1,a.receiveShadow=!1,a.renderOrder=4)}),{tailMats:n,headMats:i,usedNames:r}}async function wm(s){let t=await new ws(s).loadAsync(Sm+"r34.glb"),n={lacquer:rl(s,"lacquer.webp",!0),metallic:rl(s,"metallic.webp",!0),twill:rl(s,"twill.webp",!0),tread:rl(s,"tread.webp",!0)},i=new At;i.name="r34";let r=new At;r.name="r34Flip",r.rotation.y=Math.PI,i.add(r);let o=new At;o.name="r34Model",r.add(o),t.scene.updateMatrixWorld(!0),o.add(t.scene);let{tailMats:a,headMats:c}=o1(t.scene,n),l=A=>t.scene.getObjectByName(A)||t.scene.getObjectByName(A.replace(/\./g,"")),h={};for(let A of["FL","FR","RL","RR"]){let w=l("Upright."+A),E=l("Wheel."+A);(!w||!E)&&console.warn("r34 rig: missing node",A),h[A]={steer:w,spin:E,isFront:A[0]==="F"}}let u=0;t.scene.traverse(A=>{A.isMesh&&A.geometry.index&&(u+=A.geometry.index.count/3)});let f=[new L(.6,.7,2.19),new L(-.6,.7,2.19)],d=[new L(.63,.82,-2.26),new L(-.63,.82,-2.26)],g={head:[],tail:[]},v=(A,w,E,S,_)=>{let M=r1(E,S,_);return M.position.copy(w),i.add(M),A.push(M),M};for(let A of f)v(g.head,A,16773850,.54,.72),v(g.head,A,16775920,.22,.92);for(let A of d)v(g.tail,A,16720912,.34,.42);let m=[];for(let A=0;A<2;A++){let w=A===0?1:-1,E=new L(w*.6,.7,2.16),S=new L(w*.6,.02,17),_=new ys(16773334,26,42,.52,.85,1.4);_.position.copy(E),_.target.position.copy(S),i.add(_),i.add(_.target);let M=Bu(16771528);Ou(M,E,S),i.add(M),m.push({spot:_,beam:M})}let p=document.createElement("canvas");p.width=p.height=128;let y=p.getContext("2d"),x=y.createRadialGradient(64,64,8,64,64,64);x.addColorStop(0,"rgba(0,0,0,0.85)"),x.addColorStop(.55,"rgba(0,0,0,0.55)"),x.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=x,y.fillRect(0,0,128,128);let b=new Ce(new jt(3.4,6),new Nt({map:new cn(p),transparent:!0,depthWrite:!1,opacity:.62,fog:!1}));return b.rotation.x=-Math.PI/2,b.position.y=.028,b.renderOrder=1,i.add(b),{kind:"r34",root:i,model:o,wheels:h,headlights:m,blob:b,triCount:u,tailMats:a,headMats:c,sprites:g,steerVis:0,wheelSpin:0,rearSpin:0,rollS:0,pitchS:0}}function Hu(s,e,t){s.steerVis+=((t.steer||0)-s.steerVis)*Math.min(1,e*20),s.wheelSpin+=(t.vLong||0)/s1*e;for(let r of["FL","FR","RL","RR"]){let o=s.wheels[r];!o||!o.steer||!o.spin||(o.isFront&&(o.steer.rotation.y=-s.steerVis),o.spin.rotation.x=-(s.wheelSpin+((r==="RL"||r==="RR")&&s.rearSpin||0)))}let n=Math.max(t.brake||0,(t.hand||0)*.85);for(let[r,o]of s.tailMats)r.emissiveIntensity=o*(.9+n*4.6);for(let r of s.sprites.tail){r.userData.baseOp===void 0&&(r.userData.baseOp=r.material.opacity),r.material.opacity=r.userData.baseOp*(.8+n*1.5);let o=.8+n*.4;r.scale.set(o,o,1)}let i=t.headlights!==!1;for(let r of s.headlights)r.spot.visible=i,r.beam.visible=i;for(let r of s.sprites.head)r.visible=i;for(let r of s.headMats)r.userData.baseEm===void 0&&(r.userData.baseEm=r.emissiveIntensity),r.emissiveIntensity=r.userData.baseEm*(i?1:.12)}var He=(s,e,t)=>s<e?e:s>t?t:s,Zs=(s,e,t)=>s+(e-s)*t,a1=[[900,84],[1500,98],[2500,114],[3800,132],[4800,149],[5600,154],[6400,142],[7200,120],[7800,92],[8200,58]],c1=[[900,210],[1800,300],[2600,372],[3200,404],[4400,410],[5600,398],[6500,360],[7200,300],[7800,215],[8e3,140]],ku={ae86:{id:"ae86",name:"AE86",mass:940,A:1.17,B:1.23,hcg:.5,Izz:1480,wheelR:.29,gears:[3.587,2.022,1.384,1,.861],final:4.3,eff:.88,torque:a1,idle:950,redline:8200,launchRpm:4700,upRpmLow:5900,upRpm:7450,downRpm:3050,shiftUp:.155,shiftDown:.085,maxSteer:.62,steerGain:1.22,ayRef:10.2,steerRate:5.4,steerReturn:7.6,counterRate:8.8,muF:1.14,muR:1.05,BF:7.9,CF:1.46,EF:.4,BR:7.2,CR:1.4,ER:.52,relaxF:.52,relaxR:.44,longGrip:.9,awdBase:0,awdMax:0,awdRate:0,brakeBias:.64,brakeForce:12400,handForce:.98,handGrip:.93,CdA:.68,Crr:.014,engBrake:620,rearSteer:0,yawDamp:.35,relief:1},r34:{id:"r34",name:"R34",mass:1570,A:1.4,B:1.265,hcg:.49,Izz:2520,wheelR:.325,gears:[3.827,2.36,1.685,1.312,1,.793],final:3.545,eff:.86,torque:c1,idle:900,redline:8e3,launchRpm:4300,upRpmLow:5600,upRpm:7500,downRpm:2900,shiftUp:.125,shiftDown:.075,maxSteer:.56,steerGain:1.2,ayRef:11.2,steerRate:5.1,steerReturn:7.8,counterRate:8.8,muF:1.24,muR:1.2,BF:8.4,CF:1.44,EF:.36,BR:8.2,CR:1.42,ER:.4,relaxF:.48,relaxR:.4,longGrip:.94,awdBase:.16,awdMax:.5,awdRate:9,brakeBias:.62,brakeForce:19500,handForce:.92,handGrip:.86,CdA:.72,Crr:.013,engBrake:900,rearSteer:.028,yawDamp:.45,relief:.86}};function l1(s,e){if(e<=s[0][0])return s[0][1];for(let t=1;t<s.length;t++)if(e<=s[t][0]){let n=(e-s[t-1][0])/(s[t][0]-s[t-1][0]);return Zs(s[t-1][1],s[t][1],n)}return s[s.length-1][1]*.6}function Em(s,e,t,n){let i=e*s;return Math.sin(t*Math.atan(i-n*(i-Math.atan(i))))}function Gu(s,e,t){let n=He((t-s)/(e-s),0,1);return n*n*(3-2*n)}var Tm={wallLeft:-4.03,wallRight:4.3},Am=4,ol=class{constructor(e="ae86"){this.profile=ku[e]||ku.ae86,this.events=[],this.telemetry={},this.assist=1,this._loc={frame:{}},this._loc2={frame:{}},this.resetOnRoad({x:0,y:0,z:0,h:0,grade:0},0)}setProfile(e){let t=ku[e];!t||t===this.profile||(this.profile=t,this.gear=Math.min(this.gear,t.gears.length),this.shiftTimer=0,this.alphaFLag=0,this.alphaRLag=0,this.axFilt=0,this.ayFilt=0,this.crashCooldown=0)}resetOnRoad(e,t=0){let n=-Math.cos(e.h),i=Math.sin(e.h);this.x=e.x+n*t,this.z=e.z+i*t,this.yaw=e.h,this.vx=0,this.vz=0,this.omega=0,this.steer=0,this.steerIn=0,this.steerTarget=0,this.steerLimit=this.profile.maxSteer,this.gear=1,this.rpm=this.profile.idle,this.shiftTimer=0,this.reverse=!1,this.reverseHold=0,this.s=0,this.d=t,this.roadY=e.y,this.roadHeading=e.h,this.grade=e.grade||0,this.vLong=0,this.vLat=0,this.speed=0,this.beta=0,this.alphaF=0,this.alphaR=0,this.alphaFLag=0,this.alphaRLag=0,this.axFilt=0,this.ayFilt=0,this.wheelSpin=0,this.ax=0,this.ay=0,this.driveF=0,this.Dr=0,this.Df=0,this.fx=e,this.crashCooldown=0,this.lastCollision=0,this.scrape=0,this.contactX=this.x,this.contactZ=this.z,this.contactSide=-1,this.shifting=0,this.revCut=0,this.awd=this.profile.awdBase,this.susp={heave:0,heaveV:0,heaveT:0,pitch:0,pitchV:0,roll:0,rollV:0},this.heave=0,this.pitch=0,this.roll=0,this.bump=0,this._dbg={omegaCmd:null,bT:0,into:0,Fy:0,FyF:0,FyR:0,Dr:0,Df:0,sliding:0}}step(e,t,n,i=this.s){this.events.length=0;let r=Math.min(Math.max(e,1e-4),.05)/Am;for(let o=0;o<Am;o++)this._sub(r,t,n,i)}_relief(e,t){return .0052*Math.sin(1.13*e+.29*t+1.6*Math.sin(.28*e))+.0034*Math.cos(1.97*e+.93*t+.86*Math.sin(.72*t))+.0042*Math.sin(.64*e-.81*t)*Math.sin(.19*e+1.13*t)+.0016*Math.sin(4.31*e+1.7*t)}_sub(e,t,n,i){let r=this.profile,o=r.mass,a=r.A+r.B,c=r.wheelR,l=this.yaw,h=Math.sin(l),u=Math.cos(l),f=-Math.cos(l),d=Math.sin(l),g=this.vx*h+this.vz*u,v=this.vx*f+this.vz*d,m=Math.hypot(this.vx,this.vz),p=He(g/2.2,-1,1),y=Math.abs(g)>1.2?Math.atan2(v,Math.abs(g)):0,x=He((Math.abs(y)-.05)/.22,0,1),b=Gu(1,4.2,m),A=He(t.steer||0,-1,1),w=Math.abs(g),E=r.steerGain*r.ayRef*a/(w*w+1.2),S=1/Math.sqrt(1/(r.maxSteer*r.maxSteer)+1/(E*E)),_=He((Math.abs(y)-.05)/.2,0,1),M=Math.max(0,Math.sign(A)*Math.sign(y))*_*He(m/6,0,1);S=Math.min(r.maxSteer,S*(1+1.9*M)+.02*M);let R=A===0?r.steerReturn:A*this.steerIn<0?r.counterRate:Math.abs(A)>Math.abs(this.steerIn)?r.steerRate:r.steerRate*1.3;R*=Zs(1,.78,He(m/38,0,1));let U=A-this.steerIn,z=R*e;this.steerIn+=He(U,-z,z),this.steerLimit=S;let T=S*this.steerIn;this.steer=T,this.steerTarget=A*S;let P=He(t.throttle||0,0,1),N=He(t.brake||0,0,1),F=He(t.hand||0,0,1),H=Math.abs(g)/(2*Math.PI*c),O=r.gears.length;if(this.shiftTimer>0&&(this.shiftTimer=Math.max(0,this.shiftTimer-e)),this.reverse?P>.05&&g>-1.4&&(this.reverse=!1,this.reverseHold=0):N>.1&&P<.05&&g<=.45&&m<1.2?(this.reverseHold+=e,this.reverseHold>.22&&(this.reverse=!0,this.gear=1,this.shiftTimer=0)):this.reverseHold=0,!this.reverse&&this.shiftTimer<=0){let It=r.gears[this.gear-1]*r.final,ct=H*60*It;if(ct>7600&&this.gear<O&&P>.2&&x<.75)this.gear++,this.shiftTimer=r.shiftUp;else{let Ei=Zs(r.upRpmLow,r.upRpm,Math.pow(P,.8));ct>Ei&&this.gear<O&&x<.6?(this.gear++,this.shiftTimer=r.shiftUp):this.gear>1&&(ct<r.downRpm||P>.82&&ct<3350)&&H*60*r.gears[this.gear-2]*r.final<r.redline-900&&(this.gear--,this.shiftTimer=r.shiftDown)}}let V=r.gears[this.gear-1]*r.final,K=H*60*V,W,B=this.shiftTimer>0,q=!this.reverse&&this.gear===1&&P>.05&&K<r.launchRpm*(.55+.45*P),Z=B&&this.shiftTimer>r.shiftUp*.45;this.reverse?W=r.idle+260+Math.min(2200,Math.abs(g)*240)+P*600:q?(W=r.idle+(r.launchRpm-r.idle)*(.55+.45*P),W=Math.max(W,K+500*P)):(W=K,B&&(W=Math.min(K,r.redline))),W=He(W,r.idle,r.redline+60),this.rpm+=(W-this.rpm)*Math.min(1,e*(B?20:16)),!this.reverse&&K>=r.redline&&(this._limT=(this._limT||0)+e,this.rpm=r.redline-130+80*Math.sin(this._limT*62)),this.shifting=B?1:0;let te=0;if(!this.reverse&&!Z){let It=l1(r.torque,Math.min(r.redline,this.rpm)),ct=1;K>=r.redline?ct=.12:K>r.redline-180&&(ct=Zs(1,.35,(K-(r.redline-180))/180)),B&&(ct*=.06),te=P*It*V*r.eff/c*ct,q&&(te=Math.min(te,It*V*r.eff/c*ct))}let Q=0,he=0;if(this.reverse)N>.04&&(Q=-N*.55*(r.mass*4.2)),P>.04&&g<-.05&&(he+=P*r.brakeForce);else if(P>.02&&(Q=te),N>.02&&g>-.2&&(he+=N*r.brakeForce),P<.05&&g>.8){let It=r.engBrake*(.35+.65*He(this.rpm/r.redline,0,1))*r.gears[this.gear-1];Q-=It}let ce=F>.05&&Math.abs(g)>1.2?He((F-.05)/.95,0,1):0,Te=He(Q/o,-12,12),k=He(o*this.axFilt*r.hcg/a,-.3*o*9.81,.3*o*9.81),be=Math.max(500,o*9.81*(r.B/a)-k),se=Math.max(500,o*9.81*(r.A/a)+k),Se=o*9.81*.5,ue=He(1.04-.15*(be/Se-1),.82,1.14),Ge=He(1.04-.15*(se/Se-1),.82,1.14),Be=r.muF*ue*be,D=r.muR*Ge*se,C=Math.max(Math.abs(g),2.6),Y=v-this.omega*r.A,oe=v+this.omega*r.B,ne=Math.atan2(Y,C)-T*p,re=Math.atan2(oe,C),Ae=1-Math.exp(-e*(Math.abs(g)/r.relaxF+3)),ge=1-Math.exp(-e*(Math.abs(g)/r.relaxR+3));this.alphaFLag+=(ne-this.alphaFLag)*Ae,this.alphaRLag+=(re-this.alphaRLag)*ge;let we=Zs(ne,this.alphaFLag,.78),De=Zs(re,this.alphaRLag,.78),qe=Math.max(0,Q)*(1-this.awd),ae=He((qe-D*.86)/Math.max(D*.3,1),0,1),gt=Math.max(x*.75,Math.max(0,-re)*1.1,ae),nt=this.reverse?0:He(r.awdBase+r.awdMax*He(gt,0,1),0,r.awdMax);this.awd+=(nt-this.awd)*(1-Math.exp(-e*r.awdRate));let We=Math.max(0,Q)*this.awd,Ie=Q-We,Re=g>=0?1:-1,Ye=Math.abs(g)*o/Math.max(e,1e-4),mt=Math.min(he*r.brakeBias,Ye*r.brakeBias*.96),Ct=Math.min(he*(1-r.brakeBias),Ye*(1-r.brakeBias)*.96),Ke,fe=D;if(ce>0){let It=ce*r.handForce*fe;Ke=-Re*Math.min(It+Ct,Ye*.92),Ie>0&&ce<.5&&(Ke+=Math.min(Ie,fe*.35))}else Ke=He(Ie-Re*Ct,-fe,fe);let G=Be,_e=He(We-Re*mt,-G,G),Me=He(Math.abs(Ke)/Math.max(fe,1),0,1),Oe=He(Math.abs(_e)/Math.max(G,1),0,1),Ne=Math.sqrt(Math.max(.015,1-r.longGrip*Me*Me));Ne*=1-r.handGrip*ce;let st=He((N-.06)/.74,0,1)*Gu(.25,.9,Math.abs(A))*He((Math.abs(g)-5.5)/5,0,1);Ne*=1-.26*st;let vt=Math.sqrt(Math.max(.02,1-.86*Oe*Oe)),Xt=r.rearSteer?-He(this.omega*Math.abs(g)*.0022,-1,1)*r.rearSteer*p:0,Zt=-Em(we,r.BF,r.CF,r.EF)*Be*vt,xt=-Em(De+Xt,r.BR,r.CR,r.ER)*D*Ne,Jt=Math.cos(T),Dn=Math.sin(T),or=Ke+_e*Jt-Zt*Dn,ar=xt+_e*Dn+Zt*Jt;or-=.5*1.2*r.CdA*Math.abs(g)*g,or-=Re*(Math.abs(g)>.05?r.Crr*o*9.81:0),ar-=v*(3+Math.abs(v)*2.2);let ci=n.locate(this.x,this.z,i,this._loc),Zi=ci.frame;i=ci.s,this.s=ci.s,this.d=ci.d,this.roadY=Zi.y,this.roadHeading=Zi.h,this.grade=Zi.grade;let Si=Zi.grade||0,uo=1/(1+Si*Si),fo=this.yaw-Zi.h,_l=9.81*Si*uo*Math.cos(fo),Ml=9.81*Si*uo*Math.sin(fo)*-1,po=or/o+_l,I=ar/o+Ml,j=po*h+I*f,$=po*u+I*d;if(m<1.4){let It=this.vx*f+this.vz*d,ct=Math.exp(-e*10*(1.4-m));j-=f*It*(1-ct)/e,$-=d*It*(1-ct)/e}let J=(-r.A*Zt*Jt+r.B*xt)/r.Izz;J-=this.omega*(r.yawDamp+x*.95+(1-b)*1.8);let Ee=-g*Math.tan(T)/a,Pe=Zs(Ee,this.omega+J*e,b),Fe=null,ke=0,Ze=0;if(this.assist>0&&!this.reverse&&Math.abs(g)>4&&m>5&&(Math.abs(y)>.075||st>.2)){let It=Math.abs(y)>.02?Math.sign(y):-Math.sign(A),ct=-A*It,Ei=He((P-.12)/.55,0,1),Rs=Ei>.02,bn;Rs?(ct>=0?bn=(.16+.26*ct)*(.5+.5*Ei):bn=Math.max(.015,.16*(1-Math.abs(ct))*(.4+.6*Ei)),st>.02&&ct>0&&(bn+=.12*st*ct)):st>.02&&ct>0?bn=.07+.28*st*(.45+.55*ct):ct>=0?bn=.07+.05*ct:bn=.03,ce>.05&&(bn+=.12*ce*(ct>=0?1:-.6)),bn=Math.max(0,bn);let Cs=It*bn,es=y-Cs,ts=He(-(ar/o)/Math.max(g,4)-es*(5+1.8*st),-2.4,2.4),lr=this.assist*(Rs?1:.72)*(ct<0?1.55:1)*(1+.3*st),hr=st>0?He((st-.2)/.25,0,1)*He((Math.abs(y)-.004)/.03,0,1)*He(ct,0,1):0,xa=Math.max(He((Math.abs(y)-.075)/.07,0,1),hr),va=(1-Math.exp(-e*(4.4+3.2*x)*lr))*xa;Pe+=(ts-Pe)*va,Fe=ts,ke=Cs,Ze=ct}if(this.omega=He(Pe,-4.6,4.6),this.yaw+=this.omega*e,this.vx+=j*e,this.vz+=$*e,!this.reverse&&P<.04&&N<.04&&Math.abs(g)<.95&&m<1.3){let It=Math.exp(-e*18);this.vx*=It,this.vz*=It,Math.hypot(this.vx,this.vz)<.32&&(this.vx=0,this.vz=0)}this.x+=this.vx*e,this.z+=this.vz*e;let Xe=n.locate(this.x,this.z,ci.s,this._loc2);this.s=Xe.s,this.d=Xe.d,this.roadY=Xe.frame.y;let yt=Xe.frame,vn=n.wallLeft!==void 0?n.wallLeft:Tm.wallLeft,Gt=n.wallRight!==void 0?n.wallRight:Tm.wallRight;this.crashCooldown>0&&(this.crashCooldown-=e),this.scrape=Math.max(0,this.scrape-e*3.2);{let It=Math.sin(yt.h),ct=Math.cos(yt.h),Ei=-ct,Rs=It,bn=this.vx*It+this.vz*ct,Cs=this.vx*Ei+this.vz*Rs,es=0,ts=0,lr=0,hr=0,xa=!1,va=2.06,tf=.86;for(let nf=0;nf<2;nf++){let sf=this.yaw-yt.h,rf=Math.cos(sf),of=Math.sin(sf),af=!1;for(let ya=0;ya<4;ya++){let _a=ya<2?va:-va,Ma=ya&1?-tf:tf,ba=_a*rf+Ma*of,_o=-_a*of+Ma*rf,Sa=this.d+_o,Nn=0,Mo=0;if(Sa<vn?(Nn=1,Mo=vn-Sa):Sa>Gt&&(Nn=-1,Mo=Sa-Gt),!Nn)continue;af=!0,xa=!0,this.x+=Ei*Nn*Mo,this.z+=Rs*Nn*Mo,this.d+=Nn*Mo;let e0=Cs-this.omega*ba,bo=-Nn*e0,bl=this.x+Math.sin(this.yaw)*_a-Math.cos(this.yaw)*Ma,Sl=this.z+Math.cos(this.yaw)*_a+Math.sin(this.yaw)*Ma;if(this.contactSide=Nn>0?-1:1,this.contactX=bl,this.contactZ=Sl,bo>.02){let wl=Nn>0,t0=(wl?.26:.1)*Gu(.5,5,bo),cf=wl?.18:.32,wa=r.Izz*(wl?2.6:3),Ea=(1+t0)*bo/(1/o+ba*ba/wa);Cs+=Nn*Ea/o,this.omega-=ba*Nn*Ea/wa;let n0=bn+this.omega*_o,lf=He(-n0/(1/o+_o*_o/wa),-cf*Ea,cf*Ea);bn+=lf/o,this.omega+=_o*lf/wa,bo>es&&(es=bo,ts=Nn>0?-1:1,lr=bl,hr=Sl)}ts||(ts=Nn>0?-1:1,lr=bl,hr=Sl)}if(!af)break}this.vx=It*bn+Ei*Cs,this.vz=ct*bn+Rs*Cs,this.omega=He(this.omega,-4.6,4.6),xa&&(this.scrape=Math.max(this.scrape,He(.34+es*.16,.34,1)),this.contactX=lr,this.contactZ=hr),ts&&es>.8&&this.crashCooldown<=0&&(this.events.push({type:"impact",strength:es,side:ts,x:lr,z:hr}),this.lastCollision=es,this.crashCooldown=.22)}let yn=this.yaw,Pt=Math.sin(yn),$e=Math.cos(yn),mo=-Math.cos(yn),Lt=Math.sin(yn),kn=this.vx*Pt+this.vz*$e,go=this.vx*mo+this.vz*Lt,Ji=po,cr=I;this.axFilt+=(He(Ji,-14,14)-this.axFilt)*Math.min(1,e*11),this.ayFilt+=(He(cr,-16,16)-this.ayFilt)*Math.min(1,e*9);let rt=this.susp,wi=He(-this.axFilt*.0065,-.067,.058),xo=He(-this.ayFilt*.0048,-.072,.072),Pn=this.s,vo=this.d,ga=Math.cos(yn-yt.h),yo=Math.sin(yn-yt.h),Wm=r.A+r.B,Qi=.8,$i=(It,ct)=>this._relief(Pn+It*ga-ct*yo,vo+It*yo+ct*ga),Xm=($i(r.A*.9,-Qi)+$i(r.A*.9,Qi)+$i(-r.B*.9,-Qi)+$i(-r.B*.9,Qi))*.25*this.profile.relief,qm=($i(r.A*.9,-Qi)+$i(r.A*.9,Qi)-($i(-r.B*.9,-Qi)+$i(-r.B*.9,Qi)))/(2*Wm)*this.profile.relief,$u=He(m/16,0,1);rt.heaveT=Xm*$u;let Ym=168,Km=20,jm=190,Zm=21,Jm=205,Qm=22;rt.heaveV+=(Ym*(rt.heaveT-rt.heave)-Km*rt.heaveV)*e,rt.heave+=rt.heaveV*e,rt.pitchV+=(jm*(wi-rt.pitch)-Zm*rt.pitchV)*e,rt.pitch+=rt.pitchV*e,rt.rollV+=(Jm*(xo-rt.roll)-Qm*rt.rollV)*e,rt.roll+=rt.rollV*e,this.heave=rt.heave,this.pitch=He(rt.pitch,-.11,.11),this.roll=He(rt.roll,-.11,.11),this.bump=He(qm*$u*60+rt.heaveV*.35,-1,1),this.vLong=kn,this.vLat=go,this.speed=Math.hypot(this.vx,this.vz),this.beta=Math.abs(kn)>1.5?Math.atan2(go,Math.abs(kn)):0,this.alphaF=we,this.alphaR=De;let $m=Math.max(0,Ie-fe)/(fe+1);this.wheelSpin=He($m*2.2+(q?P*.55*(1-this.awd):0)+(Math.abs(kn)<2.5&&P>.6?P*.35*(1-this.awd):0),-1,3),this.ax=He(Ji,-14,14),this.ay=He(cr,-16,16),this.driveF=Q,this.Dr=fe,this.Df=Be,this.fx=yt;let ef=Math.abs(oe);this.telemetry={speed:this.speed,vLong:this.vLong,vLat:this.vLat,beta:this.beta,alphaR:De,alphaF:we,steer:this.steer,wheelAngle:T,steerInput:this.steerIn,steerLimit:S,rpm:this.rpm,gear:this.gear,reverse:this.reverse,throttle:P,brake:N,hand:F,rearSlipSpeed:ef,wheelSpin:this.wheelSpin,shifting:B,drifting:this.speed>6.5&&Math.abs(this.beta)>.16&&!this.reverse,sliding:ef>2.2||Math.abs(this.beta)>.14,omegaCmd:Fe,bT:ke,into:Ze,Fy:ar,Dr:fe,Df:Be,frontLoad:be,rearLoad:se,awd:this.awd,scrape:this.scrape,heave:this.heave,pitch:this.pitch,roll:this.roll,brakeDrift:st}}};function h1(s=2800){let e=hn(4242),t=new jt(1,1),n=new Ms;n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv);let i=new Float32Array(s*3),r=new Float32Array(s),o=new Float32Array(s);for(let l=0;l<s;l++)i[l*3]=e()*36,i[l*3+1]=e()*20,i[l*3+2]=e()*40,r[l]=e(),o[l]=.2+e()*e()*.72;n.setAttribute("aOffset",new en(i,3)),n.setAttribute("aSpeed",new en(r,1)),n.setAttribute("aLen",new en(o,1)),n.instanceCount=s,n.boundingSphere=new Wt(new L,1e6);let a=new ht({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:Vn,uniforms:{uTime:{value:0},uCam:{value:new L},uWind:{value:new L(2.6,0,1.1)},uOpacity:{value:.26},uColor:{value:new me(12372690)}},vertexShader:`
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
    `}),c=new Ce(n,a);return c.frustumCulled=!1,c.renderOrder=9,c.name="rain",c}var Vu=class{constructor(e,t=90){this.N=t,this.rng=hn(771);let n=new jt(1,1),i=this.geo=new Ms;i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("uv",n.attributes.uv),this.aPos=new en(new Float32Array(t*3),3),this.aData=new en(new Float32Array(t*3),3),this.aPos.setUsage(ii),this.aData.setUsage(ii),i.setAttribute("iPos",this.aPos),i.setAttribute("iData",this.aData),i.instanceCount=0,i.boundingSphere=new Wt(new L,1e6);let r=new ht({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:pn,side:lt,uniforms:{},vertexShader:`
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
      `});this.mesh=new Ce(i,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.name="rainSplash",e.add(this.mesh),this.list=[];for(let o=0;o<t;o++)this.list.push({alive:!1,x:0,y:0,z:0,age:0,life:.4,size:.2,alpha:.7});this.cursor=0}spawn(e,t,n){let i=this.rng,r=null;for(let o=0;o<this.N;o++){let a=this.list[this.cursor];if(this.cursor=(this.cursor+1)%this.N,!a.alive){r=a;break}}r&&(r.alive=!0,r.x=e,r.y=t,r.z=n,r.age=0,r.life=.24+i()*.24,r.size=.11+i()*.15,r.alpha=.34+i()*.28)}update(e){let t=0,n=this.aPos.array,i=this.aData.array;for(let r=0;r<this.N;r++){let o=this.list[r];if(o.alive){if(o.age+=e,o.age>=o.life){o.alive=!1;continue}n[t*3]=o.x,n[t*3+1]=o.y,n[t*3+2]=o.z,i[t*3]=o.size,i[t*3+1]=o.age/o.life,i[t*3+2]=o.alpha,t++}}this.geo.instanceCount=t,this.aPos.needsUpdate=!0,this.aData.needsUpdate=!0}};function u1(s=520){let e=hn(31337),t=new jt(1,1),n=new Ms;n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv);let i=new Float32Array(s*3),r=new Float32Array(s*4);for(let c=0;c<s;c++)i[c*3]=e()*32,i[c*3+1]=e()*14,i[c*3+2]=e()*32,r[c*4]=e(),r[c*4+1]=.055+e()*.075,r[c*4+2]=e(),r[c*4+3]=e();n.setAttribute("aOff",new en(i,3)),n.setAttribute("aSeed",new en(r,4)),n.instanceCount=s,n.boundingSphere=new Wt(new L,1e6);let o=new ht({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:Vn,side:lt,uniforms:{uTime:{value:0},uCam:{value:new L},uAmount:{value:0},uTint:{value:new me(1,.82,.88)}},vertexShader:`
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
    `}),a=new Ce(n,o);return a.frustumCulled=!1,a.renderOrder=8,a.name="petals",a}var al=null;function f1(){if(al)return al;let s=document.createElement("canvas");s.width=256,s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(128,64,4,128,64,124);return t.addColorStop(0,"rgba(255,255,255,0.55)"),t.addColorStop(.45,"rgba(255,255,255,0.26)"),t.addColorStop(.8,"rgba(255,255,255,0.07)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.save(),e.translate(128,64),e.scale(1,.5),e.translate(-128,-64),e.fillRect(0,0,256,128),e.restore(),al=new cn(s),al}var cl=class{constructor(e){this.scene=e,this.group=new At,this.group.name="weather",e.add(this.group),this.rain=h1(2800),this.group.add(this.rain),this.petals=u1(520),this.group.add(this.petals),this.splashes=new Vu(e,90),this.rainAmt=1,this.petalAmt=0,this.mistScale=1,this.time=0,this.spawnAcc=0,this._f={};let t=hn(909);this.mists=[];let n=f1();for(let i=0;i<18;i++){let r=new Bi({map:n,color:14673380,transparent:!0,opacity:.05+t()*.065,depthWrite:!1,depthTest:!0,fog:!1,blending:Vn,rotation:(t()-.5)*.5}),o=new ps(r),a=16+t()*22,c=a*(.32+t()*.16);o.scale.set(a,c,1),o.renderOrder=5,this.group.add(o),this.mists.push({s:o,x:(t()-.5)*46,y:-1.5+t()*9,z:-40+t()*62,vx:.5+t()*1.1,vz:-.25-t()*.5,base:o.material.opacity,ph:t()*6.28})}}setRainAmount(e){this.rainAmt=Math.max(0,Math.min(1,e)),this.rain.material.uniforms.uOpacity.value=.26*this.rainAmt,this.rain.visible=this.rainAmt>.01}setMode(e){if(!e)return;this.setRainAmount(e.rain),this.petalAmt=e.petals||0;let t=this.petals.material.uniforms;t.uAmount.value=this.petalAmt,this.petals.visible=this.petalAmt>.01,e.id==="fuji"?t.uTint.value.setRGB(1,.86,.9):e.id==="sakura"?t.uTint.value.setRGB(1,.8,.87):t.uTint.value.setRGB(1,.82,.88),this.mistScale=e.mistScale??1;for(let n of this.mists)n.s.material.color.set(e.mist??14673380),n.s.material.opacity=n.base*this.mistScale}update(e,t,n,i){this.time+=e;let r=this.rain.material.uniforms;r.uTime.value=this.time,r.uCam.value.copy(t.position);let o=this.petals.material.uniforms;o.uTime.value=this.time,o.uCam.value.copy(t.position);let a=t.position.x,c=t.position.y,l=t.position.z;for(let h of this.mists){h.x+=h.vx*e,h.z+=h.vz*e,h.x>26&&(h.x-=52),h.z<-46&&(h.z+=72);let u=h.s;u.position.set(a+h.x,c+h.y+Math.sin(this.time*.21+h.ph)*.6,l+h.z),u.material.opacity=h.base*this.mistScale*(.8+.2*Math.sin(this.time*.33+h.ph))}if(n&&i!==void 0){this.spawnAcc+=e*78*this.rainAmt;let h=0,u=this.splashes.rng,f=this._f;for(;this.spawnAcc>=1&&h++<5;){this.spawnAcc-=1;let d=i-3+u()*u()*34,g=-4.15+u()*8.3;n.frameAt(d,f);let v=g,m=f.y+.012-Math.abs(v)*.006+(1-Math.abs(v)/4.3)*.035+.012;this.splashes.spawn(f.x+f.rx*v,m,f.z+f.rz*v)}}this.splashes.update(e)}};var Es=340;function d1(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=hn(1337);t.globalCompositeOperation="lighter";for(let i=0;i<96;i++){let r=n()*Math.PI*2,o=Math.sqrt(n())*256*.235,a=256*.5+Math.cos(r)*o,c=256*.5+Math.sin(r)*o*.94,l=256*(.09+n()*.16),h=t.createRadialGradient(a,c,0,a,c,l),u=.05+n()*.085;h.addColorStop(0,`rgba(255,255,255,${u})`),h.addColorStop(.55,`rgba(255,255,255,${u*.55})`),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.beginPath(),t.arc(a,c,l,0,Math.PI*2),t.fill()}{let i=document.createElement("canvas");i.width=i.height=256;let r=i.getContext("2d");r.globalCompositeOperation="lighter";for(let a=0;a<46;a++){let c=n()*Math.PI*2,l=Math.sqrt(n())*256*.2,h=256*.5+Math.cos(c)*l,u=256*.5+Math.sin(c)*l*.92,f=256*(.17+n()*.15),d=r.createRadialGradient(h,u,f*.2,h,u,f);d.addColorStop(0,"rgba(255,255,255,0.95)"),d.addColorStop(.62,"rgba(255,255,255,0.72)"),d.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=d,r.beginPath(),r.arc(h,u,f,0,Math.PI*2),r.fill()}t.globalCompositeOperation="destination-in",t.drawImage(i,0,0);let o=t.createRadialGradient(256*.5,256*.5,256*.27,256*.5,256*.5,256*.495);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,256,256),t.globalCompositeOperation="source-over"}{let i=t.getImageData(0,0,256,256);for(let r=0;r<i.data.length;r+=4)i.data[r+3]=Math.min(255,Math.round(255*Math.pow(i.data[r+3]/255,.7)*1.3));t.putImageData(i,0,0)}return new cn(e)}function p1(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,244,210,0.95)"),t.addColorStop(.42,"rgba(255,170,70,0.42)"),t.addColorStop(1,"rgba(255,110,20,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new cn(s)}var ll=class{constructor(e,t,n){this.scene=e,this.rng=hn(2024),this.floorY=.03;let i=new jt(1,1),r=this.geo=new Ms;r.index=i.index,r.setAttribute("position",i.attributes.position),r.setAttribute("uv",i.attributes.uv),this.aPos=new en(new Float32Array(Es*3),3),this.aData=new en(new Float32Array(Es*4),4),this.aTint=new en(new Float32Array(Es*3),3),this.aPos.setUsage(ii),this.aData.setUsage(ii),this.aTint.setUsage(ii),r.setAttribute("iPos",this.aPos),r.setAttribute("iData",this.aData),r.setAttribute("iTint",this.aTint),r.instanceCount=0,r.boundingSphere=new Wt(new L,1e6);let o=new ht({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:Vn,uniforms:{uMap:{value:d1()},uFogColor:{value:new me(t)},uFogDensity:{value:n}},vertexShader:`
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
      `});this.mesh=new Ce(r,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.name="smoke",e.add(this.mesh),this.P=[];for(let l=0;l<Es;l++)this.P.push({alive:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:1,s0:.5,s1:2,a0:.4,rot:0,rotV:0,drag:1.8,rise:.4,r:1,g:1,b:1,grow:.7,fadeIn:.12,seed:0});this.cursor=0;let a=150;this.sparks={N:a,list:[],cursor:0};let c=new Ve;this.spPos=new Float32Array(a*3).fill(-9999),this.spCol=new Float32Array(a*3),c.setAttribute("position",new Ue(this.spPos,3)),c.setAttribute("color",new Ue(this.spCol,3)),this.sparkPoints=new Xr(c,new Ws({map:p1(),color:16777215,vertexColors:!0,size:.13,sizeAttenuation:!0,transparent:!0,opacity:1,blending:pn,depthWrite:!1,fog:!1})),this.sparkPoints.frustumCulled=!1,this.sparkPoints.renderOrder=8,e.add(this.sparkPoints);for(let l=0;l<a;l++)this.sparks.list.push({alive:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:.5,heat:1})}setFog(e,t){this.mesh.material.uniforms.uFogColor.value.set(e),this.mesh.material.uniforms.uFogDensity.value=t}clear(){for(let t of this.P)t.alive=!1;this.cursor=0,this.geo.instanceCount=0;for(let t of this.sparks.list)t.alive=!1;let e=this.spPos;for(let t=0;t<e.length;t++)e[t]=-9999;this.spCol.fill(0),this.sparkPoints.geometry.attributes.position.needsUpdate=!0,this.sparkPoints.geometry.attributes.color.needsUpdate=!0}_emit(e,t,n,i,r,o,a){let c=null;for(let h=0;h<Es;h++){let u=this.P[this.cursor];if(this.cursor=(this.cursor+1)%Es,!u.alive){c=u;break}}c||(c=this.P[this.cursor],this.cursor=(this.cursor+1)%Es),c.alive=!0,c.x=e,c.y=t,c.z=n,c.vx=i,c.vy=r,c.vz=o,c.age=0,c.life=a.life,c.s0=a.s0,c.s1=a.s1,c.a0=a.a0,c.rot=a.rot??this.rng()*6.28,c.rotV=a.rotV??(this.rng()-.5)*.8,c.drag=a.drag??1.9,c.rise=a.rise??.55,c.grow=a.grow??.72,c.fadeIn=a.fadeIn??.1,c.seed=this.rng();let l=a.tint||[1,1,1];return c.r=l[0],c.g=l[1],c.b=l[2],c}tyreSmoke(e,t,n,i,r,o,a,c=1){let l=this.rng,h=c>.9?2:1;for(let u=0;u<h;u++){let f=.55+l()*1.4;this._emit(e+(l()-.5)*.42,t+.08+l()*.14,n+(l()-.5)*.48,i*.52+o*f*.8+(l()-.5)*.8,.34+l()*.74,r*.52+a*f*.8+(l()-.5)*.8,{life:1.15+l()*1.1,s0:.34+l()*.22,s1:1.9+l()*1.55,a0:(.44+l()*.18)*(.6+.4*c),tint:[.95+l()*.04,.96+l()*.03,.98+l()*.02],drag:1.85+l()*.5,rise:.4+l()*.36,grow:.68,fadeIn:.04,rotV:(l()-.5)*1})}}tyreMist(e,t,n,i,r,o,a,c=1){let l=this.rng;this._emit(e+(l()-.5)*.6,t+.05+l()*.08,n+(l()-.5)*.6,i*.46+o*(.5+l()*1),.08+l()*.24,r*.46+a*(.5+l()*1),{life:1.5+l()*1.15,s0:.3+l()*.2,s1:2.5+l()*1.8,a0:(.17+l()*.12)*(.5+.5*c),tint:[.9+l()*.04,.92+l()*.03,.95+l()*.02],drag:1.5+l()*.4,rise:.08+l()*.14,grow:.86,fadeIn:.12,rotV:(l()-.5)*.5})}spray(e,t,n,i,r,o=1){let a=this.rng;this._emit(e+(a()-.5)*.3,t+.06,n+(a()-.5)*.3,i*.36+(a()-.5)*.9,.6+a()*.9*o,r*.36+(a()-.5)*.9,{life:.55+a()*.62,s0:.22+a()*.18,s1:1.25+a()*1.05,a0:.13+a()*.09,tint:[.86,.9,.95],drag:2.3,rise:.25,grow:.8,fadeIn:.08,rotV:(a()-.5)*.6})}burst(e,t,n,i,r,o=1){let a=this.rng,c=Math.min(10,3+Math.floor(o*1.6));for(let l=0;l<c;l++){let h=(.8+a()*2.6)*(.5+o);this._emit(e,t+.1+a()*.3,n,i*h+(a()-.5)*2.2,.6+a()*1.8,r*h+(a()-.5)*2.2,{life:.75+a()*.75,s0:.3+a()*.25,s1:1.5+a()*1.35,a0:.22+a()*.15,tint:[.88,.88,.86],drag:2.4,rise:.15,grow:.74,fadeIn:.03,rotV:(a()-.5)*1.8})}}sparkBurst(e,t,n,i,r,o=1){let a=this.rng,c=this.sparks,l=Math.min(28,7+Math.floor(o*8));for(let h=0;h<l;h++){let u=c.list[c.cursor];c.cursor=(c.cursor+1)%c.N,u.alive=!0,u.age=0,u.life=.28+a()*.55,u.x=e,u.y=t+a()*.15,u.z=n;let f=1.2+a()*4.8*Math.min(2.4,.6+o);u.vx=(i+(a()-.5)*1.3)*f,u.vy=.8+a()*2.9,u.vz=(r+(a()-.5)*1.3)*f,u.heat=.75+a()*.35}}update(e){let t=0,n=this.aPos.array,i=this.aData.array,r=this.aTint.array;for(let l=0;l<Es;l++){let h=this.P[l];if(!h.alive)continue;if(h.age+=e,h.age>=h.life){h.alive=!1;continue}let u=Math.exp(-h.drag*e);h.vx*=u,h.vz*=u,h.vy=h.vy*u+h.rise*e,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e,h.rot+=h.rotV*e;let f=h.age/h.life,d=1-Math.pow(1-f,1.9),g=h.s0+(h.s1-h.s0)*d*(.6+.4*h.grow+(1-h.grow)*.5),v=Math.min(1,f/Math.max(.001,h.fadeIn)),m=Math.pow(Math.max(0,1-f),1.55),p=h.a0*v*m;p<.003||(n[t*3]=h.x,n[t*3+1]=h.y,n[t*3+2]=h.z,i[t*4]=g,i[t*4+1]=h.rot,i[t*4+2]=p,i[t*4+3]=h.seed,r[t*3]=h.r,r[t*3+1]=h.g,r[t*3+2]=h.b,t++)}this.geo.instanceCount=t,this.aPos.needsUpdate=!0,this.aData.needsUpdate=!0,this.aTint.needsUpdate=!0,this.aPos.addUpdateRange?.(0,t*3);let o=this.sparks,a=this.spPos,c=this.spCol;for(let l=0;l<o.N;l++){let h=o.list[l];if(!h.alive){a[l*3+1]=-9999;continue}if(h.age+=e,h.age>=h.life){h.alive=!1,a[l*3+1]=-9999,c[l*3]=c[l*3+1]=c[l*3+2]=0;continue}h.vy-=12.5*e,h.vx*=.985,h.vz*=.985,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e;let u=this.floorY!==void 0?this.floorY:.03;h.y<u&&(h.y=u,h.vy=Math.abs(h.vy)*.35,h.vx*=.6,h.vz*=.6),a[l*3]=h.x,a[l*3+1]=h.y,a[l*3+2]=h.z;let f=1-h.age/h.life,d=f*f*h.heat;c[l*3]=Math.min(1.6,1.55*d+.08*f),c[l*3+1]=Math.min(1.2,.95*d*f+.16*d),c[l*3+2]=Math.min(1,.5*d*d*f)}this.sparkPoints.geometry.attributes.position.needsUpdate=!0,this.sparkPoints.geometry.attributes.color.needsUpdate=!0}};var Wu={ae86:{lz:-2.3,lx:.6,half:.25,life:.78,power:.46},r34:{lz:-2.48,lx:.62,half:.21,life:.62,power:.26}},so=96,Js=2,m1=4.3,g1=.045;function Rm(s,e){return s.y+.012-Math.abs(e)*.006+(1-Math.min(1,Math.abs(e)/m1))*.035+.034}var x1=`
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
`,v1=`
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
`,hl=class{constructor(e){this.time=0,this.gain=1,this.carGain=1,this.carId="ae86",this.pts=[[],[]],this.travel=[0,0],this.intensity=0,this.boostVis=0;let t=Js*so*2;this.pos=new Float32Array(t*3),this.uv=new Float32Array(t*2),this.data=new Float32Array(t*3);for(let o=0;o<t;o++)this.data[o*3]=-1e3;let n=new Uint16Array((so-1)*Js*6),i=0;for(let o=0;o<so-1;o++)for(let a=0;a<Js;a++){let c=a*so*2+o*2;n[i++]=c,n[i++]=c+2,n[i++]=c+1,n[i++]=c+1,n[i++]=c+2,n[i++]=c+3}let r=this.geometry=new Ve;r.setAttribute("position",new Ue(this.pos,3).setUsage(ii)),r.setAttribute("uv",new Ue(this.uv,2).setUsage(ii)),r.setAttribute("aData",new Ue(this.data,3).setUsage(ii)),r.setIndex(new Ue(n,1)),r.setDrawRange(0,0),r.boundingSphere=new Wt(new L,1e6),this.material=new ht({uniforms:{uTime:{value:0},uColor:{value:new me(.86,.045,.02)},uHead:{value:new pe(0,0)}},vertexShader:x1,fragmentShader:v1,transparent:!0,depthWrite:!1,depthTest:!0,blending:pn,side:lt,fog:!1,toneMapped:!0}),this.mesh=new Ce(r,this.material),this.mesh.name="tailTrail",this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.matrixAutoUpdate=!1,e.add(this.mesh),this._loc={}}setCar(e){Wu[e]&&(this.carId=e,this.clear())}clear(){for(let e=0;e<Js;e++)this.pts[e].length=0,this.travel[e]=0;this.intensity=0,this.geometry.setDrawRange(0,0)}update(e,t){this.time+=e,t&&this._emit(e,t),this._flush(),this.material.uniforms.uTime.value=this.time}_emit(e,t){let n=Wu[t.car]||Wu.ae86,i=Math.max(0,t.speed||0),r=Math.max(0,t.brake||0),o=Math.max(0,t.hand||0),a=1+Math.min(1.5,r*.85+o*.6);this.boostVis=a;let c=Math.min(1,i/6.5),l=this.gain*this.carGain*n.power*c*c*(.42+.36*a+.16*c);if(this.intensity=l,c<=.001)return;let h=t.road,u=t.s-1.8,f=t.yaw,d=Math.sin(f),g=Math.cos(f),v=-Math.cos(f),m=Math.sin(f),p=n.half*(.82+.14*a+.1*Math.min(1,i/26)),y=t.x+d*n.lz,x=t.z+g*n.lz,b=this._loc,A=!1;for(let w=0;w<Js;w++){let E=w===0?-1:1,S=y+v*(n.lx*E),_=x+m*(n.lx*E);h.locate(S,_,u,b);let M=b.frame,R=b.d,U=Math.max(-4.26,Math.min(4.26,R-p)),z=Math.max(-4.26,Math.min(4.26,R+p)),T=M.x+M.rx*R,P=M.z+M.rz*R,N=this.pts[w],F=N[N.length-1],H=F?Math.hypot(T-F.cx,P-F.cz):1e9;F&&(H>5.5||this.time-F.t>.7)&&(N.length=0);let O=N[N.length-1];if(!(O&&H<g1)){for(O&&(this.travel[w]+=H),N.push({cx:T,cz:P,xl:M.x+M.rx*U,zl:M.z+M.rz*U,yl:Rm(M,U),xr:M.x+M.rx*z,zr:M.z+M.rz*z,yr:Rm(M,z),t:this.time,inten:l,life:n.life,v:this.travel[w]*.55});N.length>so;)N.shift();A=!0}}A&&(this._dirty=!0)}_flush(){let e=Math.min(this.pts[0].length,this.pts[1].length);if(e<2){this.geometry.setDrawRange(0,0);return}let t=this.pos,n=this.uv,i=this.data;for(let o=0;o<Js;o++){let a=this.pts[o],c=o*so*2,l=a.length-e;for(let h=0;h<e;h++){let u=a[l+h],f=(c+h*2)*3,d=(c+h*2)*2;t[f]=u.xl,t[f+1]=u.yl,t[f+2]=u.zl,t[f+3]=u.xr,t[f+4]=u.yr,t[f+5]=u.zr,n[d]=0,n[d+1]=u.v,n[d+2]=1,n[d+3]=u.v,i[f]=u.t,i[f+1]=u.inten,i[f+2]=u.life,i[f+3]=u.t,i[f+4]=u.inten,i[f+5]=u.life}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.uv.needsUpdate=!0,this.geometry.attributes.aData.needsUpdate=!0,this.geometry.setDrawRange(0,(e-1)*Js*6);let r=this.material.uniforms.uHead.value;r.x=this.travel[0]*.55,r.y=this.travel[1]*.55}};var ul=class{constructor(){this.ctx=null,this.started=!1,this.volume=.62,this.muted=!1,this.ready=!1,this.levels={engine:0,screech:0,wind:0}}ensure(){if(this.ctx)return!0;try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;let t=this.ctx=new e,n=this.master=t.createGain();n.gain.value=this.volume;let i=t.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=18,i.ratio.value=4,i.attack.value=.006,i.release.value=.22,n.connect(i),i.connect(t.destination);let r=Math.floor(t.sampleRate*2.1),o=t.createBuffer(1,r,t.sampleRate),a=o.getChannelData(0),c=12345;for(let F=0;F<r;F++)c=Math.imul(c,1664525)+1013904223|0,a[F]=(c>>>9&32767)/16384-1;this.noiseBuf=o;let l=()=>{let F=t.createBufferSource();return F.buffer=o,F.loop=!0,F.start(),F};this.synthBus=t.createGain(),this.synthBus.gain.value=1,this.synthBus.connect(n);let h=t.createGain();h.gain.value=.55;let u=t.createWaveShaper(),f=new Float32Array(1024);for(let F=0;F<1024;F++){let H=F/512-1;f[F]=Math.tanh(H*2.3)*.86}u.curve=f,u.oversample="2x";let d=t.createBiquadFilter();d.type="lowpass",d.frequency.value=900,d.Q.value=.9;let g=this.engOut=t.createGain();g.gain.value=1e-4,h.connect(u),u.connect(d),d.connect(g),g.connect(this.synthBus),this.engFilter=d,this.oscs=[];let v=(F,H,O)=>{let V=t.createOscillator();V.type=F,V.frequency.value=60*H;let K=t.createGain();return K.gain.value=O,V.connect(K),K.connect(h),V.start(),this.oscs.push({o:V,mult:H,g:K,base:O}),V};v("sawtooth",1,.42),v("square",.5,.34),v("sawtooth",2,.16),v("triangle",.25,.42);let m=l(),p=t.createBiquadFilter();p.type="bandpass",p.frequency.value=150,p.Q.value=.8;let y=t.createGain();y.gain.value=.35,m.connect(p),p.connect(y),y.connect(h),this.exhBp=p;let x=l(),b=t.createBiquadFilter();b.type="bandpass",b.frequency.value=1250,b.Q.value=1.6;let A=t.createBiquadFilter();A.type="peaking",A.frequency.value=2300,A.gain.value=5,A.Q.value=1.2;let w=this.scG=t.createGain();w.gain.value=1e-4,x.connect(b),b.connect(A),A.connect(w),w.connect(this.synthBus),this.scBp=b;let E=l(),S=t.createBiquadFilter();S.type="lowpass",S.frequency.value=420,S.Q.value=.4;let _=this.wG=t.createGain();_.gain.value=1e-4,E.connect(S),S.connect(_),_.connect(this.synthBus);let M=l(),R=t.createBiquadFilter();R.type="highpass",R.frequency.value=1800;let U=t.createBiquadFilter();U.type="lowpass",U.frequency.value=6800;let z=this.rG=t.createGain();z.gain.value=.05,M.connect(R),R.connect(U),U.connect(z),z.connect(this.synthBus);let T=l(),P=t.createBiquadFilter();P.type="bandpass",P.frequency.value=950,P.Q.value=.6;let N=this.sG=t.createGain();return N.gain.value=1e-4,T.connect(P),P.connect(N),N.connect(this.synthBus),this.ready=!0,!0}catch(e){return console.warn("audio init failed",e),!1}}start(){this.ensure()&&(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.started=!0)}setMuted(e){this.muted=!!e,this.master&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.03)}update(e,t){if(!this.ready||!this.started||this.ctx.state!=="running")return;let n=this.ctx.currentTime,i=ze(e.rpm||900,700,8600),r=ze(e.throttle||0,0,1),o=ze(e.speed||0,0,80),a=ze(e.slip||0,0,1.4),c=i/30,l=1+Math.sin(n*7)*.004;for(let f of this.oscs)f.o.frequency.setTargetAtTime(c*f.mult*l,n,.035);let h=.055+r*.085+i/8200*.06+Math.min(.05,a*.05);this.engOut.gain.setTargetAtTime(h*(e.reverse?.8:1),n,.045),this.engFilter.frequency.setTargetAtTime(420+i*.36+r*1500+a*600,n,.05),this.exhBp.frequency.setTargetAtTime(120+i*.045,n,.06);let u=ze(a,0,1.25);this.scG.gain.setTargetAtTime(u*.16*(.7+.3*Math.sin(n*31)*.2+.15),n,.05),this.scBp.frequency.setTargetAtTime(1050+o*22+u*420,n,.08),this.wG.gain.setTargetAtTime(ze(o/42,0,1.2)*.11,n,.08),this.sG.gain.setTargetAtTime(ze(o/30,0,1.1)*.075+u*.04,n,.06),this.levels={engine:h,screech:u,wind:o}}};var Cm=s=>document.getElementById(s);function ca(s,e){return String(Math.floor(s)).padStart(e,"0")}function Pm(s){s=Math.max(0,s);let e=Math.floor(s/60),t=Math.floor(s%60),n=Math.floor(s*100%100);return`${ca(e,2)}:${ca(t,2)}:${ca(n,2)}`}var fl=class{constructor(){this.el={};for(let n of["hud","rpmBars","gearHud","speedHud","rpmHud","timeHud","totalScoreHud","runFill","resetBtn","centerMessage","centerTitle","centerSub","toast","startScreen","resultsScreen","loadingScreen","loadStatus","startBtn","restartBtn","garagePanel","garageClose","carFileBtn","carFileInput","resultsGarageBtn","crashFlash","titleBackdrop","finalScore","finalBest","finalTime","finalSpeed","pauseScreen","pauseModes","pauseMuteBtn","studioTitle","specYear","specName","specEngine","specPower","specWeight","specZero","specTop","specTorque","specDrive","specGear","specBarPower","specBarGrip","specBarDrift","specBarWeight"])this.el[n]=Cm(n);let e=this.el.rpmBars;this.bars=[];let t=14;if(e){e.innerHTML="";for(let n=0;n<t;n++){let i=document.createElement("i");n>=9&&i.classList.add("red"),e.appendChild(i),this.bars.push(i)}}this.N=t,this._last={rpmLit:-1,gear:"",speed:"",rpm:"",time:"",score:"",runFill:-1},this._msgTimer=0,this._toastTimer=0}setLoading(e){this.el.loadStatus&&(this.el.loadStatus.textContent=e)}showHud(e){this.el.hud&&(this.el.hud.classList.toggle("is-hidden",!e),this.el.hud.setAttribute("aria-hidden",e?"false":"true"))}setTitleMode(e){document.body.classList.toggle("title-mode",e)}showScreen(e,t){let n=this.el[e]||Cm(e);n&&n.classList.toggle("is-hidden",!t)}setStudioSpecs(e,t){if(!t)return;let n=this.el,i=(a,c)=>{n[a]&&(n[a].textContent=c)};i("specYear",t.year),i("specName",t.name),i("specEngine",t.engine),i("specPower",t.power),i("specWeight",t.weight),i("specZero",t.zero.toFixed(2)),i("specTop",t.top),i("specTorque",t.torque),i("specDrive",t.drive),i("specGear",t.gearbox),i("studioTitle",t.title||t.code||"");let r=t.weights||{},o=a=>`${Math.round(Math.max(0,Math.min(1,a||0))*100)}%`;n.specBarPower&&(n.specBarPower.style.width=o(Math.max(r.power||0,(r.zero||0)*.82))),n.specBarGrip&&(n.specBarGrip.style.width=o(r.grip)),n.specBarDrift&&(n.specBarDrift.style.width=o(r.drift)),n.specBarWeight&&(n.specBarWeight.style.width=o(r.weight)),document.body.dataset.car=e}_setRpm(e,t){let n=Math.ceil(Math.min(1,Math.max(0,(e-800)/7300))*this.N),i=Math.max(0,Math.min(this.N,n));if(i===this._last.rpmLit)return;let r=this._last.rpmLit;this._last.rpmLit=i;for(let o=0;o<this.N;o++)this.bars[o].classList.toggle("on",o<i)}updateHud(e){if(!this.el.hud)return;this._setRpm(e.rpm,e.throttle);let t=e.reverse?"R":String(e.gear);t!==this._last.gear&&(this._last.gear=t,this.el.gearHud.textContent=t);let n=ca(Math.round(Math.abs(e.kmh)*1),3);n!==this._last.speed&&(this._last.speed=n,this.el.speedHud.textContent=n);let i=ca(Math.round(e.rpm),4);i!==this._last.rpm&&(this._last.rpm=i,this.el.rpmHud.textContent=i);let r=Pm(e.time);r!==this._last.time&&(this._last.time=r,this.el.timeHud.textContent=r);let o=String(Math.round(e.score));o!==this._last.score&&(this._last.score=o,this.el.totalScoreHud.textContent=o);let a=Math.round(Math.min(1,Math.max(0,e.runFill))*100)/100;a!==this._last.runFill&&(this._last.runFill=a,this.el.runFill.style.transform=`scaleX(${a})`)}showMessage(e,t="",n="",i=1.8){let r=this.el.centerMessage;r&&(clearTimeout(this._msgTimer),this.el.centerTitle.textContent=e,this.el.centerSub.textContent=t,r.className="show "+n,this._msgTimer=setTimeout(()=>{r.className=n},i*1e3))}toast(e,t=!1,n=2.2){let i=this.el.toast;i&&(i.textContent=e,i.className="show"+(t?" gold":""),clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{i.className=t?"gold":""},n*1e3))}flash(e=1){let t=this.el.crashFlash;t&&(t.style.transition="none",t.style.opacity=String(Math.min(.85,.5*e)),requestAnimationFrame(()=>{t.style.transition="opacity 0.45s ease-out",t.style.opacity="0"}))}openGarage(e){this.el.garagePanel&&(this.el.garagePanel.classList.toggle("open",e),this.el.garagePanel.setAttribute("aria-hidden",e?"false":"true"))}showResults(e){this.el.resultsScreen&&(this.el.finalScore.textContent=String(Math.round(e.score)),this.el.finalBest.textContent=String(Math.round(e.best)),this.el.finalTime.textContent=Pm(e.time).replace(/:/g,"."),this.el.finalSpeed.innerHTML=`${String(Math.round(e.topSpeed))} <small>KM/H</small>`,this.showScreen("resultsScreen",!0))}};var dl=class extends ds{constructor(e=null){super();let t=new ni;t.deleteAttribute("uv");let n=new it({side:an}),i=new it,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let o=new jr(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Ce(t,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new Ce(t,i);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new Ce(t,i);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new Ce(t,i);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new Ce(t,i);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let f=new Ce(t,i);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let d=new Ce(t,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let g=new Ce(t,ro(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let v=new Ce(t,ro(50));v.position.set(-16.109,18.021,-8.207),v.scale.set(.1,2.425,2.751),this.add(v);let m=new Ce(t,ro(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new Ce(t,ro(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let y=new Ce(t,ro(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let x=new Ce(t,ro(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ro(s){let e=new Nt;return e.color.setScalar(s),e}var Qs={ae86:{name:"SPRINTER TRUENO AE86",title:"TRUENO AE86",year:"1985",code:"AE86",power:128,torque:149,weight:940,zero:6.57,top:198,drive:"RWD",gearbox:"5MT",engine:"4A-GE 1.6L NA \xB7 16V DOHC",weights:{power:.42,zero:.5,grip:.72,drift:.94,weight:1}},r34:{name:"SKYLINE GT-R R34 V\xB7spec II",title:"SKYLINE GT-R R34",year:"2001",code:"BNR34",power:328,torque:392,weight:1570,zero:4.02,top:256,drive:"AWD ATTESA E-TS",gearbox:"6MT",engine:"RB26DETT 2.6L Twin-Turbo I6",weights:{power:.92,zero:.88,grip:.86,drift:.66,weight:.56}}};function y1(){let s=document.createElement("canvas");s.width=s.height=256;let e=s.getContext("2d"),t=e.createRadialGradient(128,128,10,128,128,128);t.addColorStop(0,"rgba(10, 12, 16, 0.62)"),t.addColorStop(.42,"rgba(10, 12, 16, 0.42)"),t.addColorStop(.74,"rgba(10, 12, 16, 0.13)"),t.addColorStop(1,"rgba(10, 12, 16, 0.0)"),e.fillStyle=t,e.fillRect(0,0,256,256);let n=new cn(s);return n.colorSpace=dt,n}var pl=class{constructor(e,t,n){this.renderer=e,this.stageScene=t,this.dom=n,this.active=!1,this.car=null,this.kind="ae86",this.scene=new ds,this.camera=new zt(29,16/9,.1,160),this.scene.add(this.camera);let i=new Fi(e),r=new dl;this.envRT=i.fromScene(r,.035),this.envTex=this.envRT.texture,this.envTex.name="studioEnv",i.dispose(),r.traverse?.(l=>{l.geometry&&l.geometry.dispose?.(),l.material&&l.material.dispose?.()}),this.hemi=new Kr(16777215,13618116,.62),this.scene.add(this.hemi),this.key=new qn(16775407,2.35),this.key.position.set(4.2,6.4,5.2),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024);let o=this.key.shadow.camera;o.near=1,o.far=26,o.left=-5.2,o.right=5.2,o.top=5.2,o.bottom=-5.2,this.key.shadow.bias=-9e-4,this.key.shadow.normalBias=.03,this.key.shadow.radius=5,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new qn(14674431,.85),this.fill.position.set(-6,3.8,3.2),this.scene.add(this.fill),this.rim=new qn(16777215,2.9),this.rim.position.set(-2.4,4.6,-6.2),this.scene.add(this.rim),this.low=new qn(16774114,.42),this.low.position.set(3.2,.7,2),this.scene.add(this.low);let a=new Ce(new jt(40,40),new Rc({opacity:.17}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,a.name="studioFloor",this.scene.add(a),this.contact=new Ce(new jt(3.6,6.2),new Nt({map:y1(),transparent:!0,depthWrite:!1,opacity:.72,fog:!1,toneMapped:!1})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=.003,this.contact.renderOrder=1,this.scene.add(this.contact),this.orbit={yaw:.62,pitch:.215,zoom:1,idle:0,dragging:!1,lx:0,ly:0},this.view={dist:10.9,ty:.52,phone:0},this.autoRotate=.17,this.resetView(!0),this.dom.addEventListener("pointerdown",l=>{if(!(!this.active||l.button!==0)){this.orbit.dragging=!0,this.orbit.lx=l.clientX,this.orbit.ly=l.clientY,this.orbit.idle=0,this.dom.style.cursor="grabbing";try{this.dom.setPointerCapture(l.pointerId)}catch{}}}),window.addEventListener("pointermove",l=>{if(!this.orbit.dragging)return;let h=l.clientX-this.orbit.lx,u=l.clientY-this.orbit.ly;this.orbit.lx=l.clientX,this.orbit.ly=l.clientY,this.orbit.idle=0,this.orbit.yaw-=h*.0062,this.orbit.pitch=ze(this.orbit.pitch+u*.0032,.035,.62)});let c=()=>{this.orbit.dragging&&(this.orbit.dragging=!1,this.dom.style.cursor="")};window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c),this.dom.addEventListener("wheel",l=>{this.active&&(l.preventDefault(),this.orbit.zoom=ze(this.orbit.zoom*(1+l.deltaY*85e-5),.72,1.5),this.orbit.idle=0)},{passive:!1})}resetView(e=!1){let t=this.kind==="r34"?{dist:11.8,ty:.58}:{dist:10.9,ty:.52};this.view.dist=t.dist,this.view.ty=t.ty,this.orbit.yaw=.66,this.orbit.pitch=.215,this.orbit.zoom=1,this.orbit.idle=0,e&&(this.orbit.idle=1)}setView(e,t,n=1){e!==void 0&&(this.orbit.yaw=e),t!==void 0&&(this.orbit.pitch=t),this.orbit.zoom=n,this.orbit.idle=0}_studioize(e){this.car=e,this.kind=e.kind==="r34"?"r34":"ae86",this.envStates=[],this.hidden=[],e.root.getWorldPosition?.(new L),this.scene.add(e.root),e.root.position.set(0,0,0),e.root.rotation.set(0,0,0),e.root.visible=!0,e.model&&(e.model.rotation.set(0,0,0),e.model.position.set(0,0,0),e.model.rotation.y=0),e.blob&&(this.hidden.push([e.blob,e.blob.visible]),e.blob.visible=!1),e.root.traverse(t=>{if(t.isSprite||t.isLight){this.hidden.push([t,t.visible]),t.visible=!1;return}if(t.isMesh&&t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)if(i){if(i.blending===pn){this.hidden.push([t,t.visible]),t.visible=!1;continue}i.isMeshStandardMaterial&&!this.envStates.some(r=>r.m===i)&&(this.envStates.push({m:i,envMap:i.envMap,envMapIntensity:i.envMapIntensity}),i.envMap=this.envTex,i.envMapIntensity=(i.userData.baseEnvIntensity??i.envMapIntensity??1)*.86,i.needsUpdate=!0)}}});for(let t of["FL","FR","RL","RR"]){let n=e.wheels&&e.wheels[t];n&&(n.steer&&(n.steer.rotation.y=0),n.spin&&(n.spin.rotation.x=0))}this.contact.scale.set(this.kind==="r34"?1.1:1,this.kind==="r34"?1.08:1,1),this.resetView(!1)}_restore(){let e=this.car;if(e){for(let t of this.envStates||[])t.m.envMap=t.envMap,t.m.envMapIntensity=t.envMapIntensity,t.m.needsUpdate=!0;for(let[t,n]of this.hidden||[])t.visible=n;this.envStates=[],this.hidden=[],this.stageScene.add(e.root),e.root.visible=!1,e.blob&&(e.blob.visible=!0),this.car=null}}show(e){e&&(this.active&&this.car===e||(this.active&&this._restore(),this.active=!0,this._studioize(e)))}hide(){this.active&&(this._restore(),this.active=!1,this.orbit.dragging=!1,this.dom.style.cursor="")}switchCar(e){!this.active||!e||this.car!==e&&(this._restore(),this._studioize(e))}update(e){if(!this.active)return;let t=this.orbit;t.idle+=e,!t.dragging&&t.idle>2.6&&(t.yaw+=this.autoRotate*e)}render(){if(!this.active)return;let e=this.renderer,t=this.camera,n=this.orbit,i=e.getSize(new pe),r=Math.max(1,i.x),o=Math.max(1,i.y);t.aspect=r/o,t.fov=o<560?36:31,t.updateProjectionMatrix();let a=Math.min(410,r*.94),c=ze(r>720?a/r:0,0,.5),l=this.view.dist*n.zoom*(r<760?1.32:1),h=Math.cos(n.pitch),u=Math.sin(n.pitch),f=Math.sin(n.yaw)*h*l,d=Math.cos(n.yaw)*h*l,g=this.view.ty+u*l;t.position.set(f,g,d);let v=Math.cos(n.yaw),m=-Math.sin(n.yaw),p=Math.tan(t.fov*Math.PI/180*.5)*t.aspect*l,y=c*p*1*v,x=c*p*1*m;t.lookAt(y,this.view.ty-.04,x),this.key.target.position.set(y*.35,this.view.ty*.6,x*.35);let b=e.getRenderTarget(),A=e.autoClear,w=e.shadowMap.autoUpdate;e.getClearColor(this._cc||(this._cc=new me));let E=e.getClearAlpha();e.setRenderTarget(null),e.autoClear=!0,e.shadowMap.autoUpdate=!0,e.setClearColor(16777215,1),e.info.reset(),e.render(this.scene,t),e.setClearColor(this._cc,E),e.autoClear=A,e.shadowMap.autoUpdate=w,e.setRenderTarget(b)}};var Le=new fl,Xu=document.getElementById("stage"),le=new jc(Xu);le.resize(window.innerWidth,window.innerHeight);window.addEventListener("resize",()=>le.resize(window.innerWidth,window.innerHeight));window.addEventListener("pointermove",s=>{if(Cn&&vl&&Qe.freeCam){Qe.freeCam.yaw-=s.movementX*.0032,Qe.freeCam.pitch=ze(Qe.freeCam.pitch-s.movementY*.0026,-1.35,1.35);return}if(Bt!=="title"||nn)return;la=ze((s.clientX/Math.max(1,window.innerWidth)-.5)*2,-1,1),ha=ze((s.clientY/Math.max(1,window.innerHeight)-.5)*2,-1,1);let e=document.querySelector("#titleBackdrop .tb-bg"),t=document.querySelector("#titleBackdrop .tb-fg");e&&(e.style.transform=`translate3d(${(-la*9).toFixed(1)}px, ${(-ha*7).toFixed(1)}px, 0) scale(1.035)`),t&&(t.style.transform=`translate3d(${(-la*15).toFixed(1)}px, ${(-ha*11).toFixed(1)}px, 0) scale(1.05)`)});window.addEventListener("pointerleave",()=>{la=0,ha=0;let s=document.querySelector("#titleBackdrop .tb-bg"),e=document.querySelector("#titleBackdrop .tb-fg");s&&(s.style.transform="translate3d(0, 0, 0) scale(1.035)"),e&&(e.style.transform="translate3d(0, 0, 0) scale(1.05)")});Xu.addEventListener("pointerdown",s=>{!Cn||s.button!==0||(vl=!0,Xu.setPointerCapture(s.pointerId))});window.addEventListener("pointerup",()=>{vl=!1});var ji=!1,Bt="title",nn=!1,qu=!1,sn=!1,Cn=!1,vl=!1,oo=0,ml=0,la=0,ha=0,xn=null,tn=null,sr=0,ot,Ki,rn,bt,wt,Et,gn,As,X,Wi=null,bi="pine",_1={},Lm={throttle:0,brake:0,hand:0,steer:0},Rt=Object.create(null),ju=[{back:4.45,height:1.74,look:4.6,lookUp:.82,fov:54,side:1,fovAdd:9},{back:3.95,height:1.34,look:3.6,lookUp:.76,fov:57,side:.72,fovAdd:9},{bumper:!0,fov:64,fovAdd:8}],Qe={mode:0,pos:new L(0,3,-8),look:new L(0,1,0),camYaw:0,fov:57,shake:0,snap:!0,fovKick:0,pitchKick:0,rollCam:0,buzz:0},Ft={x:0,z:0,vx:0,vz:0,y:0,vy:0};function gl(s,e){return Math.atan2(Math.sin(s-e),Math.cos(s-e))}var Vi={theta:.63,radius:7.05,height:1.42,lookAhead:.35,lookSide:.95,lookUp:.62,fov:38},Im={px:0,py:0,pz:0,lx:0,ly:0,lz:0,fov:Vi.fov};function Dm(s,e){let t=X.yaw,n=Math.sin(t),i=Math.cos(t),r=-Math.cos(t),o=Math.sin(t),a=X.roadY,c=wt&&wt.kind==="r34"?1:0,l=Vi.theta+Math.sin(s*.23)*.14+Math.sin(s*.11+1.2)*.05,h=Vi.radius+c*.5+Math.sin(s*.17+.4)*.22,u=Vi.height+c*.06+Math.sin(s*.29)*.045,f=Math.cos(l)*h,d=Math.sin(l)*h;e.px=X.x+n*f+r*d,e.pz=X.z+i*f+o*d,e.py=a+u;let g=Vi.lookSide+c*.08;return e.lx=X.x+n*Vi.lookAhead+r*g,e.lz=X.z+i*Vi.lookAhead+o*g,e.ly=a+Vi.lookUp,e.fov=Vi.fov,e}function Xi(s){let e=Dm(s,Im),t=le.camera,n=-Math.cos(X.yaw),i=Math.sin(X.yaw);oo+=(la-oo)*.08,ml+=(ha-ml)*.08,t.position.set(e.px+n*oo*.34,e.py-ml*.18,e.pz+i*oo*.34),t.lookAt(e.lx+n*oo*.18,e.ly-ml*.1,e.lz+i*oo*.18),Math.abs(t.fov-e.fov)>.01&&(t.fov=e.fov,t.updateProjectionMatrix())}function M1(s){sr+=s,Qu(s,Lm),Xi(sr);let e=le.camera;ot.update(X.s),Ki.update(s,e,ot.road,X.s),ot.updateBackdrop(e),rn.update(s*.5),le.updateShadow({x:X.x,y:X.roadY,z:X.z}),ma(s),ft.uTime.value=performance.now()*.001;let t=le.grade.uniforms;t.uSpeed.value=0,t.uTime.value=ft.uTime.value,bt&&bt.update(s,null),le.render(s)}function b1(){let s=Dm(sr,Im),e=X.yaw,t=Math.sin(e),n=Math.cos(e),i=-Math.cos(e),r=Math.sin(e),o=s.px-X.x,a=s.pz-X.z,c=Math.atan2(o*i+a*r,o*t+a*n);c<0&&(c+=Math.PI*2),tn={t:0,dur:1.8,theta0:c,r0:Math.hypot(o,a),h0:s.py-X.roadY,fov0:s.fov},Qe.snap=!0,Qe.camYaw=X.yaw,Qe.fov=s.fov}var de={seed:1,time:0,score:0,chain:0,chainTimer:0,chainMax:1.45,combo:0,comboTimer:0,wasDrifting:!1,smokeAcc:0,seedLabel:""};async function S1(){Le.showScreen("loadingScreen",!0),Le.setLoading("LOADING");let s=new Yo,e=null,t=!1,n=new Promise(x=>{e=x});s.onLoad=()=>{t=!0,e&&e()},s.onProgress=(x,b,A)=>{let w=A>0?Math.round(b/A*100):0;w>0&&Le.setLoading(`LOADING  ${Math.min(99,w)}%`)},s.onError=x=>console.warn("asset failed:",x);let i=performance.now(),r=window.__bootLog={},[o,a,c]=await Promise.all([le.loadEnvironment(Tp,s),vm(s),bm(s)]);r.models=Math.round(performance.now()-i),Le.setLoading("LOADING");let l=ym(s,a);r.kit=Math.round(performance.now()-i),t||await n,r.textures=Math.round(performance.now()-i);let h=le.scene;ot=new nl(h,l,a),Ki=new cl(h),rn=new ll(h,Jh,Qh),bt=new hl(h),Et={ae86:c},h.add(c.root),As=new ul,X=new ol;let u="ae86";try{u=localStorage.getItem("tougeCar")||"ae86"}catch{}lo(Et[u]?u:"ae86");let f=new URLSearchParams(location.search),d=f.get("seed"),g=d!==null&&d!==""?parseInt(d,10)>>>0:Math.random()*4294967295>>>0,v="pine";try{v=localStorage.getItem("tougeMode")||"pine"}catch{}let m=-1;try{let x=parseInt(localStorage.getItem("tougeQuality"),10);x>=0&&x<=2&&(m=x)}catch{}Zn=m>=0?m:L1()?2:1;let p=(f.get("mode")||"").toLowerCase(),y=si[p]?p:si[v]?v:"pine";T1(),ot.setMode(y),yl(g),ua(y,{rebuild:!1,silent:!0}),Xi(0),P1(),E1(),xn=new pl(le.renderer,le.scene,le.renderer.domElement),Le.setStudioSpecs(gn,Qs[gn]),r.world=Math.round(performance.now()-i),ho(),Le.setLoading("WARMING"),await w1(),le.updateProbe(le.scene,X.x,X.roadY+1.15,X.z),le.probe.timer=0,Xi(0);try{for(let x of["ae86","r34"])Et[x]&&(xn.show(Et[x]),xn.render());xn.hide()}catch(x){console.warn("studio warm",x);try{xn.hide()}catch{}}for(let x in Et)Et[x].root.visible=x===gn;r.warm=Math.round(performance.now()-i),window.Touge=co,window.__touge=co.debug,le.resize(window.innerWidth,window.innerHeight),Xi(0),sr=0,Le.setLoading("READY"),Le.showScreen("loadingScreen",!1),Le.setTitleMode(!0),Le.showScreen("startScreen",!0),Le.showHud(!1),ji=!0,co.ready=!0,window.TOUGE_READY=!0,Bt="title",Yi=performance.now()/1e3,requestAnimationFrame(Vm),wm().then(x=>{Et.r34=x,x.root.traverse(A=>{A.isMesh&&(A.castShadow=!1)}),h.add(x.root),x.root.visible=gn==="r34",le.reflection&&le.reflection.hide&&le.reflection.hide.push(x.root),le.probe&&le.probe.hide&&le.probe.hide.push(x.root),le.probe&&le.probe.ready&&Nm();let b=document.getElementById("carR34Btn");b&&(b.disabled=!1),u==="r34"&&Bt==="title"&&gn==="ae86"&&lo("r34"),Le.setStudioSpecs(gn,Qs[gn])}).catch(x=>console.warn("R34 load failed",x))}async function w1(){let s=performance.now(),e=window.__warmLog=[],t=o=>e.push([o,Math.round(performance.now()-s),le.renderer.info.programs.length]),n=le.renderer,i=[],r=()=>{for(let o of i)o.parent&&o.parent.remove(o),o.geometry.dispose();i.length=0};try{Xi(0),ot.updateLOD(X.s,!0),le.scene.traverse(f=>{f.isLight&&f.castShadow&&le.updateShadow({x:X.x,y:X.roadY,z:X.z})});let o=new Set;for(let f of Object.values(ot.kit))f&&f.isMaterial&&o.add(f);le.scene.traverse(f=>{let d=f.material;if(d)for(let g of Array.isArray(d)?d:[d])g&&g.isMaterial&&o.add(g)});for(let f of o){let d=new Ce(new jt(.05,.05),f);d.name="warmKit",d.frustumCulled=!1,le.scene.add(d),i.push(d)}le.scene.updateMatrixWorld(!0),le.updateShadow({x:X.x,y:X.roadY,z:X.z}),Ki.update(.008,le.camera,ot.road,X.s),le.scene.updateMatrixWorld(!0),t("setup"),le.composer||le._buildComposer(),n.setRenderTarget(le.composer.readBuffer);let a=n.compile(le.scene,le.camera),c=Math.max(1,a.size),l=!1,h=performance.now();for(;a.size;){for(let f of[...a]){let d=n.properties.get(f).currentProgram;if(!d||!d.program){a.delete(f);continue}let g=!1;try{g=d.isReady()}catch{g=!0}g&&a.delete(f)}if(l||(l=!0,t("queued"),e[e.length-1].push(c)),!a.size)break;if(performance.now()-h>45e3){e.push(["timeout",Math.round(performance.now()-s),a.size]);break}Le.setLoading(`WARMING  ${Math.round((c-a.size)/c*100)}%`),await new Promise(f=>setTimeout(f,16))}r(),n.setRenderTarget(null),t("linked"),Le.setLoading("WARMING"),Xi(0),le.setQuality(2);let u=bi;for(let f of[...Pu.filter(d=>d!==u),u]){bi!==f&&ua(f,{silent:!0});for(let d of["ae86","r34"]){for(let g in Et){let v=Et[g],m=g===d;v.root.visible=!0,v.root.position.set(X.x,X.roadY+.028,X.z),v.root.rotation.y=X.yaw;let p={steer:0,vLong:0,brake:0,hand:0,headlights:m};v.kind==="r34"?Hu(v,.016,p):zu(v,.016,p)}ot.updateLOD(X.s,!0),le.updateShadow({x:X.x,y:X.roadY,z:X.z}),le.render(.016)}le.updateProbe(le.scene,X.x,X.roadY+1.15,X.z)}ho();for(let f in Et)Et[f].root.visible=f===gn;Qu(.016,Lm),ot.updateLOD(X.s,!0),le.updateShadow({x:X.x,y:X.roadY,z:X.z}),ma(0),Xi(.4),document.body.classList.add("hero-live"),t("render1"),le.render(.016),t("render2")}catch(o){console.warn("warmup",o);try{n.setRenderTarget(null),ho()}catch{}}r(),ot.updateLOD(X.s,!0),le.updateShadow({x:X.x,y:X.roadY,z:X.z}),Xi(0)}function Nm(){for(let s of["ae86","r34"]){let e=Et[s];e&&e.root.traverse(t=>{if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&i.isMeshStandardMaterial&&!i.userData.probeApplied&&(i.userData.probeApplied=!0,i.userData.baseEnvIntensity=i.envMapIntensity,i.envMap=le.probe.texture,i.envMapIntensity=i.envMapIntensity*1.18)})}}function E1(){let s=le.reflection;s.enabled=!0,s.onHide=n=>{ot.setReflectionPass(n),Ki.group.visible=!n,rn.mesh.visible=!n,rn.sparkPoints.visible=!n,bt&&(bt.mesh.visible=!n),wt&&wt.blob&&(wt.blob.visible=!n)};let e=le.probe;le.initProbe()&&Nm(),e.enabled=!0,e.hide=[Et.ae86.root,Ki.group,rn.mesh,rn.sparkPoints,bt.mesh],Et.r34&&e.hide.push(Et.r34.root),e.onHide=n=>ot.setProbePass(n),ma(0)}var Yu=1;function ma(s){let e=le.reflection,t=le.probe,n=ir(),i=n===2;if(e.planeY=X.roadY+.028,e.ox=X.x,e.oz=X.z,e.strength=(si[bi].refl??1)*Yu*(i?.92:1),e.enabled=Yu>0&&n>=1,ft.uReflParams.value.x=e.enabled?e.strength:0,ft.uReflBoost.value=i?.55:0,t.enabled&&t.ready){t.timer+=s;let r=i?.4:.9,o=i?3:14,a=Math.hypot(X.x-t.lastX,X.z-t.lastZ);(t.timer>=r||a>o)&&le.updateProbe(le.scene,X.x,X.roadY+1.15,X.z)&&(t.timer=0)}}function T1(){for(let s of["modeSelect","pauseModes"]){let e=document.getElementById(s);if(e){e.innerHTML="";for(let t of Pu){let n=si[t],i=document.createElement("button");i.className="mode-btn"+(t===bi?" is-active":""),i.dataset.mode=t,i.type="button",i.setAttribute("role","radio"),i.setAttribute("aria-checked",t===bi?"true":"false"),i.title=n.name,i.innerHTML=`<span class="mode-num">${n.num}</span><span class="mode-name">${n.name}</span>`,i.addEventListener("click",()=>{ua(t),i.blur()}),e.appendChild(i)}}}}function A1(){for(let s of document.querySelectorAll(".mode-btn")){let e=s.dataset.mode===bi;s.classList.toggle("is-active",e),s.setAttribute("aria-checked",e?"true":"false")}}function ua(s,e={}){if(!si[s])return;let n=bi!==s;bi=s;let i=si[s];le&&le.setMode(i),ot&&ot.setMode(s,X?X.s:void 0,{rebuild:e.rebuild!==!1}),Ki&&Ki.setMode(i),rn&&rn.setFog(i.fog,i.fogDensity),ft&&(ft.uRain.value=i.rain,ft.uWet.value=i.wet,ft.uPetal.value=i.petalFloor??0,ft.uGrassTint.value.setRGB(i.terrainTint[0],i.terrainTint[1],i.terrainTint[2]),ft.uBright.value=i.bright??0),A1(),le&&le.probe&&le.probe.ready&&(le.probe.timer=1e9);try{localStorage.setItem("tougeMode",s)}catch{}n&&Bt!=="title"&&!e.silent&&Le&&Le.toast(i.name,!0,1.4)}function yl(s){de.seed=s>>>0||1,de.seedLabel=de.seed.toString(16).toUpperCase().padStart(8,"0"),de.time=0,de.score=0,de.chain=0,de.chainTimer=0,de.combo=0,de.comboTimer=0,de.wasDrifting=!1,de.smokeAcc=0,ot.setSeed(de.seed,io);let e=ot.road.frameAt(io,{});X.resetOnRoad(e,1.55),Qe.camYaw=X.yaw,Qe.snap=!0,Qe.shake=0,Qe.fov=ju[Qe.mode].fov,Qe.fovKick=0,Qe.rollCam=0,Qe._wasShifting=!1,rn&&rn.clear(),bt&&bt.clear(),Le&&(Le._last.score="",Le._last.time="",Le._last.runFill=-1,Le._last.rpm="",Le._last.speed="",Le._last.gear="",Le.updateHud({rpm:X.rpm,gear:X.gear,kmh:0,time:0,score:0,runFill:0,reverse:!1,throttle:0}))}function Zu(){!ji||Bt==="playing"||(As.start(),Bt==="title"&&(nn&&qi(!1),sn&&$s(!1),b1(),Le.setTitleMode(!1),Le.showScreen("startScreen",!1),Le.showHud(!0),Bt="playing",rr(),Mi=0,Yi=performance.now()/1e3,er=16.7,tr=0,pa=0,Le.showMessage("DESCENT",`SEED ${de.seedLabel}`,"",2)))}function $s(s){ji&&(s=!!s&&Bt==="playing"&&!nn,sn!==s&&(sn=s,document.body.classList.toggle("is-paused",s),Le.showScreen("pauseScreen",s),rr(),Yi=performance.now()/1e3,s&&Le.toast("PAUSED",!1,.9)))}function fa(s=!Cn){if(!(!ji||Bt!=="playing"||nn||sn&&s)&&(s=!!s,Cn!==s)){if(Cn=s,vl=!1,s){let e=le.camera.getWorldDirection(new L);Qe.freeCam={px:le.camera.position.x,py:le.camera.position.y,pz:le.camera.position.z,yaw:Math.atan2(e.x,e.z),pitch:Math.asin(ze(e.y,-1,1))}}else Qe.freeCam=null,Qe.snap=!0;document.body.classList.toggle("photo-mode",s),rr(),Yi=performance.now()/1e3,Le.toast(s?"PHOTO MODE":"PHOTO MODE OFF",!1,1.2)}}function Um(){ji&&(Cn&&fa(!1),nn&&qi(!1),sn=!1,document.body.classList.remove("is-paused"),Le.showScreen("pauseScreen",!1),Bt="title",yl(de.seed),tn=null,sr=0,Le.setTitleMode(!0),Le.showHud(!1),Le.showScreen("startScreen",!0),Xi(0),rr(),Yi=performance.now()/1e3)}function Fm(){As.start(),sn&&$s(!1),nn&&qi(!1),yl(Math.random()*4294967295>>>0),Le.showScreen("pauseScreen",!1),Le.showHud(!0),Bt="playing",rr(),tn&&(tn=null),Qe.snap=!0,Mi=0,Yi=performance.now()/1e3,er=16.7,tr=0,pa=0,Le.showMessage("RUN",`SEED ${de.seedLabel}`,"",1.8)}function Ju(){if(Bt!=="playing"||!ji||sn)return;let s=ze(X.s,io-16,X.s+.01),e=ot.road.frameAt(s,{});X.resetOnRoad(e,0),Qe.camYaw=X.yaw,Qe.snap=!0,Qe.shake=0,de.chain=0,de.chainTimer=0,de.combo=0,de.wasDrifting=!1,Mi=0,Le.toast("RESET",!0,1.5)}function R1(){if(Wi)return{throttle:ze(Wi.throttle||0,0,1),brake:ze(Wi.brake||0,0,1),hand:ze(Wi.hand||0,0,1),steer:ze(Wi.steer||0,-1,1)};let s=Rt.KeyW||Rt.ArrowUp,e=Rt.KeyS||Rt.ArrowDown,t=Rt.KeyA||Rt.ArrowLeft,n=Rt.KeyD||Rt.ArrowRight;return{throttle:s?1:0,brake:e?1:0,hand:Rt.Space?1:0,steer:(n?1:0)-(t?1:0)}}function C1(s){if(!s)return!1;let e=s.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||s.isContentEditable}window.addEventListener("keydown",s=>{if(!C1(s.target)&&(Rt[s.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&(Bt!=="title"||s.code==="Space")&&s.preventDefault(),!s.repeat)){if(s.code==="Enter"&&Bt==="title"&&!nn){Zu();return}if(s.code==="Escape"){if(Cn){fa(!1);return}if(nn){qi(!1);return}if(sn){$s(!1);return}if(Bt==="playing"){$s(!0);return}return}if(s.code==="KeyF"&&Bt==="playing"&&!nn&&!sn){fa();return}if(!Cn){if(s.code==="KeyP"){if(nn||Bt!=="playing")return;$s(!sn);return}if(!(Bt!=="playing"||sn)){if(s.code==="KeyR"){Ju();return}if(s.code==="KeyC"){Qe.mode=(Qe.mode+1)%ju.length,Qe.snap=!0,Le.toast(["CHASE CAM","LOW CHASE CAM","BUMPER CAM"][Qe.mode],!1,1.1);return}if(s.code==="KeyM"){Hm();return}if(s.code==="KeyG"){qi();return}}}}});window.addEventListener("keyup",s=>{Rt[s.code]=!1});window.addEventListener("blur",()=>{for(let s in Rt)Rt[s]=!1});var Bm={ae86:1,r34:.55},Ku={};function Om(s){let e=Ku[s];return typeof e=="number"?e:Bm[s]??.75}function zm(s,e){!s||!s.root||s.root.traverse(t=>{t.isMesh&&(t.castShadow=!!e)})}function lo(s){if(!Et||!Et[s])return;gn=s,wt=Et[s],X&&X.setProfile(s);for(let n in Et){let i=n===s;Et[n].root.visible=i,zm(Et[n],i&&nn),i&&(Et[n].steerVis=0,Et[n].wheelSpin=0,Et[n].rearSpin=0,Et[n].rollS=0,Et[n].pitchS=0)}xn&&nn&&xn.switchCar(wt),bt&&(bt.setCar(s),bt.carGain=Om(s));let e=document.getElementById("carAe86Btn"),t=document.getElementById("carR34Btn");e&&e.classList.toggle("on",s==="ae86"),t&&t.classList.toggle("on",s==="r34"),document.body.classList.toggle("car-r34",s==="r34"),Le&&Le.setStudioSpecs&&Qs[s]&&Le.setStudioSpecs(s,Qs[s]),Qe.snap=!0,le.probe&&le.probe.ready&&(le.probe.timer=1e9);try{localStorage.setItem("tougeCar",s)}catch{}}var ao=!1;function rr(){let s=ao||nn||sn||Cn||Bt==="title";As&&As.setMuted(s);let e=ao?"UNMUTE AUDIO":"MUTE AUDIO",t=document.getElementById("pauseMuteBtn");t&&(t.textContent=ao?"AUDIO OFF":"AUDIO ON",t.title=e)}function Hm(){ao=!ao,rr(),Le.toast(ao?"AUDIO MUTED":"AUDIO ON",!1,1.1)}function qi(s){if(!ji)return;let e=s===void 0?!nn:!!s;nn!==e&&(nn=e,document.body.classList.toggle("garage-open",e),Le.openGarage(e),zm(wt,e),e?(sn&&Le.showScreen("pauseScreen",!1),xn&&xn.show(wt),Le.setStudioSpecs&&Qs[gn]&&Le.setStudioSpecs(gn,Qs[gn])):(xn&&xn.hide(),wt&&(wt.root.visible=!0),Qe.snap=!0,Mi=0,Bt==="playing"&&sn&&Le.showScreen("pauseScreen",!0)),rr())}function P1(){let s=(e,t,n)=>{let i=document.getElementById(e);i&&i.addEventListener(t,n)};s("startBtn","click",()=>Zu()),s("titleGarageBtn","click",()=>qi(!0)),s("resetBtn","click",()=>Ju()),s("pauseResumeBtn","click",()=>$s(!1)),s("pauseGarageBtn","click",()=>{sn&&qi(!0)}),s("pauseRestartBtn","click",()=>Fm()),s("pauseQuitBtn","click",()=>Um()),s("pauseMuteBtn","click",()=>Hm()),s("photoExitBtn","click",()=>fa(!1)),s("garageClose","click",()=>qi(!1)),s("carAe86Btn","click",()=>{lo("ae86"),Le.toast("AE86 SELECTED",!0,1.1)}),s("carR34Btn","click",()=>{lo("r34"),Le.toast("R34 SELECTED",!0,1.1)}),document.querySelectorAll(".auto-quality-toggle").forEach(e=>e.addEventListener("click",()=>Gm(!nr))),document.querySelectorAll(".q-chip").forEach(e=>{e.addEventListener("click",()=>{let t=ze(parseInt(e.dataset.q,10)||0,0,2);co.setQuality(t),Le.toast(`QUALITY ${da[t]}`,!1,.9)})}),document.querySelectorAll("button").forEach(e=>e.addEventListener("click",()=>e.blur()))}var Yi=performance.now()/1e3,Mi=0,er=16.7,tr=0,Zn=1,Ts=0,nr=!0,km=[0,1,2],da=["LOW","NORMAL","ULTRA"];function ir(){return Math.max(0,km[Zn]-Ts)}function Gm(s){nr=!!s,tr=0,Ts=0,ho()}function L1(){try{let s=le.renderer.getContext(),e=s.getExtension("WEBGL_debug_renderer_info"),t=String(e?s.getParameter(e.UNMASKED_RENDERER_WEBGL):s.getParameter(s.RENDERER)||"");return!t||/swiftshader|llvmpipe|softpipe|software|basic render/i.test(t)?!1:/(rtx\s?\d|geforce\s?(gtx\s?)?(10[6-9]0|1[6-9]\d0|2\d{3}|3\d{3}|4\d{3})|radeon\s?(rx\s?)?(\d{3,4}|vii)|apple\s?m[1-9]|arc\s?a\d{3}|adreno\s?(7|8)\d\d)/i.test(t)}catch{return!1}}var pa=0,I1=0;function D1(){for(let s of X.events){if(s.type!=="impact")continue;let e=s.strength;Qe.shake=Math.min(1.4,Math.max(Qe.shake,.18+e*.075));let t=X.yaw,n=-Math.cos(t),i=Math.sin(t),r=s.side<0?n:-n,o=s.side<0?i:-i,a=Math.sin(t),c=Math.cos(t);rn.sparkBurst(s.x,X.roadY+.55,s.z,r*.7+a*.3,o*.7+c*.3,e),rn.burst(s.x,X.roadY+.3,s.z,r,o,e),e>3.2?(de.chain>25&&Le.showMessage("CHAIN BROKEN","IMPACT","crash",1.5),de.chain=0,de.chainTimer=0,de.combo=0,de.wasDrifting=!1):e>1.5&&de.chain>30&&(de.chain*=.6)}}function N1(){if(de.chain<1){de.chain=0,de.chainTimer=0,de.wasDrifting=!1;return}let s=1+Math.min(5,de.combo)*.12,e=Math.round(de.chain*s);de.score+=e,Le.showMessage("BANKED",`+${e} PTS${de.combo>0?`  \xB7  x${s.toFixed(2)} CHAIN`:""}`,"gold",1.55),de.chain=0,de.chainTimer=0,de.comboTimer=3.4,de.wasDrifting=!1}function U1(s){let e=X.telemetry,t=!!e.drifting&&e.vLong>3&&!e.reverse;if(t&&!de.wasDrifting&&(de.combo=de.comboTimer>0?de.combo+1:0),de.wasDrifting=t,t){let n=Math.min(1.05,Math.abs(e.beta)),i=ze(e.speed,0,46);de.chain+=i*n*36*s,de.chainTimer=de.chainMax,de.comboTimer=0}else de.chain>.5?(de.chainTimer-=s,de.chainTimer<=0&&N1()):(de.chain=0,de.chainTimer=0);de.comboTimer>0&&(de.comboTimer-=s)}function F1(s){let e=X.telemetry,t=X.yaw,n=Math.sin(t),i=Math.cos(t),r=-Math.cos(t),o=Math.sin(t),a=X.roadY+.03,c=Math.abs(e.beta),l=e.throttle>.6&&e.wheelSpin>.22&&e.vLong>.4,h=e.hand>.1&&e.speed>3.2;if((e.sliding||l||h)&&e.speed>2.4&&e.vLong>.6){let f=ze(c*1.75+Math.max(0,e.wheelSpin)*.55+(h?.4:0)+(l?.25:0),.22,1.2),d=ze((e.speed-2.2)/7.5,.22,1),g=(14+25*f*(e.hand>.1?1.2:1))*d;de.smokeAcc+=g*s;let v=0;for(;de.smokeAcc>=1&&v++<6;){de.smokeAcc-=1;let m=Math.random()<.5?1:-1,p=X.x+n*-1.16+r*(m*.7),y=X.z+i*-1.16+o*(m*.7),x=(e.vLat>=0?1:-1)*(.35+.55*f)*(m*.35+.65),b=r*x-n*.25*m,A=o*x-i*.25*m;rn.tyreSmoke(p,a,y,X.vx,X.vz,b,A,f),Math.random()<.34&&rn.tyreMist(p,a,y,X.vx,X.vz,b*.6,A*.6,f)}}else de.smokeAcc=Math.min(de.smokeAcc,.5);if(e.speed>7.5&&e.vLong>4){let f=ze((e.speed-6)*.11,0,1.05)*34;for(de.sprayAcc=(de.sprayAcc||0)+f*s;de.sprayAcc>=1;){de.sprayAcc-=1;let d=Math.random()<.5?1:-1,g=Math.random()<.3,v=g?1.27:-1.16,m=X.x+n*v+r*(d*.7),p=X.z+i*v+o*(d*.7);rn.spray(m,a,p,X.vx,X.vz,ze(e.speed/26,.3,1.15)*(g?.72:1))}}if(e.scrape>.3&&X.speed>3.2&&X.contactSide){Qe.shake=Math.max(Qe.shake,.04+e.scrape*.09),de.scrapeAcc=(de.scrapeAcc||0)+s*(16+30*e.scrape);let f=X.contactSide;for(;de.scrapeAcc>=1;){de.scrapeAcc-=1;let d=(Math.random()-.35)*.6,g=-f*r+n*d,v=-f*o+i*d;rn.sparkBurst(X.contactX,X.roadY+.4,X.contactZ,g,v,.35+e.scrape*.85)}}else de.scrapeAcc=0}function Qu(s,e){let t=X.telemetry,n=X.roadY+.028;wt.root.position.set(X.x,n,X.z),wt.root.rotation.y=X.yaw;let i=ze(X.heave||0,-.05,.05);wt.rollS=X.roll||0,wt.pitchS=X.pitch||0,wt.model.rotation.z=wt.rollS;let r=wt.pitchS*1.28;wt.model.rotation.x=wt.kind==="r34"?-r:r;let o=Math.abs(Math.sin(r))*1.18;wt.model.position.y=i+o+Math.sin(de.time*10.7)*.0022+Math.sin(de.time*17.3)*.001,wt.rearSpin=(wt.rearSpin||0)+ze(X.wheelSpin,0,2.2)*22*s;let a={steer:X.steer,vLong:X.vLong,brake:t.brake,hand:t.hand,headlights:!0};wt.kind==="r34"?Hu(wt,s,a):zu(wt,s,a)}function B1(s){let e=Qe.freeCam;if(!Cn||!e)return;let n=7.5*(Rt.ShiftLeft||Rt.ShiftRight?3.2:1)*s,i=Math.cos(e.pitch),r=Math.sin(e.yaw)*i,o=Math.sin(e.pitch),a=Math.cos(e.yaw)*i,c=Math.cos(e.yaw),l=-Math.sin(e.yaw),h=(Rt.KeyW||Rt.ArrowUp?1:0)-(Rt.KeyS||Rt.ArrowDown?1:0),u=(Rt.KeyD||Rt.ArrowRight?1:0)-(Rt.KeyA||Rt.ArrowLeft?1:0),f=(Rt.KeyE?1:0)-(Rt.KeyQ?1:0);e.px+=(r*h+c*u)*n,e.py+=(o*h+f)*n,e.pz+=(a*h+l*u)*n}function O1(s){let e=le.camera,t=Qe,n=ju[t.mode],i=X.telemetry||{},r=X.yaw,o=Math.sin(r),a=Math.cos(r),c=-Math.cos(r),l=Math.sin(r),h=X.speed,u=ze(h/40,0,1),f=X.roadY,d=performance.now()*.001,g=ze(i.beta||0,-1.05,1.05),v=ze(Math.abs(g)/.45,0,1),m=r;i.vLong>2.2&&!X.reverse&&(m=Math.atan2(X.vx,X.vz));let p=ze(v*1.15,0,1),y=r+gl(m,r)*(.16+.42*p);t.snap&&(t.camYaw=y);let x=t.mode===0?4.6:6.2;t.camYaw+=gl(y,t.camYaw)*(1-Math.exp(-s*x)),i.shifting&&!t._wasShifting&&(t.fovKick=-1.7,t.pitchKick=.0022),t._wasShifting=!!i.shifting,t.fovKick*=Math.exp(-s*9),t.pitchKick*=Math.exp(-s*7);let b=-Math.cos(t.camYaw),A=Math.sin(t.camYaw);if(n.bumper){let R=X.x+o*1.62,U=X.z+a*1.62,z=f+.92+z1()*.8+(X.heave||0)*0,T=t.camYaw+gl(r,t.camYaw)*.35,P=X.x+Math.sin(T)*18,N=X.z+Math.cos(T)*18,F=f+.62+(X.pitch||0)*4;if(t.snap)t.pos.set(R,z,U),t.look.set(P,F,N),t.snap=!1,t.fov=n.fov,t.rollCam=0;else{let H=1-Math.exp(-s*30),O=1-Math.exp(-s*22);t.pos.x+=(R-t.pos.x)*H,t.pos.y+=(z-t.pos.y)*H,t.pos.z+=(U-t.pos.z)*H,t.look.x+=(P-t.look.x)*O,t.look.y+=(F-t.look.y)*O,t.look.z+=(N-t.look.z)*O}t.rollCam=zn(t.rollCam,ze((X.roll||0)*1.35,-.075,.075),1-Math.exp(-s*8)),t.fov=zn(t.fov,n.fov+u*n.fovAdd*.85+p*3.2+t.fovKick,1-Math.exp(-s*3.4))}else{let R=ze(g*1.25,-.62,.62),U=n.back+u*.95+p*.42,z=X.x-Math.sin(t.camYaw)*U+b*R*n.side*.72,T=X.z-Math.cos(t.camYaw)*U+A*R*n.side*.72,P=f;if(ot&&ot.road){let B=ot.road.locate(z,T,X.s,_1);B&&B.frame&&(P=B.frame.y)}let N=ze(P-f,-2.2,2.2),F=P+n.height+u*.1-N*.22+(X.heave||0)*.35+Math.sin(t.camYaw*3.1+de.time*.7)*.012,H=t.camYaw+gl(r,t.camYaw)*.55,O=n.look+u*2.6,V=X.x+Math.sin(H)*O+c*R*.55*n.side,K=X.z+Math.cos(H)*O+l*R*.55*n.side,W=f+n.lookUp+u*.08+t.pitchKick;if(t.snap)t.pos.set(z,F,T),t.look.set(V,W,K),Ft.x=z,Ft.z=T,Ft.y=F,Ft.vx=Ft.vz=Ft.vy=0,t.snap=!1,t.fov=n.fov,t.rollCam=0;else{let B=t.mode===0?10.5:12.5,q=.92,Z=B*B,te=2*q*B;Ft.vx+=(Z*(z-Ft.x)-te*Ft.vx)*s,Ft.vz+=(Z*(T-Ft.z)-te*Ft.vz)*s,Ft.vy+=(Z*.72*(F-Ft.y)-te*.85*Ft.vy)*s,Ft.x+=Ft.vx*s,Ft.z+=Ft.vz*s,Ft.y+=Ft.vy*s,t.pos.set(Ft.x,Ft.y,Ft.z);let Q=1-Math.exp(-s*11.5),he=1-Math.exp(-s*9);t.look.x+=(V-t.look.x)*Q,t.look.z+=(K-t.look.z)*Q,t.look.y+=(W-t.look.y)*he}t.rollCam=zn(t.rollCam,ze((X.roll||0)*.42+g*.035,-.05,.05),1-Math.exp(-s*6)),t.fov=zn(t.fov,n.fov+u*n.fovAdd+p*4.4+t.fovKick,1-Math.exp(-s*3))}t.shake=Math.max(0,t.shake-s*2.4);let w=t.shake*t.shake,E=(.0016+.0052*u*u)*(t.mode===2?1.5:1),S=(Math.sin(d*61.3)+Math.sin(d*37.1))*.045*w+Math.sin(d*74)*E,_=(Math.sin(d*53.7)+Math.sin(d*29.3))*.05*w+Math.sin(d*91)*E*1.15;if(e.position.set(t.pos.x+b*S*.55,t.pos.y+_,t.pos.z+A*S*.55),e.lookAt(t.look.x+S*.55,t.look.y+_*.8,t.look.z),Math.abs(t.rollCam)>1e-4&&e.rotateZ(t.rollCam),tn){tn.t+=Math.min(s,.05);let R=ze(tn.t/tn.dur,0,1),U=R*R*R*(R*(R*6-15)+10),z=X.yaw,T=Math.sin(z),P=Math.cos(z),N=-Math.cos(z),F=Math.sin(z),H=t.pos.x-X.x,O=t.pos.z-X.z,V=Math.atan2(H*N+O*F,H*T+O*P);V<0&&(V+=Math.PI*2),V<Math.PI*.6&&(V=Math.PI);let K=Math.hypot(H,O),W=t.pos.y-X.roadY,B=Math.sin(Math.PI*U),q=zn(tn.theta0,V,U)+B*.32,Z=zn(tn.r0,K,U)+B*.65,te=zn(tn.h0,W,U)+B*.28;e.position.set(X.x+T*Math.cos(q)*Z+N*Math.sin(q)*Z,X.roadY+te,X.z+P*Math.cos(q)*Z+F*Math.sin(q)*Z);let Q=X.x+T*.5+N*.85,he=X.z+P*.5+F*.85,ie=X.roadY+.56;e.lookAt(zn(Q,t.look.x,U),zn(ie,t.look.y,U),zn(he,t.look.z,U));let ce=B*.055;ce>1e-4&&e.rotateZ(ce),t.fov=zn(tn.fov0,t.fov,U),R>=1&&(tn=null,t.snap=!1),e.fov=t.fov,e.updateProjectionMatrix()}if(Cn&&t.freeCam){let R=t.freeCam,U=Math.cos(R.pitch);e.position.set(R.px,R.py,R.pz),e.lookAt(R.px+Math.sin(R.yaw)*U*12,R.py+Math.sin(R.pitch)*12,R.pz+Math.cos(R.yaw)*U*12)}Math.abs(e.fov-t.fov)>.008&&(e.fov=t.fov,e.updateProjectionMatrix());let M=le.grade.uniforms;M.uSpeed.value=ze((h-12)/42,0,1)*.8,M.uTime.value=d}function z1(){return ze(X.heave||0,-.05,.05)}var xl=[];function Vm(s){if(requestAnimationFrame(Vm),!ji)return;let e=s/1e3,t=Math.max(0,e-Yi)*1e3,n=e-Yi;Yi=e,n>0||(n=.016),n>.1&&(n=.1);let i=Math.min(n,.05);if(nn){xn&&(xn.update(i),xn.render());return}if(Bt==="title"){M1(i);return}let r=performance.now(),o=qu||sn||Cn,a=o?{throttle:0,brake:0,hand:0,steer:0}:R1(),c=a;if(tn&&!o&&!Wi){let u=tn.t/tn.dur;u<.8&&(c={...a,throttle:Math.max(a.throttle,.42+.08*Math.sin(u*Math.PI))})}if(!o){Mi+=i;let u=1/60,f=0;for(;Mi>=u&&f<4;)X.step(u,c,ot.road,X.s),D1(),Mi-=u,f++;Mi>u*4&&(Mi=0),de.time+=i,U1(i),F1(i)}ot.update(X.s),Qu(o?0:i,c),rn.floorY=X.roadY+.03,rn.update(o?0:i),B1(i),O1(Cn?0:o?1e-4:i),Ki.update(o?0:i,le.camera,ot.road,X.s),ot.updateBackdrop(le.camera),le.updateShadow({x:X.x,y:X.roadY,z:X.z}),ma(o?0:i),ft.uTime.value=performance.now()*.001;let l=X.telemetry,h=1+Math.min(5,de.combo)*.12;if(Le.updateHud({rpm:X.rpm,gear:X.gear,kmh:Math.max(0,X.reverse?0:X.vLong)*3.6,time:de.time,score:de.score+de.chain*h,runFill:de.chain>.5?de.chainTimer/de.chainMax:0,reverse:X.reverse,throttle:c.throttle}),As.update({rpm:X.rpm,throttle:c.throttle,speed:X.speed,slip:Math.abs(l.beta)*2.4+Math.max(0,l.wheelSpin)*.5+(l.hand>.1&&X.speed>2?.45:0),reverse:X.reverse},i),bt&&!o&&(bt.carGain=Om(gn),bt.update(i,{car:gn,road:ot.road,s:X.s,x:X.x,z:X.z,yaw:X.yaw,speed:X.speed,brake:l.brake||0,hand:l.hand||0})),le.render(i),xl.push({gap:+t.toFixed(1),cpu:+(performance.now()-r).toFixed(1)}),xl.length>60&&xl.shift(),er=zn(er,n*1e3,.04),pa+=n,tr+=n,Bt==="playing"&&!o&&nr&&tr>1&&pa>1){tr=0;let u=Zn===2?3:2;er>18.6&&Ts<u&&(Ts++,ho(),Le.toast(`AUTO QUALITY \xB7 ${da[ir()]} \xB7 ${Math.round(le.pixelRatio*100)}%`,!1,1.15))}I1++}function ho(){let s=window.devicePixelRatio||1,e=ir(),t;e===2?t=Math.min(s,1.35):e===1?t=Math.min(s,1):t=Math.min(s,1)*(Ts>km[Zn]?.72:.85),le.setPixelRatio(t),le.setQuality(e),le.probe&&(le.probe.enabled=e>=1,le.probe.enabled&&(le.probe.timer=1e9)),X&&ma(0),H1()}function H1(){document.querySelectorAll(".q-chip").forEach(s=>{let e=(parseInt(s.dataset.q,10)||0)===Zn;s.classList.toggle("on",e),s.setAttribute("aria-pressed",e?"true":"false")}),document.querySelectorAll(".auto-quality-toggle").forEach(s=>{s.textContent=`AUTO ${nr?"ON":"OFF"} \xB7 ${da[ir()]}`,s.classList.toggle("off",!nr),s.setAttribute("aria-pressed",nr?"true":"false"),s.title="Step down when frame time exceeds 18.6 ms"})}function k1(){Qe.camYaw=X.yaw,Qe.snap=!0,Qe.shake=0,tn=null}var co={ready:!1,version:"2.0",get state(){return Bt},get seed(){return de.seed},get physics(){return X},get world(){return ot},get camera(){return le.camera},get renderer(){return le.renderer},get car(){return wt},get cars(){return Et},get activeCar(){return gn},get mode(){return bi},setMode:s=>ua(s),setCar:lo,get audio(){return As},get scene(){return le.scene},get ui(){return Le},start:Zu,restart:Fm,reset:Ju,photoMode:fa,newRun:s=>yl(s),teleport(s,e=0,t=0,n=0){if(!ji)return;let i=ot.road.frameAt(s,{});X.resetOnRoad(i,e),X.yaw=i.h+t,X.vx=Math.sin(X.yaw)*n,X.vz=Math.cos(X.yaw)*n,X.s=s,X.d=e,k1(),bt&&bt.clear(),ot.update(s),Mi=0},setQuality(s){Zn=ze(Math.round(+s||0),0,2),Ts=0,tr=0,pa=0,ho();try{localStorage.setItem("tougeQuality",String(Zn))}catch{}},getQuality(){return{preset:Zn,name:da[Zn],tier:ir(),auto:nr}},debug:{keys:Rt,drive(s){Wi=s},release(){Wi=null},pause(s){qu=!!s},setPause(s){$s(!!s)},quitToTitle(){Um()},openGarage(s){qi(s===void 0?!0:!!s)},setView(s,e,t){xn&&xn.setView(s,e,t)},setBurn(s){bt&&(bt.gain=Math.max(0,+s||0))},setCarGain(s,e){s in Bm&&(Ku[s]=Math.max(0,+e||0),bt&&gn===s&&(bt.carGain=Ku[s]))},setRefl(s){Yu=+s||0},camera(s){Qe.mode=ze(s,0,2),Qe.snap=!0},setCar(s){lo(s)},setMode(s){ua(s)},freeCam(s){Qe.freeCam=s||null},get run(){return de},get stage(){return le},get camState(){return Qe},get audioObj(){return As},get smoke(){return rn},get trail(){return bt},get weatherObj(){return Ki},get input(){return Wi},get frameLog(){return xl},get studio(){return xn},get pausedGame(){return sn},get camShift(){return tn},get titleTime(){return sr},setTitleTime(s){sr=+s||0},setAutoQuality(s){Gm(s)},get quality(){return Ts},get preset(){return Zn},get tier(){return ir()},stats(){return{fps:+(1e3/Math.max(.01,er)).toFixed(1),ms:+er.toFixed(1),calls:le.renderer.info.render.calls,tris:le.renderer.info.render.triangles,chunks:ot.chunks.size,queue:ot.queue.length,qLevel:Ts,preset:Zn,presetName:da[Zn],tier:ir(),pixelRatio:le.pixelRatio,tiles:ot.tiles?ot.tiles.size:0,farQ:ot._farQueue?ot._farQueue.length:0,buildMs:Math.round(ot.buildMs),tileMs:Math.round(ot._tileMs||0),builds:ot.buildCount,state:Bt,paused:nn||sn||qu||Cn,photoMode:Cn,pauseMenu:sn,garage:nn,car:gn,mode:bi,camShift:!!tn,trail:bt?+(bt.gain*bt.carGain).toFixed(2):0,trailPts:bt?bt.pts[0].length:0,trailI:bt?+bt.intensity.toFixed(2):0,refl:`${le.reflection.w}x${le.reflection.h}@${le.reflection.every} ${le.reflection.lastMs.toFixed(1)}ms`,probe:`${le.probe.lastMs.toFixed(1)}ms x${le.probe.updates}`}},snapshot(){let s=X.telemetry;return{s:X.s,d:X.d,x:X.x,y:X.roadY,z:X.z,yaw:X.yaw,speed:X.speed,vLong:X.vLong,vLat:X.vLat,beta:s.beta,rpm:X.rpm,gear:X.gear,drifting:s.drifting,sliding:s.sliding,wheelSpin:s.wheelSpin,steer:X.steer,score:de.score,chain:de.chain,time:de.time,chainTimer:de.chainTimer,seed:de.seed}}}};window.Touge=co;window.__touge=co.debug;S1().catch(s=>{console.error("BOOT FAILED",s);let e=document.getElementById("loadStatus");e&&(e.textContent="BOOT FAILED: "+(s&&s.message?s.message:s))});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
