var A0=0,Mf=1,R0=2;var qc=1,C0=2,zi=3,vi=0,un=1,ct=2;var xi=0,Un=1,vn=2,bf=3,wf=4,P0=5,ks=100,L0=101,I0=102,Sf=103,Ef=104,D0=200,U0=201,N0=202,F0=203,bh=204,wh=205,B0=206,O0=207,z0=208,H0=209,k0=210,G0=211,V0=212,W0=213,X0=214,q0=0,Y0=1,K0=2,pc=3,j0=4,Z0=5,J0=6,Q0=7,lp=0,$0=1,eg=2,ms=0,$h=1,eu=2,tu=3,io=4,tg=5,nu=6,Tf="attached",ng="detached",hp=300,Wr=301,Xr=302,qa=303,Sh=304,Yc=306,Nn=1e3,gn=1001,Ya=1002,Vt=1003,mc=1004;var ka=1005;var Tt=1006,iu=1007;var Gi=1008;var gs=1009,ig=1010,sg=1011,su=1012,up=1013,ds=1014,Gn=1015,Xt=1016,fp=1017,dp=1018,Ws=1020,rg=1021,Cn=1023,ag=1024,og=1025,Xs=1026,qr=1027,cg=1028,pp=1029,lg=1030,mp=1031,gp=1033,Gl=33776,Vl=33777,Wl=33778,Xl=33779,Af=35840,Rf=35841,Cf=35842,Pf=35843,xp=36196,Lf=37492,If=37496,Df=37808,Uf=37809,Nf=37810,Ff=37811,Bf=37812,Of=37813,zf=37814,Hf=37815,kf=37816,Gf=37817,Vf=37818,Wf=37819,Xf=37820,qf=37821,ql=36492,Yf=36494,Kf=36495,hg=36283,jf=36284,Zf=36285,Jf=36286;var Yr=2300,Ys=2301,Yl=2302,Qf=2400,$f=2401,ed=2402,ug=2500;var vp=0,Kc=1,so=2,yp=3e3,qs=3001,fg=3200,dg=3201,_p=0,pg=1,xn="",mt="srgb",jt="srgb-linear",ru="display-p3",jc="display-p3-linear",gc="linear",Ct="srgb",xc="rec709",vc="p3";var yr=7680;var td=519,mg=512,gg=513,xg=514,Mp=515,vg=516,yg=517,_g=518,Mg=519,Eh=35044,En=35048;var nd="300 es",Th=1035,ki=2e3,yc=2001,xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],id=1234567,Ga=Math.PI/180,Kr=180/Math.PI;function ci(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function mn(s,e,t){return Math.max(e,Math.min(t,s))}function au(s,e){return(s%e+e)%e}function bg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function wg(s,e,t){return s!==e?(t-s)/(e-s):0}function Va(s,e,t){return(1-t)*s+t*e}function Sg(s,e,t,n){return Va(s,e,1-Math.exp(-t*n))}function Eg(s,e=1){return e-Math.abs(au(s,e*2)-e)}function Tg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ag(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Rg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Cg(s,e){return s+Math.random()*(e-s)}function Pg(s){return s*(.5-Math.random())}function Lg(s){s!==void 0&&(id=s);let e=id+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ig(s){return s*Ga}function Dg(s){return s*Kr}function Ah(s){return(s&s-1)===0&&s!==0}function Ug(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _c(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ng(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function gi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Et(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var bp={DEG2RAD:Ga,RAD2DEG:Kr,generateUUID:ci,clamp:mn,euclideanModulo:au,mapLinear:bg,inverseLerp:wg,lerp:Va,damp:Sg,pingpong:Eg,smoothstep:Tg,smootherstep:Ag,randInt:Rg,randFloat:Cg,randFloatSpread:Pg,seededRandom:Lg,degToRad:Ig,radToDeg:Dg,isPowerOfTwo:Ah,ceilPowerOfTwo:Ug,floorPowerOfTwo:_c,setQuaternionFromProperEuler:Ng,normalize:Et,denormalize:gi},me=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],v=i[4],b=i[7],R=i[2],w=i[5],E=i[8];return r[0]=a*x+o*y+c*R,r[3]=a*m+o*v+c*w,r[6]=a*p+o*b+c*E,r[1]=l*x+h*y+u*R,r[4]=l*m+h*v+u*w,r[7]=l*p+h*b+u*E,r[2]=d*x+f*y+g*R,r[5]=d*m+f*v+g*w,r[8]=d*p+f*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kl.makeScale(e,t)),this}rotate(e){return this.premultiply(Kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new Je;function wp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ka(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fg(){let s=Ka("canvas");return s.style.display="block",s}var sd={};function Wa(s){s in sd||(sd[s]=!0,console.warn(s))}var rd=new Je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ad=new Je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Bo={[jt]:{transfer:gc,primaries:xc,toReference:s=>s,fromReference:s=>s},[mt]:{transfer:Ct,primaries:xc,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[jc]:{transfer:gc,primaries:vc,toReference:s=>s.applyMatrix3(ad),fromReference:s=>s.applyMatrix3(rd)},[ru]:{transfer:Ct,primaries:vc,toReference:s=>s.convertSRGBToLinear().applyMatrix3(ad),fromReference:s=>s.applyMatrix3(rd).convertLinearToSRGB()}},Bg=new Set([jt,jc]),dt={enabled:!0,_workingColorSpace:jt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Bg.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Bo[e].toReference,i=Bo[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Bo[s].primaries},getTransfer:function(s){return s===xn?gc:Bo[s].transfer}};function Gr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function jl(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _r,Mc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_r===void 0&&(_r=Ka("canvas")),_r.width=e.width,_r.height=e.height;let n=_r.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=_r}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ka("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Gr(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gr(t[n]/255)*255):t[n]=Gr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Og=0,bc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ci(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Zl(i[a].image)):r.push(Zl(i[a]))}else r=Zl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zg=0,$t=class s extends xs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=gn,i=gn,r=Tt,a=Gi,o=Cn,c=gs,l=s.DEFAULT_ANISOTROPY,h=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=ci(),this.name="",this.source=new bc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Wa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===qs?mt:xn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nn:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case Ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nn:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case Ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Wa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===mt?qs:yp}set encoding(e){Wa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===qs?mt:xn}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=hp;$t.DEFAULT_ANISOTROPY=1;var gt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(f+1)/2,R=(p+1)/2,w=(h+d)/4,E=(u+x)/4,S=(g+m)/4;return v>b&&v>R?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=w/n,r=E/n):b>R?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=S/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=E/r,i=S/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rh=class extends xs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Wa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===qs?mt:xn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new $t(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new bc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Rh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wc=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ch=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),w=Math.atan2(R,p*y);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R}let b=o*y;if(c=c*m+d*b,l=l*m+f*b,h=h*m+g*b,u=u*m+x*b,m===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jl.copy(this).projectOnVector(e),this.sub(Jl)}reflect(e){return this.sub(Jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jl=new L,od=new Pn,jn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(La),zo.subVectors(this.max,La),Mr.subVectors(e.a,La),br.subVectors(e.b,La),wr.subVectors(e.c,La),cs.subVectors(br,Mr),ls.subVectors(wr,br),Fs.subVectors(Mr,wr);let t=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Fs.z,Fs.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Fs.z,0,-Fs.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Fs.y,Fs.x,0];return!Ql(t,Mr,br,wr,zo)||(t=[1,0,0,0,1,0,0,0,1],!Ql(t,Mr,br,wr,zo))?!1:(Ho.crossVectors(cs,ls),t=[Ho.x,Ho.y,Ho.z],Ql(t,Mr,br,wr,zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Di=[new L,new L,new L,new L,new L,new L,new L,new L],si=new L,Oo=new jn,Mr=new L,br=new L,wr=new L,cs=new L,ls=new L,Fs=new L,La=new L,zo=new L,Ho=new L,Bs=new L;function Ql(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Bs.fromArray(s,r);let o=i.x*Math.abs(Bs.x)+i.y*Math.abs(Bs.y)+i.z*Math.abs(Bs.z),c=e.dot(Bs),l=t.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Hg=new jn,Ia=new L,$l=new L,kt=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);let t=Ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ia,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add($l)),this.expandByPoint(Ia.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ui=new L,eh=new L,ko=new L,hs=new L,th=new L,Go=new L,nh=new L,jr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){eh.copy(e).add(t).multiplyScalar(.5),ko.copy(t).sub(e).normalize(),hs.copy(this.origin).sub(eh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ko),o=hs.dot(this.direction),c=-hs.dot(ko),l=hs.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(eh).addScaledVector(ko,d),f}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),i=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,i,r){th.subVectors(t,e),Go.subVectors(n,e),nh.crossVectors(th,Go);let a=this.direction.dot(nh),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hs.subVectors(this.origin,e);let c=o*this.direction.dot(Go.crossVectors(hs,Go));if(c<0)return null;let l=o*this.direction.dot(th.cross(hs));if(l<0||c+l>a)return null;let h=-o*hs.dot(nh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,x,m)}set(e,t,n,i,r,a,o,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kg,e,Gg)}lookAt(e,t,n){let i=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),us.crossVectors(n,Hn),us.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),us.crossVectors(n,Hn)),us.normalize(),Vo.crossVectors(Hn,us),i[0]=us.x,i[4]=Vo.x,i[8]=Hn.x,i[1]=us.y,i[5]=Vo.y,i[9]=Hn.y,i[2]=us.z,i[6]=Vo.z,i[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],b=n[11],R=n[15],w=i[0],E=i[4],S=i[8],_=i[12],M=i[1],U=i[5],F=i[9],N=i[13],T=i[2],C=i[6],P=i[10],B=i[14],z=i[3],O=i[7],W=i[11],Y=i[15];return r[0]=a*w+o*M+c*T+l*z,r[4]=a*E+o*U+c*C+l*O,r[8]=a*S+o*F+c*P+l*W,r[12]=a*_+o*N+c*B+l*Y,r[1]=h*w+u*M+d*T+f*z,r[5]=h*E+u*U+d*C+f*O,r[9]=h*S+u*F+d*P+f*W,r[13]=h*_+u*N+d*B+f*Y,r[2]=g*w+x*M+m*T+p*z,r[6]=g*E+x*U+m*C+p*O,r[10]=g*S+x*F+m*P+p*W,r[14]=g*_+x*N+m*B+p*Y,r[3]=y*w+v*M+b*T+R*z,r[7]=y*E+v*U+b*C+R*O,r[11]=y*S+v*F+b*P+R*W,r[15]=y*_+v*N+b*B+R*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*f-n*c*f)+x*(+t*c*f-t*l*d+r*a*d-i*a*f+i*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*l-x*d*l+x*c*f-o*m*f-u*c*p+o*d*p,v=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,b=h*x*l-g*u*l+g*o*f-a*x*f-h*o*p+a*u*p,R=g*u*c-h*x*c-g*o*d+a*x*d+h*o*m-a*u*m,w=t*y+n*v+i*b+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=y*E,e[1]=(x*d*r-u*m*r-x*i*f+n*m*f+u*i*p-n*d*p)*E,e[2]=(o*m*r-x*c*r+x*i*l-n*m*l-o*i*p+n*c*p)*E,e[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*f-n*c*f)*E,e[4]=v*E,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*E,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*p-t*c*p)*E,e[7]=(a*d*r-h*c*r+h*i*l-t*d*l-a*i*f+t*c*f)*E,e[8]=b*E,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*p-t*u*p)*E,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*p+t*o*p)*E,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*f-t*o*f)*E,e[12]=R*E,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*E,e[14]=(g*o*i-a*x*i-g*n*c+t*x*c+a*n*m-t*o*m)*E,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,y=c*l,v=c*h,b=c*u,R=n.x,w=n.y,E=n.z;return i[0]=(1-(x+p))*R,i[1]=(f+b)*R,i[2]=(g-v)*R,i[3]=0,i[4]=(f-b)*w,i[5]=(1-(d+p))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+v)*E,i[9]=(m-y)*E,i[10]=(1-(d+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Sr.set(i[0],i[1],i[2]).length(),a=Sr.set(i[4],i[5],i[6]).length(),o=Sr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ri.copy(this);let l=1/r,h=1/a,u=1/o;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,t.setFromRotationMatrix(ri),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=ki){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(o===ki)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===yc)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ki){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*l,f=(n+i)*h,g,x;if(o===ki)g=(a+r)*u,x=-2*u;else if(o===yc)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sr=new L,ri=new _e,kg=new L(0,0,0),Gg=new L(1,1,1),us=new L,Vo=new L,Hn=new L,cd=new _e,ld=new Pn,Ks=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(mn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ks.DEFAULT_ORDER="XYZ";var Sc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vg=0,hd=new L,Er=new Pn,Ni=new _e,Wo=new L,Da=new L,Wg=new L,Xg=new Pn,ud=new L(1,0,0),fd=new L(0,1,0),dd=new L(0,0,1),qg={type:"added"},Yg={type:"removed"},Bt=class s extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Ks,n=new Pn,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new Je}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(fd,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return hd.copy(e).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(fd,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wo.copy(e):Wo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Da,Wo,this.up):Ni.lookAt(Wo,Da,this.up),this.quaternion.setFromRotationMatrix(Ni),i&&(Ni.extractRotation(i.matrixWorld),Er.setFromRotationMatrix(Ni),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(qg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,Wg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,Xg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Bt.DEFAULT_UP=new L(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new L,Fi=new L,ih=new L,Bi=new L,Tr=new L,Ar=new L,pd=new L,sh=new L,rh=new L,ah=new L,Xo=!1,Vs=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ai.subVectors(e,t),i.cross(ai);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ai.subVectors(i,t),Fi.subVectors(n,t),ih.subVectors(e,t);let a=ai.dot(ai),o=ai.dot(Fi),c=ai.dot(ih),l=Fi.dot(Fi),h=Fi.dot(ih),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getUV(e,t,n,i,r,a,o,c){return Xo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xo=!0),this.getInterpolation(e,t,n,i,r,a,o,c)}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(a,Bi.y),c.addScaledVector(o,Bi.z),c)}static isFrontFacing(e,t,n,i){return ai.subVectors(n,t),Fi.subVectors(e,t),ai.cross(Fi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ai.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Xo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xo=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Tr.subVectors(i,n),Ar.subVectors(r,n),sh.subVectors(e,n);let c=Tr.dot(sh),l=Ar.dot(sh);if(c<=0&&l<=0)return t.copy(n);rh.subVectors(e,i);let h=Tr.dot(rh),u=Ar.dot(rh);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Tr,a);ah.subVectors(e,r);let f=Tr.dot(ah),g=Ar.dot(ah);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ar,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return pd.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(pd,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(Tr,a).addScaledVector(Ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},qo={h:0,s:0,l:0};function oh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=au(e,1),t=mn(t,0,1),n=mn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=oh(a,r,e+1/3),this.g=oh(a,r,e),this.b=oh(a,r,e-1/3)}return dt.toWorkingColorSpace(this,i),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=Sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}copyLinearToSRGB(e){return this.r=jl(e.r),this.g=jl(e.g),this.b=jl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return dt.fromWorkingColorSpace(Sn.copy(this),e),Math.round(mn(Sn.r*255,0,255))*65536+Math.round(mn(Sn.g*255,0,255))*256+Math.round(mn(Sn.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(Sn.copy(this),t);let n=Sn.r,i=Sn.g,r=Sn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=mt){dt.fromWorkingColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,i=Sn.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(qo);let n=Va(fs.h,qo.h,t),i=Va(fs.s,qo.s,t),r=Va(fs.l,qo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new pe;pe.NAMES=Sp;var Kg=0,Ln=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Un,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=wh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=pc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Un&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bh&&(n.blendSrc=this.blendSrc),this.blendDst!==wh&&(n.blendDst=this.blendDst),this.blendEquation!==ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pc&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==td&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ot=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hi=jg();function jg(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Zg(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=mn(s,-65504,65504),Hi.floatView[0]=s;let e=Hi.uint32View[0],t=e>>23&511;return Hi.baseTable[t]+((e&8388607)>>Hi.shiftTable[t])}function Jg(s){let e=s>>10;return Hi.uint32View[0]=Hi.mantissaTable[Hi.offsetTable[e]+(s&1023)]+Hi.exponentTable[e],Hi.floatView[0]}var ro={toHalfFloat:Zg,fromHalfFloat:Jg},Qt=new L,Yo=new me,Ie=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Eh&&(e.usage=this.usage),e}};var Ec=class extends Ie{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tc=class extends Ie{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Me=class extends Ie{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Qg=0,Kn=new _e,ch=new Bt,Rr=new L,kn=new jn,Ua=new jn,hn=new L,He=class s extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wp(e)?Tc:Ec)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return ch.lookAt(e),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Me(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ua.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(kn.min,Ua.min),kn.expandByPoint(hn),hn.addVectors(kn.max,Ua.max),kn.expandByPoint(hn)):(kn.expandByPoint(Ua.min),kn.expandByPoint(Ua.max))}kn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)hn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)hn.fromBufferAttribute(o,l),c&&(Rr.fromBufferAttribute(e,l),hn.add(Rr)),i=Math.max(i,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let M=0;M<o;M++)l[M]=new L,h[M]=new L;let u=new L,d=new L,f=new L,g=new me,x=new me,m=new me,p=new L,y=new L;function v(M,U,F){u.fromArray(i,M*3),d.fromArray(i,U*3),f.fromArray(i,F*3),g.fromArray(a,M*2),x.fromArray(a,U*2),m.fromArray(a,F*2),d.sub(u),f.sub(u),x.sub(g),m.sub(g);let N=1/(x.x*m.y-m.x*x.y);isFinite(N)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(N),y.copy(f).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(N),l[M].add(p),l[U].add(p),l[F].add(p),h[M].add(y),h[U].add(y),h[F].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let M=0,U=b.length;M<U;++M){let F=b[M],N=F.start,T=F.count;for(let C=N,P=N+T;C<P;C+=3)v(n[C+0],n[C+1],n[C+2])}let R=new L,w=new L,E=new L,S=new L;function _(M){E.fromArray(r,M*3),S.copy(E);let U=l[M];R.copy(U),R.sub(E.multiplyScalar(E.dot(U))).normalize(),w.crossVectors(S,U);let N=w.dot(h[M])<0?-1:1;c[M*4]=R.x,c[M*4+1]=R.y,c[M*4+2]=R.z,c[M*4+3]=N}for(let M=0,U=b.length;M<U;++M){let F=b[M],N=F.start,T=F.count;for(let C=N,P=N+T;C<P;C+=3)_(n[C+0]),_(n[C+1]),_(n[C+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Ie(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},md=new _e,Os=new jr,Ko=new kt,gd=new L,Cr=new L,Pr=new L,Lr=new L,lh=new L,jo=new L,Zo=new me,Jo=new me,Qo=new me,xd=new L,vd=new L,yd=new L,$o=new L,ec=new L,Ae=class extends Bt{constructor(e=new He,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){jo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(lh.fromBufferAttribute(u,e),a?jo.addScaledVector(lh,h):jo.addScaledVector(lh.sub(t),h))}t.add(jo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(Ko.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Ko,gd)===null||Os.origin.distanceToSquared(gd)>(e.far-e.near)**2))&&(md.copy(r).invert(),Os.copy(e.ray).applyMatrix4(md),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,R=v;b<R;b+=3){let w=o.getX(b),E=o.getX(b+1),S=o.getX(b+2);i=tc(this,p,e,n,l,h,u,w,E,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),v=o.getX(m+1),b=o.getX(m+2);i=tc(this,a,e,n,l,h,u,y,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,R=v;b<R;b+=3){let w=b,E=b+1,S=b+2;i=tc(this,p,e,n,l,h,u,w,E,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,b=m+2;i=tc(this,a,e,n,l,h,u,y,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function $g(s,e,t,n,i,r,a,o){let c;if(e.side===un?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===vi,o),c===null)return null;ec.copy(o),ec.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ec);return l<t.near||l>t.far?null:{distance:l,point:ec.clone(),object:s}}function tc(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Cr),s.getVertexPosition(c,Pr),s.getVertexPosition(l,Lr);let h=$g(s,e,t,n,Cr,Pr,Lr,$o);if(h){i&&(Zo.fromBufferAttribute(i,o),Jo.fromBufferAttribute(i,c),Qo.fromBufferAttribute(i,l),h.uv=Vs.getInterpolation($o,Cr,Pr,Lr,Zo,Jo,Qo,new me)),r&&(Zo.fromBufferAttribute(r,o),Jo.fromBufferAttribute(r,c),Qo.fromBufferAttribute(r,l),h.uv1=Vs.getInterpolation($o,Cr,Pr,Lr,Zo,Jo,Qo,new me),h.uv2=h.uv1),a&&(xd.fromBufferAttribute(a,o),vd.fromBufferAttribute(a,c),yd.fromBufferAttribute(a,l),h.normal=Vs.getInterpolation($o,Cr,Pr,Lr,xd,vd,yd,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new L,materialIndex:0};Vs.getNormal(Cr,Pr,Lr,u.normal),h.face=u}return h}var li=class s extends He{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function g(x,m,p,y,v,b,R,w,E,S,_){let M=b/E,U=R/S,F=b/2,N=R/2,T=w/2,C=E+1,P=S+1,B=0,z=0,O=new L;for(let W=0;W<P;W++){let Y=W*U-N;for(let X=0;X<C;X++){let H=X*M-F;O[x]=H*y,O[m]=Y*v,O[p]=T,l.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[p]=w>0?1:-1,h.push(O.x,O.y,O.z),u.push(X/E),u.push(1-W/S),B+=1}}for(let W=0;W<S;W++)for(let Y=0;Y<E;Y++){let X=d+Y+C*W,H=d+Y+C*(W+1),q=d+(Y+1)+C*(W+1),Z=d+(Y+1)+C*W;c.push(X,H,Z),c.push(H,q,Z),z+=6}o.addGroup(f,z,_),f+=z,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Rn(s){let e={};for(let t=0;t<s.length;t++){let n=Zr(s[t]);for(let i in n)e[i]=n[i]}return e}function ex(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ep(s){return s.getRenderTarget()===null?s.outputColorSpace:dt.workingColorSpace}var Qn={clone:Zr,merge:Rn},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=ex(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ac=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=ki}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wt=class extends Ac{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ga*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ir=-90,Dr=1,ja=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wt(Ir,Dr,e,t);i.layers=this.layers,this.add(i);let r=new Wt(Ir,Dr,e,t);r.layers=this.layers,this.add(r);let a=new Wt(Ir,Dr,e,t);a.layers=this.layers,this.add(a);let o=new Wt(Ir,Dr,e,t);o.layers=this.layers,this.add(o);let c=new Wt(Ir,Dr,e,t);c.layers=this.layers,this.add(c);let l=new Wt(Ir,Dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ki)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Rc=class extends $t{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Wr,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Za=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Wa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===qs?mt:xn),this.texture=new Rc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Tt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new li(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:xi});r.uniforms.tEquirect.value=t;let a=new Ae(i,r),o=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Tt),new ja(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},hh=new L,ix=new L,sx=new Je,oi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=hh.subVectors(n,t).cross(ix.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sx.getNormalMatrix(e),i=this.coplanarPoint(hh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new kt,nc=new L,Ja=class{constructor(e=new oi,t=new oi,n=new oi,i=new oi,r=new oi,a=new oi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ki){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],y=i[13],v=i[14],b=i[15];if(n[0].setComponents(c-r,d-l,m-f,b-p).normalize(),n[1].setComponents(c+r,d+l,m+f,b+p).normalize(),n[2].setComponents(c+a,d+h,m+g,b+y).normalize(),n[3].setComponents(c-a,d-h,m-g,b-y).normalize(),n[4].setComponents(c-o,d-u,m-x,b-v).normalize(),t===ki)n[5].setComponents(c+o,d+u,m+x,b+v).normalize();else if(t===yc)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){return zs.center.set(0,0,0),zs.radius=.7071067811865476,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(nc.x=i.normal.x>0?e.max.x:e.min.x,nc.y=i.normal.y>0?e.max.y:e.min.y,nc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Tp(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function rx(s,e){let t=e.isWebGL2,n=new WeakMap;function i(l,h){let u=l.array,d=l.usage,f=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,l),f.count===-1&&g.length===0&&s.bufferSubData(u,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?s.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):s.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,i(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var tn=class s extends He{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let v=0;v<l;v++){let b=v*u-r;g.push(b,-y,0),x.push(0,0,1),m.push(v/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let v=y+l*p,b=y+l*(p+1),R=y+1+l*(p+1),w=y+1+l*p;f.push(v,b,w),f.push(b,R,w)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ox=`#ifdef USE_ALPHAHASH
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
#endif`,cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fx=`#ifdef USE_AOMAP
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
#endif`,dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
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
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Cx=`#define PI 3.141592653589793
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
} // validated`,Px=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`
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
}`,Ox=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yx=`#ifdef USE_GRADIENTMAP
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
}`,Kx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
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
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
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
#endif`,rv=`struct PhysicalMaterial {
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
}`,av=`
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
#endif`,ov=`#if defined( RE_IndirectDiffuse )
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,fv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gv=`#if defined( USE_POINTS_UV )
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
#endif`,xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_v=`#ifdef USE_MORPHNORMALS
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
#endif`,Mv=`#ifdef USE_MORPHTARGETS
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
#endif`,bv=`#ifdef USE_MORPHTARGETS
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
#endif`,wv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rv=`#ifdef USE_NORMALMAP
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
#endif`,Cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wv=`float getShadowMask() {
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
}`,Xv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,Yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$v=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ry=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`#include <common>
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
}`,fy=`#if DEPTH_PACKING == 3200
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
}`,dy=`#define DISTANCE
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
}`,py=`#define DISTANCE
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`uniform float scale;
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
}`,vy=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,_y=`uniform vec3 diffuse;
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
}`,My=`#define LAMBERT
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
}`,by=`#define LAMBERT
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
}`,wy=`#define MATCAP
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
}`,Sy=`#define MATCAP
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
}`,Ey=`#define NORMAL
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
}`,Ty=`#define NORMAL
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
}`,Ay=`#define PHONG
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
}`,Ry=`#define PHONG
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
}`,Cy=`#define STANDARD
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
}`,Py=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Iy=`#define TOON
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
}`,Dy=`uniform float size;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Ny=`#include <common>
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
}`,Fy=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:ax,alphahash_pars_fragment:ox,alphamap_fragment:cx,alphamap_pars_fragment:lx,alphatest_fragment:hx,alphatest_pars_fragment:ux,aomap_fragment:fx,aomap_pars_fragment:dx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:xx,bsdfs:vx,iridescence_fragment:yx,bumpmap_pars_fragment:_x,clipping_planes_fragment:Mx,clipping_planes_pars_fragment:bx,clipping_planes_pars_vertex:wx,clipping_planes_vertex:Sx,color_fragment:Ex,color_pars_fragment:Tx,color_pars_vertex:Ax,color_vertex:Rx,common:Cx,cube_uv_reflection_fragment:Px,defaultnormal_vertex:Lx,displacementmap_pars_vertex:Ix,displacementmap_vertex:Dx,emissivemap_fragment:Ux,emissivemap_pars_fragment:Nx,colorspace_fragment:Fx,colorspace_pars_fragment:Bx,envmap_fragment:Ox,envmap_common_pars_fragment:zx,envmap_pars_fragment:Hx,envmap_pars_vertex:kx,envmap_physical_pars_fragment:$x,envmap_vertex:Gx,fog_vertex:Vx,fog_pars_vertex:Wx,fog_fragment:Xx,fog_pars_fragment:qx,gradientmap_pars_fragment:Yx,lightmap_fragment:Kx,lightmap_pars_fragment:jx,lights_lambert_fragment:Zx,lights_lambert_pars_fragment:Jx,lights_pars_begin:Qx,lights_toon_fragment:ev,lights_toon_pars_fragment:tv,lights_phong_fragment:nv,lights_phong_pars_fragment:iv,lights_physical_fragment:sv,lights_physical_pars_fragment:rv,lights_fragment_begin:av,lights_fragment_maps:ov,lights_fragment_end:cv,logdepthbuf_fragment:lv,logdepthbuf_pars_fragment:hv,logdepthbuf_pars_vertex:uv,logdepthbuf_vertex:fv,map_fragment:dv,map_pars_fragment:pv,map_particle_fragment:mv,map_particle_pars_fragment:gv,metalnessmap_fragment:xv,metalnessmap_pars_fragment:vv,morphcolor_vertex:yv,morphnormal_vertex:_v,morphtarget_pars_vertex:Mv,morphtarget_vertex:bv,normal_fragment_begin:wv,normal_fragment_maps:Sv,normal_pars_fragment:Ev,normal_pars_vertex:Tv,normal_vertex:Av,normalmap_pars_fragment:Rv,clearcoat_normal_fragment_begin:Cv,clearcoat_normal_fragment_maps:Pv,clearcoat_pars_fragment:Lv,iridescence_pars_fragment:Iv,opaque_fragment:Dv,packing:Uv,premultiplied_alpha_fragment:Nv,project_vertex:Fv,dithering_fragment:Bv,dithering_pars_fragment:Ov,roughnessmap_fragment:zv,roughnessmap_pars_fragment:Hv,shadowmap_pars_fragment:kv,shadowmap_pars_vertex:Gv,shadowmap_vertex:Vv,shadowmask_pars_fragment:Wv,skinbase_vertex:Xv,skinning_pars_vertex:qv,skinning_vertex:Yv,skinnormal_vertex:Kv,specularmap_fragment:jv,specularmap_pars_fragment:Zv,tonemapping_fragment:Jv,tonemapping_pars_fragment:Qv,transmission_fragment:$v,transmission_pars_fragment:ey,uv_pars_fragment:ty,uv_pars_vertex:ny,uv_vertex:iy,worldpos_vertex:sy,background_vert:ry,background_frag:ay,backgroundCube_vert:oy,backgroundCube_frag:cy,cube_vert:ly,cube_frag:hy,depth_vert:uy,depth_frag:fy,distanceRGBA_vert:dy,distanceRGBA_frag:py,equirect_vert:my,equirect_frag:gy,linedashed_vert:xy,linedashed_frag:vy,meshbasic_vert:yy,meshbasic_frag:_y,meshlambert_vert:My,meshlambert_frag:by,meshmatcap_vert:wy,meshmatcap_frag:Sy,meshnormal_vert:Ey,meshnormal_frag:Ty,meshphong_vert:Ay,meshphong_frag:Ry,meshphysical_vert:Cy,meshphysical_frag:Py,meshtoon_vert:Ly,meshtoon_frag:Iy,points_vert:Dy,points_frag:Uy,shadow_vert:Ny,shadow_frag:Fy,sprite_vert:By,sprite_frag:Oy},xe={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},mi={basic:{uniforms:Rn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Rn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new pe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Rn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Rn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Rn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new pe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Rn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Rn([xe.points,xe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Rn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Rn([xe.common,xe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Rn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Rn([xe.sprite,xe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:Rn([xe.common,xe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:Rn([xe.lights,xe.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};mi.physical={uniforms:Rn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var ic={r:0,b:0,g:0};function zy(s,e,t,n,i,r,a){let o=new pe(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(m,p){let y=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?t:e).get(v)),v===null?x(o,c):v&&v.isColor&&(x(v,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Yc)?(h===void 0&&(h=new Ae(new li(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:Zr(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=dt.getTransfer(v.colorSpace)!==Ct,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ae(new tn(2,2),new lt({name:"BackgroundMaterial",uniforms:Zr(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=dt.getTransfer(v.colorSpace)!==Ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,p){m.getRGB(ic,Ep(s)),n.buffers.color.setClear(ic.r,ic.g,ic.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),c=p,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(o,c)},render:g}}function Hy(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=m(null),l=c,h=!1;function u(T,C,P,B,z){let O=!1;if(a){let W=x(B,P,C);l!==W&&(l=W,f(l.object)),O=p(T,B,P,z),O&&y(T,B,P,z)}else{let W=C.wireframe===!0;(l.geometry!==B.id||l.program!==P.id||l.wireframe!==W)&&(l.geometry=B.id,l.program=P.id,l.wireframe=W,O=!0)}z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(O||h)&&(h=!1,S(T,C,P,B),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(T){return n.isWebGL2?s.bindVertexArray(T):r.bindVertexArrayOES(T)}function g(T){return n.isWebGL2?s.deleteVertexArray(T):r.deleteVertexArrayOES(T)}function x(T,C,P){let B=P.wireframe===!0,z=o[T.id];z===void 0&&(z={},o[T.id]=z);let O=z[C.id];O===void 0&&(O={},z[C.id]=O);let W=O[B];return W===void 0&&(W=m(d()),O[B]=W),W}function m(T){let C=[],P=[],B=[];for(let z=0;z<i;z++)C[z]=0,P[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:B,object:T,attributes:{},index:null}}function p(T,C,P,B){let z=l.attributes,O=C.attributes,W=0,Y=P.getAttributes();for(let X in Y)if(Y[X].location>=0){let q=z[X],Z=O[X];if(Z===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),q===void 0||q.attribute!==Z||Z&&q.data!==Z.data)return!0;W++}return l.attributesNum!==W||l.index!==B}function y(T,C,P,B){let z={},O=C.attributes,W=0,Y=P.getAttributes();for(let X in Y)if(Y[X].location>=0){let q=O[X];q===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(q=T.instanceColor));let Z={};Z.attribute=q,q&&q.data&&(Z.data=q.data),z[X]=Z,W++}l.attributes=z,l.attributesNum=W,l.index=B}function v(){let T=l.newAttributes;for(let C=0,P=T.length;C<P;C++)T[C]=0}function b(T){R(T,0)}function R(T,C){let P=l.newAttributes,B=l.enabledAttributes,z=l.attributeDivisors;P[T]=1,B[T]===0&&(s.enableVertexAttribArray(T),B[T]=1),z[T]!==C&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](T,C),z[T]=C)}function w(){let T=l.newAttributes,C=l.enabledAttributes;for(let P=0,B=C.length;P<B;P++)C[P]!==T[P]&&(s.disableVertexAttribArray(P),C[P]=0)}function E(T,C,P,B,z,O,W){W===!0?s.vertexAttribIPointer(T,C,P,z,O):s.vertexAttribPointer(T,C,P,B,z,O)}function S(T,C,P,B){if(n.isWebGL2===!1&&(T.isInstancedMesh||B.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let z=B.attributes,O=P.getAttributes(),W=C.defaultAttributeValues;for(let Y in O){let X=O[Y];if(X.location>=0){let H=z[Y];if(H===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(H=T.instanceColor)),H!==void 0){let q=H.normalized,Z=H.itemSize,te=t.get(H);if(te===void 0)continue;let Q=te.buffer,le=te.type,ie=te.bytesPerElement,ce=n.isWebGL2===!0&&(le===s.INT||le===s.UNSIGNED_INT||H.gpuType===up);if(H.isInterleavedBufferAttribute){let we=H.data,k=we.stride,Se=H.offset;if(we.isInstancedInterleavedBuffer){for(let se=0;se<X.locationSize;se++)R(X.location+se,we.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let se=0;se<X.locationSize;se++)b(X.location+se);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let se=0;se<X.locationSize;se++)E(X.location+se,Z/X.locationSize,le,q,k*ie,(Se+Z/X.locationSize*se)*ie,ce)}else{if(H.isInstancedBufferAttribute){for(let we=0;we<X.locationSize;we++)R(X.location+we,H.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let we=0;we<X.locationSize;we++)b(X.location+we);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let we=0;we<X.locationSize;we++)E(X.location+we,Z/X.locationSize,le,q,Z*ie,Z/X.locationSize*we*ie,ce)}}else if(W!==void 0){let q=W[Y];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(X.location,q);break;case 3:s.vertexAttrib3fv(X.location,q);break;case 4:s.vertexAttrib4fv(X.location,q);break;default:s.vertexAttrib1fv(X.location,q)}}}}w()}function _(){F();for(let T in o){let C=o[T];for(let P in C){let B=C[P];for(let z in B)g(B[z].object),delete B[z];delete C[P]}delete o[T]}}function M(T){if(o[T.id]===void 0)return;let C=o[T.id];for(let P in C){let B=C[P];for(let z in B)g(B[z].object),delete B[z];delete C[P]}delete o[T.id]}function U(T){for(let C in o){let P=o[C];if(P[T.id]===void 0)continue;let B=P[T.id];for(let z in B)g(B[z].object),delete B[z];delete P[T.id]}}function F(){N(),h=!0,l!==c&&(l=c,f(l.object))}function N(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:F,resetDefaultState:N,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfProgram:U,initAttributes:v,enableAttribute:b,disableUnusedAttributes:w}}function ky(s,e,t,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,u){s.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,d){if(d===0)return;let f,g;if(i)f=s,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),t.update(u,r,d)}function l(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Gy(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,b=a||e.has("OES_texture_float"),R=v&&b,w=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:R,maxSamples:w}}function Vy(s){let e=this,t=null,n=0,i=!1,r=!1,a=new oi,o=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,v=y*4,b=p.clippingState||null;c.value=b,b=h(g,d,v,f);for(let R=0;R!==v;++R)b[R]=t[R];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,b=f;v!==x;++v,b+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Wy(s){let e=new WeakMap;function t(a,o){return o===qa?a.mapping=Wr:o===Sh&&(a.mapping=Xr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===qa||o===Sh)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Za(c.height/2);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vs=class extends Ac{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hr=4,_d=[.125,.215,.35,.446,.526,.582],Gs=20,uh=new vs,Md=new pe,fh=null,dh=0,ph=0,Hs=(1+Math.sqrt(5))/2,Ur=1/Hs,bd=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Hs,Ur),new L(0,Hs,-Ur),new L(Ur,0,Hs),new L(-Ur,0,Hs),new L(Hs,Ur,0),new L(-Hs,Ur,0)],Vi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fh,dh,ph),e.scissorTest=!1,sc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wr||e.mapping===Xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:Xt,format:Cn,colorSpace:jt,depthBuffer:!1},i=wd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xy(r)),this._blurMaterial=qy(r,e,t)}return i}_compileMaterial(e){let t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,uh)}_sceneToCubeUV(e,t,n,i){let o=new Wt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Md),h.toneMapping=ms,h.autoClear=!1;let f=new Ot({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new Ae(new li,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(Md),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let v=this._cubeSize;sc(i,y*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Wr||e.mapping===Xr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;sc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,uh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=bd[(i-1)%bd.length];this._blur(e,i-1,i,r,a)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ae(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Gs;m>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gs}`);let p=[],y=0;for(let E=0;E<Gs;++E){let S=E/x,_=Math.exp(-S*S/2);p.push(_),E===0?y+=_:E<m&&(y+=2*_)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let b=this._sizeLods[i],R=3*b*(i>v-Hr?i-v+Hr:0),w=4*(this._cubeSize-b);sc(t,R,w,3*b,2*b),c.setRenderTarget(t),c.render(u,uh)}};function Xy(s){let e=[],t=[],n=[],i=s,r=s-Hr+1+_d.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-Hr?c=_d[a-s+Hr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),v=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,S=w>2?0:-1,_=[E,S,0,E+2/3,S,0,E+2/3,S+1,0,E,S,0,E+2/3,S+1,0,E,S+1,0];y.set(_,x*g*w),v.set(d,m*g*w);let M=[w,w,w,w,w,w];b.set(M,p*g*w)}let R=new He;R.setAttribute("position",new Ie(y,x)),R.setAttribute("uv",new Ie(v,m)),R.setAttribute("faceIndex",new Ie(b,p)),e.push(R),i>Hr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wd(s,e,t){let n=new en(s,e,t);return n.texture.mapping=Yc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function qy(s,e,t){let n=new Float32Array(Gs),i=new L(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ou(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Sd(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ou(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Ed(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function ou(){return`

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
	`}function Yy(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===qa||c===Sh,h=c===Wr||c===Xr;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new Vi(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new Vi(s));let d=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Ky(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function jy(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],s.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,b=y.length;v<b;v+=3){let R=y[v+0],w=y[v+1],E=y[v+2];d.push(R,w,w,E,E,R)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let R=v+0,w=v+1,E=v+2;d.push(R,w,w,E,E,R)}}else return;let m=new(wp(d)?Tc:Ec)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Zy(s,e,t,n){let i=n.isWebGL2,r;function a(f){r=f}let o,c;function l(f){o=f.type,c=f.bytesPerElement}function h(f,g){s.drawElements(r,g,o,f*c),t.update(g,r,1)}function u(f,g,x){if(x===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,f*c,x),t.update(g,r,x)}function d(f,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,f,0,x);let p=0;for(let y=0;y<x;y++)p+=g[y];t.update(p,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Jy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Qy(s,e){return s[0]-e[0]}function $y(s,e){return Math.abs(e[1])-Math.abs(s[1])}function e_(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,a=new gt,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(h);if(x===void 0||x.count!==g){let T=function(){F.dispose(),r.delete(h),h.removeEventListener("dispose",T)};x!==void 0&&x.texture.dispose();let y=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],S=0;y===!0&&(S=1),v===!0&&(S=2),b===!0&&(S=3);let _=h.attributes.position.count*S,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let U=new Float32Array(_*M*4*g),F=new wc(U,_,M,g);F.type=Gn,F.needsUpdate=!0;let N=S*4;for(let C=0;C<g;C++){let P=R[C],B=w[C],z=E[C],O=_*M*4*C;for(let W=0;W<P.count;W++){let Y=W*N;y===!0&&(a.fromBufferAttribute(P,W),U[O+Y+0]=a.x,U[O+Y+1]=a.y,U[O+Y+2]=a.z,U[O+Y+3]=0),v===!0&&(a.fromBufferAttribute(B,W),U[O+Y+4]=a.x,U[O+Y+5]=a.y,U[O+Y+6]=a.z,U[O+Y+7]=0),b===!0&&(a.fromBufferAttribute(z,W),U[O+Y+8]=a.x,U[O+Y+9]=a.y,U[O+Y+10]=a.z,U[O+Y+11]=z.itemSize===4?a.w:1)}}x={count:g,texture:F,size:new me(_,M)},r.set(h,x),h.addEventListener("dispose",T)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<f;v++){let b=g[v];b[0]=v,b[1]=d[v]}g.sort($y);for(let v=0;v<8;v++)v<f&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Qy);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let b=o[v],R=b[0],w=b[1];R!==Number.MAX_SAFE_INTEGER&&w?(x&&h.getAttribute("morphTarget"+v)!==x[R]&&h.setAttribute("morphTarget"+v,x[R]),m&&h.getAttribute("morphNormal"+v)!==m[R]&&h.setAttribute("morphNormal"+v,m[R]),i[v]=w,p+=w):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function t_(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Cc=class extends $t{constructor(e,t,n,i,r,a,o,c,l,h){if(h=h!==void 0?h:Xs,h!==Xs&&h!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xs&&(n=ds),n===void 0&&h===qr&&(n=Ws),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Vt,this.minFilter=c!==void 0?c:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ap=new $t,Rp=new Cc(1,1);Rp.compareFunction=Mp;var Cp=new wc,Pp=new Ch,Lp=new Rc,Td=[],Ad=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Pd=new Float32Array(4);function sa(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Td[i];if(r===void 0&&(r=new Float32Array(i),Td[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function rn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function an(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Zc(s,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function n_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function i_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2fv(this.addr,e),an(t,e)}}function s_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;s.uniform3fv(this.addr,e),an(t,e)}}function r_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4fv(this.addr,e),an(t,e)}}function a_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Pd.set(n),s.uniformMatrix2fv(this.addr,!1,Pd),an(t,n)}}function o_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Cd.set(n),s.uniformMatrix3fv(this.addr,!1,Cd),an(t,n)}}function c_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Rd.set(n),s.uniformMatrix4fv(this.addr,!1,Rd),an(t,n)}}function l_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function h_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2iv(this.addr,e),an(t,e)}}function u_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3iv(this.addr,e),an(t,e)}}function f_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4iv(this.addr,e),an(t,e)}}function d_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function p_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2uiv(this.addr,e),an(t,e)}}function m_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3uiv(this.addr,e),an(t,e)}}function g_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4uiv(this.addr,e),an(t,e)}}function x_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Rp:Ap;t.setTexture2D(e||r,i)}function v_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Pp,i)}function y_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Lp,i)}function __(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Cp,i)}function M_(s){switch(s){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return a_;case 35675:return o_;case 35676:return c_;case 5124:case 35670:return l_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return __}}function b_(s,e){s.uniform1fv(this.addr,e)}function w_(s,e){let t=sa(e,this.size,2);s.uniform2fv(this.addr,t)}function S_(s,e){let t=sa(e,this.size,3);s.uniform3fv(this.addr,t)}function E_(s,e){let t=sa(e,this.size,4);s.uniform4fv(this.addr,t)}function T_(s,e){let t=sa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function A_(s,e){let t=sa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function R_(s,e){let t=sa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function C_(s,e){s.uniform1iv(this.addr,e)}function P_(s,e){s.uniform2iv(this.addr,e)}function L_(s,e){s.uniform3iv(this.addr,e)}function I_(s,e){s.uniform4iv(this.addr,e)}function D_(s,e){s.uniform1uiv(this.addr,e)}function U_(s,e){s.uniform2uiv(this.addr,e)}function N_(s,e){s.uniform3uiv(this.addr,e)}function F_(s,e){s.uniform4uiv(this.addr,e)}function B_(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Ap,r[a])}function O_(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Pp,r[a])}function z_(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Lp,r[a])}function H_(s,e,t){let n=this.cache,i=e.length,r=Zc(t,i);rn(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Cp,r[a])}function k_(s){switch(s){case 5126:return b_;case 35664:return w_;case 35665:return S_;case 35666:return E_;case 35674:return T_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return I_;case 5125:return D_;case 36294:return U_;case 36295:return N_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return H_}}var Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=M_(t.type)}},Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k_(t.type)}},Ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function Ld(s,e){s.seq.push(e),s.map[e.id]=e}function G_(s,e,t){let n=s.name,i=n.length;for(mh.lastIndex=0;;){let r=mh.exec(n),a=mh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Ld(t,l===void 0?new Ph(o,s,e):new Lh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Ih(o),Ld(t,u)),t=u}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);G_(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Id(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var V_=37297,W_=0;function X_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function q_(s){let e=dt.getPrimaries(dt.workingColorSpace),t=dt.getPrimaries(s),n;switch(e===t?n="":e===vc&&t===xc?n="LinearDisplayP3ToLinearSRGB":e===xc&&t===vc&&(n="LinearSRGBToLinearDisplayP3"),s){case jt:case jc:return[n,"LinearTransferOETF"];case mt:case ru:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Dd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+X_(s.getShaderSource(e),a)}else return i}function Y_(s,e){let t=q_(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function K_(s,e){let t;switch(e){case $h:t="Linear";break;case eu:t="Reinhard";break;case tu:t="OptimizedCineon";break;case io:t="ACESFilmic";break;case nu:t="AgX";break;case tg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function j_(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(kr).join(`
`)}function Z_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(kr).join(`
`)}function J_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Q_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function kr(s){return s!==""}function Ud(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(s){return s.replace($_,tM)}var eM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function tM(s,e){let t=tt[e];if(t===void 0){let n=eM.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dh(t)}var nM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(s){return s.replace(nM,iM)}function iM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Bd(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===qc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===C0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function rM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Wr:case Xr:e="ENVMAP_TYPE_CUBE";break;case Yc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function aM(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Xr&&(e="ENVMAP_MODE_REFRACTION"),e}function oM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case lp:e="ENVMAP_BLENDING_MULTIPLY";break;case $0:e="ENVMAP_BLENDING_MIX";break;case eg:e="ENVMAP_BLENDING_ADD";break}return e}function cM(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function lM(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=sM(t),l=rM(t),h=aM(t),u=oM(t),d=cM(t),f=t.isWebGL2?"":j_(t),g=Z_(t),x=J_(r),m=i.createProgram(),p,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(kr).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(kr).join(`
`),y.length>0&&(y+=`
`)):(p=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),y=[f,Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ms?"#define TONE_MAPPING":"",t.toneMapping!==ms?tt.tonemapping_pars_fragment:"",t.toneMapping!==ms?K_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Y_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),a=Dh(a),a=Ud(a,t),a=Nd(a,t),o=Dh(o),o=Ud(o,t),o=Nd(o,t),a=Fd(a),o=Fd(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=v+p+a,R=v+y+o,w=Id(i,i.VERTEX_SHADER,b),E=Id(i,i.FRAGMENT_SHADER,R);i.attachShader(m,w),i.attachShader(m,E),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function S(F){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(m).trim(),T=i.getShaderInfoLog(w).trim(),C=i.getShaderInfoLog(E).trim(),P=!0,B=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,w,E);else{let z=Dd(i,w,"vertex"),O=Dd(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+N+`
`+z+`
`+O)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(T===""||C==="")&&(B=!1);B&&(F.diagnostics={runnable:P,programLog:N,vertexShader:{log:T,prefix:p},fragmentShader:{log:C,prefix:y}})}i.deleteShader(w),i.deleteShader(E),_=new Vr(i,m),M=Q_(i,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(m,V_)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=E,this}var hM=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nh(e),t.set(e,n)),n}},Nh=class{constructor(e){this.id=hM++,this.code=e,this.usedTimes=0}};function uM(s,e,t,n,i,r,a){let o=new Sc,c=new Uh,l=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return _===0?"uv":`uv${_}`}function m(_,M,U,F,N){let T=F.fog,C=N.geometry,P=_.isMeshStandardMaterial?F.environment:null,B=(_.isMeshStandardMaterial?t:e).get(_.envMap||P),z=B&&B.mapping===Yc?B.image.height:null,O=g[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let W=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Y=W!==void 0?W.length:0,X=0;C.morphAttributes.position!==void 0&&(X=1),C.morphAttributes.normal!==void 0&&(X=2),C.morphAttributes.color!==void 0&&(X=3);let H,q,Z,te;if(O){let nn=mi[O];H=nn.vertexShader,q=nn.fragmentShader}else H=_.vertexShader,q=_.fragmentShader,c.update(_),Z=c.getVertexShaderID(_),te=c.getFragmentShaderID(_);let Q=s.getRenderTarget(),le=N.isInstancedMesh===!0,ie=N.isBatchedMesh===!0,ce=!!_.map,we=!!_.matcap,k=!!B,Se=!!_.aoMap,se=!!_.lightMap,be=!!_.bumpMap,ue=!!_.normalMap,Xe=!!_.displacementMap,Fe=!!_.emissiveMap,D=!!_.metalnessMap,A=!!_.roughnessMap,K=_.anisotropy>0,ae=_.clearcoat>0,ne=_.iridescence>0,re=_.sheen>0,Re=_.transmission>0,ge=K&&!!_.anisotropyMap,Ee=ae&&!!_.clearcoatMap,Ne=ae&&!!_.clearcoatNormalMap,qe=ae&&!!_.clearcoatRoughnessMap,oe=ne&&!!_.iridescenceMap,yt=ne&&!!_.iridescenceThicknessMap,st=re&&!!_.sheenColorMap,Ve=re&&!!_.sheenRoughnessMap,Ue=!!_.specularMap,Ce=!!_.specularColorMap,Ye=!!_.specularIntensityMap,vt=Re&&!!_.transmissionMap,It=Re&&!!_.thicknessMap,Ke=!!_.gradientMap,fe=!!_.alphaMap,G=_.alphaTest>0,ve=!!_.alphaHash,ye=!!_.extensions,ze=!!C.attributes.uv1,Be=!!C.attributes.uv2,at=!!C.attributes.uv3,wt=ms;return _.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(wt=s.toneMapping),{isWebGL2:h,shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:H,fragmentShader:q,defines:_.defines,customVertexShaderID:Z,customFragmentShaderID:te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:ie,instancing:le,instancingColor:le&&N.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:jt,map:ce,matcap:we,envMap:k,envMapMode:k&&B.mapping,envMapCubeUVHeight:z,aoMap:Se,lightMap:se,bumpMap:be,normalMap:ue,displacementMap:d&&Xe,emissiveMap:Fe,normalMapObjectSpace:ue&&_.normalMapType===pg,normalMapTangentSpace:ue&&_.normalMapType===_p,metalnessMap:D,roughnessMap:A,anisotropy:K,anisotropyMap:ge,clearcoat:ae,clearcoatMap:Ee,clearcoatNormalMap:Ne,clearcoatRoughnessMap:qe,iridescence:ne,iridescenceMap:oe,iridescenceThicknessMap:yt,sheen:re,sheenColorMap:st,sheenRoughnessMap:Ve,specularMap:Ue,specularColorMap:Ce,specularIntensityMap:Ye,transmission:Re,transmissionMap:vt,thicknessMap:It,gradientMap:Ke,opaque:_.transparent===!1&&_.blending===Un,alphaMap:fe,alphaTest:G,alphaHash:ve,combine:_.combine,mapUv:ce&&x(_.map.channel),aoMapUv:Se&&x(_.aoMap.channel),lightMapUv:se&&x(_.lightMap.channel),bumpMapUv:be&&x(_.bumpMap.channel),normalMapUv:ue&&x(_.normalMap.channel),displacementMapUv:Xe&&x(_.displacementMap.channel),emissiveMapUv:Fe&&x(_.emissiveMap.channel),metalnessMapUv:D&&x(_.metalnessMap.channel),roughnessMapUv:A&&x(_.roughnessMap.channel),anisotropyMapUv:ge&&x(_.anisotropyMap.channel),clearcoatMapUv:Ee&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:st&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&x(_.sheenRoughnessMap.channel),specularMapUv:Ue&&x(_.specularMap.channel),specularColorMapUv:Ce&&x(_.specularColorMap.channel),specularIntensityMapUv:Ye&&x(_.specularIntensityMap.channel),transmissionMapUv:vt&&x(_.transmissionMap.channel),thicknessMapUv:It&&x(_.thicknessMap.channel),alphaMapUv:fe&&x(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ue||K),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,vertexUv1s:ze,vertexUv2s:Be,vertexUv3s:at,pointsUvs:N.isPoints===!0&&!!C.attributes.uv&&(ce||fe),fog:!!T,useFog:_.fog===!0,fogExp2:T&&T.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:N.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:X,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:wt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:ce&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===Ct,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ct,flipSided:_.side===un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:ye&&_.extensions.derivatives===!0,extensionFragDepth:ye&&_.extensions.fragDepth===!0,extensionDrawBuffers:ye&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:ye&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ye&&_.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)M.push(U),M.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(y(M,_),v(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function y(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function v(_,M){o.disableAll(),M.isWebGL2&&o.enable(0),M.supportsVertexTextures&&o.enable(1),M.instancing&&o.enable(2),M.instancingColor&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.skinning&&o.enable(4),M.morphTargets&&o.enable(5),M.morphNormals&&o.enable(6),M.morphColors&&o.enable(7),M.premultipliedAlpha&&o.enable(8),M.shadowMapEnabled&&o.enable(9),M.useLegacyLights&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),_.push(o.mask)}function b(_){let M=g[_.type],U;if(M){let F=mi[M];U=Qn.clone(F.uniforms)}else U=_.uniforms;return U}function R(_,M){let U;for(let F=0,N=l.length;F<N;F++){let T=l[F];if(T.cacheKey===M){U=T,++U.usedTimes;break}}return U===void 0&&(U=new lM(s,M,_,r),l.push(U)),U}function w(_){if(--_.usedTimes===0){let M=l.indexOf(_);l[M]=l[l.length-1],l.pop(),_.destroy()}}function E(_){c.remove(_)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:R,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:S}}function fM(){let s=new WeakMap;function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function t(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function dM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Od(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function zd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,x,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||dM),n.length>1&&n.sort(d||Od),i.length>1&&i.sort(d||Od)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function pM(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new zd,s.set(n,[a])):i>=r.length?(a=new zd,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function mM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new pe};break;case"SpotLight":t={position:new L,direction:new L,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function gM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var xM=0;function vM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function yM(s,e){let t=new mM,n=gM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let r=new L,a=new _e,o=new _e;function c(h,u){let d=0,f=0,g=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let x=0,m=0,p=0,y=0,v=0,b=0,R=0,w=0,E=0,S=0,_=0;h.sort(vM);let M=u===!0?Math.PI:1;for(let F=0,N=h.length;F<N;F++){let T=h[F],C=T.color,P=T.intensity,B=T.distance,z=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=C.r*P*M,f+=C.g*P*M,g+=C.b*P*M;else if(T.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(T.sh.coefficients[O],P);_++}else if(T.isDirectionalLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity*M),T.castShadow){let W=T.shadow,Y=n.get(T);Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.directionalShadow[x]=Y,i.directionalShadowMap[x]=z,i.directionalShadowMatrix[x]=T.shadow.matrix,b++}i.directional[x]=O,x++}else if(T.isSpotLight){let O=t.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(C).multiplyScalar(P*M),O.distance=B,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,i.spot[p]=O;let W=T.shadow;if(T.map&&(i.spotLightMap[E]=T.map,E++,W.updateMatrices(T),T.castShadow&&S++),i.spotLightMatrix[p]=W.matrix,T.castShadow){let Y=n.get(T);Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=z,w++}p++}else if(T.isRectAreaLight){let O=t.get(T);O.color.copy(C).multiplyScalar(P),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),i.rectArea[y]=O,y++}else if(T.isPointLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity*M),O.distance=T.distance,O.decay=T.decay,T.castShadow){let W=T.shadow,Y=n.get(T);Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,Y.shadowCameraNear=W.camera.near,Y.shadowCameraFar=W.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=T.shadow.matrix,R++}i.point[m]=O,m++}else if(T.isHemisphereLight){let O=t.get(T);O.skyColor.copy(T.color).multiplyScalar(P*M),O.groundColor.copy(T.groundColor).multiplyScalar(P*M),i.hemi[v]=O,v++}}y>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=g;let U=i.hash;(U.directionalLength!==x||U.pointLength!==m||U.spotLength!==p||U.rectAreaLength!==y||U.hemiLength!==v||U.numDirectionalShadows!==b||U.numPointShadows!==R||U.numSpotShadows!==w||U.numSpotMaps!==E||U.numLightProbes!==_)&&(i.directional.length=x,i.spot.length=p,i.rectArea.length=y,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=w+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=_,U.directionalLength=x,U.pointLength=m,U.spotLength=p,U.rectAreaLength=y,U.hemiLength=v,U.numDirectionalShadows=b,U.numPointShadows=R,U.numSpotShadows=w,U.numSpotMaps=E,U.numLightProbes=_,i.version=xM++)}function l(h,u){let d=0,f=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let y=0,v=h.length;y<v;y++){let b=h[y];if(b.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),d++}else if(b.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),o.identity(),a.copy(b.matrixWorld),a.premultiply(p),o.extractRotation(a),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:i}}function Hd(s,e){let t=new yM(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function c(u){t.setup(n,u)}function l(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function _M(s,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),c;return o===void 0?(c=new Hd(s,e),t.set(r,[c])):a>=o.length?(c=new Hd(s,e),o.push(c)):c=o[a],c}function i(){t=new WeakMap}return{get:n,dispose:i}}var Fh=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bh=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},MM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bM=`uniform sampler2D shadow_pass;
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
}`;function wM(s,e,t){let n=new Ja,i=new me,r=new me,a=new gt,o=new Fh({depthPacking:dg}),c=new Bh,l={},h=t.maxTextureSize,u={[vi]:un,[un]:vi,[ct]:ct},d=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:MM,fragmentShader:bM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qc;let p=this.type;this.render=function(w,E,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let _=s.getRenderTarget(),M=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),F=s.state;F.setBlending(xi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=p!==zi&&this.type===zi,T=p===zi&&this.type!==zi;for(let C=0,P=w.length;C<P;C++){let B=w[C],z=B.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let O=z.getFrameExtents();if(i.multiply(O),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/O.x),i.x=r.x*O.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/O.y),i.y=r.y*O.y,z.mapSize.y=r.y)),z.map===null||N===!0||T===!0){let Y=this.type!==zi?{minFilter:Vt,magFilter:Vt}:{};z.map!==null&&z.map.dispose(),z.map=new en(i.x,i.y,Y),z.map.texture.name=B.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let W=z.getViewportCount();for(let Y=0;Y<W;Y++){let X=z.getViewport(Y);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),F.viewport(a),z.updateMatrices(B,Y),n=z.getFrustum(),b(E,S,z.camera,B,this.type)}z.isPointLightShadow!==!0&&this.type===zi&&y(z,S),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(_,M,U)};function y(w,E){let S=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new en(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,S,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,S,f,x,null)}function v(w,E,S,_){let M=null,U=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)M=U;else if(M=S.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let F=M.uuid,N=E.uuid,T=l[F];T===void 0&&(T={},l[F]=T);let C=T[N];C===void 0&&(C=M.clone(),T[N]=C,E.addEventListener("dispose",R)),M=C}if(M.visible=E.visible,M.wireframe=E.wireframe,_===zi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=s.properties.get(M);F.light=S}return M}function b(w,E,S,_,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===zi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let N=e.update(w),T=w.material;if(Array.isArray(T)){let C=N.groups;for(let P=0,B=C.length;P<B;P++){let z=C[P],O=T[z.materialIndex];if(O&&O.visible){let W=v(w,O,_,M);w.onBeforeShadow(s,w,E,S,N,W,z),s.renderBufferDirect(S,null,N,W,w,z),w.onAfterShadow(s,w,E,S,N,W,z)}}}else if(T.visible){let C=v(w,T,_,M);w.onBeforeShadow(s,w,E,S,N,C,null),s.renderBufferDirect(S,null,N,C,w,null),w.onAfterShadow(s,w,E,S,N,C,null)}}let F=w.children;for(let N=0,T=F.length;N<T;N++)b(F[N],E,S,_,M)}function R(w){w.target.removeEventListener("dispose",R);for(let S in l){let _=l[S],M=w.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}function SM(s,e,t){let n=t.isWebGL2;function i(){let G=!1,ve=new gt,ye=null,ze=new gt(0,0,0,0);return{setMask:function(Be){ye!==Be&&!G&&(s.colorMask(Be,Be,Be,Be),ye=Be)},setLocked:function(Be){G=Be},setClear:function(Be,at,wt,Jt,nn){nn===!0&&(Be*=Jt,at*=Jt,wt*=Jt),ve.set(Be,at,wt,Jt),ze.equals(ve)===!1&&(s.clearColor(Be,at,wt,Jt),ze.copy(ve))},reset:function(){G=!1,ye=null,ze.set(-1,0,0,0)}}}function r(){let G=!1,ve=null,ye=null,ze=null;return{setTest:function(Be){Be?ie(s.DEPTH_TEST):ce(s.DEPTH_TEST)},setMask:function(Be){ve!==Be&&!G&&(s.depthMask(Be),ve=Be)},setFunc:function(Be){if(ye!==Be){switch(Be){case q0:s.depthFunc(s.NEVER);break;case Y0:s.depthFunc(s.ALWAYS);break;case K0:s.depthFunc(s.LESS);break;case pc:s.depthFunc(s.LEQUAL);break;case j0:s.depthFunc(s.EQUAL);break;case Z0:s.depthFunc(s.GEQUAL);break;case J0:s.depthFunc(s.GREATER);break;case Q0:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=Be}},setLocked:function(Be){G=Be},setClear:function(Be){ze!==Be&&(s.clearDepth(Be),ze=Be)},reset:function(){G=!1,ve=null,ye=null,ze=null}}}function a(){let G=!1,ve=null,ye=null,ze=null,Be=null,at=null,wt=null,Jt=null,nn=null;return{setTest:function(Mt){G||(Mt?ie(s.STENCIL_TEST):ce(s.STENCIL_TEST))},setMask:function(Mt){ve!==Mt&&!G&&(s.stencilMask(Mt),ve=Mt)},setFunc:function(Mt,sn,On){(ye!==Mt||ze!==sn||Be!==On)&&(s.stencilFunc(Mt,sn,On),ye=Mt,ze=sn,Be=On)},setOp:function(Mt,sn,On){(at!==Mt||wt!==sn||Jt!==On)&&(s.stencilOp(Mt,sn,On),at=Mt,wt=sn,Jt=On)},setLocked:function(Mt){G=Mt},setClear:function(Mt){nn!==Mt&&(s.clearStencil(Mt),nn=Mt)},reset:function(){G=!1,ve=null,ye=null,ze=null,Be=null,at=null,wt=null,Jt=null,nn=null}}}let o=new i,c=new r,l=new a,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,x=[],m=null,p=!1,y=null,v=null,b=null,R=null,w=null,E=null,S=null,_=new pe(0,0,0),M=0,U=!1,F=null,N=null,T=null,C=null,P=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,O=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=O>=1):W.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=O>=2);let Y=null,X={},H=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),Z=new gt().fromArray(H),te=new gt().fromArray(q);function Q(G,ve,ye,ze){let Be=new Uint8Array(4),at=s.createTexture();s.bindTexture(G,at),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let wt=0;wt<ye;wt++)n&&(G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY)?s.texImage3D(ve,0,s.RGBA,1,1,ze,0,s.RGBA,s.UNSIGNED_BYTE,Be):s.texImage2D(ve+wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Be);return at}let le={};le[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),le[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(le[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),le[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ie(s.DEPTH_TEST),c.setFunc(pc),Fe(!1),D(Mf),ie(s.CULL_FACE),ue(xi);function ie(G){d[G]!==!0&&(s.enable(G),d[G]=!0)}function ce(G){d[G]!==!1&&(s.disable(G),d[G]=!1)}function we(G,ve){return f[G]!==ve?(s.bindFramebuffer(G,ve),f[G]=ve,n&&(G===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ve),G===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ve)),!0):!1}function k(G,ve){let ye=x,ze=!1;if(G)if(ye=g.get(ve),ye===void 0&&(ye=[],g.set(ve,ye)),G.isWebGLMultipleRenderTargets){let Be=G.texture;if(ye.length!==Be.length||ye[0]!==s.COLOR_ATTACHMENT0){for(let at=0,wt=Be.length;at<wt;at++)ye[at]=s.COLOR_ATTACHMENT0+at;ye.length=Be.length,ze=!0}}else ye[0]!==s.COLOR_ATTACHMENT0&&(ye[0]=s.COLOR_ATTACHMENT0,ze=!0);else ye[0]!==s.BACK&&(ye[0]=s.BACK,ze=!0);ze&&(t.isWebGL2?s.drawBuffers(ye):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ye))}function Se(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let se={[ks]:s.FUNC_ADD,[L0]:s.FUNC_SUBTRACT,[I0]:s.FUNC_REVERSE_SUBTRACT};if(n)se[Sf]=s.MIN,se[Ef]=s.MAX;else{let G=e.get("EXT_blend_minmax");G!==null&&(se[Sf]=G.MIN_EXT,se[Ef]=G.MAX_EXT)}let be={[D0]:s.ZERO,[U0]:s.ONE,[N0]:s.SRC_COLOR,[bh]:s.SRC_ALPHA,[k0]:s.SRC_ALPHA_SATURATE,[z0]:s.DST_COLOR,[B0]:s.DST_ALPHA,[F0]:s.ONE_MINUS_SRC_COLOR,[wh]:s.ONE_MINUS_SRC_ALPHA,[H0]:s.ONE_MINUS_DST_COLOR,[O0]:s.ONE_MINUS_DST_ALPHA,[G0]:s.CONSTANT_COLOR,[V0]:s.ONE_MINUS_CONSTANT_COLOR,[W0]:s.CONSTANT_ALPHA,[X0]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(G,ve,ye,ze,Be,at,wt,Jt,nn,Mt){if(G===xi){p===!0&&(ce(s.BLEND),p=!1);return}if(p===!1&&(ie(s.BLEND),p=!0),G!==P0){if(G!==y||Mt!==U){if((v!==ks||w!==ks)&&(s.blendEquation(s.FUNC_ADD),v=ks,w=ks),Mt)switch(G){case Un:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vn:s.blendFunc(s.ONE,s.ONE);break;case bf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Un:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case bf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,R=null,E=null,S=null,_.set(0,0,0),M=0,y=G,U=Mt}return}Be=Be||ve,at=at||ye,wt=wt||ze,(ve!==v||Be!==w)&&(s.blendEquationSeparate(se[ve],se[Be]),v=ve,w=Be),(ye!==b||ze!==R||at!==E||wt!==S)&&(s.blendFuncSeparate(be[ye],be[ze],be[at],be[wt]),b=ye,R=ze,E=at,S=wt),(Jt.equals(_)===!1||nn!==M)&&(s.blendColor(Jt.r,Jt.g,Jt.b,nn),_.copy(Jt),M=nn),y=G,U=!1}function Xe(G,ve){G.side===ct?ce(s.CULL_FACE):ie(s.CULL_FACE);let ye=G.side===un;ve&&(ye=!ye),Fe(ye),G.blending===Un&&G.transparent===!1?ue(xi):ue(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),o.setMask(G.colorWrite);let ze=G.stencilWrite;l.setTest(ze),ze&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),K(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(G){F!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),F=G)}function D(G){G!==A0?(ie(s.CULL_FACE),G!==N&&(G===Mf?s.cullFace(s.BACK):G===R0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ce(s.CULL_FACE),N=G}function A(G){G!==T&&(z&&s.lineWidth(G),T=G)}function K(G,ve,ye){G?(ie(s.POLYGON_OFFSET_FILL),(C!==ve||P!==ye)&&(s.polygonOffset(ve,ye),C=ve,P=ye)):ce(s.POLYGON_OFFSET_FILL)}function ae(G){G?ie(s.SCISSOR_TEST):ce(s.SCISSOR_TEST)}function ne(G){G===void 0&&(G=s.TEXTURE0+B-1),Y!==G&&(s.activeTexture(G),Y=G)}function re(G,ve,ye){ye===void 0&&(Y===null?ye=s.TEXTURE0+B-1:ye=Y);let ze=X[ye];ze===void 0&&(ze={type:void 0,texture:void 0},X[ye]=ze),(ze.type!==G||ze.texture!==ve)&&(Y!==ye&&(s.activeTexture(ye),Y=ye),s.bindTexture(G,ve||le[G]),ze.type=G,ze.texture=ve)}function Re(){let G=X[Y];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ge(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ve(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ye(G){Z.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Z.copy(G))}function vt(G){te.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),te.copy(G))}function It(G,ve){let ye=u.get(ve);ye===void 0&&(ye=new WeakMap,u.set(ve,ye));let ze=ye.get(G);ze===void 0&&(ze=s.getUniformBlockIndex(ve,G.name),ye.set(G,ze))}function Ke(G,ve){let ze=u.get(ve).get(G);h.get(ve)!==ze&&(s.uniformBlockBinding(ve,ze,G.__bindingPointIndex),h.set(ve,ze))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},Y=null,X={},f={},g=new WeakMap,x=[],m=null,p=!1,y=null,v=null,b=null,R=null,w=null,E=null,S=null,_=new pe(0,0,0),M=0,U=!1,F=null,N=null,T=null,C=null,P=null,Z.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:ie,disable:ce,bindFramebuffer:we,drawBuffers:k,useProgram:Se,setBlending:ue,setMaterial:Xe,setFlipSided:Fe,setCullFace:D,setLineWidth:A,setPolygonOffset:K,setScissorTest:ae,activeTexture:ne,bindTexture:re,unbindTexture:Re,compressedTexImage2D:ge,compressedTexImage3D:Ee,texImage2D:Ue,texImage3D:Ce,updateUBOMapping:It,uniformBlockBinding:Ke,texStorage2D:st,texStorage3D:Ve,texSubImage2D:Ne,texSubImage3D:qe,compressedTexSubImage2D:oe,compressedTexSubImage3D:yt,scissor:Ye,viewport:vt,reset:fe}}function EM(s,e,t,n,i,r,a){let o=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return f?new OffscreenCanvas(D,A):Ka("canvas")}function x(D,A,K,ae){let ne=1;if((D.width>ae||D.height>ae)&&(ne=ae/Math.max(D.width,D.height)),ne<1||A===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let re=A?_c:Math.floor,Re=re(ne*D.width),ge=re(ne*D.height);u===void 0&&(u=g(Re,ge));let Ee=K?g(Re,ge):u;return Ee.width=Re,Ee.height=ge,Ee.getContext("2d").drawImage(D,0,0,Re,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+Re+"x"+ge+")."),Ee}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),D;return D}function m(D){return Ah(D.width)&&Ah(D.height)}function p(D){return o?!1:D.wrapS!==gn||D.wrapT!==gn||D.minFilter!==Vt&&D.minFilter!==Tt}function y(D,A){return D.generateMipmaps&&A&&D.minFilter!==Vt&&D.minFilter!==Tt}function v(D){s.generateMipmap(D)}function b(D,A,K,ae,ne=!1){if(o===!1)return A;if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let re=A;if(A===s.RED&&(K===s.FLOAT&&(re=s.R32F),K===s.HALF_FLOAT&&(re=s.R16F),K===s.UNSIGNED_BYTE&&(re=s.R8)),A===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(re=s.R8UI),K===s.UNSIGNED_SHORT&&(re=s.R16UI),K===s.UNSIGNED_INT&&(re=s.R32UI),K===s.BYTE&&(re=s.R8I),K===s.SHORT&&(re=s.R16I),K===s.INT&&(re=s.R32I)),A===s.RG&&(K===s.FLOAT&&(re=s.RG32F),K===s.HALF_FLOAT&&(re=s.RG16F),K===s.UNSIGNED_BYTE&&(re=s.RG8)),A===s.RGBA){let Re=ne?gc:dt.getTransfer(ae);K===s.FLOAT&&(re=s.RGBA32F),K===s.HALF_FLOAT&&(re=s.RGBA16F),K===s.UNSIGNED_BYTE&&(re=Re===Ct?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(re=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(re=s.RGB5_A1)}return(re===s.R16F||re===s.R32F||re===s.RG16F||re===s.RG32F||re===s.RGBA16F||re===s.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function R(D,A,K){return y(D,K)===!0||D.isFramebufferTexture&&D.minFilter!==Vt&&D.minFilter!==Tt?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function w(D){return D===Vt||D===mc||D===ka?s.NEAREST:s.LINEAR}function E(D){let A=D.target;A.removeEventListener("dispose",E),_(A),A.isVideoTexture&&h.delete(A)}function S(D){let A=D.target;A.removeEventListener("dispose",S),U(A)}function _(D){let A=n.get(D);if(A.__webglInit===void 0)return;let K=D.source,ae=d.get(K);if(ae){let ne=ae[A.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(D),Object.keys(ae).length===0&&d.delete(K)}n.remove(D)}function M(D){let A=n.get(D);s.deleteTexture(A.__webglTexture);let K=D.source,ae=d.get(K);delete ae[A.__cacheKey],a.memory.textures--}function U(D){let A=D.texture,K=n.get(D),ae=n.get(A);if(ae.__webglTexture!==void 0&&(s.deleteTexture(ae.__webglTexture),a.memory.textures--),D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(K.__webglFramebuffer[ne]))for(let re=0;re<K.__webglFramebuffer[ne].length;re++)s.deleteFramebuffer(K.__webglFramebuffer[ne][re]);else s.deleteFramebuffer(K.__webglFramebuffer[ne]);K.__webglDepthbuffer&&s.deleteRenderbuffer(K.__webglDepthbuffer[ne])}else{if(Array.isArray(K.__webglFramebuffer))for(let ne=0;ne<K.__webglFramebuffer.length;ne++)s.deleteFramebuffer(K.__webglFramebuffer[ne]);else s.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&s.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&s.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let ne=0;ne<K.__webglColorRenderbuffer.length;ne++)K.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(K.__webglColorRenderbuffer[ne]);K.__webglDepthRenderbuffer&&s.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(D.isWebGLMultipleRenderTargets)for(let ne=0,re=A.length;ne<re;ne++){let Re=n.get(A[ne]);Re.__webglTexture&&(s.deleteTexture(Re.__webglTexture),a.memory.textures--),n.remove(A[ne])}n.remove(A),n.remove(D)}let F=0;function N(){F=0}function T(){let D=F;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),F+=1,D}function C(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function P(D,A){let K=n.get(D);if(D.isVideoTexture&&Xe(D),D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){let ae=D.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(K,D,A);return}}t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+A)}function B(D,A){let K=n.get(D);if(D.version>0&&K.__version!==D.version){Z(K,D,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+A)}function z(D,A){let K=n.get(D);if(D.version>0&&K.__version!==D.version){Z(K,D,A);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+A)}function O(D,A){let K=n.get(D);if(D.version>0&&K.__version!==D.version){te(K,D,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+A)}let W={[Nn]:s.REPEAT,[gn]:s.CLAMP_TO_EDGE,[Ya]:s.MIRRORED_REPEAT},Y={[Vt]:s.NEAREST,[mc]:s.NEAREST_MIPMAP_NEAREST,[ka]:s.NEAREST_MIPMAP_LINEAR,[Tt]:s.LINEAR,[iu]:s.LINEAR_MIPMAP_NEAREST,[Gi]:s.LINEAR_MIPMAP_LINEAR},X={[mg]:s.NEVER,[Mg]:s.ALWAYS,[gg]:s.LESS,[Mp]:s.LEQUAL,[xg]:s.EQUAL,[_g]:s.GEQUAL,[vg]:s.GREATER,[yg]:s.NOTEQUAL};function H(D,A,K){if(K?(s.texParameteri(D,s.TEXTURE_WRAP_S,W[A.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,W[A.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,W[A.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,Y[A.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,Y[A.minFilter])):(s.texParameteri(D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(A.wrapS!==gn||A.wrapT!==gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(D,s.TEXTURE_MAG_FILTER,w(A.magFilter)),s.texParameteri(D,s.TEXTURE_MIN_FILTER,w(A.minFilter)),A.minFilter!==Vt&&A.minFilter!==Tt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,X[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(A.magFilter===Vt||A.minFilter!==ka&&A.minFilter!==Gi||A.type===Gn&&e.has("OES_texture_float_linear")===!1||o===!1&&A.type===Xt&&e.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(s.texParameterf(D,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function q(D,A){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",E));let ae=A.source,ne=d.get(ae);ne===void 0&&(ne={},d.set(ae,ne));let re=C(A);if(re!==D.__cacheKey){ne[re]===void 0&&(ne[re]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ne[re].usedTimes++;let Re=ne[D.__cacheKey];Re!==void 0&&(ne[D.__cacheKey].usedTimes--,Re.usedTimes===0&&M(A)),D.__cacheKey=re,D.__webglTexture=ne[re].texture}return K}function Z(D,A,K){let ae=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ae=s.TEXTURE_3D);let ne=q(D,A),re=A.source;t.bindTexture(ae,D.__webglTexture,s.TEXTURE0+K);let Re=n.get(re);if(re.version!==Re.__version||ne===!0){t.activeTexture(s.TEXTURE0+K);let ge=dt.getPrimaries(dt.workingColorSpace),Ee=A.colorSpace===xn?null:dt.getPrimaries(A.colorSpace),Ne=A.colorSpace===xn||ge===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let qe=p(A)&&m(A.image)===!1,oe=x(A.image,qe,!1,i.maxTextureSize);oe=Fe(A,oe);let yt=m(oe)||o,st=r.convert(A.format,A.colorSpace),Ve=r.convert(A.type),Ue=b(A.internalFormat,st,Ve,A.colorSpace,A.isVideoTexture);H(ae,A,yt);let Ce,Ye=A.mipmaps,vt=o&&A.isVideoTexture!==!0&&Ue!==xp,It=Re.__version===void 0||ne===!0,Ke=R(A,oe,yt);if(A.isDepthTexture)Ue=s.DEPTH_COMPONENT,o?A.type===Gn?Ue=s.DEPTH_COMPONENT32F:A.type===ds?Ue=s.DEPTH_COMPONENT24:A.type===Ws?Ue=s.DEPTH24_STENCIL8:Ue=s.DEPTH_COMPONENT16:A.type===Gn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Xs&&Ue===s.DEPTH_COMPONENT&&A.type!==su&&A.type!==ds&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=ds,Ve=r.convert(A.type)),A.format===qr&&Ue===s.DEPTH_COMPONENT&&(Ue=s.DEPTH_STENCIL,A.type!==Ws&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Ws,Ve=r.convert(A.type))),It&&(vt?t.texStorage2D(s.TEXTURE_2D,1,Ue,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,Ue,oe.width,oe.height,0,st,Ve,null));else if(A.isDataTexture)if(Ye.length>0&&yt){vt&&It&&t.texStorage2D(s.TEXTURE_2D,Ke,Ue,Ye[0].width,Ye[0].height);for(let fe=0,G=Ye.length;fe<G;fe++)Ce=Ye[fe],vt?t.texSubImage2D(s.TEXTURE_2D,fe,0,0,Ce.width,Ce.height,st,Ve,Ce.data):t.texImage2D(s.TEXTURE_2D,fe,Ue,Ce.width,Ce.height,0,st,Ve,Ce.data);A.generateMipmaps=!1}else vt?(It&&t.texStorage2D(s.TEXTURE_2D,Ke,Ue,oe.width,oe.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,oe.width,oe.height,st,Ve,oe.data)):t.texImage2D(s.TEXTURE_2D,0,Ue,oe.width,oe.height,0,st,Ve,oe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){vt&&It&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,Ue,Ye[0].width,Ye[0].height,oe.depth);for(let fe=0,G=Ye.length;fe<G;fe++)Ce=Ye[fe],A.format!==Cn?st!==null?vt?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,Ce.width,Ce.height,oe.depth,st,Ce.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,Ue,Ce.width,Ce.height,oe.depth,0,Ce.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,Ce.width,Ce.height,oe.depth,st,Ve,Ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,Ue,Ce.width,Ce.height,oe.depth,0,st,Ve,Ce.data)}else{vt&&It&&t.texStorage2D(s.TEXTURE_2D,Ke,Ue,Ye[0].width,Ye[0].height);for(let fe=0,G=Ye.length;fe<G;fe++)Ce=Ye[fe],A.format!==Cn?st!==null?vt?t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,Ce.width,Ce.height,st,Ce.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,Ue,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?t.texSubImage2D(s.TEXTURE_2D,fe,0,0,Ce.width,Ce.height,st,Ve,Ce.data):t.texImage2D(s.TEXTURE_2D,fe,Ue,Ce.width,Ce.height,0,st,Ve,Ce.data)}else if(A.isDataArrayTexture)vt?(It&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,Ue,oe.width,oe.height,oe.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,st,Ve,oe.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ue,oe.width,oe.height,oe.depth,0,st,Ve,oe.data);else if(A.isData3DTexture)vt?(It&&t.texStorage3D(s.TEXTURE_3D,Ke,Ue,oe.width,oe.height,oe.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,st,Ve,oe.data)):t.texImage3D(s.TEXTURE_3D,0,Ue,oe.width,oe.height,oe.depth,0,st,Ve,oe.data);else if(A.isFramebufferTexture){if(It)if(vt)t.texStorage2D(s.TEXTURE_2D,Ke,Ue,oe.width,oe.height);else{let fe=oe.width,G=oe.height;for(let ve=0;ve<Ke;ve++)t.texImage2D(s.TEXTURE_2D,ve,Ue,fe,G,0,st,Ve,null),fe>>=1,G>>=1}}else if(Ye.length>0&&yt){vt&&It&&t.texStorage2D(s.TEXTURE_2D,Ke,Ue,Ye[0].width,Ye[0].height);for(let fe=0,G=Ye.length;fe<G;fe++)Ce=Ye[fe],vt?t.texSubImage2D(s.TEXTURE_2D,fe,0,0,st,Ve,Ce):t.texImage2D(s.TEXTURE_2D,fe,Ue,st,Ve,Ce);A.generateMipmaps=!1}else vt?(It&&t.texStorage2D(s.TEXTURE_2D,Ke,Ue,oe.width,oe.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,st,Ve,oe)):t.texImage2D(s.TEXTURE_2D,0,Ue,st,Ve,oe);y(A,yt)&&v(ae),Re.__version=re.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function te(D,A,K){if(A.image.length!==6)return;let ae=q(D,A),ne=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+K);let re=n.get(ne);if(ne.version!==re.__version||ae===!0){t.activeTexture(s.TEXTURE0+K);let Re=dt.getPrimaries(dt.workingColorSpace),ge=A.colorSpace===xn?null:dt.getPrimaries(A.colorSpace),Ee=A.colorSpace===xn||Re===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ne=A.isCompressedTexture||A.image[0].isCompressedTexture,qe=A.image[0]&&A.image[0].isDataTexture,oe=[];for(let fe=0;fe<6;fe++)!Ne&&!qe?oe[fe]=x(A.image[fe],!1,!0,i.maxCubemapSize):oe[fe]=qe?A.image[fe].image:A.image[fe],oe[fe]=Fe(A,oe[fe]);let yt=oe[0],st=m(yt)||o,Ve=r.convert(A.format,A.colorSpace),Ue=r.convert(A.type),Ce=b(A.internalFormat,Ve,Ue,A.colorSpace),Ye=o&&A.isVideoTexture!==!0,vt=re.__version===void 0||ae===!0,It=R(A,yt,st);H(s.TEXTURE_CUBE_MAP,A,st);let Ke;if(Ne){Ye&&vt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,It,Ce,yt.width,yt.height);for(let fe=0;fe<6;fe++){Ke=oe[fe].mipmaps;for(let G=0;G<Ke.length;G++){let ve=Ke[G];A.format!==Cn?Ve!==null?Ye?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,0,0,ve.width,ve.height,Ve,ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,Ce,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,0,0,ve.width,ve.height,Ve,Ue,ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G,Ce,ve.width,ve.height,0,Ve,Ue,ve.data)}}}else{Ke=A.mipmaps,Ye&&vt&&(Ke.length>0&&It++,t.texStorage2D(s.TEXTURE_CUBE_MAP,It,Ce,oe[0].width,oe[0].height));for(let fe=0;fe<6;fe++)if(qe){Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,oe[fe].width,oe[fe].height,Ve,Ue,oe[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ce,oe[fe].width,oe[fe].height,0,Ve,Ue,oe[fe].data);for(let G=0;G<Ke.length;G++){let ye=Ke[G].image[fe].image;Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,0,0,ye.width,ye.height,Ve,Ue,ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,Ce,ye.width,ye.height,0,Ve,Ue,ye.data)}}else{Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ve,Ue,oe[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ce,Ve,Ue,oe[fe]);for(let G=0;G<Ke.length;G++){let ve=Ke[G];Ye?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,0,0,Ve,Ue,ve.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,G+1,Ce,Ve,Ue,ve.image[fe])}}}y(A,st)&&v(s.TEXTURE_CUBE_MAP),re.__version=ne.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Q(D,A,K,ae,ne,re){let Re=r.convert(K.format,K.colorSpace),ge=r.convert(K.type),Ee=b(K.internalFormat,Re,ge,K.colorSpace);if(!n.get(A).__hasExternalTextures){let qe=Math.max(1,A.width>>re),oe=Math.max(1,A.height>>re);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,re,Ee,qe,oe,A.depth,0,Re,ge,null):t.texImage2D(ne,re,Ee,qe,oe,0,Re,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),ue(A)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,ne,n.get(K).__webglTexture,0,be(A)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,ne,n.get(K).__webglTexture,re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(D,A,K){if(s.bindRenderbuffer(s.RENDERBUFFER,D),A.depthBuffer&&!A.stencilBuffer){let ae=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(K||ue(A)){let ne=A.depthTexture;ne&&ne.isDepthTexture&&(ne.type===Gn?ae=s.DEPTH_COMPONENT32F:ne.type===ds&&(ae=s.DEPTH_COMPONENT24));let re=be(A);ue(A)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,ae,A.width,A.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,re,ae,A.width,A.height)}else s.renderbufferStorage(s.RENDERBUFFER,ae,A.width,A.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,D)}else if(A.depthBuffer&&A.stencilBuffer){let ae=be(A);K&&ue(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,s.DEPTH24_STENCIL8,A.width,A.height):ue(A)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,s.DEPTH24_STENCIL8,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,D)}else{let ae=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ne=0;ne<ae.length;ne++){let re=ae[ne],Re=r.convert(re.format,re.colorSpace),ge=r.convert(re.type),Ee=b(re.internalFormat,Re,ge,re.colorSpace),Ne=be(A);K&&ue(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,Ee,A.width,A.height):ue(A)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,Ee,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ie(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),P(A.depthTexture,0);let ae=n.get(A.depthTexture).__webglTexture,ne=be(A);if(A.depthTexture.format===Xs)ue(A)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0);else if(A.depthTexture.format===qr)ue(A)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function ce(D){let A=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");ie(A.__webglFramebuffer,D)}else if(K){A.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ae]),A.__webglDepthbuffer[ae]=s.createRenderbuffer(),le(A.__webglDepthbuffer[ae],D,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=s.createRenderbuffer(),le(A.__webglDepthbuffer,D,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(D,A,K){let ae=n.get(D);A!==void 0&&Q(ae.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&ce(D)}function k(D){let A=D.texture,K=n.get(D),ae=n.get(A);D.addEventListener("dispose",S),D.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=A.version,a.memory.textures++);let ne=D.isWebGLCubeRenderTarget===!0,re=D.isWebGLMultipleRenderTargets===!0,Re=m(D)||o;if(ne){K.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(o&&A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer[ge]=[];for(let Ee=0;Ee<A.mipmaps.length;Ee++)K.__webglFramebuffer[ge][Ee]=s.createFramebuffer()}else K.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer=[];for(let ge=0;ge<A.mipmaps.length;ge++)K.__webglFramebuffer[ge]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(re)if(i.drawBuffers){let ge=D.texture;for(let Ee=0,Ne=ge.length;Ee<Ne;Ee++){let qe=n.get(ge[Ee]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&D.samples>0&&ue(D)===!1){let ge=re?A:[A];K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ee=0;Ee<ge.length;Ee++){let Ne=ge[Ee];K.__webglColorRenderbuffer[Ee]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[Ee]);let qe=r.convert(Ne.format,Ne.colorSpace),oe=r.convert(Ne.type),yt=b(Ne.internalFormat,qe,oe,Ne.colorSpace,D.isXRRenderTarget===!0),st=be(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,st,yt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,K.__webglColorRenderbuffer[Ee])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),le(K.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),H(s.TEXTURE_CUBE_MAP,A,Re);for(let ge=0;ge<6;ge++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)Q(K.__webglFramebuffer[ge][Ee],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee);else Q(K.__webglFramebuffer[ge],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);y(A,Re)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){let ge=D.texture;for(let Ee=0,Ne=ge.length;Ee<Ne;Ee++){let qe=ge[Ee],oe=n.get(qe);t.bindTexture(s.TEXTURE_2D,oe.__webglTexture),H(s.TEXTURE_2D,qe,Re),Q(K.__webglFramebuffer,D,qe,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,0),y(qe,Re)&&v(s.TEXTURE_2D)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(o?ge=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ge,ae.__webglTexture),H(ge,A,Re),o&&A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)Q(K.__webglFramebuffer[Ee],D,A,s.COLOR_ATTACHMENT0,ge,Ee);else Q(K.__webglFramebuffer,D,A,s.COLOR_ATTACHMENT0,ge,0);y(A,Re)&&v(ge),t.unbindTexture()}D.depthBuffer&&ce(D)}function Se(D){let A=m(D)||o,K=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let ae=0,ne=K.length;ae<ne;ae++){let re=K[ae];if(y(re,A)){let Re=D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ge=n.get(re).__webglTexture;t.bindTexture(Re,ge),v(Re),t.unbindTexture()}}}function se(D){if(o&&D.samples>0&&ue(D)===!1){let A=D.isWebGLMultipleRenderTargets?D.texture:[D.texture],K=D.width,ae=D.height,ne=s.COLOR_BUFFER_BIT,re=[],Re=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=n.get(D),Ee=D.isWebGLMultipleRenderTargets===!0;if(Ee)for(let Ne=0;Ne<A.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ne=0;Ne<A.length;Ne++){re.push(s.COLOR_ATTACHMENT0+Ne),D.depthBuffer&&re.push(Re);let qe=ge.__ignoreDepthValues!==void 0?ge.__ignoreDepthValues:!1;if(qe===!1&&(D.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),Ee&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ge.__webglColorRenderbuffer[Ne]),qe===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Re]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Re])),Ee){let oe=n.get(A[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,K,ae,0,0,K,ae,ne,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,re)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ee)for(let Ne=0;Ne<A.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,ge.__webglColorRenderbuffer[Ne]);let qe=n.get(A[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}}function be(D){return Math.min(i.maxSamples,D.samples)}function ue(D){let A=n.get(D);return o&&D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Xe(D){let A=a.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Fe(D,A){let K=D.colorSpace,ae=D.format,ne=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===Th||K!==jt&&K!==xn&&(dt.getTransfer(K)===Ct?o===!1?e.has("EXT_sRGB")===!0&&ae===Cn?(D.format=Th,D.minFilter=Tt,D.generateMipmaps=!1):A=Mc.sRGBToLinear(A):(ae!==Cn||ne!==gs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),A}this.allocateTextureUnit=T,this.resetTextureUnits=N,this.setTexture2D=P,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=we,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ue}function TM(s,e,t){let n=t.isWebGL2;function i(r,a=xn){let o,c=dt.getTransfer(a);if(r===gs)return s.UNSIGNED_BYTE;if(r===fp)return s.UNSIGNED_SHORT_4_4_4_4;if(r===dp)return s.UNSIGNED_SHORT_5_5_5_1;if(r===ig)return s.BYTE;if(r===sg)return s.SHORT;if(r===su)return s.UNSIGNED_SHORT;if(r===up)return s.INT;if(r===ds)return s.UNSIGNED_INT;if(r===Gn)return s.FLOAT;if(r===Xt)return n?s.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===rg)return s.ALPHA;if(r===Cn)return s.RGBA;if(r===ag)return s.LUMINANCE;if(r===og)return s.LUMINANCE_ALPHA;if(r===Xs)return s.DEPTH_COMPONENT;if(r===qr)return s.DEPTH_STENCIL;if(r===Th)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===cg)return s.RED;if(r===pp)return s.RED_INTEGER;if(r===lg)return s.RG;if(r===mp)return s.RG_INTEGER;if(r===gp)return s.RGBA_INTEGER;if(r===Gl||r===Vl||r===Wl||r===Xl)if(c===Ct)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Gl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Vl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Wl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Xl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Gl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Vl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Wl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Xl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Af||r===Rf||r===Cf||r===Pf)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Af)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Rf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Cf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Pf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xp)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Lf||r===If)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Lf)return c===Ct?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===If)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Df||r===Uf||r===Nf||r===Ff||r===Bf||r===Of||r===zf||r===Hf||r===kf||r===Gf||r===Vf||r===Wf||r===Xf||r===qf)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Df)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Uf)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nf)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ff)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Bf)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Of)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===zf)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Hf)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===kf)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Gf)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Vf)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Wf)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Xf)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===qf)return c===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ql||r===Yf||r===Kf)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===ql)return c===Ct?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Yf)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kf)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===hg||r===jf||r===Zf||r===Jf)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===ql)return o.COMPRESSED_RED_RGTC1_EXT;if(r===jf)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Zf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Jf)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ws?n?s.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Oh=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},At=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},AM={type:"move"},Xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(AM)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zh=class extends xs{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=t.getContextAttributes(),m=null,p=null,y=[],v=[],b=new me,R=null,w=new Wt;w.layers.enable(1),w.viewport=new gt;let E=new Wt;E.layers.enable(2),E.viewport=new gt;let S=[w,E],_=new Oh;_.layers.enable(1),_.layers.enable(2);let M=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let q=y[H];return q===void 0&&(q=new Xa,y[H]=q),q.getTargetRaySpace()},this.getControllerGrip=function(H){let q=y[H];return q===void 0&&(q=new Xa,y[H]=q),q.getGripSpace()},this.getHand=function(H){let q=y[H];return q===void 0&&(q=new Xa,y[H]=q),q.getHandSpace()};function F(H){let q=v.indexOf(H.inputSource);if(q===-1)return;let Z=y[q];Z!==void 0&&(Z.update(H.inputSource,H.frame,l||a),Z.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",T);for(let H=0;H<y.length;H++){let q=v[H];q!==null&&(v[H]=null,y[H].disconnect(q))}M=null,U=null,e.setRenderTarget(m),f=null,d=null,u=null,i=null,p=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",N),i.addEventListener("inputsourceschange",T),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let q={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,q),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new en(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:gs,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let q=null,Z=null,te=null;x.depth&&(te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=x.stencil?qr:Xs,Z=x.stencil?Ws:ds);let Q={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Q),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new en(d.textureWidth,d.textureHeight,{format:Cn,type:gs,depthTexture:new Cc(d.textureWidth,d.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let le=e.properties.get(p);le.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),X.setContext(i),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function T(H){for(let q=0;q<H.removed.length;q++){let Z=H.removed[q],te=v.indexOf(Z);te>=0&&(v[te]=null,y[te].disconnect(Z))}for(let q=0;q<H.added.length;q++){let Z=H.added[q],te=v.indexOf(Z);if(te===-1){for(let le=0;le<y.length;le++)if(le>=v.length){v.push(Z),te=le;break}else if(v[le]===null){v[le]=Z,te=le;break}if(te===-1)break}let Q=y[te];Q&&Q.connect(Z)}}let C=new L,P=new L;function B(H,q,Z){C.setFromMatrixPosition(q.matrixWorld),P.setFromMatrixPosition(Z.matrixWorld);let te=C.distanceTo(P),Q=q.projectionMatrix.elements,le=Z.projectionMatrix.elements,ie=Q[14]/(Q[10]-1),ce=Q[14]/(Q[10]+1),we=(Q[9]+1)/Q[5],k=(Q[9]-1)/Q[5],Se=(Q[8]-1)/Q[0],se=(le[8]+1)/le[0],be=ie*Se,ue=ie*se,Xe=te/(-Se+se),Fe=Xe*-Se;q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Fe),H.translateZ(Xe),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();let D=ie+Xe,A=ce+Xe,K=be-Fe,ae=ue+(te-Fe),ne=we*ce/A*D,re=k*ce/A*D;H.projectionMatrix.makePerspective(K,ae,ne,re,D,A),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function z(H,q){q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;_.near=E.near=w.near=H.near,_.far=E.far=w.far=H.far,(M!==_.near||U!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,U=_.far);let q=H.parent,Z=_.cameras;z(_,q);for(let te=0;te<Z.length;te++)z(Z[te],q);Z.length===2?B(_,w,E):_.projectionMatrix.copy(w.projectionMatrix),O(H,_,q)};function O(H,q,Z){Z===null?H.matrix.copy(q.matrixWorld):(H.matrix.copy(Z.matrixWorld),H.matrix.invert(),H.matrix.multiply(q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Kr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)};let W=null;function Y(H,q){if(h=q.getViewerPose(l||a),g=q,h!==null){let Z=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let te=!1;Z.length!==_.cameras.length&&(_.cameras.length=0,te=!0);for(let Q=0;Q<Z.length;Q++){let le=Z[Q],ie=null;if(f!==null)ie=f.getViewport(le);else{let we=u.getViewSubImage(d,le);ie=we.viewport,Q===0&&(e.setRenderTargetTextures(p,we.colorTexture,d.ignoreDepthValues?void 0:we.depthStencilTexture),e.setRenderTarget(p))}let ce=S[Q];ce===void 0&&(ce=new Wt,ce.layers.enable(Q),ce.viewport=new gt,S[Q]=ce),ce.matrix.fromArray(le.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(le.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ie.x,ie.y,ie.width,ie.height),Q===0&&(_.matrix.copy(ce.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),te===!0&&_.cameras.push(ce)}}for(let Z=0;Z<y.length;Z++){let te=v[Z],Q=y[Z];te!==null&&Q!==void 0&&Q.update(te,q,l||a)}W&&W(H,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let X=new Tp;X.setAnimationLoop(Y),this.setAnimationLoop=function(H){W=H},this.dispose=function(){}}};function RM(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ep(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let v=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function CM(s,e,t,n){let i={},r={},a=[],o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,v){let b=v.program;n.uniformBlockBinding(y,b)}function l(y,v){let b=i[y.id];b===void 0&&(g(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",m));let R=v.program;n.updateUBOMapping(y,R);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let v=u();y.__bindingPointIndex=v;let b=s.createBuffer(),R=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,R,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],b=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let w=0,E=b.length;w<E;w++){let S=Array.isArray(b[w])?b[w]:[b[w]];for(let _=0,M=S.length;_<M;_++){let U=S[_];if(f(U,w,_,R)===!0){let F=U.__offset,N=Array.isArray(U.value)?U.value:[U.value],T=0;for(let C=0;C<N.length;C++){let P=N[C],B=x(P);typeof P=="number"||typeof P=="boolean"?(U.__data[0]=P,s.bufferSubData(s.UNIFORM_BUFFER,F+T,U.__data)):P.isMatrix3?(U.__data[0]=P.elements[0],U.__data[1]=P.elements[1],U.__data[2]=P.elements[2],U.__data[3]=0,U.__data[4]=P.elements[3],U.__data[5]=P.elements[4],U.__data[6]=P.elements[5],U.__data[7]=0,U.__data[8]=P.elements[6],U.__data[9]=P.elements[7],U.__data[10]=P.elements[8],U.__data[11]=0):(P.toArray(U.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,b,R){let w=y.value,E=v+"_"+b;if(R[E]===void 0)return typeof w=="number"||typeof w=="boolean"?R[E]=w:R[E]=w.clone(),!0;{let S=R[E];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return R[E]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function g(y){let v=y.uniforms,b=0,R=16;for(let E=0,S=v.length;E<S;E++){let _=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,U=_.length;M<U;M++){let F=_[M],N=Array.isArray(F.value)?F.value:[F.value];for(let T=0,C=N.length;T<C;T++){let P=N[T],B=x(P),z=b%R;z!==0&&R-z<B.boundary&&(b+=R-z),F.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=B.storage}}}let w=b%R;return w>0&&(b+=R-w),y.__size=b,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Qa=class{constructor(e={}){let{canvas:t=Fg(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this._useLegacyLights=!1,this.toneMapping=ms,this.toneMappingExposure=1;let v=this,b=!1,R=0,w=0,E=null,S=-1,_=null,M=new gt,U=new gt,F=null,N=new pe(0),T=0,C=t.width,P=t.height,B=1,z=null,O=null,W=new gt(0,0,C,P),Y=new gt(0,0,C,P),X=!1,H=new Ja,q=!1,Z=!1,te=null,Q=new _e,le=new me,ie=new L,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function we(){return E===null?B:1}let k=n;function Se(I,j){for(let $=0;$<I.length;$++){let ee=I[$],J=t.getContext(ee,j);if(J!==null)return J}return null}try{let I={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",G,!1),t.addEventListener("webglcontextcreationerror",ve,!1),k===null){let j=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&j.shift(),k=Se(j,I),k===null)throw Se(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let se,be,ue,Xe,Fe,D,A,K,ae,ne,re,Re,ge,Ee,Ne,qe,oe,yt,st,Ve,Ue,Ce,Ye,vt;function It(){se=new Ky(k),be=new Gy(k,se,e),se.init(be),Ce=new TM(k,se,be),ue=new SM(k,se,be),Xe=new Jy(k),Fe=new fM,D=new EM(k,se,ue,Fe,be,Ce,Xe),A=new Wy(v),K=new Yy(v),ae=new rx(k,be),Ye=new Hy(k,se,ae,be),ne=new jy(k,ae,Xe,Ye),re=new t_(k,ne,ae,Xe),st=new e_(k,be,D),qe=new Vy(Fe),Re=new uM(v,A,K,se,be,Ye,qe),ge=new RM(v,Fe),Ee=new pM,Ne=new _M(se,be),yt=new zy(v,A,K,ue,re,d,c),oe=new wM(v,re,be),vt=new CM(k,Xe,be,ue),Ve=new ky(k,se,Xe,be),Ue=new Zy(k,se,Xe,be),Xe.programs=Re.programs,v.capabilities=be,v.extensions=se,v.properties=Fe,v.renderLists=Ee,v.shadowMap=oe,v.state=ue,v.info=Xe}It();let Ke=new zh(v,k);this.xr=Ke,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=se.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=se.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(C,P,!1))},this.getSize=function(I){return I.set(C,P)},this.setSize=function(I,j,$=!0){if(Ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=I,P=j,t.width=Math.floor(I*B),t.height=Math.floor(j*B),$===!0&&(t.style.width=I+"px",t.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(C*B,P*B).floor()},this.setDrawingBufferSize=function(I,j,$){C=I,P=j,B=$,t.width=Math.floor(I*$),t.height=Math.floor(j*$),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(M)},this.getViewport=function(I){return I.copy(W)},this.setViewport=function(I,j,$,ee){I.isVector4?W.set(I.x,I.y,I.z,I.w):W.set(I,j,$,ee),ue.viewport(M.copy(W).multiplyScalar(B).floor())},this.getScissor=function(I){return I.copy(Y)},this.setScissor=function(I,j,$,ee){I.isVector4?Y.set(I.x,I.y,I.z,I.w):Y.set(I,j,$,ee),ue.scissor(U.copy(Y).multiplyScalar(B).floor())},this.getScissorTest=function(){return X},this.setScissorTest=function(I){ue.setScissorTest(X=I)},this.setOpaqueSort=function(I){z=I},this.setTransparentSort=function(I){O=I},this.getClearColor=function(I){return I.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(I=!0,j=!0,$=!0){let ee=0;if(I){let J=!1;if(E!==null){let Te=E.texture.format;J=Te===gp||Te===mp||Te===pp}if(J){let Te=E.texture.type,De=Te===gs||Te===ds||Te===su||Te===Ws||Te===fp||Te===dp,Oe=yt.getClearColor(),Ge=yt.getClearAlpha(),Ze=Oe.r,je=Oe.g,We=Oe.b;De?(f[0]=Ze,f[1]=je,f[2]=We,f[3]=Ge,k.clearBufferuiv(k.COLOR,0,f)):(g[0]=Ze,g[1]=je,g[2]=We,g[3]=Ge,k.clearBufferiv(k.COLOR,0,g))}else ee|=k.COLOR_BUFFER_BIT}j&&(ee|=k.DEPTH_BUFFER_BIT),$&&(ee|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ee.dispose(),Ne.dispose(),Fe.dispose(),A.dispose(),K.dispose(),re.dispose(),Ye.dispose(),vt.dispose(),Re.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",nn),Ke.removeEventListener("sessionend",Mt),te&&(te.dispose(),te=null),sn.stop()};function fe(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=Xe.autoReset,j=oe.enabled,$=oe.autoUpdate,ee=oe.needsUpdate,J=oe.type;It(),Xe.autoReset=I,oe.enabled=j,oe.autoUpdate=$,oe.needsUpdate=ee,oe.type=J}function ve(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ye(I){let j=I.target;j.removeEventListener("dispose",ye),ze(j)}function ze(I){Be(I),Fe.remove(I)}function Be(I){let j=Fe.get(I).programs;j!==void 0&&(j.forEach(function($){Re.releaseProgram($)}),I.isShaderMaterial&&Re.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,$,ee,J,Te){j===null&&(j=ce);let De=J.isMesh&&J.matrixWorld.determinant()<0,Oe=Bl(I,j,$,ee,J);ue.setMaterial(ee,De);let Ge=$.index,Ze=1;if(ee.wireframe===!0){if(Ge=ne.getWireframeAttribute($),Ge===void 0)return;Ze=2}let je=$.drawRange,We=$.attributes.position,St=je.start*Ze,Mn=(je.start+je.count)*Ze;Te!==null&&(St=Math.max(St,Te.start*Ze),Mn=Math.min(Mn,(Te.start+Te.count)*Ze)),Ge!==null?(St=Math.max(St,0),Mn=Math.min(Mn,Ge.count)):We!=null&&(St=Math.max(St,0),Mn=Math.min(Mn,We.count));let Kt=Mn-St;if(Kt<0||Kt===1/0)return;Ye.setup(J,ee,Oe,$,Ge);let bn,Dt=Ve;if(Ge!==null&&(bn=ae.get(Ge),Dt=Ue,Dt.setIndex(bn)),J.isMesh)ee.wireframe===!0?(ue.setLineWidth(ee.wireframeLinewidth*we()),Dt.setMode(k.LINES)):Dt.setMode(k.TRIANGLES);else if(J.isLine){let et=ee.linewidth;et===void 0&&(et=1),ue.setLineWidth(et*we()),J.isLineSegments?Dt.setMode(k.LINES):J.isLineLoop?Dt.setMode(k.LINE_LOOP):Dt.setMode(k.LINE_STRIP)}else J.isPoints?Dt.setMode(k.POINTS):J.isSprite&&Dt.setMode(k.TRIANGLES);if(J.isBatchedMesh)Dt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)Dt.renderInstances(St,Kt,J.count);else if($.isInstancedBufferGeometry){let et=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,wa=Math.min($.instanceCount,et);Dt.renderInstances(St,Kt,wa)}else Dt.render(St,Kt)};function at(I,j,$){I.transparent===!0&&I.side===ct&&I.forceSinglePass===!1?(I.side=un,I.needsUpdate=!0,Pi(I,j,$),I.side=vi,I.needsUpdate=!0,Pi(I,j,$),I.side=ct):Pi(I,j,$)}this.compile=function(I,j,$=null){$===null&&($=I),m=Ne.get($),m.init(),y.push(m),$.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),I!==$&&I.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights(v._useLegacyLights);let ee=new Set;return I.traverse(function(J){let Te=J.material;if(Te)if(Array.isArray(Te))for(let De=0;De<Te.length;De++){let Oe=Te[De];at(Oe,$,J),ee.add(Oe)}else at(Te,$,J),ee.add(Te)}),y.pop(),m=null,ee},this.compileAsync=function(I,j,$=null){let ee=this.compile(I,j,$);return new Promise(J=>{function Te(){if(ee.forEach(function(De){Fe.get(De).currentProgram.isReady()&&ee.delete(De)}),ee.size===0){J(I);return}setTimeout(Te,10)}se.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let wt=null;function Jt(I){wt&&wt(I)}function nn(){sn.stop()}function Mt(){sn.start()}let sn=new Tp;sn.setAnimationLoop(Jt),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(I){wt=I,Ke.setAnimationLoop(I),I===null?sn.stop():sn.start()},Ke.addEventListener("sessionstart",nn),Ke.addEventListener("sessionend",Mt),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(j),j=Ke.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,j,E),m=Ne.get(I,y.length),m.init(),y.push(m),Q.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H.setFromProjectionMatrix(Q),Z=this.localClippingEnabled,q=qe.init(this.clippingPlanes,Z),x=Ee.get(I,p.length),x.init(),p.push(x),On(I,j,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(z,O),this.info.render.frame++,q===!0&&qe.beginShadows();let $=m.state.shadowsArray;if(oe.render($,I,j),q===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),yt.render(x,I),m.setupLights(v._useLegacyLights),j.isArrayCamera){let ee=j.cameras;for(let J=0,Te=ee.length;J<Te;J++){let De=ee[J];pr(x,I,De,De.viewport)}}else pr(x,I,j);E!==null&&(D.updateMultisampleRenderTarget(E),D.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(v,I,j),Ye.resetDefaultState(),S=-1,_=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function On(I,j,$,ee){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||H.intersectsSprite(I)){ee&&ie.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Q);let De=re.update(I),Oe=I.material;Oe.visible&&x.push(I,De,Oe,$,ie.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||H.intersectsObject(I))){let De=re.update(I),Oe=I.material;if(ee&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ie.copy(I.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ie.copy(De.boundingSphere.center)),ie.applyMatrix4(I.matrixWorld).applyMatrix4(Q)),Array.isArray(Oe)){let Ge=De.groups;for(let Ze=0,je=Ge.length;Ze<je;Ze++){let We=Ge[Ze],St=Oe[We.materialIndex];St&&St.visible&&x.push(I,De,St,$,ie.z,We)}}else Oe.visible&&x.push(I,De,Oe,$,ie.z,null)}}let Te=I.children;for(let De=0,Oe=Te.length;De<Oe;De++)On(Te[De],j,$,ee)}function pr(I,j,$,ee){let J=I.opaque,Te=I.transmissive,De=I.transparent;m.setupLightsView($),q===!0&&qe.setGlobalState(v.clippingPlanes,$),Te.length>0&&mr(J,Te,j,$),ee&&ue.viewport(M.copy(ee)),J.length>0&&pi(J,j,$),Te.length>0&&pi(Te,j,$),De.length>0&&pi(De,j,$),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function mr(I,j,$,ee){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let Te=be.isWebGL2;te===null&&(te=new en(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")?Xt:gs,minFilter:Gi,samples:Te?4:0})),v.getDrawingBufferSize(le),Te?te.setSize(le.x,le.y):te.setSize(_c(le.x),_c(le.y));let De=v.getRenderTarget();v.setRenderTarget(te),v.getClearColor(N),T=v.getClearAlpha(),T<1&&v.setClearColor(16777215,.5),v.clear();let Oe=v.toneMapping;v.toneMapping=ms,pi(I,$,ee),D.updateMultisampleRenderTarget(te),D.updateRenderTargetMipmap(te);let Ge=!1;for(let Ze=0,je=j.length;Ze<je;Ze++){let We=j[Ze],St=We.object,Mn=We.geometry,Kt=We.material,bn=We.group;if(Kt.side===ct&&St.layers.test(ee.layers)){let Dt=Kt.side;Kt.side=un,Kt.needsUpdate=!0,ns(St,$,ee,Mn,Kt,bn),Kt.side=Dt,Kt.needsUpdate=!0,Ge=!0}}Ge===!0&&(D.updateMultisampleRenderTarget(te),D.updateRenderTargetMipmap(te)),v.setRenderTarget(De),v.setClearColor(N,T),v.toneMapping=Oe}function pi(I,j,$){let ee=j.isScene===!0?j.overrideMaterial:null;for(let J=0,Te=I.length;J<Te;J++){let De=I[J],Oe=De.object,Ge=De.geometry,Ze=ee===null?De.material:ee,je=De.group;Oe.layers.test($.layers)&&ns(Oe,j,$,Ge,Ze,je)}}function ns(I,j,$,ee,J,Te){I.onBeforeRender(v,j,$,ee,J,Te),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),J.onBeforeRender(v,j,$,ee,I,Te),J.transparent===!0&&J.side===ct&&J.forceSinglePass===!1?(J.side=un,J.needsUpdate=!0,v.renderBufferDirect($,j,ee,J,I,Te),J.side=vi,J.needsUpdate=!0,v.renderBufferDirect($,j,ee,J,I,Te),J.side=ct):v.renderBufferDirect($,j,ee,J,I,Te),I.onAfterRender(v,j,$,ee,J,Te)}function Pi(I,j,$){j.isScene!==!0&&(j=ce);let ee=Fe.get(I),J=m.state.lights,Te=m.state.shadowsArray,De=J.state.version,Oe=Re.getParameters(I,J.state,Te,j,$),Ge=Re.getProgramCacheKey(Oe),Ze=ee.programs;ee.environment=I.isMeshStandardMaterial?j.environment:null,ee.fog=j.fog,ee.envMap=(I.isMeshStandardMaterial?K:A).get(I.envMap||ee.environment),Ze===void 0&&(I.addEventListener("dispose",ye),Ze=new Map,ee.programs=Ze);let je=Ze.get(Ge);if(je!==void 0){if(ee.currentProgram===je&&ee.lightsStateVersion===De)return Ma(I,Oe),je}else Oe.uniforms=Re.getUniforms(I),I.onBuild($,Oe,v),I.onBeforeCompile(Oe,v),je=Re.acquireProgram(Oe,Ge),Ze.set(Ge,je),ee.uniforms=Oe.uniforms;let We=ee.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(We.clippingPlanes=qe.uniform),Ma(I,Oe),ee.needsLights=ba(I),ee.lightsStateVersion=De,ee.needsLights&&(We.ambientLightColor.value=J.state.ambient,We.lightProbe.value=J.state.probe,We.directionalLights.value=J.state.directional,We.directionalLightShadows.value=J.state.directionalShadow,We.spotLights.value=J.state.spot,We.spotLightShadows.value=J.state.spotShadow,We.rectAreaLights.value=J.state.rectArea,We.ltc_1.value=J.state.rectAreaLTC1,We.ltc_2.value=J.state.rectAreaLTC2,We.pointLights.value=J.state.point,We.pointLightShadows.value=J.state.pointShadow,We.hemisphereLights.value=J.state.hemi,We.directionalShadowMap.value=J.state.directionalShadowMap,We.directionalShadowMatrix.value=J.state.directionalShadowMatrix,We.spotShadowMap.value=J.state.spotShadowMap,We.spotLightMatrix.value=J.state.spotLightMatrix,We.spotLightMap.value=J.state.spotLightMap,We.pointShadowMap.value=J.state.pointShadowMap,We.pointShadowMatrix.value=J.state.pointShadowMatrix),ee.currentProgram=je,ee.uniformsList=null,je}function _a(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=Vr.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function Ma(I,j){let $=Fe.get(I);$.outputColorSpace=j.outputColorSpace,$.batching=j.batching,$.instancing=j.instancing,$.instancingColor=j.instancingColor,$.skinning=j.skinning,$.morphTargets=j.morphTargets,$.morphNormals=j.morphNormals,$.morphColors=j.morphColors,$.morphTargetsCount=j.morphTargetsCount,$.numClippingPlanes=j.numClippingPlanes,$.numIntersection=j.numClipIntersection,$.vertexAlphas=j.vertexAlphas,$.vertexTangents=j.vertexTangents,$.toneMapping=j.toneMapping}function Bl(I,j,$,ee,J){j.isScene!==!0&&(j=ce),D.resetTextureUnits();let Te=j.fog,De=ee.isMeshStandardMaterial?j.environment:null,Oe=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:jt,Ge=(ee.isMeshStandardMaterial?K:A).get(ee.envMap||De),Ze=ee.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,je=!!$.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),We=!!$.morphAttributes.position,St=!!$.morphAttributes.normal,Mn=!!$.morphAttributes.color,Kt=ms;ee.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Kt=v.toneMapping);let bn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Dt=bn!==void 0?bn.length:0,et=Fe.get(ee),wa=m.state.lights;if(q===!0&&(Z===!0||I!==_)){let Dn=I===_&&ee.id===S;qe.setState(ee,I,Dn)}let Nt=!1;ee.version===et.__version?(et.needsLights&&et.lightsStateVersion!==wa.state.version||et.outputColorSpace!==Oe||J.isBatchedMesh&&et.batching===!1||!J.isBatchedMesh&&et.batching===!0||J.isInstancedMesh&&et.instancing===!1||!J.isInstancedMesh&&et.instancing===!0||J.isSkinnedMesh&&et.skinning===!1||!J.isSkinnedMesh&&et.skinning===!0||J.isInstancedMesh&&et.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&et.instancingColor===!1&&J.instanceColor!==null||et.envMap!==Ge||ee.fog===!0&&et.fog!==Te||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==qe.numPlanes||et.numIntersection!==qe.numIntersection)||et.vertexAlphas!==Ze||et.vertexTangents!==je||et.morphTargets!==We||et.morphNormals!==St||et.morphColors!==Mn||et.toneMapping!==Kt||be.isWebGL2===!0&&et.morphTargetsCount!==Dt)&&(Nt=!0):(Nt=!0,et.__version=ee.version);let Yn=et.currentProgram;Nt===!0&&(Yn=Pi(ee,j,J));let Sa=!1,is=!1,gr=!1,ot=Yn.getUniforms(),Li=et.uniforms;if(ue.useProgram(Yn.program)&&(Sa=!0,is=!0,gr=!0),ee.id!==S&&(S=ee.id,is=!0),Sa||_!==I){ot.setValue(k,"projectionMatrix",I.projectionMatrix),ot.setValue(k,"viewMatrix",I.matrixWorldInverse);let Dn=ot.map.cameraPosition;Dn!==void 0&&Dn.setValue(k,ie.setFromMatrixPosition(I.matrixWorld)),be.logarithmicDepthBuffer&&ot.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&ot.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,is=!0,gr=!0)}if(J.isSkinnedMesh){ot.setOptional(k,J,"bindMatrix"),ot.setOptional(k,J,"bindMatrixInverse");let Dn=J.skeleton;Dn&&(be.floatVertexTextures?(Dn.boneTexture===null&&Dn.computeBoneTexture(),ot.setValue(k,"boneTexture",Dn.boneTexture,D)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}J.isBatchedMesh&&(ot.setOptional(k,J,"batchingTexture"),ot.setValue(k,"batchingTexture",J._matricesTexture,D));let Ea=$.morphAttributes;if((Ea.position!==void 0||Ea.normal!==void 0||Ea.color!==void 0&&be.isWebGL2===!0)&&st.update(J,$,Yn),(is||et.receiveShadow!==J.receiveShadow)&&(et.receiveShadow=J.receiveShadow,ot.setValue(k,"receiveShadow",J.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Li.envMap.value=Ge,Li.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),is&&(ot.setValue(k,"toneMappingExposure",v.toneMappingExposure),et.needsLights&&Ol(Li,gr),Te&&ee.fog===!0&&ge.refreshFogUniforms(Li,Te),ge.refreshMaterialUniforms(Li,ee,B,P,te),Vr.upload(k,_a(et),Li,D)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Vr.upload(k,_a(et),Li,D),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&ot.setValue(k,"center",J.center),ot.setValue(k,"modelViewMatrix",J.modelViewMatrix),ot.setValue(k,"normalMatrix",J.normalMatrix),ot.setValue(k,"modelMatrix",J.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Dn=ee.uniformsGroups;for(let Ta=0,Ao=Dn.length;Ta<Ao;Ta++)if(be.isWebGL2){let Aa=Dn[Ta];vt.update(Aa,Yn),vt.bind(Aa,Yn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yn}function Ol(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function ba(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,j,$){Fe.get(I.texture).__webglTexture=j,Fe.get(I.depthTexture).__webglTexture=$;let ee=Fe.get(I);ee.__hasExternalTextures=!0,ee.__hasExternalTextures&&(ee.__autoAllocateDepthBuffer=$===void 0,ee.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,j){let $=Fe.get(I);$.__webglFramebuffer=j,$.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,$=0){E=I,R=j,w=$;let ee=!0,J=null,Te=!1,De=!1;if(I){let Ge=Fe.get(I);Ge.__useDefaultFramebuffer!==void 0?(ue.bindFramebuffer(k.FRAMEBUFFER,null),ee=!1):Ge.__webglFramebuffer===void 0?D.setupRenderTarget(I):Ge.__hasExternalTextures&&D.rebindTextures(I,Fe.get(I.texture).__webglTexture,Fe.get(I.depthTexture).__webglTexture);let Ze=I.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(De=!0);let je=Fe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(je[j])?J=je[j][$]:J=je[j],Te=!0):be.isWebGL2&&I.samples>0&&D.useMultisampledRTT(I)===!1?J=Fe.get(I).__webglMultisampledFramebuffer:Array.isArray(je)?J=je[$]:J=je,M.copy(I.viewport),U.copy(I.scissor),F=I.scissorTest}else M.copy(W).multiplyScalar(B).floor(),U.copy(Y).multiplyScalar(B).floor(),F=X;if(ue.bindFramebuffer(k.FRAMEBUFFER,J)&&be.drawBuffers&&ee&&ue.drawBuffers(I,J),ue.viewport(M),ue.scissor(U),ue.setScissorTest(F),Te){let Ge=Fe.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ge.__webglTexture,$)}else if(De){let Ge=Fe.get(I.texture),Ze=j||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ge.__webglTexture,$||0,Ze)}S=-1},this.readRenderTargetPixels=function(I,j,$,ee,J,Te,De){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Fe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){ue.bindFramebuffer(k.FRAMEBUFFER,Oe);try{let Ge=I.texture,Ze=Ge.format,je=Ge.type;if(Ze!==Cn&&Ce.convert(Ze)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let We=je===Xt&&(se.has("EXT_color_buffer_half_float")||be.isWebGL2&&se.has("EXT_color_buffer_float"));if(je!==gs&&Ce.convert(je)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(je===Gn&&(be.isWebGL2||se.has("OES_texture_float")||se.has("WEBGL_color_buffer_float")))&&!We){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-ee&&$>=0&&$<=I.height-J&&k.readPixels(j,$,ee,J,Ce.convert(Ze),Ce.convert(je),Te)}finally{let Ge=E!==null?Fe.get(E).__webglFramebuffer:null;ue.bindFramebuffer(k.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(I,j,$=0){let ee=Math.pow(2,-$),J=Math.floor(j.image.width*ee),Te=Math.floor(j.image.height*ee);D.setTexture2D(j,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,I.x,I.y,J,Te),ue.unbindTexture()},this.copyTextureToTexture=function(I,j,$,ee=0){let J=j.image.width,Te=j.image.height,De=Ce.convert($.format),Oe=Ce.convert($.type);D.setTexture2D($,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment),j.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ee,I.x,I.y,J,Te,De,Oe,j.image.data):j.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ee,I.x,I.y,j.mipmaps[0].width,j.mipmaps[0].height,De,j.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,ee,I.x,I.y,De,Oe,j.image),ee===0&&$.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),ue.unbindTexture()},this.copyTextureToTexture3D=function(I,j,$,ee,J=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Te=I.max.x-I.min.x+1,De=I.max.y-I.min.y+1,Oe=I.max.z-I.min.z+1,Ge=Ce.convert(ee.format),Ze=Ce.convert(ee.type),je;if(ee.isData3DTexture)D.setTexture3D(ee,0),je=k.TEXTURE_3D;else if(ee.isDataArrayTexture||ee.isCompressedArrayTexture)D.setTexture2DArray(ee,0),je=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ee.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,ee.unpackAlignment);let We=k.getParameter(k.UNPACK_ROW_LENGTH),St=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Mn=k.getParameter(k.UNPACK_SKIP_PIXELS),Kt=k.getParameter(k.UNPACK_SKIP_ROWS),bn=k.getParameter(k.UNPACK_SKIP_IMAGES),Dt=$.isCompressedTexture?$.mipmaps[J]:$.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,Dt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Dt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,I.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,I.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,I.min.z),$.isDataTexture||$.isData3DTexture?k.texSubImage3D(je,J,j.x,j.y,j.z,Te,De,Oe,Ge,Ze,Dt.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(je,J,j.x,j.y,j.z,Te,De,Oe,Ge,Dt.data)):k.texSubImage3D(je,J,j.x,j.y,j.z,Te,De,Oe,Ge,Ze,Dt),k.pixelStorei(k.UNPACK_ROW_LENGTH,We),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,St),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Mn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Kt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,bn),J===0&&ee.generateMipmaps&&k.generateMipmap(je),ue.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?D.setTextureCube(I,0):I.isData3DTexture?D.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?D.setTexture2DArray(I,0):D.setTexture2D(I,0),ue.unbindTexture()},this.resetState=function(){R=0,w=0,E=null,ue.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ru?"display-p3":"srgb",t.unpackColorSpace=dt.workingColorSpace===jc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===mt?qs:yp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===qs?mt:jt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Hh=class extends Qa{};Hh.prototype.isWebGL1Renderer=!0;var Pc=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ys=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new L,js=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ie(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wi=class extends Ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nr,Na=new L,Fr=new L,Br=new L,Or=new me,Fa=new me,Ip=new _e,rc=new L,Ba=new L,ac=new L,kd=new me,gh=new me,Gd=new me,_s=class extends Bt{constructor(e=new Wi){if(super(),this.isSprite=!0,this.type="Sprite",Nr===void 0){Nr=new He;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jr(t,5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute("position",new js(n,3,0,!1)),Nr.setAttribute("uv",new js(n,2,3,!1))}this.geometry=Nr,this.material=e,this.center=new me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),Ip.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Br.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;oc(rc.set(-.5,-.5,0),Br,a,Fr,i,r),oc(Ba.set(.5,-.5,0),Br,a,Fr,i,r),oc(ac.set(.5,.5,0),Br,a,Fr,i,r),kd.set(0,0),gh.set(1,0),Gd.set(1,1);let o=e.ray.intersectTriangle(rc,Ba,ac,!1,Na);if(o===null&&(oc(Ba.set(-.5,.5,0),Br,a,Fr,i,r),gh.set(0,1),o=e.ray.intersectTriangle(rc,ac,Ba,!1,Na),o===null))return;let c=e.ray.origin.distanceTo(Na);c<e.near||c>e.far||t.push({distance:c,point:Na.clone(),uv:Vs.getInterpolation(Na,rc,Ba,ac,kd,gh,Gd,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function oc(s,e,t,n,i,r){Or.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Fa.x=r*Or.x-i*Or.y,Fa.y=i*Or.x+r*Or.y):Fa.copy(Or),s.copy(e),s.x+=Fa.x,s.y+=Fa.y,s.applyMatrix4(Ip)}var Vd=new L,Wd=new gt,Xd=new gt,PM=new L,qd=new _e,cc=new L,xh=new kt,Yd=new _e,vh=new jr,Lc=class extends Ae{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tf,this.bindMatrix=new _e,this.bindMatrixInverse=new _e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,cc),this.boundingBox.expandByPoint(cc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,cc),this.boundingSphere.expandByPoint(cc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xh.copy(this.boundingSphere),xh.applyMatrix4(i),e.ray.intersectsSphere(xh)!==!1&&(Yd.copy(i).invert(),vh.copy(e.ray).applyMatrix4(Yd),!(this.boundingBox!==null&&vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ng?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Wd.fromBufferAttribute(i.attributes.skinIndex,e),Xd.fromBufferAttribute(i.attributes.skinWeight,e),Vd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Xd.getComponent(r);if(a!==0){let o=Wd.getComponent(r);qd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(PM.copy(Vd).applyMatrix4(qd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},$a=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ic=class extends $t{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Vt,h=Vt,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kd=new _e,LM=new _e,Dc=class s{constructor(e=[],t=[]){this.uuid=ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new _e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new _e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:LM;Kd.multiplyMatrices(o,t[r]),Kd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ic(t,e,e,Cn,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new $a),this.bones.push(a),this.boneInverses.push(new _e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Zt=class extends Ie{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new _e,jd=new _e,lc=[],Zd=new jn,IM=new _e,Oa=new Ae,za=new kt,Xi=class extends Ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zt(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,IM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),Zd.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(Zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),za.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(n),e.ray.intersectsSphere(za)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,zr),jd.multiplyMatrices(n,zr),Oa.matrixWorld=jd,Oa.raycast(e,lc);for(let a=0,o=lc.length;a<o;a++){let c=lc[a];c.instanceId=r,c.object=this,t.push(c)}lc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zt(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var eo=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jd=new L,Qd=new L,$d=new _e,yh=new jr,hc=new kt,Qr=class extends Bt{constructor(e=new He,t=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Jd.fromBufferAttribute(t,i-1),Qd.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Jd.distanceTo(Qd);e.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(i),hc.radius+=r,e.ray.intersectsSphere(hc)===!1)return;$d.copy(i).invert(),yh.copy(e.ray).applyMatrix4($d);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new L,h=new L,u=new L,d=new L,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let v=p,b=y-1;v<b;v+=f){let R=g.getX(v),w=g.getX(v+1);if(l.fromBufferAttribute(m,R),h.fromBufferAttribute(m,w),yh.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(d);S<e.near||S>e.far||t.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let v=p,b=y-1;v<b;v+=f){if(l.fromBufferAttribute(m,v),h.fromBufferAttribute(m,v+1),yh.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(d);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},ep=new L,tp=new L,Uc=class extends Qr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ep.fromBufferAttribute(t,i),tp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ep.distanceTo(tp);e.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Nc=class extends Qr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zs=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},np=new _e,kh=new jr,uc=new kt,fc=new L,$r=class extends Bt{constructor(e=new He,t=new Zs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(i),uc.radius+=r,e.ray.intersectsSphere(uc)===!1)return;np.copy(i).invert(),kh.copy(e.ray).applyMatrix4(np);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);fc.fromBufferAttribute(u,m),ip(fc,m,c,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)fc.fromBufferAttribute(u,g),ip(fc,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ip(s,e,t,n,i,r,a){let o=kh.distanceSqToPoint(s);if(o<t){let c=new L;kh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}var fn=class extends $t{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fc=class s extends He{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new L,h=new me;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qi=class s extends He{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(f,2));function y(){let b=new L,R=new L,w=0,E=(t-e)/n;for(let S=0;S<=r;S++){let _=[],M=S/r,U=M*(t-e)+e;for(let F=0;F<=i;F++){let N=F/i,T=N*c+o,C=Math.sin(T),P=Math.cos(T);R.x=U*C,R.y=-M*n+m,R.z=U*P,u.push(R.x,R.y,R.z),b.set(C,E,P).normalize(),d.push(b.x,b.y,b.z),f.push(N,1-M),_.push(g++)}x.push(_)}for(let S=0;S<i;S++)for(let _=0;_<r;_++){let M=x[_][S],U=x[_+1][S],F=x[_+1][S+1],N=x[_][S+1];h.push(M,U,N),h.push(U,F,N),w+=6}l.addGroup(p,w,0),p+=w}function v(b){let R=g,w=new me,E=new L,S=0,_=b===!0?e:t,M=b===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let U=g;for(let F=0;F<=i;F++){let T=F/i*c+o,C=Math.cos(T),P=Math.sin(T);E.x=_*P,E.y=m*M,E.z=_*C,u.push(E.x,E.y,E.z),d.push(0,M,0),w.x=C*.5+.5,w.y=P*.5*M+.5,f.push(w.x,w.y),g++}for(let F=0;F<i;F++){let N=R+F,T=U+F;b===!0?h.push(T,T+1,N):h.push(T+1,T,N),S+=3}l.addGroup(p,S,b===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gh=class s extends He{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new L,b=new L,R=new L;for(let w=0;w<t.length;w+=3)f(t[w+0],v),f(t[w+1],b),f(t[w+2],R),c(v,b,R,y)}function c(y,v,b,R){let w=R+1,E=[];for(let S=0;S<=w;S++){E[S]=[];let _=y.clone().lerp(b,S/w),M=v.clone().lerp(b,S/w),U=w-S;for(let F=0;F<=U;F++)F===0&&S===w?E[S][F]=_:E[S][F]=_.clone().lerp(M,F/U)}for(let S=0;S<w;S++)for(let _=0;_<2*(w-S)-1;_++){let M=Math.floor(_/2);_%2===0?(d(E[S][M+1]),d(E[S+1][M]),d(E[S][M])):(d(E[S][M+1]),d(E[S+1][M+1]),d(E[S+1][M]))}}function l(y){let v=new L;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(y),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let y=new L;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let b=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;a.push(b,1-R)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let v=a[y+0],b=a[y+2],R=a[y+4],w=Math.max(v,b,R),E=Math.min(v,b,R);w>.9&&E<.1&&(v<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,v){let b=y*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function g(){let y=new L,v=new L,b=new L,R=new L,w=new me,E=new me,S=new me;for(let _=0,M=0;_<r.length;_+=9,M+=6){y.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),b.set(r[_+6],r[_+7],r[_+8]),w.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),S.set(a[M+4],a[M+5]),R.copy(y).add(v).add(b).divideScalar(3);let U=m(R);x(w,M+0,y,U),x(E,M+2,v,U),x(S,M+4,b,U)}}function x(y,v,b,R){R<0&&y.x===1&&(a[v]=y.x-1),b.x===0&&b.z===0&&(a[v]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Bc=class s extends Gh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Oc=class s extends He{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new L,d=new L,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){let w=R/t;u.x=-e*Math.cos(i+w*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+w*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(w+b,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=h[p][y+1],b=h[p][y],R=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&f.push(v,b,w),(p!==n-1||c<Math.PI)&&f.push(b,R,w)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zc=class extends Ln{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new pe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Hc=class extends lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rt=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_p,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function dc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function DM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function UM(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function sp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function Dp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Ms=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vh=class extends Ms{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qf,endingEnd:Qf}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case $f:r=e,o=2*t-n;break;case ed:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $f:a=e,c=2*n-t;break;case ed:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,b=f*m-f*x;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+y*a[l+R]+v*a[c+R]+b*a[u+R];return r}},Wh=class extends Ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Xh=class extends Ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dc(t,this.TimeBufferType),this.values=dc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dc(e.times,Array),values:dc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yr:t=this.InterpolantFactoryMethodDiscrete;break;case Ys:t=this.InterpolantFactoryMethodLinear;break;case Yl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Ys;case this.InterpolantFactoryMethodSmooth:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&DM(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Yl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Ys;var bs=class extends Zn{};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Yr;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends Zn{};kc.prototype.ValueTypeName="color";var Yi=class extends Zn{};Yi.prototype.ValueTypeName="number";var qh=class extends Ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Pn.slerpFlat(r,0,a,l-o,a,l,c);return r}},yi=class extends Zn{InterpolantFactoryMethodLinear(e){return new qh(this.times,this.values,this.getValueSize(),e)}};yi.prototype.ValueTypeName="quaternion";yi.prototype.DefaultInterpolation=Ys;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Zn{};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Yr;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Zn{};Ki.prototype.ValueTypeName="vector";var Gc=class{constructor(e,t=-1,n,i=ug){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ci(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(FM(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Zn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=UM(c);c=sp(c,1,h),l=sp(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Yi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,x){if(f.length!==0){let m=[],p=[];Dp(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let v=d[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new Yi(".morphTargetInfluence["+x+"]",m,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";n(Ki,f+".position",d,"pos",i),n(yi,f+".quaternion",d,"rot",i),n(Ki,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function NM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yi;case"vector":case"vector2":case"vector3":case"vector4":return Ki;case"color":return kc;case"quaternion":return yi;case"bool":case"boolean":return bs;case"string":return ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function FM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=NM(s.type);if(s.times===void 0){let t=[],n=[];Dp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ps={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},to=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},BM=new to,_i=class{constructor(e){this.manager=e!==void 0?e:BM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};_i.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},Yh=class extends Error{constructor(e,t){super(e),this.response=t}},ea=class extends _i{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ps.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:i});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Oi[e],u=l.body.getReader(),d=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:b})=>{if(v)p.close();else{x+=b.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,E=h.length;w<E;w++){let S=h[w];S.onProgress&&S.onProgress(R)}p.enqueue(b),y()}})}}});return new Response(m)}else throw new Yh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ps.add(e,l);let h=Oi[e];delete Oi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Oi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Oi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Kh=class extends _i{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ps.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Ka("img");function c(){h(),ps.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Vc=class extends _i{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Ic,o=new ea(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:gn,a.wrapT=l.wrapT!==void 0?l.wrapT:gn,a.magFilter=l.magFilter!==void 0?l.magFilter:Tt,a.minFilter=l.minFilter!==void 0?l.minFilter:Tt,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0?a.colorSpace=l.colorSpace:l.encoding!==void 0&&(a.encoding=l.encoding),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=Gi),l.mipmapCount===1&&(a.minFilter=Tt),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,i),a}},Mi=class extends _i{constructor(e){super(e)}load(e,t,n,i){let r=new $t,a=new Kh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ta=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},na=class extends ta{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_h=new _e,rp=new L,ap=new L,no=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ja,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rp.setFromMatrixPosition(e.matrixWorld),t.position.copy(rp),ap.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ap),t.updateMatrixWorld(),_h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_h),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jh=class extends no{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Kr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ss=class extends ta{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new jh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},op=new _e,Ha=new L,Mh=new L,Zh=class extends no{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ha.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ha),Mh.copy(n.position),Mh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Mh),n.updateMatrixWorld(),i.makeTranslation(-Ha.x,-Ha.y,-Ha.z),op.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(op)}},ia=class extends ta{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Jh=class extends no{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jn=class extends ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Jh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Es=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ts=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Wc=class extends _i{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ps.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ps.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ps.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ps.add(e,c),r.manager.itemStart(e)}};var Xc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=cp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=cp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function cp(){return(typeof performance>"u"?Date:performance).now()}var cu="\\[\\]\\.:\\/",OM=new RegExp("["+cu+"]","g"),lu="[^"+cu+"]",zM="[^"+cu.replace("\\.","")+"]",HM=/((?:WC+[\/:])*)/.source.replace("WC",lu),kM=/(WCOD+)?/.source.replace("WCOD",zM),GM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),VM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),WM=new RegExp("^"+HM+kM+GM+VM+"$"),XM=["material","materials","bones","map"],Qh=class{constructor(e,t,n){let i=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(OM,"")}static parseTrackName(e){let t=WM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);XM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Qh;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Jc=class extends Vc{constructor(e){super(e),this.type=Xt}parse(e){let a=function(S,_){switch(S){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(_||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(_||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(_||""))}},u=function(S,_,M){_=_||1024;let F=S.pos,N=-1,T=0,C="",P=String.fromCharCode.apply(null,new Uint16Array(S.subarray(F,F+128)));for(;0>(N=P.indexOf(`
`))&&T<_&&F<S.byteLength;)C+=P,T+=P.length,F+=128,P+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(F,F+128)));return-1<N?(M!==!1&&(S.pos+=T+N+1),C+P.slice(0,N)):!1},d=function(S){let _=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,T={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},C,P;for((S.pos>=S.byteLength||!(C=u(S)))&&a(1,"no header found"),(P=C.match(_))||a(3,"bad initial token"),T.valid|=1,T.programtype=P[1],T.string+=C+`
`;C=u(S),C!==!1;){if(T.string+=C+`
`,C.charAt(0)==="#"){T.comments+=C+`
`;continue}if((P=C.match(M))&&(T.gamma=parseFloat(P[1])),(P=C.match(U))&&(T.exposure=parseFloat(P[1])),(P=C.match(F))&&(T.valid|=2,T.format=P[1]),(P=C.match(N))&&(T.valid|=4,T.height=parseInt(P[1],10),T.width=parseInt(P[2],10)),T.valid&2&&T.valid&4)break}return T.valid&2||a(3,"missing format specifier"),T.valid&4||a(3,"missing image size specifier"),T},f=function(S,_,M){let U=_;if(U<8||U>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);U!==(S[2]<<8|S[3])&&a(3,"wrong scanline width");let F=new Uint8Array(4*_*M);F.length||a(4,"unable to allocate buffer space");let N=0,T=0,C=4*U,P=new Uint8Array(4),B=new Uint8Array(C),z=M;for(;z>0&&T<S.byteLength;){T+4>S.byteLength&&a(1),P[0]=S[T++],P[1]=S[T++],P[2]=S[T++],P[3]=S[T++],(P[0]!=2||P[1]!=2||(P[2]<<8|P[3])!=U)&&a(3,"bad rgbe scanline format");let O=0,W;for(;O<C&&T<S.byteLength;){W=S[T++];let X=W>128;if(X&&(W-=128),(W===0||O+W>C)&&a(3,"bad scanline data"),X){let H=S[T++];for(let q=0;q<W;q++)B[O++]=H}else B.set(S.subarray(T,T+W),O),O+=W,T+=W}let Y=U;for(let X=0;X<Y;X++){let H=0;F[N]=B[X+H],H+=U,F[N+1]=B[X+H],H+=U,F[N+2]=B[X+H],H+=U,F[N+3]=B[X+H],N+=4}z--}return F},g=function(S,_,M,U){let F=S[_+3],N=Math.pow(2,F-128)/255;M[U+0]=S[_+0]*N,M[U+1]=S[_+1]*N,M[U+2]=S[_+2]*N,M[U+3]=1},x=function(S,_,M,U){let F=S[_+3],N=Math.pow(2,F-128)/255;M[U+0]=ro.toHalfFloat(Math.min(S[_+0]*N,65504)),M[U+1]=ro.toHalfFloat(Math.min(S[_+1]*N,65504)),M[U+2]=ro.toHalfFloat(Math.min(S[_+2]*N,65504)),M[U+3]=ro.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),y=p.width,v=p.height,b=f(m.subarray(m.pos),y,v),R,w,E;switch(this.type){case Gn:E=b.length/4;let S=new Float32Array(E*4);for(let M=0;M<E;M++)g(b,M*4,S,M*4);R=S,w=Gn;break;case Xt:E=b.length/4;let _=new Uint16Array(E*4);for(let M=0;M<E;M++)x(b,M*4,_,M*4);R=_,w=Xt;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:v,data:R,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(a,o){switch(a.type){case Gn:case Xt:a.colorSpace=jt,a.minFilter=Tt,a.magFilter=Tt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,i)}};var Qc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var In=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},qM=new vs(-1,1,1,-1,0,1),hu=class extends He{constructor(){super(),this.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Me([0,2,0,0,2,0],2))}},YM=new hu,bi=class{constructor(e){this._mesh=new Ae(YM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Js=class extends In{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Qn.clone(e.uniforms),this.material=new lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new bi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ao=class extends In{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},$c=class extends In{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var el=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new me);this._width=n.width,this._height=n.height,t=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Js(Qc),this.copyPass.material.blending=xi,this.clock=new Xc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ao!==void 0&&(a instanceof ao?n=!0:a instanceof $c&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var tl=class extends In{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var Up={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ra=class s extends In{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new en(r,a,{type:Xt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new en(r,a,{type:Xt});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new en(r,a,{type:Xt});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Up;this.highPassUniforms=Qn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new lt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new me(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Qc;this.copyUniforms=Qn.clone(h.uniforms),this.blendMaterial=new lt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:vn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pe,this.oldClearAlpha=1,this.basic=new Ot,this.fsQuad=new bi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new me(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new lt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ra.BlurDirectionX=new me(1,0);ra.BlurDirectionY=new me(0,1);var Np={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var nl=class extends In{constructor(){super();let e=Np;this.uniforms=Qn.clone(e.uniforms),this.material=new Hc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new bi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$h?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===eu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===io?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===nu&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var oo={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new me(1/1024,1/512)}},vertexShader:`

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

		}`},co={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new me(1/1024,1/512)}},vertexShader:`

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

		}`},il={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new me(1/1024,1/512)}},vertexShader:`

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

		}`};var sl=class extends In{constructor(e,t){super(),this.edgesRT=new en(e,t,{depthBuffer:!1,type:Xt}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new en(e,t,{depthBuffer:!1,type:Xt}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,i=new Image;i.src=this.getAreaTexture(),i.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new $t,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=i,this.areaTexture.minFilter=Tt,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let r=new Image;r.src=this.getSearchTexture(),r.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new $t,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=r,this.searchTexture.magFilter=Vt,this.searchTexture.minFilter=Vt,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=Qn.clone(oo.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new lt({defines:Object.assign({},oo.defines),uniforms:this.uniformsEdges,vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader}),this.uniformsWeights=Qn.clone(co.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new lt({defines:Object.assign({},co.defines),uniforms:this.uniformsWeights,vertexShader:co.vertexShader,fragmentShader:co.fragmentShader}),this.uniformsBlend=Qn.clone(il.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new lt({uniforms:this.uniformsBlend,vertexShader:il.vertexShader,fragmentShader:il.fragmentShader}),this.fsQuad=new bi(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}};var Wn="assets/touge/min/textures/",wi="assets/touge/min/fuji/",aa="assets/touge/min/models_opt/",Fp="assets/touge/min/models_opt/1985_toyota_sprinter_trueno_ae86_project_d.glb",Bp="assets/touge/min/sky/kloofendal_misty_morning_puresky_1k.hdr",Op=`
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
`,ft={uTime:{value:0},uRain:{value:1},uWet:{value:1},uPetal:{value:0},uGrassTint:{value:new pe(1,1,1)},uBright:{value:0},uHeadlights:{value:1},uReflMap:{value:null},uReflMatrix:{value:new _e},uReflOrigin:{value:new L},uReflParams:{value:new gt(0,1,1,0)},uReflBoost:{value:0}};function zt(s,e,t=!1,n=!0,i=8){let r=new Mi(s).load(e);return r.colorSpace=t?mt:xn,n&&(r.wrapS=r.wrapT=Nn),r.anisotropy=i,r}function zp(s){let e=zt(s,Wn+"asphalt_03_Diffuse_2k.webp",!0),t=zt(s,Wn+"asphalt_03_nor_gl_2k.webp",!1),n=zt(s,Wn+"asphalt_03_arm_2k.webp",!1),i=zt(s,wi+"patches.webp",!0);i.anisotropy=4;let r=new rt({map:e,normalMap:t,roughnessMap:n,color:7832207,roughness:1,metalness:0,envMapIntensity:1,normalScale:new me(1.3,1.3)}),a={uTime:ft.uTime,uRain:ft.uRain,uWet:ft.uWet,uPetal:ft.uPetal,uBright:ft.uBright,uReflMap:ft.uReflMap,uReflMatrix:ft.uReflMatrix,uReflOrigin:ft.uReflOrigin,uReflParams:ft.uReflParams,uReflBoost:ft.uReflBoost,uPatches:{value:i}};return r.userData.uniforms=a,r.onBeforeCompile=o=>{for(let c of Object.keys(a))o.uniforms[c]=a[c];o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aRoad;
varying vec2 vRoad;
varying vec3 vReflW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRoad = aRoad;
vReflW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uRain, uWet, uPetal, uBright; uniform sampler2D uPatches;
uniform sampler2D uReflMap; uniform mat4 uReflMatrix; uniform vec3 uReflOrigin; uniform vec4 uReflParams; uniform float uReflBoost;
varying vec2 vRoad; varying vec3 vReflW;
float g_puddle, g_wet, g_paint, g_rut, g_edge, g_trk, g_halo, g_petal, g_tar;
${Op}`).replace("#include <map_fragment>",`#include <map_fragment>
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
  }`)},r.customProgramCacheKey=()=>"touge-road-v15",r}function Hp(s){let e=zt(s,Wn+"grass_ground_Diffuse_2k.webp",!0),t=zt(s,Wn+"grass_ground_nor_gl_2k.webp",!1),n=zt(s,Wn+"grass_ground_arm_2k.webp",!1),i=zt(s,Wn+"mossy_rock_Diffuse_2k.webp",!0),r=zt(s,Wn+"mossy_rock_nor_gl_2k.webp",!1),a=zt(s,Wn+"mossy_rock_arm_2k.webp",!1),o=zt(s,Wn+"forest_floor_Diffuse_2k.webp",!0),c=zt(s,wi+"turf.webp",!0),l=zt(s,wi+"duff.webp",!0),h=zt(s,wi+"ochiba.webp",!0),u=zt(s,wi+"scree.webp",!0);for(let g of[c,l,h,u])g.anisotropy=4;let d=new rt({map:e,normalMap:t,roughnessMap:n,roughness:1,metalness:0,envMapIntensity:.38,normalScale:new me(1.45,1.45)}),f={uRockMap:{value:i},uRockNor:{value:r},uRockArm:{value:a},uFloorMap:{value:o},uTurf:{value:c},uDuff:{value:l},uOchiba:{value:h},uScree:{value:u},uTime:ft.uTime,uPetal:ft.uPetal,uGrassTint:ft.uGrassTint,uBright:ft.uBright,uWet:ft.uWet};return d.onBeforeCompile=g=>{for(let x of Object.keys(f))g.uniforms[x]=f[x];g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aMix;
varying vec3 vMix;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uRockMap; uniform sampler2D uRockNor; uniform sampler2D uRockArm; uniform sampler2D uFloorMap;
uniform sampler2D uTurf; uniform sampler2D uDuff; uniform sampler2D uOchiba; uniform sampler2D uScree;
uniform float uTime, uPetal, uBright, uWet; uniform vec3 uGrassTint; varying vec3 vMix;
float g_rm, g_floorMix, g_toe, g_roughRock, g_petal;
${Op}`).replace("#include <map_fragment>",`#include <map_fragment>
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
}`)},d.customProgramCacheKey=()=>"touge-terrain-v8",d}function kp(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d"),r=90210,a=()=>(r=Math.imul(r,1664525)+1013904223|0,(r>>>8&16777215)/16777215),o=f=>Math.max(0,Math.min(255,f|0));t.fillStyle="#1d1c18",t.fillRect(0,0,256,256),i.fillStyle="#3c3c3c",i.fillRect(0,0,256,256);let c=[[0,0],[256,0],[-256,0],[0,256],[0,-256]];for(let f=0;f<1500;f++){let g=a()*256,x=a()*256,m=1.3+a()*a()*6.6,p=40+a()*76,y=a()*12,v=[o(p+62+y),o(p+57+y*.4),o(p+48)],b=[o(p+24+y),o(p+22+y*.4),o(p+18)],R=[o(p*.52),o(p*.5),o(p*.46)];for(let[w,E]of c){let S=t.createRadialGradient(g+w-m*.32,x+E-m*.36,m*.08,g+w,x+E,m);S.addColorStop(0,`rgb(${v[0]},${v[1]},${v[2]})`),S.addColorStop(.62,`rgb(${b[0]},${b[1]},${b[2]})`),S.addColorStop(1,`rgb(${R[0]},${R[1]},${R[2]})`),t.fillStyle=S,t.beginPath(),t.arc(g+w,x+E,m,0,6.2832),t.fill();let _=i.createRadialGradient(g+w,x+E,0,g+w,x+E,m);_.addColorStop(0,"#e6e6e6"),_.addColorStop(.68,"#8e8e8e"),_.addColorStop(1,"#343434"),i.fillStyle=_,i.beginPath(),i.arc(g+w,x+E,m,0,6.2832),i.fill()}}let l=t.getImageData(0,0,256,256);for(let f=0;f<l.data.length;f+=4){let g=(a()-.5)*30;l.data[f]=o(l.data[f]+g),l.data[f+1]=o(l.data[f+1]+g),l.data[f+2]=o(l.data[f+2]+g)}t.putImageData(l,0,0);let h=new fn(e);h.colorSpace=mt,h.wrapS=h.wrapT=Nn,h.anisotropy=4;let u=new fn(n);u.colorSpace=xn,u.wrapS=u.wrapT=Nn;let d=new rt({map:h,bumpMap:u,bumpScale:.045,color:10133660,roughness:.82,metalness:0,envMapIntensity:.42});return d.userData.owned=!0,d}function Gp(s){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d"),n=t.createImageData(128,128),i=1234567,r=()=>(i=Math.imul(i,1664525)+1013904223|0,(i>>>8&65535)/65535);for(let c=0;c<128;c++)for(let l=0;l<128;l++){let h=(c*128+l)*4,u=(Math.sin(c*.9+Math.sin(l*.11)*3)*.5+.5)*.25,d=Math.max(0,Math.min(1,.62+u+(r()-.5)*.35));n.data[h]=255,n.data[h+1]=Math.round(d*255),n.data[h+2]=255,n.data[h+3]=255}t.putImageData(n,0,0);let a=new fn(e);a.wrapS=a.wrapT=Nn,a.repeat.set(1,3);let o=new rt({color:8358801,metalness:.82,roughness:.62,roughnessMap:a,envMapIntensity:1,side:ct});return o.userData.owned=!0,o}function Vp(s){let e=Wn+"foliage/",t=zt(s,e+"fir_tree_01_twig_diff_2k.webp",!0,!1),n=zt(s,e+"fir_tree_01_twig_nor_gl_2k.webp",!1,!1),i=zt(s,e+"fir_tree_01_twig_alpha_2k.webp",!1,!1),r=new rt({map:t,normalMap:n,alphaMap:i,alphaTest:.42,side:ct,roughness:.9,metalness:0,color:9282958,envMapIntensity:.36,normalScale:new me(.7,.7)});return r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aShade;
varying float vShade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShade = aShade;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vShade;`).replace("#include <map_fragment>",`#include <map_fragment>
  {

    float l = dot(diffuseColor.rgb, vec3(0.25, 0.55, 0.2));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.56, 0.84, 0.55), 0.44);
    diffuseColor.rgb *= mix(0.68, 1.24, vShade);
  }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>

  totalEmissiveRadiance += diffuseColor.rgb * (0.07 + 0.12 * clamp(vShade, 0.0, 1.0));`)},r.customProgramCacheKey=()=>"touge-foliage-v5",r}function Wp(s){let e=Wn+"foliage/",t=zt(s,e+"fir_tree_01_bark_diff_2k.webp",!0),n=zt(s,e+"fir_tree_01_bark_nor_gl_2k.webp",!1);return new rt({map:t,normalMap:n,roughness:.9,metalness:0,color:7629407,envMapIntensity:.4})}function Xp(s){let e=zt(s,wi+"somei.webp",!0,!1),t=new rt({map:e,alphaTest:.36,side:ct,roughness:.86,metalness:0,color:16777215,envMapIntensity:.34,emissive:3286058,emissiveIntensity:.42});return t.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aShade;
varying float vShade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShade = aShade;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vShade;`).replace("#include <map_fragment>",`#include <map_fragment>
  {

    float l = dot(diffuseColor.rgb, vec3(0.32, 0.5, 0.18));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(1.06, 0.82, 0.88), 0.22);
    diffuseColor.rgb *= mix(0.62, 1.10, clamp(vShade, 0.0, 1.2));

    diffuseColor.rgb += vec3(0.055, 0.036, 0.042);
  }`)},t.customProgramCacheKey=()=>"touge-blossom-v1",t}function qp(s){let e=zt(s,wi+"yamazakura.webp",!0);return e.repeat.set(1.4,1.4),new rt({map:e,roughness:.88,metalness:0,color:15786196,envMapIntensity:.3,emissive:1708560,emissiveIntensity:1})}function Yp(){let s=new rt({vertexColors:!0,roughness:.92,metalness:0,color:16777215,envMapIntensity:.26,side:ct,emissive:2759970,emissiveIntensity:.35});return s.customProgramCacheKey=()=>"touge-farblossom-v1",s}function Kp(s){let e=zt(s,wi+"tufts.webp",!0,!1),t=new rt({map:e,alphaTest:.38,side:ct,roughness:.92,metalness:0,color:13226690,envMapIntensity:.3});return t.onBeforeCompile=n=>{n.uniforms.uTime=ft.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
attribute vec2 aUvOff;`).replace("#include <uv_vertex>",`#include <uv_vertex>
#ifdef USE_MAP
  vMapUv = vMapUv * vec2(0.5, 0.25) + aUvOff;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
  float tWindPh = instanceMatrix[3].x * 0.43 + instanceMatrix[3].z * 0.31;
  float tWind = (sin(uTime * 1.7 + tWindPh) * 0.085 + sin(uTime * 2.9 + tWindPh * 1.9) * 0.04) * uv.y * uv.y;
  transformed.x += tWind;
  transformed.z += tWind * 0.55;
#endif`),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      {
        float l = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.62, 0.86, 0.56), 0.22);
        diffuseColor.rgb *= 0.92 + 0.16 * uv.y;
      }`)},t.customProgramCacheKey=()=>"touge-tuft-v2",t}function jp(s){let e=Wn+"foliage/",t=zt(s,e+"fir_tree_01_twig_diff_2k.webp",!0,!1),n=new rt({map:t,roughness:.95,metalness:0,color:5005651,envMapIntensity:.3,vertexColors:!0,side:ct});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      {
        float l = dot(diffuseColor.rgb, vec3(0.25, 0.55, 0.2));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.46, 0.76, 0.50), 0.5);
      }`),i.fragmentShader=i.fragmentShader.replace("#include <fog_fragment>",`#ifdef USE_FOG
      float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
      fogFactor *= 0.78;
      gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
    #endif`)},n.customProgramCacheKey=()=>"touge-farconifer-v6",n}function Zp(){return new rt({vertexColors:!0,roughness:.58,metalness:.08,envMapIntensity:.5})}function Jp(s){return s.envMapIntensity=.5,s.map&&(s.map.anisotropy=8),s.roughness=.88,s.metalness=0,s.color.multiply(new pe(.72,.75,.72)),s}var ol=8885914,cl=.0058,oa=new L,rl=new L(0,1,0),uu=new L,Qp=new L,$p=new L,em=new L,fu=new _e,lo=new oi,ji=new gt,ho=new gt,ca=new L,KM={uniforms:{uTime:{value:0},uTop:{value:new pe(3359309)},uMid:{value:new pe(6583421)},uHorizon:{value:new pe(10464686)},uSunDir:{value:new L(-.42,.52,.74).normalize()},uClear:{value:0},uGlow:{value:1},uGlowTint:{value:new pe(.95,.88,.76)}},vertexShader:`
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
  `},jM={uniforms:{tDiffuse:{value:null},uSun:{value:new me(.5,.5)},uStrength:{value:0},uMist:{value:.6},uTime:{value:0},uAspect:{value:16/9}},vertexShader:`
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
  `},ZM={uniforms:{tDiffuse:{value:null},uTime:{value:0},uSpeed:{value:0},uFlash:{value:0},uGrain:{value:.022},uVignette:{value:1},uAspect:{value:16/9},uSat:{value:1.1},uShadowTint:{value:new L(.9,.985,1.075)},uHighTint:{value:new L(1.045,1.012,.955)},uLift:{value:new L(.004,.008,.01)},uContrast:{value:1.045},uVig:{value:.76},uBloom:{value:0},uAberration:{value:.55},uStreak:{value:0},uPan:{value:new me(0,0)},uRes:{value:new me(1280,720)}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime, uSpeed, uFlash, uGrain, uVignette, uAspect, uSat, uContrast, uVig;
    uniform float uAberration, uStreak, uBloom;
    uniform vec2 uPan, uRes;
    uniform vec3 uShadowTint, uHighTint, uLift;
    varying vec2 vUv;
    float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
    void main() {
      vec2 uv = clamp(vUv, vec2(0.001), vec2(0.999));
      vec2 c = uv - 0.5;
      float r = length(c * vec2(1.0, 0.82));

      vec2 ca = c * (uAberration * 0.0034) * (0.25 + r * r * 3.0);

      float side = smoothstep(0.22, 0.62, r);
      float blur = uSpeed * (0.003 + 0.17 * side);
      vec2 flow = c * blur + uPan * (0.10 + 0.90 * side);
      vec3 col = vec3(0.0);
      if (dot(flow, flow) > 2.5e-7) {
        float tot = 0.0;
        for (int i = 0; i < 11; i++) {
          float t = float(i) / 10.0 - 0.5;
          float w = 1.0 - 1.1 * abs(t);
          vec2 o = clamp(uv - flow * t, vec2(0.001), vec2(0.999));
          col.r += texture2D(tDiffuse, clamp(o + ca, vec2(0.001), vec2(0.999))).r * w;
          col.g += texture2D(tDiffuse, o).g * w;
          col.b += texture2D(tDiffuse, clamp(o - ca, vec2(0.001), vec2(0.999))).b * w;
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
  `},al=class{constructor(e){this.container=e;let t=this.renderer=new Qa({antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,depth:!0,preserveDrawingBuffer:!1});t.outputColorSpace=mt,t.toneMapping=io,t.toneMappingExposure=.8,t.shadowMap.enabled=!0,t.shadowMap.type=qc,t.info.autoReset=!1,t.debug.checkShaderErrors=!1,e.appendChild(t.domElement),this.pixelRatio=Math.min(window.devicePixelRatio||1,1),this.quality=2,this.width=1,this.height=1,this.effects=[],this.scene=new ys,this.scene.fog=new Pc(ol,cl),this.camera=new Wt(57,16/9,.12,1900),this.camera.position.set(0,3,8),this.sky=new Ae(new Oc(1200,48,24),new lt({...KM,side:un,depthWrite:!1,depthTest:!0,fog:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.sky.name="sky",this.scene.add(this.sky);let n=this.hemi=new na(13031648,2897447,1.22);this.scene.add(n);let i=this.sun=new Jn(15134448,.58);i.castShadow=!0,i.shadow.mapSize.set(2048,2048);let r=i.shadow.camera;r.near=1,r.far=112,r.left=-26,r.right=26,r.top=26,r.bottom=-26,i.shadow.bias=-7e-4,i.shadow.normalBias=.09,i.shadow.radius=2.2,this.scene.add(i),this.scene.add(i.target),this.rim=new Jn(9678268,.3),this.rim.position.set(18,10,-24),this.scene.add(this.rim),this.sunOffset=new L(-17,52,15),this.hemi=n,this.grade=new Js(ZM),this.volPass=null,this.composer=null,this.bloomPass=null,this.smaaPass=null,this._mist=.6,this._sunDirW=new L(-.42,.52,.74).normalize(),this.envRT=null,this.envTexture=null,this.reflection={enabled:!1,rt:null,w:0,h:0,scale:.42,every:1,frame:0,updates:0,cam:new Wt(57,16/9,.12,250),matrix:new _e,planeY:0,ox:0,oz:0,strength:1,far:250,hide:[],onHide:null,lastMs:0},this.probe={ready:!1,cubeRT:null,cam:null,pmrem:null,rt:null,texture:null,size:64,interval:.65,timer:0,lastX:1e9,lastY:1e9,lastZ:1e9,hide:[],onHide:null,updates:0,lastMs:0,enabled:!1}}async loadEnvironment(e,t){let n=await new Promise((a,o)=>new Jc(t).load(e,a,void 0,o));n.mapping=qa;let i=new Vi(this.renderer);i.compileEquirectangularShader();let r=i.fromEquirectangular(n);return this.envRT=r,this.envTexture=r.texture,this.scene.environment=r.texture,this.scene.background=null,n.dispose(),i.dispose(),r.texture}_buildComposer(){let e=this.renderer,t=this.width,n=this.height;this.composer&&(this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.composer=null);let i=this.composer=new el(e);i.setPixelRatio(this.pixelRatio),i.setSize(t,n),i.addPass(new tl(this.scene,this.camera)),this.volPass=new Js(jM),i.addPass(this.volPass);let r=this.bloomPass=new ra(new me(t,n),.34,.62,1);i.addPass(r),i.addPass(new nl),this.grade.uniforms.uAspect.value=t/Math.max(1,n),this.grade.uniforms.uRes.value.set(t,n),this.volPass.uniforms.uAspect.value=t/Math.max(1,n),i.addPass(this.grade);try{let a=this.smaaPass=new sl(t,n);i.addPass(a)}catch(a){console.warn("SMAA unavailable",a),this.smaaPass=null}this._applyQuality()}_applyQuality(){let e=this.quality,t=this.reflection;if(this.bloomPass&&(this.bloomPass.threshold=e===2?.86:1,this.bloomPass.strength=(e===2?.48:e===1?.34:0)*(this.bloomBase??1),this.bloomPass.radius=e===2?.84:.62,this.bloomPass.enabled=e>=1,this.bloomPass.visible=e>=1),this.smaaPass&&(this.smaaPass.enabled=e>=1),this.grade&&(this.grade.enabled=e>=1,this.grade.uniforms.uGrain.value=e===2?.026:.02,this.grade.uniforms.uAberration.value=e===2?.85:.38,this.grade.uniforms.uStreak.value=e===2?1.35:.7),this.volPass&&(this.volPass.enabled=e>=1,this.volPass.uniforms.uMist.value=(this._mist??.6)*(e===2?1.35:1)),this.renderer.shadowMap.enabled=!0,this.sun){this.sun.castShadow=!0;let n=e===2?2048:e===1?1024:512;this._shadowSize!==n&&(this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this._shadowSize=n),this.sun.shadow.mapSize.set(n,n)}ft.uReflBoost.value=e===2?1:0,t&&(t.scale=e===2?1:e===1?.4:.3,t.every=e===2?1:e===1?2:4,this.width>2&&this._sizeReflection())}setQuality(e){this.quality=Math.max(0,Math.min(2,e)),this._applyQuality()}setMode(e){if(!e)return;this.mode=e;let t=this.sky.material.uniforms;t.uTop.value.set(e.sky.top),t.uMid.value.set(e.sky.mid),t.uHorizon.value.set(e.sky.horizon),t.uClear.value=e.sky.clear,t.uGlow.value=e.sky.glow,t.uGlowTint.value.setRGB(e.sky.glowTint[0],e.sky.glowTint[1],e.sky.glowTint[2]),t.uSunDir.value.set(e.sky.sunDir[0],e.sky.sunDir[1],e.sky.sunDir[2]).normalize(),this.scene.fog.color.set(e.fog),this.scene.fog.density=e.fogDensity,this.renderer.toneMappingExposure=e.exposure,this.hemi.color.set(e.hemi.sky),this.hemi.groundColor.set(e.hemi.ground),this.hemi.intensity=e.hemi.intensity,this.sun.color.set(e.sun.color),this.sun.intensity=e.sun.intensity,this.sunOffset.set(e.sun.offset[0],e.sun.offset[1],e.sun.offset[2]),this.rim.color.set(e.rim.color),this.rim.intensity=e.rim.intensity,this.rim.position.set(-e.sun.offset[0]*.9,12,-24);let n=this.grade.uniforms;n.uSat.value=e.grade.sat,n.uShadowTint.value.set(e.grade.shadow[0],e.grade.shadow[1],e.grade.shadow[2]),n.uHighTint.value.set(e.grade.high[0],e.grade.high[1],e.grade.high[2]);let i=e.grade.lift||[.004,.008,.01];n.uLift.value.set(i[0],i[1],i[2]),n.uContrast.value=e.grade.contrast??1.045,n.uVig.value=e.grade.vig??.76,this.bloomBase=e.bloom??1,this._mist=e.mistScale!=null?e.mistScale:.6,this._sunDirW.set(e.sky.sunDir[0],e.sky.sunDir[1],e.sky.sunDir[2]).normalize(),this._applyQuality()}_sizeReflection(){let e=this.reflection;if(!e)return;let t=this.renderer.getDrawingBufferSize(new me),n=Math.max(96,Math.round(t.x*e.scale)),i=Math.max(64,Math.round(t.y*e.scale));e.rt&&e.w===n&&e.h===i||(e.rt&&e.rt.dispose(),e.rt=new en(n,i,{type:Xt,format:Cn,minFilter:Tt,magFilter:Tt,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),e.rt.texture.name="planarReflection",e.w=n,e.h=i,ft.uReflMap.value=e.rt.texture)}_renderReflection(){let e=this.reflection,t=this.camera,n=e.cam,i=this.renderer;if(e.rt||this._sizeReflection(),!e.rt)return;t.updateMatrixWorld(),oa.set(e.ox,e.planeY,e.oz),t.getWorldPosition(uu),fu.extractRotation(t.matrixWorld),em.subVectors(oa,uu).reflect(rl).negate().add(oa),Qp.set(0,0,-1).applyMatrix4(fu).add(uu),$p.subVectors(oa,Qp).reflect(rl).negate().add(oa),n.position.copy(em),n.up.set(0,1,0).applyMatrix4(fu).reflect(rl),n.lookAt($p),n.near=t.near,n.far=e.far,n.updateMatrixWorld(),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.projectionMatrix.copy(t.projectionMatrix),lo.setFromNormalAndCoplanarPoint(rl,oa).applyMatrix4(n.matrixWorldInverse),ji.set(lo.normal.x,lo.normal.y,lo.normal.z,lo.constant);let r=n.projectionMatrix.elements;ho.x=(Math.sign(ji.x)+r[8])/r[0],ho.y=(Math.sign(ji.y)+r[9])/r[5],ho.z=-1,ho.w=(1+r[10])/r[14],ji.multiplyScalar(2/ji.dot(ho)),r[2]=ji.x,r[6]=ji.y,r[10]=ji.z+1-.003,r[14]=ji.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let a=[];for(let l of e.hide)l&&l.visible&&(l.visible=!1,a.push(l));e.onHide&&e.onHide(!0);let o=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1;let c=performance.now();i.setRenderTarget(e.rt),i.render(this.scene,n),i.setRenderTarget(null),i.shadowMap.autoUpdate=o,e.onHide&&e.onHide(!1);for(let l of a)l.visible=!0;e.lastMs=performance.now()-c,e.updates++,e.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),e.matrix.multiply(n.projectionMatrix),e.matrix.multiply(n.matrixWorldInverse),ft.uReflMatrix.value.copy(e.matrix),ft.uReflOrigin.value.set(e.ox,e.planeY,e.oz),ft.uReflParams.value.set(e.strength,1/e.w,1/e.h,e.planeY)}initProbe(){let e=this.probe;if(e.ready)return e.texture;let t=this.renderer,n=e.size;e.cubeRT=new Za(n,{type:Xt,format:Cn,generateMipmaps:!1,minFilter:Tt,magFilter:Tt}),e.cubeRT.texture.name="probeCube",e.cam=new ja(.35,320,e.cubeRT),e.pmrem=new Vi(t);let i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(e.cubeRT,r),t.clear(!0,!0,!0);return t.setRenderTarget(i),e.rt=e.pmrem.fromCubemap(e.cubeRT.texture),e.texture=e.rt.texture,e.texture.name="probePMREM",e.ready=!0,e.texture}updateProbe(e,t,n,i){let r=this.probe,a=this.renderer;if(!r.ready)return!1;let o=performance.now();r.cam.position.set(t,n,i),r.cam.updateMatrixWorld(!0);let c=[];for(let d of r.hide)d&&d.visible&&(d.visible=!1,c.push(d));r.onHide&&r.onHide(!0);let l=a.shadowMap.autoUpdate;a.shadowMap.autoUpdate=!1;let h=this.sky.position.x,u=this.sky.position.z;this.sky.position.set(t,0,i),r.cam.update(a,e),this.sky.position.set(h,0,u),a.shadowMap.autoUpdate=l,r.onHide&&r.onHide(!1);for(let d of c)d.visible=!0;return r.rt=r.pmrem.fromCubemap(r.cubeRT.texture,r.rt),r.texture=r.rt.texture,r.lastX=t,r.lastY=n,r.lastZ=i,r.updates++,r.lastMs=performance.now()-o,!0}resize(e,t){this.width=e,this.height=t,this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(e,t,!1),this.composer?(this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(e,t),this.grade.uniforms.uAspect.value=e/Math.max(1,t)):this._buildComposer(),this.volPass&&(this.volPass.uniforms.uAspect.value=e/Math.max(1,t)),this._sizeReflection()}setPixelRatio(e){this.pixelRatio=e,this.resize(this.width,this.height)}updateShadow(e){let t=this.sun,n=this.sunOffset;t.target.position.set(e.x,e.y,e.z),t.position.set(e.x+n.x,e.y+n.y,e.z+n.z),t.target.updateMatrixWorld()}render(e){this.composer||this._buildComposer();let t=performance.now()*.001;if(this.sky.material.uniforms.uTime.value=t,this.sky.position.set(this.camera.position.x,0,this.camera.position.z),this.volPass){this.volPass.uniforms.uTime.value=t;let i=this.camera;i.updateMatrixWorld(),ca.copy(this._sunDirW).transformDirection(i.matrixWorldInverse);let r=this.volPass.uniforms;if(ca.z<-.05){let a=1/Math.max(.35,-ca.z);r.uSun.value.set(ca.x*a*.5+.5,ca.y*a*.5+.5);let o=Math.min(1,Math.max(0,-ca.z*2.2));r.uStrength.value=.34*o*(.35+.65*(this._mist??.6))}else r.uStrength.value=0}this.renderer.info.reset(),this.composer.render(e);let n=this.reflection;if(n&&n.enabled&&n.rt){let i=this.renderer.info.render,r=i.calls,a=i.triangles,o=i.points,c=i.lines;(n.every<=1||n.frame%n.every===0)&&this._renderReflection(),n.frame++,i.calls=r,i.triangles=a,i.points=o,i.lines=c}}};function nm(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new He,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=tm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let g=tm(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function tm(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let l=0;l<s.length;++l)a.set(s[l].array,o),o+=s[l].array.length;let c=new Ie(a,t,n);return i!==void 0&&(c.gpuType=i),c}function du(s,e){if(e===vp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===so||e===Kc){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===so)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Cs=class extends _i{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _u(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Du(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Es.extractUrlBase(e);a=Es.resolveURL(l,this.path)}else a=Es.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ea(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===om){try{a[ht.KHR_BINARY_GLTF]=new Uu(e)}catch(u){i&&i(u);return}r=JSON.parse(a[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ku(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ht.KHR_MATERIALS_UNLIT:a[u]=new vu;break;case ht.KHR_DRACO_MESH_COMPRESSION:a[u]=new Nu(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:a[u]=new Fu;break;case ht.KHR_MESH_QUANTIZATION:a[u]=new Bu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function JM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xu=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new pe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],jt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Jn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ia(h),l.distance=u;break;case"spot":l=new Ss(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Rs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},vu=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let i=[];e.color=new pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],jt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,mt))}return Promise.all(i)}},yu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},_u=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(o,o)}return Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],jt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,mt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},wu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(o[0],o[1],o[2],jt),Promise.all(r)}},Eu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Tu=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(o[0],o[1],o[2],jt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,mt)),Promise.all(r)}},Au=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Ru=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Cu=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Pu=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Lu=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Iu=class{constructor(e){this.name=ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Du=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==$n.TRIANGLES&&l.mode!==$n.TRIANGLE_STRIP&&l.mode!==$n.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let x=new _e,m=new L,p=new Pn,y=new L(1,1,1),v=new Xi(g.geometry,g.material,d);for(let b=0;b<d;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),v.setMatrixAt(b,x.compose(m,p,y));for(let b in c)if(b==="_COLOR_0"){let R=c[b];v.instanceColor=new Zt(R.array,R.itemSize,R.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);Bt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},om="glTF",uo=12,im={JSON:1313821514,BIN:5130562},Uu=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,uo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==om)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-uo,r=new DataView(e,uo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===im.JSON){let l=new Uint8Array(e,uo+a,o);this.content=n.decode(l)}else if(c===im.BIN){let l=uo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=zu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=zu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=la[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(f)},o,l,jt,d)})})}},Fu=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Bu=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},ll=class extends Ms{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,x=g-l,m=-2*f+3*d,p=f-d,y=1-m,v=p-d+u;for(let b=0;b!==o;b++){let R=a[x+b+o],w=a[x+b+c]*h,E=a[g+b+o],S=a[g+b]*h;r[b]=y*R+v*w+m*E+p*S}return r}},QM=new Pn,Ou=class extends ll{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return QM.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},la={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sm={9728:Vt,9729:Tt,9984:mc,9985:iu,9986:ka,9987:Gi},rm={33071:gn,33648:Ya,10497:Nn},pu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$M={CUBICSPLINE:void 0,LINEAR:Ys,STEP:Yr},mu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function e1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vi})),s.DefaultMaterial}function Qs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Rs(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function t1(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function n1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function i1(s){let e,t=s.extensions&&s.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gu(t.attributes):e=s.indices+":"+gu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+gu(s.targets[n]);return e}function gu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Hu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function s1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var r1=new _e,ku=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new JM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new Mi(this.options.manager):this.textureLoader=new Wc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ea(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Qs(r,o,i),Rs(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Es.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=pu[i.type],o=la[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Ie(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=pu[i.type],l=la[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(y);v||(x=new l(o,p*f,i.count*f/h),v=new Jr(x,f/h),t.cache.add(y,v)),m=new js(v,c,d%f/h,g)}else o===null?x=new l(i.count*c):x=new l(o,d,i.count*c),m=new Ie(x,c,g);if(i.sparse!==void 0){let p=pu.SCALAR,y=la[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,R=new y(a[1],v,i.sparse.count*p),w=new l(a[2],b,i.sparse.count*c);o!==null&&(m=new Ie(m.array.slice(),m.itemSize,m.normalized));for(let E=0,S=R.length;E<S;E++){let _=R[E];if(m.setX(_,w[E*c]),c>=2&&m.setY(_,w[E*c+1]),c>=3&&m.setZ(_,w[E*c+2]),c>=4&&m.setW(_,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=sm[d.magFilter]||Tt,h.minFilter=sm[d.minFilter]||Gi,h.wrapS=rm[d.wrapS]||Nn,h.wrapT=rm[d.wrapT]||Nn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new $t(x);m.needsUpdate=!0,d(m)}),t.load(Es.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),u.userData.mimeType=a.mimeType||s1(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Zs,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new eo,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return rt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ht.KHR_MATERIALS_UNLIT]){let u=i[ht.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new pe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],jt),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,mt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ct);let h=r.alphaMode||mu.OPAQUE;if(h===mu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===mu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ot&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ot&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ot){let u=r.emissiveFactor;o.emissive=new pe().setRGB(u[0],u[1],u[2],jt)}return r.emissiveTexture!==void 0&&a!==Ot&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,mt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Rs(u,r),t.associations.set(u,{materials:e}),r.extensions&&Qs(i,u,r),u})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return am(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=i1(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=am(new He,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?e1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],m=a[f],p,y=l[f];if(m.mode===$n.TRIANGLES||m.mode===$n.TRIANGLE_STRIP||m.mode===$n.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Lc(x,y):new Ae(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===$n.TRIANGLE_STRIP?p.geometry=du(p.geometry,Kc):m.mode===$n.TRIANGLE_FAN&&(p.geometry=du(p.geometry,so));else if(m.mode===$n.LINES)p=new Uc(x,y);else if(m.mode===$n.LINE_STRIP)p=new Qr(x,y);else if(m.mode===$n.LINE_LOOP)p=new Nc(x,y);else if(m.mode===$n.POINTS)p=new $r(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&n1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Rs(p,r),m.extensions&&Qs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Qs(i,u[0],r),u[0];let d=new At;r.extensions&&Qs(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(bp.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new vs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Rs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new _e;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Dc(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,v=d.length;y<v;y++){let b=d[y],R=f[y],w=g[y],E=x[y],S=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let _=n._createAnimationTracks(b,R,w,E,S);if(_)for(let M=0;M<_.length;M++)p.push(_[M])}return new Gc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,r1)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new $a:l.length>1?h=new At:l.length===1?h=l[0]:h=new Bt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Rs(h,r),r.extensions&&Qs(n,h,r),r.matrix!==void 0){let u=new _e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new At;n.name&&(r.name=i.createUniqueName(n.name)),Rs(r,n),n.extensions&&Qs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Ln||d instanceof $t)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];As[r.path]===As.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(As[r.path]){case As.weights:l=Yi;break;case As.rotation:l=yi;break;case As.position:case As.scale:l=Ki;break;default:n.itemSize===1?l=Yi:l=Ki;break}let h=i.interpolation!==void 0?$M[i.interpolation]:Ys,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+As[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Hu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof yi?Ou:ll;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function a1(s,e,t){let n=e.attributes,i=new jn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){let h=Hu(la[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Hu(la[d.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new kt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function am(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=zu[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return dt.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Rs(s,e),a1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?t1(s,e.targets,t):s})}function o1(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Vu=Math.PI/180,fo=(s,e,t)=>s<e?e:s>t?t:s,c1=(s,e,t)=>{let n=fo((t-s)/(e-s),0,1);return n*n*(3-2*n)},l1={ds:.5,leadIn:46,startGrade:.1,minGrade:.08,maxGrade:.14,firstLeg:132,maxHeading:1.38,sweepRMin:34,sweepRMax:82,sweepAMin:.28,sweepAMax:.92,bendRMin:15,bendRMax:36,bendAMin:.1,bendAMax:.5,sRMin:18,sRMax:42,sAMin:.22,sAMax:.58,hairpinRMin:9.6,hairpinRMax:14.2,legDeltaMin:24*Vu,legDeltaMax:32*Vu,approachRMin:28,approachRMax:34,cutSlope:.68,fillSlope:.76,slope:.15,tilt:.018},Gu={lead:0,approach:1,leg:2,hairpin:3,sweeper:4,bend:5,s:6},hl=30,h1=2,po=5.2,cm=.18;var Si={lo:0,hi:0},u1={},lm=po+24.4,f1=lm*lm,ul=class{constructor(e=19860708,t={}){this.seed=e>>>0,this.opt=Object.assign({},l1,t),this.ds=this.opt.ds,this.rng=o1(this.seed),this._nx=this.rng()*200-100,this._nz=this.rng()*200-100,this.x=[0],this.z=[0],this.y=[0],this.h=[0],this.k=[0],this.g=[this.opt.startGrade],this.kind=[Gu.lead],this.vscore=[0],this.vside=[1],this._vs=1,this._h=0,this._x=0,this._z=0,this._y=0,this._s=0,this._k=0,this._count=0,this._plan=[],this._planH=0,this._deltaCur=28*Vu,this._planned=!1,this._sinceHairpin=0,this._afterHairpin=!1,this._needStraight=!1,this._firstTurn=!0,this._planLog=[],this._target=this.opt.startGrade,this._segFrom=this.opt.startGrade,this._easeT=0,this._easeLen=1,this._segLeft=0,this._curKind=0,this._grid=new Map,this._parts=new Map,this._gridAdd(0),this._planInitial(),this._beginNext(),this.ensure(260)}get length(){return this._s}_pushPiece(e,t,n,i,r){let a=this.opt,o,c;Math.abs(t)<1e-9?(o=Math.sin(i),c=Math.cos(i)):(o=(Math.cos(i)-Math.cos(r))/(t*n),c=(Math.sin(r)-Math.sin(i))/(t*n));let l=fo(a.slope*c-a.tilt*o,.03,.22),h;e==="lead"?h=-.022:e==="approach"?h=-.012:e==="hairpin"?h=(this.rng()-.55)*.03:e==="sweeper"?h=(this.rng()-.5)*.022+.006:e==="bend"||e==="s"?h=(this.rng()-.5)*.028+.007:h=(this.rng()-.5)*.034+.004;let u=fo(l+h,a.minGrade,a.maxGrade),d=this._plannedS||0;this._plan.push({kind:Gu[e],k:t,len:n,grade:u}),this._plannedS=d+n,this._planLog.push({kind:e,s0:d,s1:d+n,h0:i,h1:r,R:Math.abs(t)>1e-9?1/Math.abs(t):0}),this._planH=r}_planInitial(){let e=this.opt,t=this.rng;this._pushPiece("lead",0,e.leadIn,0,0),this._deltaCur=e.legDeltaMin+t()*(e.legDeltaMax-e.legDeltaMin);let n=Math.PI/2-this._deltaCur,i=e.approachRMin+t()*(e.approachRMax-e.approachRMin);this._pushPiece("approach",-1/i,n*i,0,-n),this._pushPiece("leg",0,e.firstLeg,-n,-n),this._planned=!0,this._sinceHairpin=0,this._needStraight=!1}_planNext(){let e=this.opt,t=this.rng,n=e.maxHeading,i=this._planH,r=Math.abs(i),a=n-i,o=n+i,c=i>1e-6?-1:i<-1e-6||t()<.5?1:-1;if(this._needStraight){let T;if(this._afterHairpin)T=26+t()*42,this._afterHairpin=!1;else{let C=t();T=C<.2?5+t()*14:C<.62?24+t()*36:64+t()*48}this._pushPiece("leg",0,T,i,i),this._sinceHairpin+=T}this._needStraight=!0;let l=Math.min(n,Math.PI-.85-r),h=r>=.62&&l>=.85&&(c>0?a:o)>=.62+.85,u=.26*fo(.26+this._sinceHairpin/62,.26,1.75),d=this._firstTurn?h:h&&this._sinceHairpin>165;this._firstTurn=!1;let f=()=>{let T=c,C=.85+t()*Math.min(.3,l-.85),P=r+C,B=e.hairpinRMin+t()*(e.hairpinRMax-e.hairpinRMin),z=i+T*P;this._pushPiece("hairpin",T/B,P*B,i,z),this._sinceHairpin=0,this._afterHairpin=!0};if(d){f();return}let g=h?u:0,x=.25,m=.23,p=.25;Math.max(a,o)<.62&&(x*=.5,m*=1.25,p*=.8);let y=g+x+m+p,v=t()*y;if(v<g){f();return}v-=g;let b=t()<.74?c:-c,R=T=>b>0&&a>=T?1:b<0&&o>=T?-1:-b>0&&a>=T?1:-b<0&&o>=T?-1:0;if(v<x){let T=R(.2);if(!T){this._planNextFallback(i);return}let C=T>0?a:o,P=Math.min(C-.04,e.sweepAMin+t()*(e.sweepAMax-e.sweepAMin));if(P<.16){this._planNextFallback(i);return}let B=fo(P*78+t()*14,e.sweepRMin,e.sweepRMax);this._pushPiece("sweeper",T/B,P*B,i,i+T*P),this._sinceHairpin+=P*B;return}if(v-=x,v<m){let T=R(.07);if(!T){this._planNextFallback(i);return}let C=T>0?a:o,P=t()<.34,B,z;if(P?(B=24+t()*20,z=.07+t()*.1):(B=e.bendRMin+t()*(e.bendRMax-e.bendRMin),z=e.bendAMin+Math.pow(t(),1.3)*(e.bendAMax-e.bendAMin)),z=Math.min(C-.03,z),z<.05){this._planNextFallback(i);return}this._pushPiece("bend",T/B,z*B,i,i+T*z),this._sinceHairpin+=z*B;return}let w=R(.2);if(!w){this._planNextFallback(i);return}let E=w>0?a:o,S=Math.min(E-.05,e.sAMin+t()*(e.sAMax-e.sAMin));if(S<.14){this._planNextFallback(i);return}let _=e.sRMin+t()*(e.sRMax-e.sRMin),M=i+w*S;this._pushPiece("s",w/_,S*_,i,M);let U=w>0?n+M:n-M,F=Math.min(U-.04,.24+t()*.36),N=e.sRMin+t()*(e.sRMax-e.sRMin);this._pushPiece("s",-w/N,F*N,M,M-w*F),this._sinceHairpin+=S*_+F*N,t()<.45&&this._pushPiece("leg",0,8+t()*20,M-w*F,M-w*F)}_planNextFallback(e){let t=this.rng,n=18+t()*26;this._pushPiece("leg",0,n,e,e),this._sinceHairpin+=n;let i=this.opt.maxHeading-e,r=this.opt.maxHeading+e,a=i>r?1:-1,o=Math.max(i,r),c=Math.min(o-.04,.3+t()*.34),l=22+t()*16;c>.06&&(this._pushPiece("bend",a/l,c*l,e,e+a*c),this._sinceHairpin+=c*l)}_beginNext(){this._plan.length||this._planNext();let e=this._plan.shift();this._k=e.k,this._segLeft=e.len,this._curKind=e.kind,this._segFrom=this._target,this._target=e.grade,this._easeT=0,this._easeLen=Math.min(14,e.len*.5),e.kind===Gu.lead&&(this.g[0]=this._segFrom)}ensure(e){for(;this._s<e;)this._segLeft<=1e-9&&this._beginNext(),this._advance()}_advance(){let t=this.ds,n=this._target;for(;t>1e-9;){this._segLeft<=1e-9&&this._beginNext();let l=Math.min(t,this._segLeft),h=this._k,u=this._h+h*l*.5;this._x+=Math.sin(u)*l,this._z+=Math.cos(u)*l;let d=this._target;if(this._easeT<this._easeLen){let f=Math.min(1,(this._easeT+l)/this._easeLen);d=this._segFrom+(this._target-this._segFrom)*(f*f*(3-2*f)),this._easeT+=l,f>=1&&(d=this._target)}this._y-=d*l,this._h+=h*l,this._s+=l,this._segLeft-=l,t-=l,n=d}this._count++,this.x.push(this._x),this.z.push(this._z),this.y.push(this._y),this.h.push(this._h),this.k.push(this._k),this.g.push(n),this.kind.push(this._curKind);let i=this._count,r=-Math.cos(this._h),a=Math.sin(this._h),o=this.naturalHeight(this._x+r*9,this._z+a*9)-this.naturalHeight(this._x-r*9,this._z-a*9),c=this.vscore[i-1]+.07*(o-this.vscore[i-1]);c>1.1?this._vs=-1:c<-1.1&&(this._vs=1),this.vscore.push(c),this.vside.push(this._vs),i%h1===0&&this._gridAdd(i)}valleySide(e){this.ensure(e+1);let t=Math.round(e/this.ds);return t<0?t=0:t>=this.vside.length&&(t=this.vside.length-1),this.vside[t]}_gridAdd(e){let t=this._cellKey(Math.floor(this.x[e]/hl),Math.floor(this.z[e]/hl)),n=this._grid.get(t);n||(n=[],this._grid.set(t,n)),n.push(e)}_cellKey(e,t){return(e+4096)*16384+(t+4096)}frameAt(e,t={}){let n=this.ds;if(e<0){let c=this.g[0],l=Math.sin(0),h=Math.cos(0);t.x=this.x[0]+l*e,t.z=this.z[0]+h*e,t.y=this.y[0]-c*e,t.h=0,t.k=0,t.grade=c}else{this.ensure(e+n*2);let o=e/n,c=Math.floor(o);c>=this.x.length-1&&(c=this.x.length-2);let l=(e-c*n)/n;t.x=this.x[c]+(this.x[c+1]-this.x[c])*l,t.z=this.z[c]+(this.z[c+1]-this.z[c])*l,t.y=this.y[c]+(this.y[c+1]-this.y[c])*l,t.h=this.h[c]+(this.h[c+1]-this.h[c])*l,t.k=this.k[c]+(this.k[c+1]-this.k[c])*l,t.grade=this.g[c]+(this.g[c+1]-this.g[c])*l}let i=Math.cos(t.h),r=Math.sin(t.h),a=1/Math.hypot(1,t.grade);return t.tx=r*a,t.ty=-t.grade*a,t.tz=i*a,t.rx=-i,t.rz=r,t.yaw=t.h,t}locate(e,t,n=0,i={}){let r=n,a=i.frame||(i.frame={});for(let o=0;o<4;o++){this.frameAt(r,a);let c=e-a.x,l=t-a.z,h=c*Math.sin(a.h)+l*Math.cos(a.h);if(Math.abs(h)<.02)break;if(r+=Math.max(-14,Math.min(14,h)),r<0){r=0;break}}return this.frameAt(r,a),i.s=r,i.d=(e-a.x)*a.rx+(t-a.z)*a.rz,i.x=a.x,i.z=a.z,i.y=a.y,i.h=a.h,i}_vn2(e,t){let n=Math.floor(e),i=Math.floor(t),r=e-n,a=t-i,o=r*r*(3-2*r),c=a*a*(3-2*a),l=(g,x)=>{let m=Math.imul(g,374761393)+Math.imul(x,668265263)+Math.imul(this.seed|1,1442695041);return m=Math.imul(m^m>>>13,1274126177),((m^m>>>16)>>>0)/4294967296},h=l(n,i),u=l(n+1,i),d=l(n,i+1),f=l(n+1,i+1);return h+(u-h)*o+(d-h)*c+(h-u-d+f)*o*c}naturalHeight(e,t){let n=this.opt,i=e+this._nx,r=t+this._nz,a=-n.slope*t+n.tilt*e;return a+=(this._vn2(i*.011+11.3,r*.011+4.7)-.5)*13,a+=(this._vn2(i*.031+3.3,r*.031+8.1)-.5)*4.2,a+=(this._vn2(i*.09+1.7,r*.09+2.2)-.5)*.85,a}_locateAt(e,t,n,i){let r=this.h[e],a=Math.sin(r),o=Math.cos(r),c=t-this.x[e],l=n-this.z[e],h=c*a+l*o;return i.s=e*this.ds,i.x=this.x[e],i.z=this.z[e],i.y=this.y[e]-this.g[e]*h,i.h=r,i.k=this.k[e],i.d=c*-o+l*a,i.dist=Math.sqrt(c*c+l*l),i}_boundsAt(e,t,n,i,r,a,o){let c=t-this.x[e],l=n-this.z[e],h=Math.sqrt(c*c+l*l),u=this.y[e]-this.g[e]*(c*r+l*a)-cm;if(h<=po){o.lo=u,o.hi=u;return}let d=h-po,f=this.opt,g=f.cutSlope*(d-1.15+(d<6?1.15*Math.exp(-d/1.15):0)),x=f.fillSlope*(d-1.25+(d<6?1.25*Math.exp(-d/1.25):0)),m=u+g,p=u-x,y=m<i?m:i,v=p>i?p:i,b=c1(12.4,24.4,d);o.hi=y+(i-y)*b,o.lo=v+(i-v)*b}terrainAt(e,t,n={}){let i=this.naturalHeight(e,t);n.hn=i;let r=Math.floor(e/hl),a=Math.floor(t/hl),o=-1,c=1e18;for(let y=-1;y<=1;y++)for(let v=-1;v<=1;v++){let b=this._grid.get(this._cellKey(r+v,a+y));if(b)for(let R=0;R<b.length;R++){let w=b[R],E=this.x[w]-e,S=this.z[w]-t,_=E*E+S*S;_<c&&(c=_,o=w)}}if(o<0)return n.y=i,n.near=!1,n.s=-1,n.d=1e6,n.dist=1e6,n.roadY=i,n.dy=0,n.k=0,n.h=0,n.legs=0,n.seam=0,n;let l=this._locateAt(o,e,t,u1),h=Math.sin(this.h[o]),u=Math.cos(this.h[o]),d=l.y-cm,f=-1e9,g=1e9,x=0;for(let y=-1;y<=1;y++)for(let v=-1;v<=1;v++){let b=this._grid.get(this._cellKey(r+v,a+y));if(b)for(let R=0;R<b.length;R++){let w=b[R],E=this.x[w]-e,S=this.z[w]-t,_=E*E+S*S;if(_>f1)continue;Math.sqrt(_)<=po?(d>f&&(f=d),d<g&&(g=d)):(this._boundsAt(w,e,t,i,h,u,Si),Si.lo>f&&(f=Si.lo),Si.hi<g&&(g=Si.hi)),x++}}n.near=!0,n.s=l.s,n.d=l.d,n.dist=l.dist,n.roadY=l.y,n.dy=i-l.y,n.k=l.k,n.h=l.h;let m=g<i?g:f>i?f:i;this._boundsAt(o,e,t,i,h,u,Si);let p=l.dist<=po?d:Si.hi<i?Si.hi:Si.lo>i?Si.lo:i;return n.seam=Math.abs(m-p)>.05?1:0,n.legs=x,n.y=m,n}};var ei={pine:{id:"pine",idx:0,num:"01",name:"RAINY PINES",fog:8885914,fogDensity:.0058,exposure:.8,sky:{top:3359309,mid:6583421,horizon:10464686,clear:0,glow:1,glowTint:[.95,.88,.76],sunDir:[-.42,.52,.74]},hemi:{sky:13031648,ground:2897447,intensity:1.22},sun:{color:15134448,intensity:.58,offset:[-17,52,15]},rim:{color:9678268,intensity:.3},rain:1,wet:1,refl:1,petals:0,petalFloor:0,sakura:0,fuji:!1,mist:14673380,mistScale:1,floor:6453114,ridgeTint:[1,1,1],ridgeScale:1,terrainTint:[.64,.72,.62],bright:0,bloom:1,grade:{sat:1.1,shadow:[.9,.985,1.075],high:[1.045,1.012,.955],lift:[.004,.008,.01],contrast:1.045,vig:.76}},sakura:{id:"sakura",idx:1,num:"02",name:"CHERRY BLOSSOM",fog:12888504,fogDensity:.004,exposure:.88,sky:{top:4148594,mid:9408432,horizon:15781842,clear:.22,glow:.82,glowTint:[1,.86,.8],sunDir:[-.3,.46,.83]},hemi:{sky:15391720,ground:3947052,intensity:1.36},sun:{color:16770272,intensity:.92,offset:[-20,48,18]},rim:{color:13216710,intensity:.34},rain:.3,wet:.86,refl:.92,petals:1,petalFloor:1,sakura:1,fuji:!1,mist:15785956,mistScale:.72,floor:9142153,ridgeTint:[1.06,.94,1.02],ridgeScale:.94,terrainTint:[.93,1.03,.9],bright:.16,bloom:1.3,grade:{sat:1.14,shadow:[.95,.965,1.055],high:[1.06,1,.965],lift:[.008,.007,.01],contrast:1.05,vig:.72}},fuji:{id:"fuji",idx:2,num:"03",name:"FUJI VISTA",fog:10336719,fogDensity:.0029,exposure:.9,sky:{top:1728446,mid:5609693,horizon:13821684,clear:1,glow:.72,glowTint:[1,.95,.84],sunDir:[.34,.52,.78]},hemi:{sky:14084351,ground:4016694,intensity:1.34},sun:{color:16773596,intensity:1.04,offset:[22,58,14]},rim:{color:10471167,intensity:.26},rain:0,wet:.62,refl:.74,petals:.24,petalFloor:.3,sakura:0,fuji:!0,mist:15397624,mistScale:.42,floor:10468048,ridgeTint:[2.15,2.42,2.85],ridgeScale:.78,terrainTint:[1.04,1.03,.94],bright:.42,bloom:.9,grade:{sat:1.12,shadow:[.94,.985,1.07],high:[1.03,1.015,.97],lift:[.006,.01,.014],contrast:1.035,vig:.66}}},ha=["pine","sakura","fuji"];function Wu(s,e=!0){let t=s.geometry,n=t.attributes.position,i=t.attributes.normal,r=t.attributes.uv;if(!n)return null;let a;e&&e.isMatrix4?a=e:e?(s.updateWorldMatrix(!0,!1),a=s.matrixWorld):a=new _e;let o=e===!0||e&&e.isMatrix4,c=new Float32Array(n.count*3),l=new Float32Array(n.count*3),h=new L,u=new Je().getNormalMatrix(a);for(let f=0;f<n.count;f++)h.fromBufferAttribute(n,f),o&&h.applyMatrix4(a),c[f*3]=h.x,c[f*3+1]=h.y,c[f*3+2]=h.z,i?(h.fromBufferAttribute(i,f),o&&h.applyMatrix3(u),h.normalize(),l[f*3]=h.x,l[f*3+1]=h.y,l[f*3+2]=h.z):l[f*3+1]=1;let d=new He;if(d.setAttribute("position",new Ie(c,3)),d.setAttribute("normal",new Ie(l,3)),r){let f=new Float32Array(n.count*2);for(let g=0;g<n.count;g++)f[g*2]=r.getX(g),f[g*2+1]=r.getY(g);d.setAttribute("uv",new Ie(f,2))}if(t.index){let f=t.index.array;d.setIndex(new Ie(f.slice(),1))}else{let f=n.count>65535?new Uint32Array(n.count):new Uint16Array(n.count);for(let g=0;g<n.count;g++)f[g]=g;d.setIndex(new Ie(f,1))}return d.index.array.length>65535&&!(d.index.array instanceof Uint32Array)&&d.setIndex(new Ie(new Uint32Array(d.index.array),1)),d}function d1(s){if(s.index)return s;let e=s.attributes.position.count,t=e>65535?new Uint32Array(e):new Uint16Array(e);for(let n=0;n<e;n++)t[n]=n;return s.setIndex(new Ie(t,1)),s}function $s(s){if(!s.length)return null;let e=s.map(n=>d1(n));for(let n of e){let i=n.index.array;i instanceof Uint32Array||n.setIndex(new Ie(new Uint32Array(i),1))}let t=nm(e,!1);return t&&t.index&&!(t.index.array instanceof Uint32Array)&&t.attributes.position.count>65535&&t.setIndex(new Ie(new Uint32Array(t.index.array),1)),t}function Xu(s){s.computeBoundingBox();let e=s.boundingBox,t=new L;e.getSize(t);let n=new L;e.getCenter(n);let i=1/Math.max(t.x,t.y,t.z,1e-6),r=new _e().makeScale(i,i,i).multiply(new _e().makeTranslation(-n.x,-e.min.y,-n.z));return s.applyMatrix4(r),{sx:t.x*i,sy:t.y*i,sz:t.z*i}}function qu(s,{dropNames:e=null}={}){s.updateMatrixWorld(!0);let t=new Map,n=[];s.traverse(r=>{if(!r.isMesh||e&&e(r))return;let a=Wu(r,!0);if(!a)return;n.push({name:r.name,geo:a,mat:r.material});let o=r.material.uuid;t.has(o)||t.set(o,{mat:r.material,list:[]}),t.get(o).list.push(a)});let i=[];for(let{mat:r,list:a}of t.values()){let o=a.length===1?a[0]:$s(a);o&&i.push({geo:o,mat:r})}return{merged:i,meshes:n}}function pn(s){let e=(s|0)>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Zi(s,e){let t=Math.imul(s|0,374761393)^Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}function hi(s,e,t){let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)}function Xn(s,e,t){return s+(e-s)*t}function Pe(s,e,t){return Math.min(t,Math.max(e,s))}var dl={u0:.298,u1:.648,vBot:.192,vTop:.603},Yu={u0:.612,u1:.966,vBot:.192,vTop:.603},hm={u0:.528,u1:.594,vBot:.754,vTop:.918};function mo(s,e,t,n,i,r,a,o,c,l){let h=s.length/3,u=new L;for(let d=0;d<4;d++)u.copy(r[d]).applyMatrix4(a),s.push(u.x,u.y,u.z),e.push(o.x,o.y,o.z),n.push(l);t.push(c.u0,c.vBot,c.u1,c.vBot,c.u1,c.vTop,c.u0,c.vTop),i.push(h,h+1,h+2,h,h+2,h+3)}function um(s=7){let e=pn(s),t=[],n=[],i=[],r=[],a=[],o=[],c=[],l=[],h=[],u=new _e,d=new _e,f=new _e,g=new _e,x=new _e,m=[new L,new L,new L,new L],p=new L;function y(M,U,F,N,T,C,P){let B=F*1.22;m[0].set(0,-B*.5,0),m[1].set(0,B*.5,0),m[2].set(F,B*.5,0),m[3].set(F,-B*.5,0),u.makeTranslation(0,M,0),d.makeRotationY(U),f.makeRotationZ(-N),g.makeRotationX(T),x.copy(u).multiply(d).multiply(f).multiply(g),p.set(.16,.86,.28).applyMatrix4(g),p.applyMatrix4(f),p.applyMatrix4(d).normalize(),mo(t,n,i,r,a,m,x,p,C,P)}let v=11;for(let M=0;M<v;M++){let U=M/(v-1),F=.06+.92*Math.pow(U,.97),N=.2*Math.pow(1-U*.93,.82)*(.88+.12*(1-U)),T=M<2?7:M<6?6:M<9?5:4,C=M*1.17+e()*.7;for(let P=0;P<T;P++){let B=C+P/T*Math.PI*2+(e()-.5)*.36,z=N*(.94+.32*e()),O=.1+.18*e()+.25*U+(M===0?.1:0),W=.68+.36*e(),Y=e()<.5?dl:Yu,X=.52+.42*Math.min(1,U*1.55)+(e()-.5)*.16;y(F+(e()-.5)*.022,B,z,O,W,Y,X),y(F+(e()-.5)*.022,B+.11,z*(.86+.18*e()),O+.09,-W,Y,X*.9)}}for(let M=0;M<2;M++){let U=M*Math.PI*.5+.3;m[0].set(0,0,-.06),m[1].set(0,0,.06),m[2].set(.005,.26,.052),m[3].set(.005,.26,-.052),u.makeTranslation(0,.755,0),d.makeRotationY(U),x.copy(u).multiply(d),p.set(0,.72,.69).applyMatrix4(d).normalize(),mo(t,n,i,r,a,m,x,p,hm,1.05)}let b=7,R=6,w=[.046,.032,.023,.016,.011,.006,.0035],E=[0,.14,.34,.55,.74,.9,1];for(let M=0;M<=R;M++){let U=E[M],F=w[M],N=Math.sin(U*2.1)*.008,T=Math.cos(U*1.7)*.006;for(let C=0;C<=b;C++){let P=C/b*Math.PI*2,B=Math.cos(P),z=Math.sin(P);o.push(B*F+N,U,z*F+T),c.push(B,.15,z),l.push(C/b*2,U*3.2)}}for(let M=0;M<R;M++)for(let U=0;U<b;U++){let F=M*(b+1)+U,N=F+b+1;h.push(F,N,F+1,F+1,N,N+1)}let S=new He;S.setAttribute("position",new Me(t,3)),S.setAttribute("normal",new Me(n,3)),S.setAttribute("uv",new Me(i,2)),S.setAttribute("aShade",new Me(r,1)),S.setIndex(a),S.computeBoundingSphere();let _=new He;return _.setAttribute("position",new Me(o,3)),_.setAttribute("normal",new Me(c,3)),_.setAttribute("uv",new Me(l,2)),_.setIndex(h),_.normalizeNormals(),_.computeBoundingSphere(),{foliage:S,trunk:_}}function fm(s=9){let e=pn(s),t=[],n=[],i=[],r=[],a=[],o=new _e,c=new _e,l=new _e,h=new _e,u=new _e,d=[new L,new L,new L,new L],f=new L;function g(p,y,v,b,R,w,E){let S=v*1.42;d[0].set(0,-S*.5,0),d[1].set(0,S*.5,0),d[2].set(v,S*.5,0),d[3].set(v,-S*.5,0),o.makeTranslation(0,p,0),c.makeRotationY(y),l.makeRotationZ(-b),h.makeRotationX(R),u.copy(o).multiply(c).multiply(l).multiply(h),f.set(.16,.86,.28).applyMatrix4(h),f.applyMatrix4(l),f.applyMatrix4(c).normalize(),mo(t,n,i,r,a,d,u,f,w,E)}let x=7;for(let p=0;p<x;p++){let y=p/(x-1),v=.065+.905*Math.pow(y,.97),b=.232*Math.pow(1-y*.93,.82)*(.9+.12*(1-y)),R=p<3?4:3,w=p*1.37+e()*.7;for(let E=0;E<R;E++){let S=w+E/R*Math.PI*2+(e()-.5)*.4,_=b*(.98+.3*e()),M=.1+.16*e()+.25*y+(p===0?.1:0),U=.66+.34*e(),F=e()<.5?dl:Yu,N=.5+.44*Math.min(1,y*1.55)+(e()-.5)*.16;g(v+(e()-.5)*.02,S,_,M,U,F,N)}}for(let p=0;p<2;p++){let y=p*Math.PI*.5+.3;d[0].set(0,0,-.07),d[1].set(0,0,.07),d[2].set(.005,.27,.06),d[3].set(.005,.27,-.06),o.makeTranslation(0,.755,0),c.makeRotationY(y),u.copy(o).multiply(c),f.set(0,.72,.69).applyMatrix4(c).normalize(),mo(t,n,i,r,a,d,u,f,hm,1.05)}let m=new He;return m.setAttribute("position",new Me(t,3)),m.setAttribute("normal",new Me(n,3)),m.setAttribute("uv",new Me(i,2)),m.setAttribute("aShade",new Me(r,1)),m.setIndex(a),m.computeBoundingSphere(),{foliage:m}}function dm(s=11){let e=pn(s),t=[],n=[],i=[],r=[],a=[],o=6,c=6;for(let h=0;h<c;h++){let u=h/(c-1),d=.06+.86*u,f=d+.235,g=.205*Math.pow(1-.9*u,.92)*(.9+.16*(1-u)),x=g*.22,m=t.length/3,p=.42+.34*u,y=.68+.32*u;for(let b=0;b<=o;b++){let R=(h*.52+b/o)*Math.PI*2,w=Math.cos(R),E=Math.sin(R),S=g*(.86+.24*e()),_=.02+.04*e();t.push(w*S,d-_,E*S),n.push(w*.85,.5,E*.85),i.push(b/o*1.6+h*.37,.25+u*.55),r.push(p*.86,p*.98,p*.82),t.push(w*x,f-_*.3,E*x),n.push(w*.55,.85,E*.55),i.push(b/o*1.1+h*.37,.5+u*.5),r.push(y,y*1.04,y*.88)}for(let b=0;b<o;b++){let R=m+b*2,w=R+1,E=R+2,S=R+3;a.push(R,E,w,w,E,S)}let v=t.length/3;t.push(0,f+(h===c-1?.045:0),0),n.push(0,1,0),i.push(.5,.9+u*.3),r.push(y,y*1.04,y*.88);for(let b=0;b<o;b++)a.push(m+b*2+1,m+(b+1)*2+1,v)}let l=new He;return l.setAttribute("position",new Me(t,3)),l.setAttribute("normal",new Me(n,3)),l.setAttribute("uv",new Me(i,2)),l.setAttribute("color",new Me(r,3)),l.setIndex(a),l.normalizeNormals(),l.computeBoundingSphere(),l}var fl=[{vBot:.505,vTop:.995},{vBot:.005,vTop:.495}];function p1(s,e,t,n,i,r,a,o,c,l,h,u){let d=s.length/3,f=new L,g=[0,.5,1];for(let x=0;x<3;x++){let m=g[x],p=o*r*Math.sin(Math.PI*m*.85);for(let y=0;y<2;y++){let v=y===0?-a*.24:a*.76;f.set(m*r,v+p,0).applyMatrix4(c),s.push(f.x,f.y,f.z),e.push(l.x,l.y,l.z),n.push(u)}}t.push(0,h.vBot,0,h.vTop,.5,h.vBot,.5,h.vTop,1,h.vBot,1,h.vTop);for(let x=0;x<2;x++){let m=d+x*2,p=m+1,y=m+2,v=m+3;i.push(m,y,p,p,y,v)}}function pm(s,e,t,n,i,r,a,o,c){let l=new _e,h=new _e,u=new _e,d=new _e,f=new _e,g=new L,x=(p,y,v,b,R,w,E)=>{l.makeTranslation(0,p,0),h.makeRotationY(y),u.makeRotationZ(-b),d.makeRotationX(R),f.copy(l).multiply(h).multiply(u).multiply(d),g.set(.12,.8,.38).applyMatrix4(d),g.applyMatrix4(u),g.applyMatrix4(h).normalize();let S=v*(.86+.24*s());p1(e,t,n,i,r,v,S,.2+c*.18,f,g,w,E)};for(let p=0;p<a;p++){let y=p/(a-1),v=.4+.44*Math.pow(y,.92)+(s()-.5)*.035,b=o*(.34+.66*(1-y))*(.86+.22*(1-y)),R=p*2.39996+s()*.5,w=b*(.84+.34*s()),E=.02+.2*s()+.12*(y-.42),S=(s()<.5?-1:1)*(.42+.46*s()),_=p%3===0?fl[1]:fl[0],M=.52+.46*y+(s()-.5)*.16;x(v,R,w,E,S,_,M)}let m=Math.max(3,Math.round(a*.22));for(let p=0;p<m;p++){let y=p*2.1+.4+s()*.5,v=o*(.34+.16*s());x(.8+.09*s(),y,v,-.52-.2*s(),(s()-.5)*.5,p%2?fl[1]:fl[0],1.02+.12*s())}}function mm(s,e,t,n,i,r,a,o,c){let l=i.length-1;for(let h=0;h<=l;h++){let u=i[h],d=r[h],f=Math.sin(u*3.3)*o,g=Math.cos(u*2.4)*c;for(let x=0;x<=a;x++){let m=x/a*Math.PI*2,p=Math.cos(m),y=Math.sin(m),v=h===0?1+.22*Math.sin(m*5+.7):1;s.push(p*d*v+f,u,y*d*v+g),e.push(p,.12,y),t.push(x/a*2.2,u*3.8)}}for(let h=0;h<l;h++)for(let u=0;u<a;u++){let d=h*(a+1)+u,f=d+a+1;n.push(d,f,d+1,d+1,f,f+1)}}function gm(s=21){let e=pn(s),t=[],n=[],i=[],r=[],a=[],o=[],c=[],l=[],h=[];pm(e,t,n,i,r,a,20,.43,0),mm(o,c,l,h,[0,.09,.2,.31,.42,.52,.6],[.074,.06,.051,.044,.037,.031,.024],8,.032,.02);let u=new He;u.setAttribute("position",new Me(t,3)),u.setAttribute("normal",new Me(n,3)),u.setAttribute("uv",new Me(i,2)),u.setAttribute("aShade",new Me(r,1)),u.setIndex(a),u.computeBoundingSphere();let d=new He;return d.setAttribute("position",new Me(o,3)),d.setAttribute("normal",new Me(c,3)),d.setAttribute("uv",new Me(l,2)),d.setIndex(h),d.normalizeNormals(),d.computeBoundingSphere(),{foliage:u,trunk:d}}function xm(s=23){let e=pn(s),t=[],n=[],i=[],r=[],a=[],o=[],c=[],l=[],h=[];pm(e,t,n,i,r,a,11,.46,1),mm(o,c,l,h,[0,.2,.42,.56],[.07,.05,.038,.028],5,.03,.02);let u=new He;u.setAttribute("position",new Me(t,3)),u.setAttribute("normal",new Me(n,3)),u.setAttribute("uv",new Me(i,2)),u.setAttribute("aShade",new Me(r,1)),u.setIndex(a),u.computeBoundingSphere();let d=new He;return d.setAttribute("position",new Me(o,3)),d.setAttribute("normal",new Me(c,3)),d.setAttribute("uv",new Me(l,2)),d.setIndex(h),d.normalizeNormals(),d.computeBoundingSphere(),{foliage:u,trunk:d}}function vm(s=27){let e=pn(s),t=[],n=[],i=[],r=[],a=[],o=10,c=5;for(let h=0;h<c;h++){let u=h/(c-1),d=.43+.5*u,f=.5*Math.pow(1-.82*u,.62),g=d-.055,x=d+.085,m=t.length/3;for(let y=0;y<=o;y++){let v=(h*.57+y/o)*Math.PI*2,b=Math.cos(v),R=Math.sin(v),w=f*(.82+.3*e()),E=w*.72;t.push(b*w,g-.025*e(),R*w),n.push(b*.86,-.32,R*.86),i.push(y/o*1.4+h*.31,.2+u*.5);let S=.56+.34*u+(e()-.5)*.14;r.push(.62*S,.42*S,.5*S),t.push(b*E,x+.022*e(),R*E),n.push(b*.46,.88,R*.46),i.push(y/o*1+h*.31,.5+u*.5),r.push(.97*S,.82*S,.89*S)}for(let y=0;y<o;y++){let v=m+y*2,b=v+1,R=v+2,w=v+3;a.push(v,R,b,b,R,w)}let p=t.length/3;t.push(0,d+.135,0),n.push(0,1,0),i.push(.5,.8+u*.2),r.push(.92,.74,.82);for(let y=0;y<o;y++)a.push(m+y*2+1,m+(y+1)*2+1,p)}for(let h=0;h<=o;h++){let u=h/o*Math.PI*2,d=Math.cos(u),f=Math.sin(u);t.push(d*.3,.46,f*.3),n.push(d*.2,-1,f*.2),i.push(h/o,.1),r.push(.3,.17,.22)}{let h=t.length/3-(o+1),u=h;t.push(0,.415,0),n.push(0,-1,0),i.push(.5,.1),r.push(.26,.14,.19);for(let d=0;d<o;d++)a.push(u+o+1,h+d+1,h+d)}let l=new He;return l.setAttribute("position",new Me(t,3)),l.setAttribute("normal",new Me(n,3)),l.setAttribute("uv",new Me(i,2)),l.setAttribute("color",new Me(r,3)),l.setIndex(a),l.normalizeNormals(),l.computeBoundingSphere(),l}function ym(){let s=[],e=[],t=[],n=[],i=[],r=[new L,new L,new L,new L],a=new _e,o=new _e,c=new _e,l=new L(.1,.92,.35).normalize(),h=[[.2,.55,.95,.16,dl],[.2+Math.PI/2,.55,.9,.14,Yu],[-.7,.42,.78,.1,dl]];for(let[d,f,g,x,m]of h){r[0].set(-f,0,0),r[1].set(f,0,0),r[2].set(f*.9,g,.05),r[3].set(-f*.9,g,.05),c.makeTranslation(0,0,0),o.makeRotationY(d),a.copy(c).multiply(o);let p=new _e().makeRotationZ(x*(d>.5?-1:1));a.multiply(p),mo(s,e,t,n,i,r,a,l,m,.95)}let u=new He;return u.setAttribute("position",new Me(s,3)),u.setAttribute("normal",new Me(e,3)),u.setAttribute("uv",new Me(t,2)),u.setAttribute("aShade",new Me(n,1)),u.setIndex(i),u.computeBoundingSphere(),u}var fi=4.3,qt=4.5,nt=32,go=8*nt;var da=48,Ei=64,ui=2,ua=54,Fn=128,yn=8,fa=384,tr=(s,e)=>(s+4096)*16384+(e+4096),Rm=s=>Math.floor(s/16384)-4096,Cm=s=>s%16384-4096,m1=(s,e)=>-tr(s,e)-1,_m=s=>Rm(-(s+1)),Mm=s=>Cm(-(s+1)),bm=(s,e,t)=>{let n=0;for(let i=0;i<4;i++){let r=s*2+(i&1),a=e*2+(i>>1);t.has(tr(r,a))&&(n|=1<<i)}return n};function wm(s,e,t,n,i){let r=n<s?s-n:n>s+t?n-s-t:0,a=i<e?e-i:i>e+t?i-e-t:0;return r*r+a*a}function di(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r),c=Zi(t,n),l=Zi(t+1,n),h=Zi(t,n+1),u=Zi(t+1,n+1);return c+(l-c)*a+(h-c)*o+(c-l-h+u)*a*o}async function Pm(s){let e=new Cs(s),t=l=>new Promise((h,u)=>e.load(l,h,void 0,u)),n={rockSets:[],fern:null,grass:null},[i,r,a,o,c]=await Promise.all([t(aa+"rock_moss_set_01.glb"),t(aa+"rock_moss_set_02.glb"),t(aa+"rock_face_01.glb"),t(aa+"fern_02.glb"),t(aa+"grass_medium_01.glb")]);for(let[l,h]of[["set01",i],["set02",r],["face",a]]){let u=qu(h.scene),d=[],f=null;for(let g of u.meshes){f=g.mat;let x=g.geo;Xu(x),d.push(x)}f&&Jp(f),n.rockSets.push({kind:l,mat:f,variants:d})}for(let[l,h]of[["fern",o],["grass",c]]){let u=qu(h.scene),d=[],f=null;for(let g of u.meshes){f=g.mat;let x=g.geo;x.computeBoundingBox();let m=new L;x.boundingBox.getSize(m),!(Math.max(m.x,m.y,m.z)<.006)&&(Xu(x),d.push(x))}f&&(f.side=ct,f.envMapIntensity=.55,f.color.multiplyScalar(.8),f.map&&(f.map.anisotropy=8)),n[l]={mat:f,variants:d}}return n}function Ku(s,e,t,n,i,r,a=192){let o=[],c=[],l=[],h=new pe(n),u=new pe(i),d=[0,.36,.72,1];for(let p=0;p<=a;p++){let y=p%a,v=y/a*Math.PI*2,b=.52+.3*Math.sin(v*2+r*1.3)+.22*Math.sin(v*5+r*.71)+.34*(di(Math.cos(v)*2.6+r*3.1+10,Math.sin(v)*2.6+r*1.7+5)-.5)+.1*(di(v*9+r,r*2.3)-.5);b=Pe(b,.14,1.34);let R=(di(y*1.37+r*7,3.7)-.5)*.045+(di(y*3.9+r*2,8.3)-.5)*.055,w=e+t*b+R*s*.15,E=Math.sin(v)*s,S=Math.cos(v)*s;for(let _=0;_<d.length;_++){let M=d[_],U=_===0?-170:w*M;o.push(E,U,S);let F;_===0?F=h.clone().lerp(u,.12):_===1?F=h.clone().lerp(u,.52):_===2?F=u.clone():F=u.clone().lerp(h,.3);let N=.88+.22*di(y*2.3+r,M*9+1);F.multiplyScalar(N),c.push(F.r,F.g,F.b)}}let f=d.length;for(let p=0;p<a;p++)for(let y=0;y<f-1;y++){let v=p*f+y,b=v+1,R=v+f,w=R+1;l.push(v,b,R,b,w,R)}let g=new He;g.setAttribute("position",new Me(o,3)),g.setAttribute("color",new Me(c,3)),g.setIndex(l);let x=new Ot({vertexColors:!0,fog:!1,side:ct,depthWrite:!0}),m=new Ae(g,x);return m.frustumCulled=!1,m.renderOrder=-4,m}function g1(s){return new lt({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,side:ct,uniforms:{uMap:{value:s},uHaze:{value:new pe(13821684)}},vertexShader:`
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
    `})}var Sm=new li(1,1,1),x1=[0,1,2].map(s=>{let e=pn(9001+s*77),t=new Bc(1,0),n=t.attributes.position,i=new Map;for(let r=0;r<n.count;r++){let a=`${n.getX(r).toFixed(2)},${n.getY(r).toFixed(2)},${n.getZ(r).toFixed(2)}`,o=i.get(a);o||(o=[.78+e()*.42,.62+e()*.42,.78+e()*.42],i.set(a,o)),n.setXYZ(r,n.getX(r)*o[0],n.getY(r)*o[1],n.getZ(r)*o[2])}return t.computeVertexNormals(),t}),Em=new qi(.5,.5,1,7,1,!1),v1=new qi(.36,.5,1,6,1,!1),y1=new qi(.44,.5,1,7,1,!1),Tm=new qi(.5,.5,1,16,1,!1),er=34;function _1(s,e,t){let n=t*er+11+(Zi(e&65535,t*7+3)-.5)*5,i=s.frameAt(n,{}),r=-s.valleySide(n)||1,a=r*(6.35+Zi(e&65535,t*13+1)*.9),o=i.x+i.rx*a,c=i.z+i.rz*a,l=s.terrainAt(o,c,{});return l.near&&l.dist<6||Math.abs(l.y-i.y)>4.2?null:{s:n,x:o,z:c,y:l.y,f:i,side:r,h:8.1+Zi(e&65535,t*5+9)*1.2}}var M1=new L;function pl(s,e,t,n,i,r){let a=e.attributes.position,o=e.attributes.normal,c=new Je().getNormalMatrix(t),l=s.pos.length/3,h=new L;for(let u=0;u<a.count;u++)h.fromBufferAttribute(a,u).applyMatrix4(t),s.pos.push(h.x,h.y,h.z),h.fromBufferAttribute(o,u).applyMatrix3(c).normalize(),s.nor.push(h.x,h.y,h.z),s.col.push(n,i,r);if(e.index){let u=e.index.array;for(let d=0;d<u.length;d++)s.idx.push(l+u[d])}else for(let u=0;u<a.count;u++)s.idx.push(l+u)}var b1=[[0,.75],[.5,.75],[0,.5],[.5,.5],[0,.25],[.5,.25],[0,0],[.5,0]],Am={sakura:[0,1,1,2,3,4,5,5,4,5,5,6,7,0,1,5],fuji:[0,0,1,1,1,2,2,3,3,4,5,5,6,6,7,0],pine:[0,0,0,1,1,2,2,3,3,3,4,4,6,0,1,2]},w1=[.42,.62,.86,.5,.42,.45,.46,.58];function S1(s){let e=new He;return e.setAttribute("position",new Ie(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),e.setAttribute("normal",new Ie(new Float32Array([0,.94,.34,0,.94,.34,0,.94,.34,0,.94,.34]),3)),e.setAttribute("uv",new Ie(new Float32Array([0,0,1,0,1,1,0,1]),2)),e.setAttribute("aUvOff",new Zt(new Float32Array(s*2),2)),e.setIndex([0,1,2,0,2,3]),e}function E1(s,e){return s.y+.012-Math.abs(e)*.006+(1-Math.min(1,Math.abs(e)/fi))*.035}function Lm(s){let e=new Mi(s).load(wi+"fuji.webp");e.colorSpace=mt,e.wrapS=e.wrapT=gn,e.anisotropy=4;let t={roadMat:zp(s),terrainMat:Hp(s),gravelMat:kp(),metalMat:Gp(s),foliageMat:Vp(s),barkMat:Wp(s),farMat:jp(s),blossomMat:Xp(s),sakuraBarkMat:qp(s),farBlossomMat:Yp(),tuftMat:Kp(s),propsMat:Zp(),fujiTex:e,near:um(7),mid:fm(9),far:dm(11),shrub:ym(),sakuraNear:gm(21),sakuraMid:xm(23),sakuraFar:vm(27)};return t.metalDS=t.metalMat.clone(),t.metalDS.side=ct,t.metalDS.envMap=t.metalMat.envMap,t.reflMat=new rt({color:14278112,roughness:.35,metalness:.2,emissive:2237478}),t.near.foliage.userData.owned=!1,t.near.trunk.userData.owned=!1,t.mid.foliage.userData.owned=!1,t.far.userData.owned=!1,t.shrub.userData.owned=!1,t.sakuraNear.foliage.userData.owned=!1,t.sakuraNear.trunk.userData.owned=!1,t.sakuraMid.foliage.userData.owned=!1,t.sakuraMid.trunk.userData.owned=!1,t.sakuraFar.userData.owned=!1,t._baseGravel=t.gravelMat.color.clone(),t._baseFoliage=t.foliageMat.color.clone(),t._baseFar=t.farMat.color.clone(),t._baseBark=t.barkMat.color.clone(),t._baseBlossom=t.blossomMat.color.clone(),t}var ml=class{constructor(e,t,n){this.scene=e,this.kit=t,this.assets=n,this.mode="pine",this.group=new At,this.group.name="world",e.add(this.group),this.chunks=new Map,this.queue=[],this.roadMeshes=new Set,this._reflectionRoadVisibility=null,this.seed=0,this.road=null,this._rf={},this._rf2={},this._m=new _e,this._q=new Pn,this._v=new L,this._s=new L,this._e=new Ks,this._col=new pe,this.lodNearS=50,this.quality={treeChance:1,fernChance:1},this.buildCount=0,this.buildMs=0,this._tileMs=0,this._initTerrain(),this.ridges=new At,this.ridges.name="ridges",e.add(this.ridges);let i=Ku(520,44,58,7440010,2900291,3,224),r=Ku(820,88,98,8492439,4018773,7,192),a=Ku(1160,152,150,9676198,5663342,13,160);this.ridgeMats=[i.material,r.material,a.material],this.ridges.add(i,r,a);let o=new Ae(new Fc(1500,40),new Ot({color:6453114,fog:!1,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=-150,o.renderOrder=-5,this.ridges.add(o),this.floor=o,this.fuji=new Ae(new tn(1780,800),g1(t.fujiTex)),this.fuji.position.set(180,262,1230),this.fuji.frustumCulled=!1,this.fuji.renderOrder=-6,this.fuji.visible=!1,this.fuji.name="fujiVista",this.ridges.add(this.fuji),this._applyBackdrop("pine")}updateBackdrop(e){this.ridges&&this.ridges.position.set(e.position.x,e.position.y-12,e.position.z)}_applyBackdrop(e){let t=ei[e]||ei.pine,n=this.kit,i=t.ridgeTint||[1,1,1];for(let c of this.ridgeMats)c.color.setRGB(i[0],i[1],i[2]);this.ridges.scale.set(1,t.ridgeScale??1,1),this.floor.material.color.set(t.floor??6453114),this.fuji&&(this.fuji.visible=!!t.fuji,this.fuji.material.uniforms.uHaze.value.set(t.fog));let r=t.terrainTint||[1,1,1],a=t.bright||0;n.gravelMat.color.copy(n._baseGravel).multiply(new pe(r[0],r[1],r[2])).multiplyScalar(1+.42*a);let o=1+.2*a;n.foliageMat.color.copy(n._baseFoliage).multiplyScalar(o),n.farMat.color.copy(n._baseFar).multiplyScalar(o),n.barkMat.color.copy(n._baseBark).multiplyScalar(1+.25*a),n.blossomMat.color.copy(n._baseBlossom),e==="sakura"&&n.blossomMat.color.setRGB(1.04,.89,.94)}setMode(e,t=da){if(!ei[e])return;let n=this.mode!==e;if(this.mode=e,this._applyBackdrop(e),!n||!this.road)return;for(let r of this.chunks.values())this._disposeChunk(r);this.chunks.clear(),this.queue.length=0;let i=Math.floor(t/nt);for(let r=Math.max(0,i-2);r<=i+Math.ceil(go/nt)+1;r++)this._buildChunk(r);this.updateLOD(t,!0)}setSeed(e,t=da){this.seed=e>>>0,this.road=new ul(this.seed),this.road.ensure(go+t+420);for(let a of this.chunks.values())this._disposeChunk(a);this.chunks.clear(),this.queue.length=0,this._clearTerrain(),this._tileMs=0;let n=Math.floor(t/nt),i=Math.max(0,n-2),r=n+Math.ceil(go/nt)+1;for(let a=i;a<=r;a++)this._buildChunk(a);this._syncTiles(Math.max(0,i*nt-16),(r+1)*nt+16,!1),this._terrainRange=[Math.floor((t-82)/nt),Math.floor((t+go)/nt)+1],this.updateLOD(t,!0)}update(e,t){if(!this.road)return;let n=!1,i=Math.floor((e+go)/nt)+1;for(let o=Math.max(0,Math.floor(e/nt));o<=i;o++)!this.chunks.has(o)&&!this.queue.includes(o)&&this.queue.push(o);if(this.queue.length){let o=this.queue.shift();this.chunks.has(o)||(this._buildChunk(o),n=!0)}let r=Math.floor((e-82)/nt);for(let[o,c]of this.chunks)(o<r||o>i+2)&&(this._disposeChunk(c),this.chunks.delete(o),n=!0);let a=this._terrainRange;(n||!a||a[0]!==r||a[1]!==i)&&(this._terrainRange=[r,i],this.road.ensure((i+3)*nt+240),this._syncTiles(Math.max(0,r*nt-16),(i+2)*nt+16,!1));for(let o=0;o<2&&this._pumpTile();o++);this.updateLOD(e,!1)}updateLOD(e){for(let[t,n]of this.chunks){let i=n.c1>e-22&&n.c0<e+52,r=n.c1>e-60&&n.c0<e+136,a=n.c1>e-26&&n.c0<e+38;if(n.lods)for(let o of n.lods){for(let c of o.near)c.im.visible=i,c.cast&&(c.im.castShadow=a);for(let c of o.mid)c.im.visible=!i&&r;for(let c of o.far)c.im.visible=!i&&!r}for(let o of n.nearOnly)o.visible=i;n.nearFlag=i,n.midFlag=r}}_applyAuxLods(e){for(let[,t]of this.chunks){for(let n of t.nearOnly)n.visible=e?!1:!!t.nearFlag;if(t.lods)for(let n of t.lods){for(let i of n.near)i.im.visible=e?!1:!!t.nearFlag;for(let i of n.mid)i.im.visible=(e||!t.nearFlag)&&!!t.midFlag;for(let i of n.far)i.im.visible=(e||!t.nearFlag)&&!t.midFlag}}}_initTerrain(){this.terrainGroup=new At,this.terrainGroup.name="terrainTiles",this.group.add(this.terrainGroup),this.tiles=new Map,this._farQueue=[],this._terrainRange=null}_disposeTile(e){let t=this.tiles.get(e);t&&(this.terrainGroup.remove(t.mesh),t.mesh.geometry.dispose(),this.tiles.delete(e))}_clearTerrain(){for(let e of[...this.tiles.keys()])this._disposeTile(e);this._farQueue.length=0}_snapFor(e,t,n){return{l:!n.has(tr(e-1,t)),r:!n.has(tr(e+1,t)),b:!n.has(tr(e,t-1)),t:!n.has(tr(e,t+1))}}_buildNearTile(e,t,n){let i=performance.now(),r=this.road,a={},o=Ei/ui,c=o+3,l=e*Ei,h=t*Ei,u=new Float32Array(c*c),d=new Float32Array(c*c),f=new Float32Array(c*c),g=new Float32Array(c*c);for(let w=0;w<c;w++){let E=h+(w-1)*ui;for(let S=0;S<c;S++){let _=l+(S-1)*ui,M=r.terrainAt(_,E,a),U=w*c+S;if(u[U]=M.y,M.near){g[U]=M.dy>=0?M.dist:-M.dist;let F=M.dist-5.2;F>0&&(M.dy>0?d[U]=(1-hi(.6,4.6,F))*.4:f[U]=hi(.4,2.6,-M.dy)*(1-hi(.8,7.5,F))*.5)}else g[U]=1e3}}if(n.b||n.t){let w=n.b?1:o+1,E=h+(w-1)*ui;for(let S=1;S<=o+1;S++){let _=l+(S-1)*ui,M=Math.floor(_/yn)*yn,U=(_-M)/yn;U>1e-9&&U<1-1e-9&&(u[w*c+S]=r.naturalHeight(M,E)*(1-U)+r.naturalHeight(M+yn,E)*U)}}if(n.l||n.r){let w=n.l?1:o+1,E=l+(w-1)*ui;for(let S=1;S<=o+1;S++){let _=h+(S-1)*ui,M=Math.floor(_/yn)*yn,U=(_-M)/yn;U>1e-9&&U<1-1e-9&&(u[S*c+w]=r.naturalHeight(E,M)*(1-U)+r.naturalHeight(E,M+yn)*U)}}let x=new Float32Array(c*c*3),m=new Float32Array(c*c*2),p=new Float32Array(c*c*3);for(let w=0;w<c;w++){let E=h+(w-1)*ui;for(let S=0;S<c;S++){let _=l+(S-1)*ui,M=w*c+S;x[M*3]=_,x[M*3+1]=u[M],x[M*3+2]=E,m[M*2]=_*.3,m[M*2+1]=E*.3;let U=w>0?w-1:w,F=w<c-1?w+1:w,N=S>0?S-1:S,T=S<c-1?S+1:S,C=(u[w*c+T]-u[w*c+N])/((T-N)*ui),P=(u[F*c+S]-u[U*c+S])/((F-U)*ui),B=Math.hypot(C,P),z=Pe((B-.85)/1.2,0,1)*.34+hi(.62,.9,di(_*.075+31,E*.075+7))*.44,O=w<1?1:w>o+1?o+1:w,W=S<1?1:S>o+1?o+1:S,Y=O*c+W;p[M*3]=Pe(z+d[Y],0,1),p[M*3+1]=f[Y],p[M*3+2]=g[Y]}}let y=new Uint16Array(o*o*6),v=0;for(let w=1;w<=o;w++)for(let E=1;E<=o;E++){let S=w*c+E,_=S+1,M=S+c,U=M+1;y[v++]=S,y[v++]=M,y[v++]=_,y[v++]=_,y[v++]=M,y[v++]=U}let b=new He;b.setAttribute("position",new Ie(x,3)),b.setAttribute("uv",new Ie(m,2)),b.setAttribute("aMix",new Ie(p,3)),b.setIndex(new Ie(y,1)),b.computeVertexNormals(),b.computeBoundingSphere();let R=new Ae(b,this.kit.terrainMat);return R.receiveShadow=!0,R.matrixAutoUpdate=!1,R.name="terrain",this.terrainGroup.add(R),this._tileMs+=performance.now()-i,{kind:"near",tx:e,tz:t,mesh:R,snap:n}}_buildFarTile(e,t,n=0){let i=performance.now(),r=this.road,a=Fn/yn,o=a+3,c=e*Fn,l=t*Fn,h=new Float32Array(o*o);for(let y=0;y<o;y++){let v=l+(y-1)*yn;for(let b=0;b<o;b++)h[y*o+b]=r.naturalHeight(c+(b-1)*yn,v)}let u=new Float32Array(o*o*3),d=new Float32Array(o*o*2),f=new Float32Array(o*o*3);for(let y=0;y<o;y++){let v=l+(y-1)*yn;for(let b=0;b<o;b++){let R=c+(b-1)*yn,w=y*o+b;u[w*3]=R,u[w*3+1]=h[w],u[w*3+2]=v,d[w*2]=R*.3,d[w*2+1]=v*.3;let E=y>0?y-1:y,S=y<o-1?y+1:y,_=b>0?b-1:b,M=b<o-1?b+1:b,U=(h[y*o+M]-h[y*o+_])/((M-_)*yn),F=(h[S*o+b]-h[E*o+b])/((S-E)*yn),N=Math.hypot(U,F),T=Pe((N-.8)/1.2,0,1)*.42+hi(.6,.9,di(R*.075+31,v*.075+7))*.5;f[w*3]=Pe(T,0,1),f[w*3+1]=0,f[w*3+2]=1e3}}let g=n?[]:new Uint16Array(a*a*6),x=0;for(let y=1;y<=a;y++)for(let v=1;v<=a;v++){if(n){let S=(v-.5)*yn,M=((y-.5)*yn>=Fn/2?2:0)+(S>=Fn/2?1:0);if(n&1<<M)continue}let b=y*o+v,R=b+1,w=b+o,E=w+1;n?g.push(b,w,R,R,w,E):(g[x++]=b,g[x++]=w,g[x++]=R,g[x++]=R,g[x++]=w,g[x++]=E)}let m=new He;m.setAttribute("position",new Ie(u,3)),m.setAttribute("uv",new Ie(d,2)),m.setAttribute("aMix",new Ie(f,3)),m.setIndex(new Ie(n?new Uint16Array(g):g,1)),m.computeVertexNormals(),m.computeBoundingSphere();let p=new Ae(m,this.kit.terrainMat);return p.receiveShadow=!0,p.matrixAutoUpdate=!1,p.name="terrainFar",this.terrainGroup.add(p),this._tileMs+=performance.now()-i,{kind:"far",tx:e,tz:t,mesh:p,mask:n}}_syncTiles(e,t,n){let i=this.road,r=new Set,a=new Set,o={};for(let f=e;f<=t+.01;f+=3){i.frameAt(f,o);let g=Math.floor((o.x-fa)/Fn),x=Math.floor((o.x+fa)/Fn),m=Math.floor((o.z-fa)/Fn),p=Math.floor((o.z+fa)/Fn);for(let y=m;y<=p;y++)for(let v=g;v<=x;v++){let b=m1(v,y);a.has(b)||wm(v*Fn,y*Fn,Fn,o.x,o.z)<=fa*fa&&a.add(b)}g=Math.floor((o.x-ua)/Ei),x=Math.floor((o.x+ua)/Ei),m=Math.floor((o.z-ua)/Ei),p=Math.floor((o.z+ua)/Ei);for(let y=m;y<=p;y++)for(let v=g;v<=x;v++){let b=tr(v,y);r.has(b)||wm(v*Ei,y*Ei,Ei,o.x,o.z)<=ua*ua&&r.add(b)}}this._nearKeys=r;for(let[f,g]of[...this.tiles])if(g.kind==="near"){if(!r.has(f)){this._disposeTile(f);continue}let x=this._snapFor(g.tx,g.tz,r);(x.l!==g.snap.l||x.r!==g.snap.r||x.b!==g.snap.b||x.t!==g.snap.t)&&this._disposeTile(f)}else(!a.has(f)||g.mask!==bm(g.tx,g.tz,r))&&this._disposeTile(f);for(let f of r){if(this.tiles.has(f))continue;let g=Rm(f),x=Cm(f);this.tiles.set(f,this._buildNearTile(g,x,this._snapFor(g,x,r)))}let c=this._farQueue;c.length=0;let l=(e+t)*.5;i.frameAt(l,o);for(let f of a)this.tiles.has(f)||c.push(f);let h=o.x,u=o.z,d=f=>{let g=(_m(f)+.5)*Fn-h,x=(Mm(f)+.5)*Fn-u;return g*g+x*x};if(c.sort((f,g)=>d(g)-d(f)),n)for(;this._pumpTile(););}_farMaskNow(e,t){return bm(e,t,this._nearKeys||new Set)}_pumpTile(){let e=this._farQueue;for(;e.length;){let t=e.pop();if(this.tiles.has(t))continue;let n=_m(t),i=Mm(t);return this.tiles.set(t,this._buildFarTile(n,i,this._farMaskNow(n,i))),!0}return!1}_disposeChunk(e){this.group.remove(e.group),e.group.traverse(t=>{t.name==="road"&&this.roadMeshes.delete(t),t.isInstancedMesh&&t.dispose(),t.isMesh&&t.geometry&&t.geometry.userData&&t.geometry.userData.owned!==!1&&!t.geometry.userData.shared&&t.geometry.dispose()})}setReflectionPass(e){if(this._applyAuxLods(e),e){this._reflectionRoadVisibility||(this._reflectionRoadVisibility=new Map);for(let t of this.roadMeshes)this._reflectionRoadVisibility.has(t)||this._reflectionRoadVisibility.set(t,t.visible),t.visible=!1;this.auxRefl=!0;return}if(this._reflectionRoadVisibility){for(let[t,n]of this._reflectionRoadVisibility)this.roadMeshes.has(t)&&(t.visible=n);this._reflectionRoadVisibility.clear()}this.auxRefl=!1}setProbePass(e){this._applyAuxLods(e)}_addTreeSet(e,t,n){let i=t.length;if(!i)return null;let r=this._m,a=this._q,o=this._e,c=this._v,l=this._s,h=(x,m,p)=>{let y=new Xi(x,m,i);return y.castShadow=!!p,y.receiveShadow=!1,y},u=(n.near||[]).map(x=>({im:h(x.geo,x.mat,n.castShadow&&x.cast!==!1),cast:!!(n.castShadow&&x.cast!==!1)})),d=(n.mid||[]).map(x=>({im:h(x.geo,x.mat,!1)})),f=n.far?[{im:h(n.far.geo,n.far.mat,!1)}]:[],g=[...u,...d,...f];for(let x=0;x<i;x++){let m=t[x];a.setFromEuler(o.set(m.tx,m.rot,m.tz,"YXZ")),c.set(m.x,m.y,m.z),l.set(m.h*m.w,m.h,m.h*m.w),r.compose(c,a,l);for(let p of g)p.im.setMatrixAt(x,r)}for(let x of g)x.im.instanceMatrix.needsUpdate=!0,x.im.computeBoundingSphere?.(),x.im.visible=!1,e.add(x.im);return{near:u,mid:d,far:f}}_buildChunk(e){let t=performance.now(),n=t,i=this.timing||(this.timing={}),r=E=>{let S=performance.now();i[E]=(i[E]||0)+(S-n),n=S},a=this.road,o=this.kit,c=e*nt,l=c+nt,h=new At;h.name="chunk"+e;let u=[],d=[],f=pn((this.seed^2654435769)+Math.imul(e+1,2246822507)>>>0);a.ensure(l+240);let g=this.mode,x=g==="sakura",m=g==="fuji",p={},y={x:0,y:0,z:0,dist:0,dy:0,near:!1},v=(E,S)=>{let _=S.x+S.rx*E,M=S.z+S.rz*E,U=a.terrainAt(_,M,p);return y.x=_,y.z=M,y.y=U.y,y.dist=U.near?U.dist:1e9,y.dy=U.dy,y.near=U.near,y},b=E=>-a.valleySide(E),R={},w=(E,S)=>{let M=a.terrainAt(E+.9,S,R).y-a.terrainAt(E-.9,S,R).y,U=a.terrainAt(E,S+.9,R).y-a.terrainAt(E,S-.9,R).y;return Math.hypot(M,U)/(2*.9)};{let S=Math.ceil(nt/1.6),_=[-fi,-fi*.74,-fi*.38,0,fi*.38,fi*.74,fi],M=_.length,U=S+1,F=new Float32Array(U*M*3),N=new Float32Array(U*M*2),T=new Float32Array(U*M*2),C=[],P={};for(let O=0;O<U;O++){let W=c+O/S*nt;a.frameAt(W,P);for(let Y=0;Y<M;Y++){let X=_[Y],H=O*M+Y;F[H*3]=P.x+P.rx*X,F[H*3+1]=P.y+.012-Math.abs(X)*.006,F[H*3+2]=P.z+P.rz*X,F[H*3+1]+=(1-Math.abs(X)/fi)*.035,N[H*2]=X/4.6+.5,N[H*2+1]=W/4.6,T[H*2]=X,T[H*2+1]=W}}for(let O=0;O<S;O++)for(let W=0;W<M-1;W++){let Y=O*M+W,X=Y+1,H=Y+M,q=H+1;C.push(Y,X,H,X,q,H)}let B=new He;B.setAttribute("position",new Ie(F,3)),B.setAttribute("uv",new Ie(N,2)),B.setAttribute("aRoad",new Ie(T,2)),B.setIndex(C),B.computeVertexNormals();let z=new Ae(B,o.roadMat);z.receiveShadow=!0,z.name="road",h.add(z),this.roadMeshes.add(z)}r("road");{let S=Math.ceil(nt/1.6),_=S+3,M={};for(let U of[-1,1]){let F=[],N=[],T=[];for(let B=0;B<_;B++){let z=c+(B-1)*1.6;a.frameAt(z,M);let O=(di(z*.37+U*7.1,3.3)-.5)*.3,W=(di(z*.23+U*2.9,8.7)-.5)*.5,Y=[fi-.02,fi+.15,5.02+O,5.66+W+O*.6],X=[0,.17,.42,.86];for(let H=0;H<4;H++){let q=U*Y[H],Z,te,Q;if(H===0)Z=M.x+M.rx*q,Q=M.z+M.rz*q,te=M.y+.012-Math.abs(q)*.006-.002;else if(H===1)Z=M.x+M.rx*q,Q=M.z+M.rz*q,te=M.y-.028+(di(z*1.1,U*4.4)-.5)*.02;else{let le=v(q,M);Z=le.x,Q=le.z,te=Math.max(le.y+.045,M.y-.15)}F.push(Z,te,Q),N.push(X[H]*1.25,z*.95)}}for(let B=0;B<_-1;B++)for(let z=0;z<3;z++){let O=B*4+z,W=O+1,Y=O+4,X=Y+1;U>0?T.push(O,Y,W,W,Y,X):T.push(O,W,Y,W,X,Y)}let C=new He;C.setAttribute("position",new Me(F,3)),C.setAttribute("uv",new Me(N,2)),C.setIndex(T),C.computeVertexNormals();let P=new Ae(C,o.gravelMat);P.receiveShadow=!0,P.name="shoulder",h.add(P)}}r("shoulder");{let S=[[0,0],[.08,.05],[.22,.082],[.36,.058],[.5,.014],[.64,.058],[.78,.082],[.92,.05],[1,0]],_=1,M=4,U=Math.ceil(nt/_),F=-M-2,N=U+M+2,T=N-F+1,C=ie=>ie-F,P=new Array(T),B=new Int8Array(T),z=new Int8Array(T),O=new Int16Array(T),W=new Int16Array(T);for(let ie=0;ie<T;ie++){let ce=c+(F+ie)*_;P[ie]=ce,B[ie]=a.valleySide(ce)>0?1:-1}let Y=S.length,X=[],H=[],q=[],Z=[],te=[],Q={},le=(ie,ce,we)=>{a.frameAt(ce,Q);for(let k=0;k<Y;k++){let Se=S[k][0],se=S[k][1]*(we?.5:1),be=ie*(4.27-se),ue=we?.045+Se*.07:.4+Se*.33;X.push(Q.x+Q.rx*be,Q.y+ue,Q.z+Q.rz*be),H.push(ce*.4,Se*(we?.22:1))}};for(let ie of[-1,1]){let ce=-1e9;for(let k=0;k<T;k++)B[k]===ie&&(ce=k),O[k]=ce;ce=1e9;for(let k=T-1;k>=0;k--)B[k]===ie&&(ce=k),W[k]=ce;for(let k=0;k<T;k++)z[k]=k-O[k]<=M||W[k]-k<=M?1:0;let we=0;for(;we<T;){if(!z[we]){we++;continue}let k=we;for(;k+1<T&&z[k+1];)k++;let Se=Math.max(we,C(-1)),se=Math.min(k,C(U+1));if(se-Se>=1){let be=X.length/3,ue=[],Xe=we>=C(2),Fe=k<=C(U-2);Xe&&ue.push([P[Se]-_,!0]);for(let K=Se;K<=se;K++)ue.push([P[K],!1]);Fe&&ue.push([P[se]+_,!0]);for(let K=0;K<ue.length;K++)le(ie,ue[K][0],ue[K][1]);for(let K=0;K<ue.length-1;K++)for(let ae=0;ae<Y-1;ae++){let ne=be+K*Y+ae,re=ne+1,Re=ne+Y,ge=Re+1;ie<0?q.push(ne,re,Re,re,ge,Re):q.push(ne,Re,re,re,Re,ge)}let D=P[Se],A=P[se];for(let K=D+.35;K<=A-.05;K+=4)a.frameAt(K,Q),Z.push(Q.x+Q.rx*ie*(4.27+.075),Q.y+.27,Q.z+Q.rz*ie*(4.27+.075),Q.h);for(let K=D+1.2;K<=A-.4;K+=16)a.frameAt(K,Q),te.push(Q.x+Q.rx*ie*(4.27-.085),Q.y+.62,Q.z+Q.rz*ie*(4.27-.085),Q.h)}we=k+1}}if(X.length){let ie=new He;ie.setAttribute("position",new Me(X,3)),ie.setAttribute("uv",new Me(H,2)),ie.setIndex(q),ie.computeVertexNormals();let ce=new Ae(ie,o.metalDS);ce.castShadow=!0,ce.receiveShadow=!0,ce.name="guardrail",h.add(ce);let we=new li(.085,.86,.15),k=new Xi(we,o.metalMat,Z.length),Se=this._m;for(let ue=0;ue<Z.length;ue++){let Xe=Z[ue];this._q.setFromEuler(this._e.set(0,Xe[3],0)),Se.compose(this._v.set(Xe[0],Xe[1],Xe[2]),this._q,this._s.set(1,1,1)),k.setMatrixAt(ue,Se)}k.instanceMatrix.needsUpdate=!0,k.castShadow=!0,k.receiveShadow=!0,k.computeBoundingSphere?.(),k.name="railPosts",h.add(k);let se=new li(.06,.09,.03),be=new Xi(se,o.reflMat,te.length);for(let ue=0;ue<te.length;ue++){let Xe=te[ue];this._q.setFromEuler(this._e.set(0,Xe[3],0)),Se.compose(this._v.set(Xe[0],Xe[1],Xe[2]),this._q,this._s.set(1,1,1)),be.setMatrixAt(ue,Se)}be.instanceMatrix.needsUpdate=!0,be.computeBoundingSphere?.(),h.add(be)}}r("rail");{let E={pos:[],nor:[],col:[],idx:[]},S={},_=new _e,M=new _e,U=new _e,F=new L,N=new L(0,1,0),T=new L,C=new L,P=new Pn,B=new L(1,1,1),z=X=>(F.set(X.rx,0,X.rz),T.set(-Math.sin(X.h),0,-Math.cos(X.h)),_.makeBasis(F,N,T),_),O=(X,H,q,Z,te,Q,le,ie,ce,we,k,Se,se=Sm,be=0,ue=0)=>{z(X),C.set(H,q,Z),_.setPosition(C),M.compose(new L(te,Q,le),new Pn().setFromEuler(new Ks(ue||0,be||0,k||0,"YXZ")),new L(ie,ce,we)),U.multiplyMatrices(_,M),pl(E,se,U,Se[0],Se[1],Se[2])},W=(X,H,q,Z,te,Q,le,ie)=>{let ce=Z-X,we=te-H,k=Q-q,Se=Math.hypot(ce,we,k);if(Se<1e-4)return;F.set(ce/Se,we/Se,k/Se),T.crossVectors(F,N),T.lengthSq()<1e-8&&T.set(1,0,0),T.normalize();let se=M1.crossVectors(T,F).normalize();_.makeBasis(F,se,T),_.setPosition((X+Z)*.5,(H+te)*.5,(q+Q)*.5),M.makeScale(Se,le,le),U.multiplyMatrices(_,M),pl(E,Sm,U,ie[0],ie[1],ie[2])},Y=-1e9;for(let X=c-3;X<=l+3;X+=1.5){if(a.frameAt(X,S),Math.abs(S.k)<.044||X-Y<5.6)continue;Y=X;let H=S.k>0,Z=(H?1:-1)*5.45,te=v(Z,S),Q=te.x,le=te.z,ie=Math.max(te.y,S.y-.09)+1.16;O(S,Q,ie,le,0,0,0,.98,.52,.05,0,[.78,.78,.74]),O(S,Q,ie,le,-.33,-.55,-.02,.06,1.35,.06,0,[.3,.31,.32]),O(S,Q,ie,le,.33,-.55,-.02,.06,1.35,.06,0,[.3,.31,.32]),O(S,Q,ie,le,0,.245,.028,.96,.035,.012,0,[.06,.06,.06]),O(S,Q,ie,le,0,-.245,.028,.96,.035,.012,0,[.06,.06,.06]);let ce=H?1:-1;for(let we=0;we<3;we++){let k=-.29+we*.29;O(S,Q,ie,le,k-ce*.045,.072,.034,.25,.062,.014,.86*ce,[1.05,.36,.02]),O(S,Q,ie,le,k-ce*.045,-.072,.034,.25,.062,.014,-.86*ce,[1.05,.36,.02])}}for(let X=0;X<Math.ceil(nt/16);X++){let H=c+6+X*16;a.frameAt(H,S);let q=b(H)*4.86,Z=v(q,S),te=Math.max(Z.y,S.y-.09),Q=Z.x,le=Z.z;O(S,Q,te+.33,le,0,0,0,.075,.86,.075,0,[.8,.81,.78]),O(S,Q,te+.6,le,0,0,.04,.078,.1,.012,0,[1,.3,.02]),O(S,Q,te+.6,le,0,0,0,.08,.03,.082,0,[.1,.1,.1])}for(let X=0;X<4;X++){let H=c+3.2+X*9+(f()-.5)*1.5;a.frameAt(H,S);let q=b(H)*3.94,Z=S.x+S.rx*q,te=S.z+S.rz*q,Q=E1(S,q)+.008;O(S,Z,Q,te,0,0,0,.46,.016,.32,0,[.16,.165,.175]);for(let le=0;le<4;le++)O(S,Z,Q,te,0,.01,-.105+le*.07,.36,.01,.032,0,[.025,.027,.03])}for(let X=0;X<15;X++){let H=c+f()*nt,q=f()<.64?b(H):-b(H),Z=.14+f()*f()*1.15,te=q*(fi+Z*.55);a.frameAt(H,S);let Q=v(te,S),le=Math.max(Q.y,S.y-.1)-.005+(Z<.35?.03:0),ie=.045+f()*f()*.13;this._q.setFromEuler(this._e.set(f()*6.28,f()*6.28,f()*6.28)),this._m.compose(this._v.set(Q.x,le,Q.z),this._q,this._s.set(ie,ie*(.55+f()*.35),ie*(.8+f()*.4)));let ce=.2+f()*.26;pl(E,x1[X%3],this._m,ce*1.06,ce,ce*.9)}{let X=[.21,.185,.155],H=[.18,.165,.15],q=[.6,.61,.58],Z=[.032,.036,.044],te=new Map,Q=Se=>{if(te.has(Se))return te.get(Se);let se=_1(a,this.seed,Se),be=se?Object.assign(se,{fr:se.f,top:se.y+se.h}):null;return te.set(Se,be),be},le=(Se,se)=>({x:Se.x+Se.fr.rx*se,y:Se.top-.62,z:Se.z+Se.fr.rz*se}),ie=Math.ceil((c-14)/er),ce=Math.floor((l+14)/er);for(let Se=ie;Se<=ce;Se++){let se=Q(Se),be=se&&se.fr;if(!(!se||se.s<c||se.s>=l)){O(be,se.x,se.y-.3,se.z,0,(se.h+.3)*.5,0,.26,se.h+.3,.26,0,X,v1),O(be,se.x,se.y,se.z,0,se.h-.72,0,2.04,.11,.1,0,H);for(let ue of[-.86,-.3,.3,.86])O(be,se.x,se.y,se.z,ue,se.h-.65,0,.09,.18,.09,0,q,Em)}}let we=Math.floor((c-er-40)/er),k=Math.ceil((l+40)/er);for(let Se=we;Se<k;Se++){let se=(Se+.5)*er+11;if(se<c||se>=l)continue;let be=Q(Se),ue=Q(Se+1);if(!(!be||!ue))for(let Xe=0;Xe<4;Xe++){let Fe=[-.86,-.3,.3,.86][Xe],D=le(be,Fe),A=le(ue,Fe),K=.5+Zi(Se*11+7+Xe*3,Xe*13+2)*.4,ae=7,ne=D.x,re=D.y,Re=D.z;for(let ge=1;ge<=ae;ge++){let Ee=ge/ae,Ne=D.x+(A.x-D.x)*Ee,qe=D.z+(A.z-D.z)*Ee,oe=D.y+(A.y-D.y)*Ee-4*K*Ee*(1-Ee);W(ne,re,Re,Ne,oe,qe,.024,Z),ne=Ne,re=oe,Re=qe}}}}if(a._planLog)for(let X of a._planLog){if(X.kind!=="hairpin")continue;let H=(X.s0+X.s1)*.5;if(H<c||H>=l)continue;a.frameAt(Math.max(4,X.s0-3.5),S);let q=X.h1>X.h0?1:-1,Z=v(q*5.5,S);if(Z.dist<5.2||Math.abs(Z.y-S.y)>2.4)continue;let te=Math.max(Z.y,S.y-.1),Q=Z.x,le=Z.z;O(S,Q,te,le,0,1.42,0,.085,2.95,.085,0,[.5,.52,.52],Em);let ie=-q*.58;O(S,Q,te,le,0,2.3,.03,.84,.84,.05,0,[.86,.3,.05],Tm,ie,Math.PI/2),O(S,Q,te,le,0,2.3,.058,.65,.65,.04,0,[.66,.72,.78],Tm,ie,Math.PI/2)}for(let X=Math.ceil((c-60)/100);X<=Math.floor((l-60)/100);X++){let H=60+X*100;if(H<c||H>=l)continue;a.frameAt(H,S);let q=v(b(H)*5.02,S);if(q.dist<4.9||Math.abs(q.y-S.y)>1.2)continue;let Z=Math.min(Math.max(q.y,S.y-.1),S.y+1.1),te=q.x,Q=q.z;O(S,te,Z,Q,0,.36,0,.17,.8,.13,0,[.74,.75,.71]),O(S,te,Z,Q,0,.8,0,.19,.1,.15,0,[.62,.14,.06]),O(S,te,Z,Q,0,.42,.068,.11,.34,.012,0,[.15,.16,.17])}for(let X=0;X<3;X++){let H=c+f()*nt;a.frameAt(H,S);let q=f()<.6?b(H):-b(H),Z=v(q*(qt+1.5+f()*6.2),S);if(Z.dist<5.9||Math.abs(Z.y-S.y)>5||w(Z.x,Z.z)>.86)continue;let te=.9,Q=(a.terrainAt(Z.x+te,Z.z,R).y-a.terrainAt(Z.x-te,Z.z,R).y)/(2*te),le=(a.terrainAt(Z.x,Z.z+te,R).y-a.terrainAt(Z.x,Z.z-te,R).y)/(2*te),ie=Math.atan2(Q,le)+(f()-.5)*.55,ce=2.1+f()*2.7,we=.17+f()*.13,k=.2+f()*.1;this._q.setFromEuler(this._e.set((f()-.5)*.12,ie,Math.PI/2,"YXZ")),this._m.compose(this._v.set(Z.x,Z.y+we*.52,Z.z),this._q,this._s.set(we*2,ce,we*2)),pl(E,y1,this._m,k*1.12,k*.98,k*.84)}if(E.idx.length){let X=new He;X.setAttribute("position",new Me(E.pos,3)),X.setAttribute("normal",new Me(E.nor,3)),X.setAttribute("color",new Me(E.col,3)),X.setIndex(E.idx);let H=new Ae(X,o.propsMat);H.castShadow=!1,H.receiveShadow=!0,H.name="props",h.add(H)}}r("props");{let E=new Map,S={},_=(F,N,T,C,P,B,z,O,W,Y,X,H)=>{a.frameAt(T,S);let q=v(C,S);if(q.dist<Y||X!==void 0&&q.dy<X||H!==void 0&&w(q.x,q.z)>H)return!1;let Z=this.assets.rockSets[F],te=Z.variants[N%Z.variants.length];this._q.setFromEuler(this._e.set(z,B,O,"YXZ")),this._m.compose(this._v.set(q.x,q.y-W,q.z),this._q,this._s.set(P,P*(.85+.3*f()),P));let Q=te.clone().applyMatrix4(this._m);return Q.userData={},E.has(Z.mat)||E.set(Z.mat,[]),E.get(Z.mat).push(Q),!0},M=f()<.72?1:2;for(let F=0;F<M;F++){let N=c+2+f()*(nt-4),T=b(N),C=1.4+f()*5.4,P=f()<.6?0:1,B=P===0?f()<.62?2:1:f()<.5?1:3,z=2+f()*2.8;_(P,B,N,T*(qt+C),z,f()*6.28,(f()-.5)*.4,(f()-.5)*.4,.55+z*.12,5.7,.2)}if(f()<.22){let F=c+8+f()*(nt-16),T=this.assets.rockSets[2];a.frameAt(F,S);let P=b(F)*(qt+4.2),B=v(P,S);if(B.dist>7.2&&B.dy>1.4&&B.dy<5.5&&w(B.x,B.z)<.95){let z=2.2+f()*1.2;this._q.setFromEuler(this._e.set((f()-.5)*.2,-S.h+Math.PI*.5+(f()-.5)*.5,0,"YXZ")),this._m.compose(this._v.set(B.x,B.y-z*.46,B.z),this._q,this._s.set(z*1.2,z*.72,z*.8));let O=T.variants[0].clone().applyMatrix4(this._m);E.has(T.mat)||E.set(T.mat,[]),E.get(T.mat).push(O)}}let U=3+Math.floor(f()*2);for(let F=0;F<U;F++){let N=c+f()*nt,T=b(N),C=f()<.7,P=C?.45+f()*7.5:.8+f()*4.5,B=C?T*(qt+P):-T*(qt+P),z=.5+f()*f()*1.9,O=f()<.55?0:1,W=O===0?2:f()<.5?1:3;_(O,W,N,B,z,f()*6.28,(f()-.5)*.5,(f()-.5)*.5,z*.22+.08,5.4,void 0,1.02)}for(let[F,N]of E){let T=$s(N);if(N.forEach(P=>P.dispose()),!T)continue;let C=new Ae(T,F);C.castShadow=!1,C.receiveShadow=!0,C.name="rocks",h.add(C)}}r("rocks");{let E={},S=(N,T,C,P,B,z)=>{if(!N||!N.variants.length||T<=0)return;let O=N.variants.filter(q=>(q.index?q.index.count:q.attributes.position.count)/3<360),W=O.length?O:N.variants,Y=[];for(let q=0;q<T;q++){let Z=c+f()*nt,te=C[Math.floor(f()*C.length)],Q=b(Z),le=f()<.62?Q:-Q,ie=(f()-.5)*2.6,ce=Math.max(.25,te+ie*.5+.2),we=le>0?qt+ce:-(qt+ce*.92);a.frameAt(Z,E);let k=v(we,E),Se=B*(.7+f()*.7)*z,se=W[Math.floor(f()*W.length)],be=f()*6.28,ue=le===Q?-.25-f()*.25:.18+f()*.25;k.dist<5.35||Math.abs(k.y-E.y)>7||w(k.x,k.z)>.86||(this._q.setFromEuler(this._e.set(ue*.8,be,ue*.5,"YXZ")),this._m.compose(this._v.set(k.x,k.y-.04,k.z),this._q,this._s.set(Se,Se,Se)),Y.push(se.clone().applyMatrix4(this._m)))}let X=$s(Y);if(Y.forEach(q=>q.dispose()),!X)return;let H=new Ae(X,N.mat);H.castShadow=!1,H.receiveShadow=!0,H.name="veg",H.visible=!1,h.add(H),u.push(H)},_=this.quality.fernChance;S(this.assets.fern,Math.round((x?16:10)+Math.floor(f()*5))*_,[.35,1.2,2.4,3.8,5.4,7.2],0,1,1),S(this.assets.grass,Math.round((x?32:18)+Math.floor(f()*7))*_,[.15,.6,1.3,2.2,3.5,5.2],0,x?.78:.66,1);let M=x?8:7,U=[];for(let N=0;N<M;N++){let T=c+f()*nt,C=b(T),P=f()<.66?C:-C,B=.3+f()*1.8,z=P>0?qt+B:-(qt+B);a.frameAt(T,E);let O=v(z,E),W=.8+f()*1.1,Y=f()*6.28,X=(f()-.5)*.3;O.dist<5.25||w(O.x,O.z)>.88||(this._q.setFromEuler(this._e.set(0,Y,X,"YXZ")),this._m.compose(this._v.set(O.x,O.y-.06,O.z),this._q,this._s.set(W,W,W)),U.push(o.shrub.clone().applyMatrix4(this._m)))}let F=$s(U);if(U.forEach(N=>N.dispose()),F){let N=new Ae(F,o.foliageMat);N.visible=!1,N.name="shrubs",h.add(N),u.push(N)}{let N=Am[g]||Am.pine,T=Math.round((x?2100:m?1400:1e3)*this.quality.fernChance),C=T*2,P=S1(C),B=new Xi(P,o.tuftMat,C),z=P.attributes.aUvOff.array,O=0;for(let W=0;W<T;W++){let Y=c+f()*nt,X=f()<.56?b(Y):-b(Y),H=.14+Math.pow(f(),1.55)*(x?9.2:7.4),q=X>0?qt+H:-(qt+H*.93);a.frameAt(Y,E);let Z=v(q,E);if(Z.dist<5.12||Math.abs(Z.y-E.y)>9)continue;let te=Z.x,Q=Z.y-.035,le=Z.z,ie=N[Math.floor(f()*N.length)],ce=b1[ie],we=.76+.44*di(te*.13+5.3,le*.13+2.7),k=(w1[ie]+f()*.42)*we*(x?1.14:m?1.02:.94),Se=k*(1.08+f()*.46),se=f()*6.2832,be=(f()-.5)*.24,ue=(.8+f()*.3)*(.9+.18*we),Xe=ie>=4?1.03:1;this._col.setRGB(ue*Xe,ue*(.97+f()*.06),ue*(.9+f()*.08));for(let Fe=0;Fe<2;Fe++)this._q.setFromEuler(this._e.set(be,se+Fe*1.5708,be*.5,"YXZ")),this._m.compose(this._v.set(te,Q,le),this._q,this._s.set(Se,k,1)),B.setMatrixAt(O,this._m),B.setColorAt(O,this._col),z[O*2]=ce[0],z[O*2+1]=ce[1],O++}B.count=O,P.attributes.aUvOff.needsUpdate=!0,B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),B.castShadow=!1,B.receiveShadow=!0,B.frustumCulled=!1,B.name="tufts",B.visible=!1,h.add(B),u.push(B)}}r("veg");{let E={},S=[],_=(N,T,C,P=1)=>{let B=.3*C*P,z=T<0?-1:1,O=Math.max(Math.abs(T),5+B);a.frameAt(N,E);let W=v(z*O,E);return W.dist<4.85+B*.9||w(W.x,W.z)>.86?!1:(S.push({x:W.x,y:W.y-.28,z:W.z,h:C,w:P,rot:f()*6.28,tx:(f()-.5)*.07,tz:(f()-.5)*.07}),!0)},M=this.quality.treeChance;if(x){let N=Math.round(13*M),T=Math.round(11*M);for(let C=0;C<N;C++){let P=c+f()*nt,B=6.5+Math.pow(f(),1.3)*62;_(P,b(P)*(qt+B),12+f()*9,1+f()*.24)}for(let C=0;C<T;C++){let P=c+f()*nt,B=9+Math.pow(f(),1.35)*104;_(P,-b(P)*(qt+B),16+f()*11+hi(10,46,B)*6,1+f()*.24)}}else{let N=Math.round((m?22:25)*M);for(let C=0;C<N;C++){let P=c+f()*nt,B=b(P),z=3.1+Math.pow(f(),1.5)*68,O=11.5+f()*10+hi(14,55,z)*2.5;_(P,B*(qt+z),O,1+f()*.28)}let T=Math.round((m?20:27)*M);for(let C=0;C<T;C++){let P=c+f()*nt,B=b(P),z=3+Math.pow(f(),1.42)*112,O=hi(8,46,z),W=15+f()*11+O*8;_(P,-B*(qt+z),W,1+f()*.28)}for(let C=0;C<3;C++){let P=c+f()*nt,B=b(P),z=C<2?B:-B,O=2.8+f()*4.2;_(P,z*(qt+O),13+f()*8,1.05+f()*.25)}}let U=this._addTreeSet(h,S,{near:[{geo:o.near.foliage,mat:o.foliageMat},{geo:o.near.trunk,mat:o.barkMat}],castShadow:!0,mid:[{geo:o.mid.foliage,mat:o.foliageMat}],far:{geo:o.far,mat:o.farMat}});if(U&&d.push(U),x||m){let N=[],T=(P,B,z,O=1)=>{let W=.58*z*O,Y=B<0?-1:1,X=Math.max(Math.abs(B),5.5+W*.62);a.frameAt(P,E);let H=v(Y*X,E);return H.dist<5.2+W*.55||w(H.x,H.z)>.86?!1:(N.push({x:H.x,y:H.y-.14,z:H.z,h:z,w:O,rot:f()*6.28,tx:(f()-.5)*.08,tz:(f()-.5)*.08}),!0)};if(x){let P=Math.round(26*M),B=Math.round(29*M);for(let z=0;z<P;z++){let O=c+f()*nt,W=b(O),Y=2.5+Math.pow(f(),1.45)*54;T(O,W*(qt+Y),7.2+f()*4.2+hi(12,50,Y)*1.8,.92+f()*.32)}for(let z=0;z<B;z++){let O=c+f()*nt,W=b(O),Y=2.3+Math.pow(f(),1.4)*92;T(O,-W*(qt+Y),8.4+f()*4.6+hi(8,46,Y)*3.4,.92+f()*.32)}for(let z=0;z<4;z++){let O=c+(z+.22+f()*.6)*(nt/4.2),W=b(O),Y=z<3?-W:W,X=1.75+f()*2.1;T(O,Y*(qt+X),8.6+f()*2.6,1.02+f()*.24)}}else{for(let P=0;P<6;P++){let B=c+f()*nt,z=b(B),O=P<4,W=2.4+f()*(O?24:42);T(B,O?z*(qt+W):-z*(qt+W),6.8+f()*3.6,.9+f()*.28)}for(let P=0;P<2;P++){let B=c+f()*nt,z=b(B),O=P===0?z:-z,W=2+f()*2.2;T(B,O*(qt+W),7.6+f()*2.4,1+f()*.22)}}let C=this._addTreeSet(h,N,{near:[{geo:o.sakuraNear.foliage,mat:o.blossomMat},{geo:o.sakuraNear.trunk,mat:o.sakuraBarkMat}],castShadow:!0,mid:[{geo:o.sakuraMid.foliage,mat:o.blossomMat},{geo:o.sakuraMid.trunk,mat:o.sakuraBarkMat}],far:{geo:o.sakuraFar,mat:o.farBlossomMat}});C&&d.push(C)}let F={ci:e,c0:c,c1:l,group:h,nearOnly:u,lods:d};this.chunks.set(e,F)}r("trees"),this.group.add(h),this.buildCount++,this.buildMs+=performance.now()-t}};var gl=null;function ju(){if(gl)return gl;let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.16,"rgba(255,255,255,0.92)"),t.addColorStop(.34,"rgba(255,255,255,0.44)"),t.addColorStop(.62,"rgba(255,255,255,0.11)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),gl=new fn(s),gl}function T1(s,e,t){let n=new Wi({map:ju(),color:s,blending:vn,depthWrite:!1,transparent:!0,opacity:t,fog:!1}),i=new _s(n);return i.scale.set(e,e,1),i}function Zu(s=16771524){let t=new qi(.09,2.35,17,22,6,!0);t.translate(0,-17/2,0),t.rotateX(-Math.PI/2);let n=t.attributes.position,i=new Float32Array(n.count*3),r=new pe(s);for(let c=0;c<n.count;c++){let l=n.getZ(c),h=Math.min(1,Math.max(0,l/17)),u=Math.pow(1-h,1.6)*Math.sin(Math.min(1,h*1.25)*Math.PI*.5)*.9;i[c*3]=r.r*u,i[c*3+1]=r.g*u,i[c*3+2]=r.b*u}t.setAttribute("color",new Ie(i,3));let a=new Ot({vertexColors:!0,transparent:!0,opacity:.1,blending:vn,depthWrite:!1,side:ct,fog:!1}),o=new Ae(t,a);return o.renderOrder=6,o.frustumCulled=!1,o}function Ju(s,e,t){let n=t.x-e.x,i=t.y-e.y,r=t.z-e.z,a=Math.hypot(n,i,r)||1;s.position.copy(e),s.rotation.order="YXZ",s.rotation.y=Math.atan2(n,r),s.rotation.x=-Math.asin(i/a)}var xl={FL:new L(.68,.305,1.275),FR:new L(-.68,.305,1.275),RL:new L(.695,.305,-1.135),RR:new L(-.695,.305,-1.135)};function Dm(s){return(s||"").replace(/^(sprinterMAT_|truenoMAT_|tireMAT_)/,"")}function A1(s){return/Tyre_0014|Tire_Brake_265|Tire_Disk_089|Tire_Hub_07/.test(s)}function Im(s,e){let t=e.map||null;switch(s){case"paint":return new dn({map:t,normalMap:e.normalMap||null,color:t?12829115:12368565,metalness:.06,roughness:.38,clearcoat:.85,clearcoatRoughness:.07,envMapIntensity:.5,normalScale:e.normalScale?e.normalScale.clone():new me(1,1)});case"trim":return new rt({map:t,color:11842221,roughness:.62,metalness:.1,envMapIntensity:.46});case"carbon":return new rt({map:t,color:9079434,roughness:.36,metalness:.25,envMapIntensity:1.1});case"glass":return new dn({color:726040,roughness:.03,metalness:0,transparent:!0,opacity:.58,envMapIntensity:2,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1,side:ct});case"glassClear":return new dn({map:t,color:7306372,roughness:.06,metalness:0,transparent:!0,opacity:.42,envMapIntensity:2,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1,side:ct});case"frontLamp":return new rt({map:t,color:16052970,emissive:16773590,emissiveMap:t,emissiveIntensity:1.6,roughness:.16,metalness:.15,envMapIntensity:1.4});case"frontAmber":return new rt({map:t,color:16758088,emissive:16747034,emissiveMap:t,emissiveIntensity:.85,roughness:.2,metalness:0,envMapIntensity:1.2});case"frontFog":return new rt({map:t,color:16766596,emissive:16757818,emissiveMap:t,emissiveIntensity:1.5,roughness:.22,metalness:0,envMapIntensity:1.1});case"tailLamp":return new rt({map:t,color:3802373,emissive:16718864,emissiveIntensity:.65,roughness:.18,metalness:0,envMapIntensity:1.3});case"tailAmber":return new rt({map:t,color:4856836,emissive:16734740,emissiveIntensity:.15,roughness:.2,metalness:0,envMapIntensity:1.2});case"tire":return new rt({map:t,color:8026746,roughness:.93,metalness:0,envMapIntensity:.32});case"rim":return new rt({map:t,color:11843772,metalness:.72,roughness:.34,envMapIntensity:1.6});case"brake":return new rt({map:t,color:8290950,metalness:.65,roughness:.46,envMapIntensity:1.2});case"interior":return new rt({map:t,color:4867650,roughness:.85,metalness:0,envMapIntensity:.35});default:return new rt({map:t,color:16777215,roughness:.5,metalness:.25,envMapIntensity:1})}}function R1(s,e){let t=s,n=Dm(e);return/Lights_093/.test(n)?/RearKit/.test(t)?"tailLamp":"frontLamp":n==="orange_glass"?/RearKit/.test(t)?"tailAmber":"frontAmber":n==="yellow"?"frontFog":n==="phong3"?"tailLamp":/Carpaint_004/.test(n)?/SM_Interior/.test(t)?"interior":"paint":/Glass_203/.test(n)?"glassClear":/Glass_056/.test(n)?"glass":/Carbon1/.test(n)?"carbon":"trim"}function C1(s){return/Tyre_0014/.test(s)?"tire":/Tire_Hub_07/.test(s)?"rim":(/Tire_Brake_265/.test(s),"brake")}async function Um(s){let e=await new Promise((N,T)=>new Cs(s).load(Fp,N,void 0,T));e.scene.updateMatrixWorld(!0);let t=new _e().makeScale(100,100,100),n=new Map,i=(N,T,C)=>{let P=N+"|"+(T?T.uuid:"x");if(!n.has(P)){let B=C(N,T||{});B.name=N,n.set(P,B)}return n.get(P)},r=new Map,a={FL:new Map,FR:new Map,RL:new Map,RR:new Map},o=new L;e.scene.traverse(N=>{if(!N.isMesh)return;let T=new _e().multiplyMatrices(t,N.matrixWorld),C=N.material&&N.material.name||"",P=Wu(N,T);if(P.computeBoundingBox(),A1(C)){o.setFromMatrixPosition(T);let B="FL",z=1e9;for(let H of["FL","FR","RL","RR"]){let q=Math.abs(o.x-xl[H].x)+Math.abs(o.z-xl[H].z);q<z&&(z=q,B=H)}C.includes("Tyre")&&P.boundingBox.max.z-P.boundingBox.min.z>.9;let O=xl[B];P.translate(-O.x,-O.y,-O.z),P.computeBoundingBox();let W=C1(Dm(C)),Y=i(W,N.material,Im),X=a[B];X.has(Y)||X.set(Y,[]),X.get(Y).push(P)}else{let B=(N.name||"")+"|"+(N.parent&&N.parent.name||""),z=R1(B,C),O=i(z,N.material,Im);r.has(O)||r.set(O,[]),r.get(O).push(P)}});let c=new At;c.name="ae86";let l=new At;l.name="bodyModel",c.add(l);let h=0,u=(N,T)=>{for(let[C,P]of N){let B=$s(P);if(P.forEach(O=>O.dispose()),!B)continue;let z=new Ae(B,C);z.castShadow=!0,z.receiveShadow=!0,(C.name==="glass"||C.name==="glassClear")&&(z.renderOrder=4,z.castShadow=!1,z.receiveShadow=!1),T.add(z),h+=B.index.count/3}};u(r,l);let d={};for(let N of["FL","FR","RL","RR"]){let T=xl[N].clone(),C=new At;C.position.copy(T),C.name="steer_"+N,l.add(C);let P=new At;P.name="spin_"+N,C.add(P),u(a[N],P),d[N]={steer:C,spin:P,center:T,isFront:N[0]==="F"}}let f={};for(let N of n.values())(N.name==="frontLamp"||N.name==="frontAmber"||N.name==="frontFog"||N.name==="tailLamp")&&(f[N.name]=N);l.updateMatrixWorld(!0);let g=[new L(.49,.555,1.955),new L(-.49,.555,1.955)],x=[new L(.305,.262,2.07),new L(-.305,.262,2.07)],m=[new L(.66,.45,2.035),new L(-.66,.45,2.035)],p=[new L(.6,.705,-2.02),new L(-.6,.705,-2.02)],y={head:[],fog:[],ind:[],tail:[]},v=(N,T,C,P,B)=>{let z=T1(C,P,B);return z.position.copy(T),l.add(z),N.push(z),z};for(let N of g)v(y.head,N,16773850,.78,.95),v(y.head,N,16775920,.3,1);for(let N of x)v(y.fog,N,16756800,.36,.85);for(let N of m)v(y.ind,N,16752688,.22,.5);for(let N of p)v(y.tail,N,16722452,.36,.5);let b=[];for(let N=0;N<2;N++){let T=N===0?1:-1,C=new L(T*.49,.56,1.98),P=new L(T*.49,.02,16),B=new Ss(16773334,26,42,.52,.85,1.4);B.position.copy(C),B.target.position.copy(P),l.add(B),l.add(B.target);let z=Zu(16771528);Ju(z,C,P),l.add(z),b.push({spot:B,beam:z})}let R=document.createElement("canvas");R.width=R.height=128;let w=R.getContext("2d"),E=w.createRadialGradient(64,64,8,64,64,64);E.addColorStop(0,"rgba(0,0,0,0.85)"),E.addColorStop(.55,"rgba(0,0,0,0.55)"),E.addColorStop(1,"rgba(0,0,0,0)"),w.fillStyle=E,w.fillRect(0,0,128,128);let S=new Ae(new tn(3.2,5.6),new Ot({map:new fn(R),transparent:!0,depthWrite:!1,opacity:.62,fog:!1}));S.rotation.x=-Math.PI/2,S.position.y=.028,S.renderOrder=1,c.add(S);let _=new At;_.name="bodyTilt",_.position.y=.32,l.add(_);let M=new Set(Object.values(d).map(N=>N.steer));for(let N of[...l.children])N===_||M.has(N)||(N.position.y-=_.position.y,_.add(N));let U=[...n.values()];return{root:c,model:l,bodyTilt:_,wheels:d,headlights:b,blob:S,triCount:h,mats:U,tailMats:U.filter(N=>N.name==="tailLamp"||N.name==="tailAmber"),headMats:U.filter(N=>N.name==="frontLamp"||N.name==="frontAmber"||N.name==="frontFog"),sprites:y,paintMat:U.find(N=>N.name==="paint")||null,steerVis:0,wheelSpin:0,lampPositions:{headPos:g,fogPos:x,indPos:m,tailPos:p}}}function Qu(s,e,t){s.steerVis+=((t.steer||0)-s.steerVis)*Math.min(1,e*20),s.wheelSpin+=(t.vLong||0)/.29*e;for(let r of["FL","FR","RL","RR"]){let a=s.wheels[r];a.isFront&&(a.steer.rotation.y=-s.steerVis),a.spin.rotation.x=s.wheelSpin+((r==="RL"||r==="RR")&&s.rearSpin||0)}let n=Math.max(t.brake||0,(t.hand||0)*.85);for(let r of s.tailMats)r.userData.baseEm===void 0&&(r.userData.baseEm=r.emissiveIntensity),r.emissiveIntensity=r.userData.baseEm*(.85+n*3.6)*1.7;for(let r of s.sprites.tail){r.userData.baseOp===void 0&&(r.userData.baseOp=r.material.opacity),r.material.opacity=r.userData.baseOp*(.75+n*1.1);let a=.78+n*.35;r.scale.set(a,a,1)}let i=t.headlights!==!1;for(let r of s.headlights)r.spot.visible=i,r.beam.visible=i;for(let r of s.sprites.head)r.visible=i;for(let r of s.sprites.fog)r.visible=i;for(let r of s.headMats)r.name!=="frontAmber"&&(r.visible=!0)}var Nm="./assets/touge/min/r34/",P1=.3266;function L1(s,e,t){let n=new Wi({map:ju(),color:s,blending:vn,depthWrite:!1,transparent:!0,opacity:t,fog:!1}),i=new _s(n);return i.scale.set(e,e,1),i}function vl(s,e,t){let n=new Mi(s).load(Nm+e);return n.colorSpace=xn,n.anisotropy=4,t&&(n.wrapS=n.wrapT=Nn),n}function I1(s,e){let t=new Map,n=[],i=[],r=new Set,a=(o,c)=>{let l=!!c.vertexColors,h=c.map||null,u=f=>new rt(Object.assign({name:o},f)),d=f=>new dn(Object.assign({name:o},f));switch(o){case"TV2 \u2022 Bayside blue":case"TV2 \u2022 shoulder":return d({name:"r34_paint",vertexColors:l,color:new pe(.022,.105,.44),metalness:1,roughness:1,metalnessMap:e.metallic,roughnessMap:e.metallic,clearcoat:1,clearcoatRoughness:.105,clearcoatNormalMap:e.lacquer,clearcoatNormalScale:new me(.014,.014),envMapIntensity:.86});case"Smoked glass":return d({name:o,color:1452092,roughness:.055,metalness:0,transparent:!0,opacity:.52,depthWrite:!1,side:ct,envMapIntensity:2.1,clearcoat:1,clearcoatRoughness:.03});case"Headlamp glass":return u({name:o,color:1778994,roughness:.07,metalness:.2,transparent:!0,opacity:.3,depthWrite:!1,envMapIntensity:2.6});case"Reflector bowls":{let f=u({name:o,color:15002095,metalness:.95,roughness:.15,envMapIntensity:1.6,emissive:16773592,emissiveIntensity:.45});return i.push(f),f}case"Clear optics":{let f=u({name:o,map:h,vertexColors:l,color:16777215,roughness:.13,metalness:.15,envMapIntensity:1.4,emissive:16774110,emissiveMap:h,emissiveIntensity:.62});return i.push(f),f}case"Stop \u2022 lens":{let f=u({name:o,map:h,vertexColors:l,color:16777215,roughness:.17,metalness:0,envMapIntensity:1.3,emissive:16716296,emissiveMap:h,emissiveIntensity:.3});return n.push([f,.3]),f}case"Brake optics":case"Ruby optics":{let f=u({name:o,map:h,vertexColors:l,color:16777215,roughness:.16,metalness:0,envMapIntensity:1.3,emissive:16717320,emissiveMap:h,emissiveIntensity:.34});return n.push([f,.34]),f}case"High stop":{let f=u({name:o,color:8127752,roughness:.2,metalness:0,envMapIntensity:1.1,emissive:16716808,emissiveIntensity:.22});return n.push([f,.22]),f}case"Indicator":return u({name:o,map:h,color:16777215,roughness:.2,metalness:0,envMapIntensity:1.2,emissive:16747034,emissiveMap:h,emissiveIntensity:.2});case"Mirror silver":return u({name:o,color:14411500,metalness:1,roughness:.06,envMapIntensity:1.8});case"Badge chrome":return u({name:o,color:16184818,metalness:.96,roughness:.125,envMapIntensity:1.8});case"Machined alloy":return u({name:o,color:13027787,metalness:.9,roughness:.2,envMapIntensity:1.6,normalMap:e.lacquer,normalScale:new me(.015,.015)});case"Gunmetal":return u({name:o,color:9407879,metalness:.8,roughness:.3,envMapIntensity:1.4});case"Stainless exhaust":return u({name:o,color:12893358,metalness:.9,roughness:.22,envMapIntensity:1.5});case"Exhaust liner":return u({name:o,color:2630430,metalness:.37,roughness:.51,envMapIntensity:.8});case"Brembo \u2022 gold":return u({name:o,color:15111973,emissive:3283456,emissiveIntensity:.6,metalness:.52,roughness:.3,envMapIntensity:1.2});case"Brake disc":return u({name:o,color:9276294,metalness:.8,roughness:.42,envMapIntensity:1.3});case"Carbon twill":return d({name:o,vertexColors:l,color:3488066,metalness:.5,roughness:.34,normalMap:e.twill,normalScale:new me(.3,.3),clearcoat:.76,clearcoatRoughness:.17,envMapIntensity:1});case"Sidewalls":return u({name:o,map:h,vertexColors:l,bumpMap:h,bumpScale:.0016,roughness:.72,metalness:0,color:10263708,envMapIntensity:.42});case"Rubber \u2022 tread":return u({name:o,color:2763049,roughness:.82,metalness:0,vertexColors:l,normalMap:e.tread,normalScale:new me(.85,.85),envMapIntensity:.36});case"Graphite \u2022 aero":return u({name:o,color:2631722,roughness:.36,metalness:.15,vertexColors:l,envMapIntensity:.95});case"Rubber \u2022 seals":return u({name:o,color:1052948,roughness:.68,metalness:0,envMapIntensity:.5});case"Window frames":return u({name:o,color:1119516,roughness:.2,metalness:.2,envMapIntensity:1.25});case"Intake \u2022 shadow":return u({name:o,color:329223,roughness:.9,metalness:0,envMapIntensity:.3});case"Seat cloth":return u({name:o,color:1842465,roughness:.9,metalness:0,envMapIntensity:.35});case"Plate \u2022 porcelain":case"Plate \u2022 enamel":return u({name:o,map:h,color:16777215,roughness:.45,metalness:0,emissive:16777215,emissiveMap:h,emissiveIntensity:.08,envMapIntensity:.7});default:return"envMapIntensity"in c&&(c.envMapIntensity=1),c}};return s.traverse(o=>{if(!o.isMesh)return;let c=o.material;if(!c)return;let l=c.name||"";r.add(l);let h=t.get(l);h||(h=a(l,c),t.set(l,h)),o.material=h,o.castShadow=!0,o.receiveShadow=!0,(l==="Smoked glass"||l==="Headlamp glass")&&(o.castShadow=!1,o.receiveShadow=!1,o.renderOrder=4)}),{tailMats:n,headMats:i,usedNames:r}}async function Fm(s){let t=await new Cs(s).loadAsync(Nm+"r34.glb"),n={lacquer:vl(s,"lacquer.webp",!0),metallic:vl(s,"metallic.webp",!0),twill:vl(s,"twill.webp",!0),tread:vl(s,"tread.webp",!0)},i=new At;i.name="r34";let r=new At;r.name="r34Flip",r.rotation.y=Math.PI,i.add(r);let a=new At;a.name="r34Model",r.add(a),t.scene.updateMatrixWorld(!0),a.add(t.scene);let{tailMats:o,headMats:c}=I1(t.scene,n),l=w=>t.scene.getObjectByName(w)||t.scene.getObjectByName(w.replace(/\./g,"")),h={};for(let w of["FL","FR","RL","RR"]){let E=l("Upright."+w),S=l("Wheel."+w);(!E||!S)&&console.warn("r34 rig: missing node",w),h[w]={steer:E,spin:S,isFront:w[0]==="F"}}let u=new At;u.name="r34BodyTilt",u.position.y=.335,a.add(u);for(let w of["FL","FR","RL","RR"]){let E=h[w];E&&E.steer&&a.add(E.steer)}t.scene.position.y-=u.position.y,u.add(t.scene);let d=0;t.scene.traverse(w=>{w.isMesh&&w.geometry.index&&(d+=w.geometry.index.count/3)});let f=[new L(.6,.7,2.19),new L(-.6,.7,2.19)],g=[new L(.63,.82,-2.26),new L(-.63,.82,-2.26)],x={head:[],tail:[]},m=(w,E,S,_,M)=>{let U=L1(S,_,M);return U.position.copy(E),i.add(U),w.push(U),U};for(let w of f)m(x.head,w,16773850,.54,.72),m(x.head,w,16775920,.22,.92);for(let w of g)m(x.tail,w,16720912,.34,.42);let p=[];for(let w=0;w<2;w++){let E=w===0?1:-1,S=new L(E*.6,.7,2.16),_=new L(E*.6,.02,17),M=new Ss(16773334,26,42,.52,.85,1.4);M.position.copy(S),M.target.position.copy(_),i.add(M),i.add(M.target);let U=Zu(16771528);Ju(U,S,_),i.add(U),p.push({spot:M,beam:U})}let y=document.createElement("canvas");y.width=y.height=128;let v=y.getContext("2d"),b=v.createRadialGradient(64,64,8,64,64,64);b.addColorStop(0,"rgba(0,0,0,0.85)"),b.addColorStop(.55,"rgba(0,0,0,0.55)"),b.addColorStop(1,"rgba(0,0,0,0)"),v.fillStyle=b,v.fillRect(0,0,128,128);let R=new Ae(new tn(3.4,6),new Ot({map:new fn(y),transparent:!0,depthWrite:!1,opacity:.62,fog:!1}));return R.rotation.x=-Math.PI/2,R.position.y=.028,R.renderOrder=1,i.add(R),{kind:"r34",root:i,model:a,bodyTilt:u,wheels:h,headlights:p,blob:R,triCount:d,tailMats:o,headMats:c,sprites:x,steerVis:0,wheelSpin:0,rearSpin:0,rollS:0,pitchS:0}}function $u(s,e,t){s.steerVis+=((t.steer||0)-s.steerVis)*Math.min(1,e*20),s.wheelSpin+=(t.vLong||0)/P1*e;for(let r of["FL","FR","RL","RR"]){let a=s.wheels[r];!a||!a.steer||!a.spin||(a.isFront&&(a.steer.rotation.y=-s.steerVis),a.spin.rotation.x=-(s.wheelSpin+((r==="RL"||r==="RR")&&s.rearSpin||0)))}let n=Math.max(t.brake||0,(t.hand||0)*.85);for(let[r,a]of s.tailMats)r.emissiveIntensity=a*(.9+n*4.6);for(let r of s.sprites.tail){r.userData.baseOp===void 0&&(r.userData.baseOp=r.material.opacity),r.material.opacity=r.userData.baseOp*(.8+n*1.5);let a=.8+n*.4;r.scale.set(a,a,1)}let i=t.headlights!==!1;for(let r of s.headlights)r.spot.visible=i,r.beam.visible=i;for(let r of s.sprites.head)r.visible=i;for(let r of s.headMats)r.userData.baseEm===void 0&&(r.userData.baseEm=r.emissiveIntensity),r.emissiveIntensity=r.userData.baseEm*(i?1:.12)}var ke=(s,e,t)=>s<e?e:s>t?t:s,nr=(s,e,t)=>s+(e-s)*t,D1=[[900,84],[1500,98],[2500,114],[3800,132],[4800,149],[5600,154],[6400,142],[7200,120],[7800,92],[8200,58]],U1=[[900,210],[1800,300],[2600,372],[3200,404],[4400,410],[5600,398],[6500,360],[7200,300],[7800,215],[8e3,140]],ef={ae86:{id:"ae86",name:"AE86",mass:940,A:1.17,B:1.23,hcg:.5,Izz:1480,wheelR:.29,gears:[3.587,2.022,1.384,1,.861],final:4.3,eff:.88,torque:D1,idle:950,redline:8200,launchRpm:4700,upRpmLow:5900,upRpm:7450,downRpm:3050,shiftUp:.155,shiftDown:.085,maxSteer:.62,steerGain:1.22,ayRef:10.2,steerRate:5.4,steerReturn:7.6,counterRate:8.8,muF:1.14,muR:1.05,BF:7.9,CF:1.46,EF:.4,BR:7.2,CR:1.4,ER:.52,relaxF:.52,relaxR:.44,longGrip:.9,awdBase:0,awdMax:0,awdRate:0,brakeBias:.64,brakeForce:12400,handForce:.98,handGrip:.93,CdA:.68,Crr:.014,engBrake:620,rearSteer:0,yawDamp:.35,relief:1},r34:{id:"r34",name:"R34",mass:1570,A:1.4,B:1.265,hcg:.49,Izz:2520,wheelR:.325,gears:[3.827,2.36,1.685,1.312,1,.793],final:3.545,eff:.86,torque:U1,idle:900,redline:8e3,launchRpm:4300,upRpmLow:5600,upRpm:7500,downRpm:2900,shiftUp:.125,shiftDown:.075,maxSteer:.56,steerGain:1.2,ayRef:11.2,steerRate:5.1,steerReturn:7.8,counterRate:8.8,muF:1.24,muR:1.2,BF:8.4,CF:1.44,EF:.36,BR:8.2,CR:1.42,ER:.4,relaxF:.48,relaxR:.4,longGrip:.94,awdBase:.16,awdMax:.5,awdRate:9,brakeBias:.62,brakeForce:19500,handForce:.92,handGrip:.86,CdA:.72,Crr:.013,engBrake:900,rearSteer:.028,yawDamp:.45,relief:.86}};function N1(s,e){if(e<=s[0][0])return s[0][1];for(let t=1;t<s.length;t++)if(e<=s[t][0]){let n=(e-s[t-1][0])/(s[t][0]-s[t-1][0]);return nr(s[t-1][1],s[t][1],n)}return s[s.length-1][1]*.6}function Bm(s,e,t,n){let i=e*s;return Math.sin(t*Math.atan(i-n*(i-Math.atan(i))))}function tf(s,e,t){let n=ke((t-s)/(e-s),0,1);return n*n*(3-2*n)}var Om={wallLeft:-4.03,wallRight:4.3},zm=4,yl=class{constructor(e="ae86"){this.profile=ef[e]||ef.ae86,this.events=[],this.telemetry={},this.assist=1,this._loc={frame:{}},this._loc2={frame:{}},this.resetOnRoad({x:0,y:0,z:0,h:0,grade:0},0)}setProfile(e){let t=ef[e];!t||t===this.profile||(this.profile=t,this.gear=Math.min(this.gear,t.gears.length),this.shiftTimer=0,this.alphaFLag=0,this.alphaRLag=0,this.axFilt=0,this.ayFilt=0,this.crashCooldown=0)}resetOnRoad(e,t=0){let n=-Math.cos(e.h),i=Math.sin(e.h);this.x=e.x+n*t,this.z=e.z+i*t,this.yaw=e.h,this.vx=0,this.vz=0,this.omega=0,this.steer=0,this.steerIn=0,this.steerTarget=0,this.steerLimit=this.profile.maxSteer,this.gear=1,this.rpm=this.profile.idle,this.shiftTimer=0,this.reverse=!1,this.reverseHold=0,this.s=0,this.d=t,this.roadY=e.y,this.roadHeading=e.h,this.grade=e.grade||0,this.vLong=0,this.vLat=0,this.speed=0,this.beta=0,this.alphaF=0,this.alphaR=0,this.alphaFLag=0,this.alphaRLag=0,this.axFilt=0,this.ayFilt=0,this.wheelSpin=0,this.ax=0,this.ay=0,this.driveF=0,this.Dr=0,this.Df=0,this.fx=e,this.crashCooldown=0,this.lastCollision=0,this.scrape=0,this.contactX=this.x,this.contactZ=this.z,this.contactSide=-1,this.shifting=0,this.revCut=0,this.awd=this.profile.awdBase,this.susp={heave:0,heaveV:0,heaveT:0,pitch:0,pitchV:0,roll:0,rollV:0},this.heave=0,this.pitch=0,this.roll=0,this.bump=0,this._dbg={omegaCmd:null,bT:0,into:0,Fy:0,FyF:0,FyR:0,Dr:0,Df:0,sliding:0}}step(e,t,n,i=this.s){this.events.length=0;let r=Math.min(Math.max(e,1e-4),.05)/zm;for(let a=0;a<zm;a++)this._sub(r,t,n,i)}_relief(e,t){return .0052*Math.sin(1.13*e+.29*t+1.6*Math.sin(.28*e))+.0034*Math.cos(1.97*e+.93*t+.86*Math.sin(.72*t))+.0042*Math.sin(.64*e-.81*t)*Math.sin(.19*e+1.13*t)+.0016*Math.sin(4.31*e+1.7*t)}_sub(e,t,n,i){let r=this.profile,a=r.mass,o=r.A+r.B,c=r.wheelR,l=this.yaw,h=Math.sin(l),u=Math.cos(l),d=-Math.cos(l),f=Math.sin(l),g=this.vx*h+this.vz*u,x=this.vx*d+this.vz*f,m=Math.hypot(this.vx,this.vz),p=ke(g/2.2,-1,1),y=Math.abs(g)>1.2?Math.atan2(x,Math.abs(g)):0,v=ke((Math.abs(y)-.05)/.22,0,1),b=tf(1,4.2,m),R=ke(t.steer||0,-1,1),w=Math.abs(g),E=r.steerGain*r.ayRef*o/(w*w+1.2),S=1/Math.sqrt(1/(r.maxSteer*r.maxSteer)+1/(E*E)),_=ke((Math.abs(y)-.05)/.2,0,1),M=Math.max(0,Math.sign(R)*Math.sign(y))*_*ke(m/6,0,1);S=Math.min(r.maxSteer,S*(1+1.9*M)+.02*M);let U=R===0?r.steerReturn:R*this.steerIn<0?r.counterRate:Math.abs(R)>Math.abs(this.steerIn)?r.steerRate:r.steerRate*1.3;U*=nr(1,.78,ke(m/38,0,1));let F=R-this.steerIn,N=U*e;this.steerIn+=ke(F,-N,N),this.steerLimit=S;let T=S*this.steerIn;this.steer=T,this.steerTarget=R*S;let C=ke(t.throttle||0,0,1),P=ke(t.brake||0,0,1),B=ke(t.hand||0,0,1),z=Math.abs(g)/(2*Math.PI*c),O=r.gears.length;if(this.shiftTimer>0&&(this.shiftTimer=Math.max(0,this.shiftTimer-e)),this.reverse?C>.05&&g>-1.4&&(this.reverse=!1,this.reverseHold=0):P>.1&&C<.05&&g<=.45&&m<1.2?(this.reverseHold+=e,this.reverseHold>.22&&(this.reverse=!0,this.gear=1,this.shiftTimer=0)):this.reverseHold=0,!this.reverse&&this.shiftTimer<=0){let Ft=r.gears[this.gear-1]*r.final,ut=z*60*Ft;if(ut>7600&&this.gear<O&&C>.2&&v<.75)this.gear++,this.shiftTimer=r.shiftUp;else{let Ii=nr(r.upRpmLow,r.upRpm,Math.pow(C,.8));ut>Ii&&this.gear<O&&v<.6?(this.gear++,this.shiftTimer=r.shiftUp):this.gear>1&&(ut<r.downRpm||C>.82&&ut<3350)&&z*60*r.gears[this.gear-2]*r.final<r.redline-900&&(this.gear--,this.shiftTimer=r.shiftDown)}}let W=r.gears[this.gear-1]*r.final,Y=z*60*W,X,H=this.shiftTimer>0,q=!this.reverse&&this.gear===1&&C>.05&&Y<r.launchRpm*(.55+.45*C),Z=H&&this.shiftTimer>r.shiftUp*.45;this.reverse?X=r.idle+260+Math.min(2200,Math.abs(g)*240)+C*600:q?(X=r.idle+(r.launchRpm-r.idle)*(.55+.45*C),X=Math.max(X,Y+500*C)):(X=Y,H&&(X=Math.min(Y,r.redline))),X=ke(X,r.idle,r.redline+60),this.rpm+=(X-this.rpm)*Math.min(1,e*(H?20:16)),!this.reverse&&Y>=r.redline&&(this._limT=(this._limT||0)+e,this.rpm=r.redline-130+80*Math.sin(this._limT*62)),this.shifting=H?1:0;let te=0;if(!this.reverse&&!Z){let Ft=N1(r.torque,Math.min(r.redline,this.rpm)),ut=1;Y>=r.redline?ut=.12:Y>r.redline-180&&(ut=nr(1,.35,(Y-(r.redline-180))/180)),H&&(ut*=.06),te=C*Ft*W*r.eff/c*ut,q&&(te=Math.min(te,Ft*W*r.eff/c*ut))}let Q=0,le=0;if(this.reverse)P>.04&&(Q=-P*.55*(r.mass*4.2)),C>.04&&g<-.05&&(le+=C*r.brakeForce);else if(C>.02&&(Q=te),P>.02&&g>-.2&&(le+=P*r.brakeForce),C<.05&&g>.8){let Ft=r.engBrake*(.35+.65*ke(this.rpm/r.redline,0,1))*r.gears[this.gear-1];Q-=Ft}let ce=B>.05&&Math.abs(g)>1.2?ke((B-.05)/.95,0,1):0,we=ke(Q/a,-12,12),k=ke(a*this.axFilt*r.hcg/o,-.3*a*9.81,.3*a*9.81),Se=Math.max(500,a*9.81*(r.B/o)-k),se=Math.max(500,a*9.81*(r.A/o)+k),be=a*9.81*.5,ue=ke(1.04-.15*(Se/be-1),.82,1.14),Xe=ke(1.04-.15*(se/be-1),.82,1.14),Fe=r.muF*ue*Se,D=r.muR*Xe*se,A=Math.max(Math.abs(g),2.6),K=x-this.omega*r.A,ae=x+this.omega*r.B,ne=Math.atan2(K,A)-T*p,re=Math.atan2(ae,A),Re=1-Math.exp(-e*(Math.abs(g)/r.relaxF+3)),ge=1-Math.exp(-e*(Math.abs(g)/r.relaxR+3));this.alphaFLag+=(ne-this.alphaFLag)*Re,this.alphaRLag+=(re-this.alphaRLag)*ge;let Ee=nr(ne,this.alphaFLag,.78),Ne=nr(re,this.alphaRLag,.78),qe=Math.max(0,Q)*(1-this.awd),oe=ke((qe-D*.86)/Math.max(D*.3,1),0,1),yt=Math.max(v*.75,Math.max(0,-re)*1.1,oe),st=this.reverse?0:ke(r.awdBase+r.awdMax*ke(yt,0,1),0,r.awdMax);this.awd+=(st-this.awd)*(1-Math.exp(-e*r.awdRate));let Ve=Math.max(0,Q)*this.awd,Ue=Q-Ve,Ce=g>=0?1:-1,Ye=Math.abs(g)*a/Math.max(e,1e-4),vt=Math.min(le*r.brakeBias,Ye*r.brakeBias*.96),It=Math.min(le*(1-r.brakeBias),Ye*(1-r.brakeBias)*.96),Ke,fe=D;if(ce>0){let Ft=ce*r.handForce*fe;Ke=-Ce*Math.min(Ft+It,Ye*.92),Ue>0&&ce<.5&&(Ke+=Math.min(Ue,fe*.35))}else Ke=ke(Ue-Ce*It,-fe,fe);let G=Fe,ve=ke(Ve-Ce*vt,-G,G),ye=ke(Math.abs(Ke)/Math.max(fe,1),0,1),ze=ke(Math.abs(ve)/Math.max(G,1),0,1),Be=Math.sqrt(Math.max(.015,1-r.longGrip*ye*ye));Be*=1-r.handGrip*ce;let at=ke((P-.06)/.74,0,1)*tf(.25,.9,Math.abs(R))*ke((Math.abs(g)-5.5)/5,0,1);Be*=1-.26*at;let wt=Math.sqrt(Math.max(.02,1-.86*ze*ze)),Jt=r.rearSteer?-ke(this.omega*Math.abs(g)*.0022,-1,1)*r.rearSteer*p:0,nn=-Bm(Ee,r.BF,r.CF,r.EF)*Fe*wt,Mt=-Bm(Ne+Jt,r.BR,r.CR,r.ER)*D*Be,sn=Math.cos(T),On=Math.sin(T),pr=Ke+ve*sn-nn*On,mr=Mt+ve*On+nn*sn;pr-=.5*1.2*r.CdA*Math.abs(g)*g,pr-=Ce*(Math.abs(g)>.05?r.Crr*a*9.81:0),mr-=x*(3+Math.abs(x)*2.2);let pi=n.locate(this.x,this.z,i,this._loc),ns=pi.frame;i=pi.s,this.s=pi.s,this.d=pi.d,this.roadY=ns.y,this.roadHeading=ns.h,this.grade=ns.grade;let Pi=ns.grade||0,_a=1/(1+Pi*Pi),Ma=this.yaw-ns.h,Bl=9.81*Pi*_a*Math.cos(Ma),Ol=9.81*Pi*_a*Math.sin(Ma)*-1,ba=pr/a+Bl,I=mr/a+Ol,j=ba*h+I*d,$=ba*u+I*f;if(m<1.4){let Ft=this.vx*d+this.vz*f,ut=Math.exp(-e*10*(1.4-m));j-=d*Ft*(1-ut)/e,$-=f*Ft*(1-ut)/e}let J=(-r.A*nn*sn+r.B*Mt)/r.Izz;J-=this.omega*(r.yawDamp+v*.95+(1-b)*1.8);let Te=-g*Math.tan(T)/o,De=nr(Te,this.omega+J*e,b),Oe=null,Ge=0,Ze=0;if(this.assist>0&&!this.reverse&&Math.abs(g)>4&&m>5&&(Math.abs(y)>.075||at>.2)){let Ft=Math.abs(y)>.02?Math.sign(y):-Math.sign(R),ut=-R*Ft,Ii=ke((C-.12)/.55,0,1),Us=Ii>.02,Tn;Us?(ut>=0?Tn=(.16+.26*ut)*(.5+.5*Ii):Tn=Math.max(.015,.16*(1-Math.abs(ut))*(.4+.6*Ii)),at>.02&&ut>0&&(Tn+=.12*at*ut)):at>.02&&ut>0?Tn=.07+.28*at*(.45+.55*ut):ut>=0?Tn=.07+.05*ut:Tn=.03,ce>.05&&(Tn+=.12*ce*(ut>=0?1:-.6)),Tn=Math.max(0,Tn);let Ns=Ft*Tn,as=y-Ns,os=ke(-(mr/a)/Math.max(g,4)-as*(5+1.8*at),-2.4,2.4),xr=this.assist*(Us?1:.72)*(ut<0?1.55:1)*(1+.3*at),vr=at>0?ke((at-.2)/.25,0,1)*ke((Math.abs(y)-.004)/.03,0,1)*ke(ut,0,1):0,Ro=Math.max(ke((Math.abs(y)-.075)/.07,0,1),vr),Co=(1-Math.exp(-e*(4.4+3.2*v)*xr))*Ro;De+=(os-De)*Co,Oe=os,Ge=Ns,Ze=ut}if(this.omega=ke(De,-4.6,4.6),this.yaw+=this.omega*e,this.vx+=j*e,this.vz+=$*e,!this.reverse&&C<.04&&P<.04&&Math.abs(g)<.95&&m<1.3){let Ft=Math.exp(-e*18);this.vx*=Ft,this.vz*=Ft,Math.hypot(this.vx,this.vz)<.32&&(this.vx=0,this.vz=0)}this.x+=this.vx*e,this.z+=this.vz*e;let We=n.locate(this.x,this.z,pi.s,this._loc2);this.s=We.s,this.d=We.d,this.roadY=We.frame.y;let St=We.frame,Mn=n.wallLeft!==void 0?n.wallLeft:Om.wallLeft,Kt=n.wallRight!==void 0?n.wallRight:Om.wallRight;this.crashCooldown>0&&(this.crashCooldown-=e),this.scrape=Math.max(0,this.scrape-e*3.2);{let Ft=Math.sin(St.h),ut=Math.cos(St.h),Ii=-ut,Us=Ft,Tn=this.vx*Ft+this.vz*ut,Ns=this.vx*Ii+this.vz*Us,as=0,os=0,xr=0,vr=0,Ro=!1,Co=2.06,df=.86;for(let pf=0;pf<2;pf++){let mf=this.yaw-St.h,gf=Math.cos(mf),xf=Math.sin(mf),vf=!1;for(let Po=0;Po<4;Po++){let Lo=Po<2?Co:-Co,Io=Po&1?-df:df,Do=Lo*gf+Io*xf,Ra=-Lo*xf+Io*gf,Uo=this.d+Ra,zn=0,Ca=0;if(Uo<Mn?(zn=1,Ca=Mn-Uo):Uo>Kt&&(zn=-1,Ca=Uo-Kt),!zn)continue;vf=!0,Ro=!0,this.x+=Ii*zn*Ca,this.z+=Us*zn*Ca,this.d+=zn*Ca;let S0=Ns-this.omega*Do,Pa=-zn*S0,zl=this.x+Math.sin(this.yaw)*Lo-Math.cos(this.yaw)*Io,Hl=this.z+Math.cos(this.yaw)*Lo+Math.sin(this.yaw)*Io;if(this.contactSide=zn>0?-1:1,this.contactX=zl,this.contactZ=Hl,Pa>.02){let kl=zn>0,E0=(kl?.26:.1)*tf(.5,5,Pa),yf=kl?.18:.32,No=r.Izz*(kl?2.6:3),Fo=(1+E0)*Pa/(1/a+Do*Do/No);Ns+=zn*Fo/a,this.omega-=Do*zn*Fo/No;let T0=Tn+this.omega*Ra,_f=ke(-T0/(1/a+Ra*Ra/No),-yf*Fo,yf*Fo);Tn+=_f/a,this.omega+=Ra*_f/No,Pa>as&&(as=Pa,os=zn>0?-1:1,xr=zl,vr=Hl)}os||(os=zn>0?-1:1,xr=zl,vr=Hl)}if(!vf)break}this.vx=Ft*Tn+Ii*Ns,this.vz=ut*Tn+Us*Ns,this.omega=ke(this.omega,-4.6,4.6),Ro&&(this.scrape=Math.max(this.scrape,ke(.34+as*.16,.34,1)),this.contactX=xr,this.contactZ=vr),os&&as>.8&&this.crashCooldown<=0&&(this.events.push({type:"impact",strength:as,side:os,x:xr,z:vr}),this.lastCollision=as,this.crashCooldown=.22)}let bn=this.yaw,Dt=Math.sin(bn),et=Math.cos(bn),wa=-Math.cos(bn),Nt=Math.sin(bn),Yn=this.vx*Dt+this.vz*et,Sa=this.vx*wa+this.vz*Nt,is=ba,gr=I;this.axFilt+=(ke(is,-14,14)-this.axFilt)*Math.min(1,e*11),this.ayFilt+=(ke(gr,-16,16)-this.ayFilt)*Math.min(1,e*9);let ot=this.susp,Li=ke(-this.axFilt*.0065,-.067,.058),Ea=ke(-this.ayFilt*.0048,-.072,.072),Dn=this.s,Ta=this.d,Ao=Math.cos(bn-St.h),Aa=Math.sin(bn-St.h),p0=r.A+r.B,ss=.8,rs=(Ft,ut)=>this._relief(Dn+Ft*Ao-ut*Aa,Ta+Ft*Aa+ut*Ao),m0=(rs(r.A*.9,-ss)+rs(r.A*.9,ss)+rs(-r.B*.9,-ss)+rs(-r.B*.9,ss))*.25*this.profile.relief,g0=(rs(r.A*.9,-ss)+rs(r.A*.9,ss)-(rs(-r.B*.9,-ss)+rs(-r.B*.9,ss)))/(2*p0)*this.profile.relief,uf=ke(m/16,0,1);ot.heaveT=m0*uf;let x0=168,v0=20,y0=190,_0=21,M0=205,b0=22;ot.heaveV+=(x0*(ot.heaveT-ot.heave)-v0*ot.heaveV)*e,ot.heave+=ot.heaveV*e,ot.pitchV+=(y0*(Li-ot.pitch)-_0*ot.pitchV)*e,ot.pitch+=ot.pitchV*e,ot.rollV+=(M0*(Ea-ot.roll)-b0*ot.rollV)*e,ot.roll+=ot.rollV*e,this.heave=ot.heave,this.pitch=ke(ot.pitch,-.11,.11),this.roll=ke(ot.roll,-.11,.11),this.bump=ke(g0*uf*60+ot.heaveV*.35,-1,1),this.vLong=Yn,this.vLat=Sa,this.speed=Math.hypot(this.vx,this.vz),this.beta=Math.abs(Yn)>1.5?Math.atan2(Sa,Math.abs(Yn)):0,this.alphaF=Ee,this.alphaR=Ne;let w0=Math.max(0,Ue-fe)/(fe+1);this.wheelSpin=ke(w0*2.2+(q?C*.55*(1-this.awd):0)+(Math.abs(Yn)<2.5&&C>.6?C*.35*(1-this.awd):0),-1,3),this.ax=ke(is,-14,14),this.ay=ke(gr,-16,16),this.driveF=Q,this.Dr=fe,this.Df=Fe,this.fx=St;let ff=Math.abs(ae);this.telemetry={speed:this.speed,vLong:this.vLong,vLat:this.vLat,beta:this.beta,alphaR:Ne,alphaF:Ee,steer:this.steer,wheelAngle:T,steerInput:this.steerIn,steerLimit:S,rpm:this.rpm,gear:this.gear,reverse:this.reverse,throttle:C,brake:P,hand:B,rearSlipSpeed:ff,wheelSpin:this.wheelSpin,shifting:H,drifting:this.speed>6.5&&Math.abs(this.beta)>.16&&!this.reverse,sliding:ff>2.2||Math.abs(this.beta)>.14,omegaCmd:Oe,bT:Ge,into:Ze,Fy:mr,Dr:fe,Df:Fe,frontLoad:Se,rearLoad:se,awd:this.awd,scrape:this.scrape,heave:this.heave,pitch:this.pitch,roll:this.roll,brakeDrift:at}}};function F1(s=2800){let e=pn(4242),t=new tn(1,1),n=new Ts;n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv);let i=new Float32Array(s*3),r=new Float32Array(s),a=new Float32Array(s);for(let l=0;l<s;l++)i[l*3]=e()*36,i[l*3+1]=e()*20,i[l*3+2]=e()*40,r[l]=e(),a[l]=.2+e()*e()*.72;n.setAttribute("aOffset",new Zt(i,3)),n.setAttribute("aSpeed",new Zt(r,1)),n.setAttribute("aLen",new Zt(a,1)),n.instanceCount=s,n.boundingSphere=new kt(new L,1e6);let o=new lt({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:Un,uniforms:{uTime:{value:0},uCam:{value:new L},uWind:{value:new L(2.6,0,1.1)},uOpacity:{value:.26},uColor:{value:new pe(12372690)}},vertexShader:`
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
    `}),c=new Ae(n,o);return c.frustumCulled=!1,c.renderOrder=9,c.name="rain",c}var nf=class{constructor(e,t=90){this.N=t,this.rng=pn(771);let n=new tn(1,1),i=this.geo=new Ts;i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("uv",n.attributes.uv),this.aPos=new Zt(new Float32Array(t*3),3),this.aData=new Zt(new Float32Array(t*3),3),this.aPos.setUsage(En),this.aData.setUsage(En),i.setAttribute("iPos",this.aPos),i.setAttribute("iData",this.aData),i.instanceCount=0,i.boundingSphere=new kt(new L,1e6);let r=new lt({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:vn,side:ct,uniforms:{},vertexShader:`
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
      `});this.mesh=new Ae(i,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.name="rainSplash",e.add(this.mesh),this.list=[];for(let a=0;a<t;a++)this.list.push({alive:!1,x:0,y:0,z:0,age:0,life:.4,size:.2,alpha:.7});this.cursor=0}spawn(e,t,n){let i=this.rng,r=null;for(let a=0;a<this.N;a++){let o=this.list[this.cursor];if(this.cursor=(this.cursor+1)%this.N,!o.alive){r=o;break}}r&&(r.alive=!0,r.x=e,r.y=t,r.z=n,r.age=0,r.life=.24+i()*.24,r.size=.11+i()*.15,r.alpha=.34+i()*.28)}update(e){let t=0,n=this.aPos.array,i=this.aData.array;for(let r=0;r<this.N;r++){let a=this.list[r];if(a.alive){if(a.age+=e,a.age>=a.life){a.alive=!1;continue}n[t*3]=a.x,n[t*3+1]=a.y,n[t*3+2]=a.z,i[t*3]=a.size,i[t*3+1]=a.age/a.life,i[t*3+2]=a.alpha,t++}}this.geo.instanceCount=t,this.aPos.needsUpdate=!0,this.aData.needsUpdate=!0}};function B1(s=520){let e=pn(31337),t=new tn(1,1),n=new Ts;n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv);let i=new Float32Array(s*3),r=new Float32Array(s*4);for(let c=0;c<s;c++)i[c*3]=e()*32,i[c*3+1]=e()*14,i[c*3+2]=e()*32,r[c*4]=e(),r[c*4+1]=.055+e()*.075,r[c*4+2]=e(),r[c*4+3]=e();n.setAttribute("aOff",new Zt(i,3)),n.setAttribute("aSeed",new Zt(r,4)),n.instanceCount=s,n.boundingSphere=new kt(new L,1e6);let a=new lt({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:Un,side:ct,uniforms:{uTime:{value:0},uCam:{value:new L},uAmount:{value:0},uTint:{value:new pe(1,.82,.88)}},vertexShader:`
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
    `}),o=new Ae(n,a);return o.frustumCulled=!1,o.renderOrder=8,o.name="petals",o}var _l=null;function O1(){if(_l)return _l;let s=document.createElement("canvas");s.width=256,s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(128,64,4,128,64,124);return t.addColorStop(0,"rgba(255,255,255,0.55)"),t.addColorStop(.45,"rgba(255,255,255,0.26)"),t.addColorStop(.8,"rgba(255,255,255,0.07)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.save(),e.translate(128,64),e.scale(1,.5),e.translate(-128,-64),e.fillRect(0,0,256,128),e.restore(),_l=new fn(s),_l}var Ml=class{constructor(e){this.scene=e,this.group=new At,this.group.name="weather",e.add(this.group),this.rain=F1(2800),this.group.add(this.rain),this.petals=B1(520),this.group.add(this.petals),this.splashes=new nf(e,90),this.rainAmt=1,this.petalAmt=0,this.mistScale=1,this.time=0,this.spawnAcc=0,this._f={};let t=pn(909);this.mists=[];let n=O1();for(let i=0;i<18;i++){let r=new Wi({map:n,color:14673380,transparent:!0,opacity:.05+t()*.065,depthWrite:!1,depthTest:!0,fog:!1,blending:Un,rotation:(t()-.5)*.5}),a=new _s(r),o=16+t()*22,c=o*(.32+t()*.16);a.scale.set(o,c,1),a.renderOrder=5,this.group.add(a),this.mists.push({s:a,x:(t()-.5)*46,y:-1.5+t()*9,z:-40+t()*62,vx:.5+t()*1.1,vz:-.25-t()*.5,base:a.material.opacity,ph:t()*6.28})}}setRainAmount(e){this.rainAmt=Math.max(0,Math.min(1,e)),this.rain.material.uniforms.uOpacity.value=.26*this.rainAmt,this.rain.visible=this.rainAmt>.01}setMode(e){if(!e)return;this.setRainAmount(e.rain),this.petalAmt=e.petals||0;let t=this.petals.material.uniforms;t.uAmount.value=this.petalAmt,this.petals.visible=this.petalAmt>.01,e.id==="fuji"?t.uTint.value.setRGB(1,.86,.9):e.id==="sakura"?t.uTint.value.setRGB(1,.8,.87):t.uTint.value.setRGB(1,.82,.88),this.mistScale=e.mistScale??1;for(let n of this.mists)n.s.material.color.set(e.mist??14673380),n.s.material.opacity=n.base*this.mistScale}update(e,t,n,i){this.time+=e;let r=this.rain.material.uniforms;r.uTime.value=this.time,r.uCam.value.copy(t.position);let a=this.petals.material.uniforms;a.uTime.value=this.time,a.uCam.value.copy(t.position);let o=t.position.x,c=t.position.y,l=t.position.z;for(let h of this.mists){h.x+=h.vx*e,h.z+=h.vz*e,h.x>26&&(h.x-=52),h.z<-46&&(h.z+=72);let u=h.s;u.position.set(o+h.x,c+h.y+Math.sin(this.time*.21+h.ph)*.6,l+h.z),u.material.opacity=h.base*this.mistScale*(.8+.2*Math.sin(this.time*.33+h.ph))}if(n&&i!==void 0){this.spawnAcc+=e*78*this.rainAmt;let h=0,u=this.splashes.rng,d=this._f;for(;this.spawnAcc>=1&&h++<5;){this.spawnAcc-=1;let f=i-3+u()*u()*34,g=-4.15+u()*8.3;n.frameAt(f,d);let x=g,m=d.y+.012-Math.abs(x)*.006+(1-Math.abs(x)/4.3)*.035+.012;this.splashes.spawn(d.x+d.rx*x,m,d.z+d.rz*x)}}this.splashes.update(e)}};var Ps=340;function z1(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=pn(1337);t.globalCompositeOperation="lighter";for(let i=0;i<96;i++){let r=n()*Math.PI*2,a=Math.sqrt(n())*256*.235,o=256*.5+Math.cos(r)*a,c=256*.5+Math.sin(r)*a*.94,l=256*(.09+n()*.16),h=t.createRadialGradient(o,c,0,o,c,l),u=.05+n()*.085;h.addColorStop(0,`rgba(255,255,255,${u})`),h.addColorStop(.55,`rgba(255,255,255,${u*.55})`),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.beginPath(),t.arc(o,c,l,0,Math.PI*2),t.fill()}{let i=document.createElement("canvas");i.width=i.height=256;let r=i.getContext("2d");r.globalCompositeOperation="lighter";for(let o=0;o<46;o++){let c=n()*Math.PI*2,l=Math.sqrt(n())*256*.2,h=256*.5+Math.cos(c)*l,u=256*.5+Math.sin(c)*l*.92,d=256*(.17+n()*.15),f=r.createRadialGradient(h,u,d*.2,h,u,d);f.addColorStop(0,"rgba(255,255,255,0.95)"),f.addColorStop(.62,"rgba(255,255,255,0.72)"),f.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=f,r.beginPath(),r.arc(h,u,d,0,Math.PI*2),r.fill()}t.globalCompositeOperation="destination-in",t.drawImage(i,0,0);let a=t.createRadialGradient(256*.5,256*.5,256*.27,256*.5,256*.5,256*.495);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(0,0,256,256),t.globalCompositeOperation="source-over"}{let i=t.getImageData(0,0,256,256);for(let r=0;r<i.data.length;r+=4)i.data[r+3]=Math.min(255,Math.round(255*Math.pow(i.data[r+3]/255,.7)*1.3));t.putImageData(i,0,0)}return new fn(e)}function H1(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,244,210,0.95)"),t.addColorStop(.42,"rgba(255,170,70,0.42)"),t.addColorStop(1,"rgba(255,110,20,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new fn(s)}var bl=class{constructor(e,t,n){this.scene=e,this.rng=pn(2024),this.floorY=.03;let i=new tn(1,1),r=this.geo=new Ts;r.index=i.index,r.setAttribute("position",i.attributes.position),r.setAttribute("uv",i.attributes.uv),this.aPos=new Zt(new Float32Array(Ps*3),3),this.aData=new Zt(new Float32Array(Ps*4),4),this.aTint=new Zt(new Float32Array(Ps*3),3),this.aPos.setUsage(En),this.aData.setUsage(En),this.aTint.setUsage(En),r.setAttribute("iPos",this.aPos),r.setAttribute("iData",this.aData),r.setAttribute("iTint",this.aTint),r.instanceCount=0,r.boundingSphere=new kt(new L,1e6);let a=new lt({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:Un,uniforms:{uMap:{value:z1()},uFogColor:{value:new pe(t)},uFogDensity:{value:n}},vertexShader:`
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
      `});this.mesh=new Ae(r,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.name="smoke",e.add(this.mesh),this.P=[];for(let l=0;l<Ps;l++)this.P.push({alive:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:1,s0:.5,s1:2,a0:.4,rot:0,rotV:0,drag:1.8,rise:.4,r:1,g:1,b:1,grow:.7,fadeIn:.12,seed:0});this.cursor=0;let o=150;this.sparks={N:o,list:[],cursor:0};let c=new He;this.spPos=new Float32Array(o*3).fill(-9999),this.spCol=new Float32Array(o*3),c.setAttribute("position",new Ie(this.spPos,3)),c.setAttribute("color",new Ie(this.spCol,3)),this.sparkPoints=new $r(c,new Zs({map:H1(),color:16777215,vertexColors:!0,size:.13,sizeAttenuation:!0,transparent:!0,opacity:1,blending:vn,depthWrite:!1,fog:!1})),this.sparkPoints.frustumCulled=!1,this.sparkPoints.renderOrder=8,e.add(this.sparkPoints);for(let l=0;l<o;l++)this.sparks.list.push({alive:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:.5,heat:1})}setFog(e,t){this.mesh.material.uniforms.uFogColor.value.set(e),this.mesh.material.uniforms.uFogDensity.value=t}clear(){for(let t of this.P)t.alive=!1;this.cursor=0,this.geo.instanceCount=0;for(let t of this.sparks.list)t.alive=!1;let e=this.spPos;for(let t=0;t<e.length;t++)e[t]=-9999;this.spCol.fill(0),this.sparkPoints.geometry.attributes.position.needsUpdate=!0,this.sparkPoints.geometry.attributes.color.needsUpdate=!0}_emit(e,t,n,i,r,a,o){let c=null;for(let h=0;h<Ps;h++){let u=this.P[this.cursor];if(this.cursor=(this.cursor+1)%Ps,!u.alive){c=u;break}}c||(c=this.P[this.cursor],this.cursor=(this.cursor+1)%Ps),c.alive=!0,c.x=e,c.y=t,c.z=n,c.vx=i,c.vy=r,c.vz=a,c.age=0,c.life=o.life,c.s0=o.s0,c.s1=o.s1,c.a0=o.a0,c.rot=o.rot??this.rng()*6.28,c.rotV=o.rotV??(this.rng()-.5)*.8,c.drag=o.drag??1.9,c.rise=o.rise??.55,c.grow=o.grow??.72,c.fadeIn=o.fadeIn??.1,c.seed=this.rng();let l=o.tint||[1,1,1];return c.r=l[0],c.g=l[1],c.b=l[2],c}tyreSmoke(e,t,n,i,r,a,o,c=1){let l=this.rng,h=c>.9?2:1;for(let u=0;u<h;u++){let d=.55+l()*1.4;this._emit(e+(l()-.5)*.42,t+.08+l()*.14,n+(l()-.5)*.48,i*.52+a*d*.8+(l()-.5)*.8,.34+l()*.74,r*.52+o*d*.8+(l()-.5)*.8,{life:1.15+l()*1.1,s0:.34+l()*.22,s1:1.9+l()*1.55,a0:(.44+l()*.18)*(.6+.4*c),tint:[.95+l()*.04,.96+l()*.03,.98+l()*.02],drag:1.85+l()*.5,rise:.4+l()*.36,grow:.68,fadeIn:.04,rotV:(l()-.5)*1})}}tyreMist(e,t,n,i,r,a,o,c=1){let l=this.rng;this._emit(e+(l()-.5)*.6,t+.05+l()*.08,n+(l()-.5)*.6,i*.46+a*(.5+l()*1),.08+l()*.24,r*.46+o*(.5+l()*1),{life:1.5+l()*1.15,s0:.3+l()*.2,s1:2.5+l()*1.8,a0:(.17+l()*.12)*(.5+.5*c),tint:[.9+l()*.04,.92+l()*.03,.95+l()*.02],drag:1.5+l()*.4,rise:.08+l()*.14,grow:.86,fadeIn:.12,rotV:(l()-.5)*.5})}spray(e,t,n,i,r,a=1){let o=this.rng;this._emit(e+(o()-.5)*.3,t+.06,n+(o()-.5)*.3,i*.36+(o()-.5)*.9,.6+o()*.9*a,r*.36+(o()-.5)*.9,{life:.55+o()*.62,s0:.22+o()*.18,s1:1.25+o()*1.05,a0:.13+o()*.09,tint:[.86,.9,.95],drag:2.3,rise:.25,grow:.8,fadeIn:.08,rotV:(o()-.5)*.6})}burst(e,t,n,i,r,a=1){let o=this.rng,c=Math.min(10,3+Math.floor(a*1.6));for(let l=0;l<c;l++){let h=(.8+o()*2.6)*(.5+a);this._emit(e,t+.1+o()*.3,n,i*h+(o()-.5)*2.2,.6+o()*1.8,r*h+(o()-.5)*2.2,{life:.75+o()*.75,s0:.3+o()*.25,s1:1.5+o()*1.35,a0:.22+o()*.15,tint:[.88,.88,.86],drag:2.4,rise:.15,grow:.74,fadeIn:.03,rotV:(o()-.5)*1.8})}}sparkBurst(e,t,n,i,r,a=1){let o=this.rng,c=this.sparks,l=Math.min(28,7+Math.floor(a*8));for(let h=0;h<l;h++){let u=c.list[c.cursor];c.cursor=(c.cursor+1)%c.N,u.alive=!0,u.age=0,u.life=.28+o()*.55,u.x=e,u.y=t+o()*.15,u.z=n;let d=1.2+o()*4.8*Math.min(2.4,.6+a);u.vx=(i+(o()-.5)*1.3)*d,u.vy=.8+o()*2.9,u.vz=(r+(o()-.5)*1.3)*d,u.heat=.75+o()*.35}}update(e){let t=0,n=this.aPos.array,i=this.aData.array,r=this.aTint.array;for(let l=0;l<Ps;l++){let h=this.P[l];if(!h.alive)continue;if(h.age+=e,h.age>=h.life){h.alive=!1;continue}let u=Math.exp(-h.drag*e);h.vx*=u,h.vz*=u,h.vy=h.vy*u+h.rise*e,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e,h.rot+=h.rotV*e;let d=h.age/h.life,f=1-Math.pow(1-d,1.9),g=h.s0+(h.s1-h.s0)*f*(.6+.4*h.grow+(1-h.grow)*.5),x=Math.min(1,d/Math.max(.001,h.fadeIn)),m=Math.pow(Math.max(0,1-d),1.55),p=h.a0*x*m;p<.003||(n[t*3]=h.x,n[t*3+1]=h.y,n[t*3+2]=h.z,i[t*4]=g,i[t*4+1]=h.rot,i[t*4+2]=p,i[t*4+3]=h.seed,r[t*3]=h.r,r[t*3+1]=h.g,r[t*3+2]=h.b,t++)}this.geo.instanceCount=t,this.aPos.needsUpdate=!0,this.aData.needsUpdate=!0,this.aTint.needsUpdate=!0,this.aPos.addUpdateRange?.(0,t*3);let a=this.sparks,o=this.spPos,c=this.spCol;for(let l=0;l<a.N;l++){let h=a.list[l];if(!h.alive){o[l*3+1]=-9999;continue}if(h.age+=e,h.age>=h.life){h.alive=!1,o[l*3+1]=-9999,c[l*3]=c[l*3+1]=c[l*3+2]=0;continue}h.vy-=12.5*e,h.vx*=.985,h.vz*=.985,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e;let u=this.floorY!==void 0?this.floorY:.03;h.y<u&&(h.y=u,h.vy=Math.abs(h.vy)*.35,h.vx*=.6,h.vz*=.6),o[l*3]=h.x,o[l*3+1]=h.y,o[l*3+2]=h.z;let d=1-h.age/h.life,f=d*d*h.heat;c[l*3]=Math.min(1.6,1.55*f+.08*d),c[l*3+1]=Math.min(1.2,.95*f*d+.16*f),c[l*3+2]=Math.min(1,.5*f*f*d)}this.sparkPoints.geometry.attributes.position.needsUpdate=!0,this.sparkPoints.geometry.attributes.color.needsUpdate=!0}};var sf={ae86:{lz:-2.3,lx:.6,half:.25,life:.78,power:.46},r34:{lz:-2.48,lx:.62,half:.21,life:.62,power:.26}},pa=96,ir=2,k1=4.3,G1=.045;function Hm(s,e){return s.y+.012-Math.abs(e)*.006+(1-Math.min(1,Math.abs(e)/k1))*.035+.034}var V1=`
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
`,W1=`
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
`,wl=class{constructor(e){this.time=0,this.gain=1,this.carGain=1,this.carId="ae86",this.pts=[[],[]],this.travel=[0,0],this.intensity=0,this.boostVis=0;let t=ir*pa*2;this.pos=new Float32Array(t*3),this.uv=new Float32Array(t*2),this.data=new Float32Array(t*3);for(let a=0;a<t;a++)this.data[a*3]=-1e3;let n=new Uint16Array((pa-1)*ir*6),i=0;for(let a=0;a<pa-1;a++)for(let o=0;o<ir;o++){let c=o*pa*2+a*2;n[i++]=c,n[i++]=c+2,n[i++]=c+1,n[i++]=c+1,n[i++]=c+2,n[i++]=c+3}let r=this.geometry=new He;r.setAttribute("position",new Ie(this.pos,3).setUsage(En)),r.setAttribute("uv",new Ie(this.uv,2).setUsage(En)),r.setAttribute("aData",new Ie(this.data,3).setUsage(En)),r.setIndex(new Ie(n,1)),r.setDrawRange(0,0),r.boundingSphere=new kt(new L,1e6),this.material=new lt({uniforms:{uTime:{value:0},uColor:{value:new pe(.86,.045,.02)},uHead:{value:new me(0,0)}},vertexShader:V1,fragmentShader:W1,transparent:!0,depthWrite:!1,depthTest:!0,blending:vn,side:ct,fog:!1,toneMapped:!0}),this.mesh=new Ae(r,this.material),this.mesh.name="tailTrail",this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.matrixAutoUpdate=!1,e.add(this.mesh),this._loc={}}setCar(e){sf[e]&&(this.carId=e,this.clear())}clear(){for(let e=0;e<ir;e++)this.pts[e].length=0,this.travel[e]=0;this.intensity=0,this.geometry.setDrawRange(0,0)}update(e,t){this.time+=e,t&&this._emit(e,t),this._flush(),this.material.uniforms.uTime.value=this.time}_emit(e,t){let n=sf[t.car]||sf.ae86,i=Math.max(0,t.speed||0),r=Math.max(0,t.brake||0),a=Math.max(0,t.hand||0),o=1+Math.min(1.5,r*.85+a*.6);this.boostVis=o;let c=Math.min(1,i/6.5),l=this.gain*this.carGain*n.power*c*c*(.42+.36*o+.16*c);if(this.intensity=l,c<=.001)return;let h=t.road,u=t.s-1.8,d=t.yaw,f=Math.sin(d),g=Math.cos(d),x=-Math.cos(d),m=Math.sin(d),p=n.half*(.82+.14*o+.1*Math.min(1,i/26)),y=t.x+f*n.lz,v=t.z+g*n.lz,b=this._loc,R=!1;for(let w=0;w<ir;w++){let E=w===0?-1:1,S=y+x*(n.lx*E),_=v+m*(n.lx*E);h.locate(S,_,u,b);let M=b.frame,U=b.d,F=Math.max(-4.26,Math.min(4.26,U-p)),N=Math.max(-4.26,Math.min(4.26,U+p)),T=M.x+M.rx*U,C=M.z+M.rz*U,P=this.pts[w],B=P[P.length-1],z=B?Math.hypot(T-B.cx,C-B.cz):1e9;B&&(z>5.5||this.time-B.t>.7)&&(P.length=0);let O=P[P.length-1];if(!(O&&z<G1)){for(O&&(this.travel[w]+=z),P.push({cx:T,cz:C,xl:M.x+M.rx*F,zl:M.z+M.rz*F,yl:Hm(M,F),xr:M.x+M.rx*N,zr:M.z+M.rz*N,yr:Hm(M,N),t:this.time,inten:l,life:n.life,v:this.travel[w]*.55});P.length>pa;)P.shift();R=!0}}R&&(this._dirty=!0)}_flush(){let e=Math.min(this.pts[0].length,this.pts[1].length);if(e<2){this.geometry.setDrawRange(0,0);return}let t=this.pos,n=this.uv,i=this.data;for(let a=0;a<ir;a++){let o=this.pts[a],c=a*pa*2,l=o.length-e;for(let h=0;h<e;h++){let u=o[l+h],d=(c+h*2)*3,f=(c+h*2)*2;t[d]=u.xl,t[d+1]=u.yl,t[d+2]=u.zl,t[d+3]=u.xr,t[d+4]=u.yr,t[d+5]=u.zr,n[f]=0,n[f+1]=u.v,n[f+2]=1,n[f+3]=u.v,i[d]=u.t,i[d+1]=u.inten,i[d+2]=u.life,i[d+3]=u.t,i[d+4]=u.inten,i[d+5]=u.life}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.uv.needsUpdate=!0,this.geometry.attributes.aData.needsUpdate=!0,this.geometry.setDrawRange(0,(e-1)*ir*6);let r=this.material.uniforms.uHead.value;r.x=this.travel[0]*.55,r.y=this.travel[1]*.55}};var km={ae86:{lx:.695,lz:-1.135,half:.105,life:26,power:1},r34:{lx:.745,lz:-1.33,half:.115,life:24,power:.9}},xo=1200,ma=2,sr=4.3,X1=.09,Gm=.28;function Vm(s,e,t){return Math.max(e,Math.min(t,s))}function Wm(s,e){return s.y+.012-Math.abs(e)*.006+(1-Math.min(1,Math.abs(e)/sr))*.035+.04}var q1=`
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
`,Y1=`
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
`,Sl=class{constructor(e,t,n){this.time=0,this.intensity=0,this.emitting=!1,this.pts=[[],[]],this.travel=[0,0],this.lastT=[-1,-1],this._loc={};let i=ma*xo*2;this.pos=new Float32Array(i*3),this.uv=new Float32Array(i*2),this.data=new Float32Array(i*3),this.idx=new Uint16Array((xo-1)*ma*6);let r=this.geometry=new He;r.setAttribute("position",new Ie(this.pos,3).setUsage(En)),r.setAttribute("uv",new Ie(this.uv,2).setUsage(En)),r.setAttribute("aData",new Ie(this.data,3).setUsage(En)),r.setIndex(new Ie(this.idx,1).setUsage(En)),r.setDrawRange(0,0),r.boundingSphere=new kt(new L,1e6),this.material=new lt({uniforms:{uTime:{value:0},uColor:{value:new pe(.012,.011,.009)},fogColor:{value:new pe(t)},fogDensity:{value:n}},vertexShader:q1,fragmentShader:Y1,transparent:!0,depthWrite:!1,depthTest:!0,blending:Un,side:ct,toneMapped:!0}),this.mesh=new Ae(r,this.material),this.mesh.name="skidMarks",this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.matrixAutoUpdate=!1,e.add(this.mesh)}clear(){for(let e=0;e<ma;e++)this.pts[e].length=0,this.travel[e]=0,this.lastT[e]=-1;this.intensity=0,this.emitting=!1,this.geometry.setDrawRange(0,0)}update(e,t){this.time+=e,this._prune(),t&&this._emit(t),this._dirty&&(this._flush(),this._dirty=!1),this.material.uniforms.uTime.value=this.time}_prune(){for(let e=0;e<ma;e++){let t=this.pts[e];for(;t.length&&(this.time-t[0].t>t[0].life||t.length>xo);)t.shift(),this._dirty=!0}}_emit(e){let t=km[e.car]||km.ae86,n=Math.abs(e.vLat||0),i=Math.max(0,e.wheelSpin||0),r=Math.max(0,e.hand||0),a=Math.max(0,e.brake||0),o=Math.max(0,e.throttle||0),c=Math.max(0,n-.85)/4.2,l=Math.max(0,i-.08)*.85,h=c+l+r*.95+Math.max(0,a-.78)*2.6,u=Math.max(0,e.speed||0),d=u>1.2?Vm((u-1.2)/4,.25,1):i>.25&&o>.4?.7:0,f=Vm(h*d*t.power,0,1);this.intensity=f;let g=f>.06;if(this.emitting=g,!g)return;let x=e.road,m=e.yaw,p=Math.sin(m),y=Math.cos(m),v=-Math.cos(m),b=Math.sin(m),R=t.half,w=this._loc,E=!1;for(let S=0;S<ma;S++){let _=S===0?-1:1,M=e.x+p*t.lz+v*(t.lx*_),U=e.z+y*t.lz+b*(t.lx*_);x.locate(M,U,e.s,w);let F=w.frame,N=Math.max(-sr+.18,Math.min(sr-.18,w.d)),T=Math.max(-sr+.03,Math.min(sr-.03,N-R)),C=Math.max(-sr+.03,Math.min(sr-.03,N+R)),P=F.x+F.rx*N,B=F.z+F.rz*N,z=this.pts[S],O=z[z.length-1],W=O?Math.hypot(P-O.cx,B-O.cz):1e9;if(O&&W<X1&&this.time-O.t<Gm)continue;let Y=!O||this.time-O.t>Gm||W>6;O&&Y?this.travel[S]=0:O&&(this.travel[S]+=W),z.push({cx:P,cz:B,xl:F.x+F.rx*T,yl:Wm(F,T),zl:F.z+F.rz*T,xr:F.x+F.rx*C,yr:Wm(F,C),zr:F.z+F.rz*C,t:this.time,inten:f,life:t.life,brk:Y,v:this.travel[S]*.5}),this.lastT[S]=this.time,E=!0}E&&(this._dirty=!0)}_flush(){let e=this.pos,t=this.uv,n=this.data,i=this.idx,r=0;for(let a=0;a<ma;a++){let o=this.pts[a],c=Math.min(o.length,xo),l=o.length-c,h=a*xo;for(let u=0;u<c;u++){let d=o[l+u],f=(h+u)*2,g=f*3,x=f*2;if(e[g]=d.xl,e[g+1]=d.yl,e[g+2]=d.zl,e[g+3]=d.xr,e[g+4]=d.yr,e[g+5]=d.zr,t[x]=0,t[x+1]=d.v,t[x+2]=1,t[x+3]=d.v,n[g]=d.t,n[g+1]=d.inten,n[g+2]=d.life,n[g+3]=d.t,n[g+4]=d.inten,n[g+5]=d.life,u>0&&!d.brk){let m=(h+u-1)*2,p=(h+u)*2;i[r++]=m,i[r++]=p,i[r++]=m+1,i[r++]=m+1,i[r++]=p,i[r++]=p+1}}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.uv.needsUpdate=!0,this.geometry.attributes.aData.needsUpdate=!0,this.geometry.index.needsUpdate=!0,this.geometry.setDrawRange(0,r)}};var El=class{constructor(){this.ctx=null,this.started=!1,this.volume=.62,this.muted=!1,this.ready=!1,this.levels={engine:0,screech:0,wind:0},this.rain=new Audio("assets/audio/ambient-rain.mp3"),this.rain.loop=!0,this.rain.preload="none",this.rain.volume=.3,this.brakeGain=null,this.brakeNodes=null}ensure(){if(this.ctx)return!0;try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;let t=this.ctx=new e,n=this.master=t.createGain();n.gain.value=this.volume;let i=t.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=18,i.ratio.value=4,i.attack.value=.006,i.release.value=.22,n.connect(i),i.connect(t.destination);let r=Math.floor(t.sampleRate*2.1),a=t.createBuffer(1,r,t.sampleRate),o=a.getChannelData(0),c=12345;for(let b=0;b<r;b++)c=Math.imul(c,1664525)+1013904223|0,o[b]=(c>>>9&32767)/16384-1;this.noiseBuf=a;let l=()=>{let b=t.createBufferSource();return b.buffer=a,b.loop=!0,b.start(),b};this.synthBus=t.createGain(),this.synthBus.gain.value=1,this.synthBus.connect(n),this.loadEngine();let h=l(),u=t.createBiquadFilter();u.type="bandpass",u.frequency.value=1250,u.Q.value=1.6;let d=t.createBiquadFilter();d.type="peaking",d.frequency.value=2300,d.gain.value=5,d.Q.value=1.2;let f=this.scG=t.createGain();f.gain.value=1e-4,h.connect(u),u.connect(d),d.connect(f),f.connect(this.synthBus),this.scBp=u;let g=l(),x=t.createBiquadFilter();x.type="lowpass",x.frequency.value=420,x.Q.value=.4;let m=this.wG=t.createGain();m.gain.value=1e-4,g.connect(x),x.connect(m),m.connect(this.synthBus);let p=l(),y=t.createBiquadFilter();y.type="bandpass",y.frequency.value=950,y.Q.value=.6;let v=this.sG=t.createGain();return v.gain.value=1e-4,p.connect(y),y.connect(v),v.connect(this.synthBus),this.buildBrake(),this.ready=!0,!0}catch(e){return console.warn("audio init failed",e),!1}}engineParams(e){return{cylinderCount:e,intakeWaveguideLength:100,exhaustWaveguideLength:100,extractorWaveguideLength:100,intakeOpenReflectionFactor:.01,intakeClosedReflectionFactor:.95,exhaustOpenReflectionFactor:.01,exhaustClosedReflectionFactor:.95,ignitionTime:.016,straightPipeWaveguideLength:128,straightPipeReflectionFactor:.01,mufflerElementsLength:[10,15,20,25],action:.1,outletWaveguideLength:5,outletReflectionFactor:.01}}loadEngine(){let e=this.ctx;this.engineLoading||this.engineNode||!e.audioWorklet||!e.audioWorklet.addModule||(this.engineLoading=!0,e.audioWorklet.addModule("assets/audio/engine-worklet.js?v=2").then(()=>{let t=this.engineParams(4),n=new AudioWorkletNode(e,"engine-sound-processor",{numberOfInputs:0,numberOfOutputs:4,outputChannelCount:[1,1,1,1],processorOptions:{...t,cylinders:t.cylinderCount}}),i=e.createGain();i.gain.value=.02;let r=e.createGain();r.gain.value=.042;let a=e.createGain();a.gain.value=.04;let o=e.createGain();o.gain.value=.105;let c=e.createGain();c.gain.value=1;let l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=4800,l.Q.value=.6;let h=e.createBiquadFilter();h.type="highpass",h.frequency.value=55,h.Q.value=.7;let u=e.createBiquadFilter();u.type="peaking",u.frequency.value=520,u.Q.value=.7,u.gain.value=4.5;let d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=4600,d.Q.value=.6,n.connect(i,0),n.connect(r,1),n.connect(a,2),n.connect(o,3),i.connect(l),l.connect(c),r.connect(c),a.connect(c),o.connect(h),h.connect(u),u.connect(d),d.connect(c),c.connect(this.synthBus),this.engineNode=n,this.engineOut=c,this.engineGains={intake:i,block:r,outlet:a,rasp:o},this.engineRpmParam=n.parameters.get("rpm"),this.engineThrottleParam=n.parameters.get("throttle"),this.engineRpmParam&&(this.engineRpmParam.value=900),this.engineThrottleParam&&(this.engineThrottleParam.value=0),this.engineCyl=4,this.engineLoading=!1}).catch(()=>{this.engineLoading=!1}))}buildBrake(){let e=this.ctx,t=this.brakeGain=e.createGain();t.gain.value=1e-4,t.connect(this.synthBus);let n=e.createGain();n.gain.value=1;let i=e.createGain();i.gain.value=.62,n.connect(i),i.connect(t);let r=e.createOscillator();r.type="sawtooth",r.frequency.value=1380;let a=e.createOscillator();a.type="square",a.frequency.value=2070;let o=e.createGain();o.gain.value=.5;let c=e.createGain();c.gain.value=.2;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1760,l.Q.value=1.5;let h=e.createGain();h.gain.value=.55,r.connect(o),o.connect(l),a.connect(c),c.connect(l),l.connect(h),h.connect(n);let u=e.createBufferSource();u.buffer=this.noiseBuf,u.loop=!0;let d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=2620,d.Q.value=18;let f=e.createGain();f.gain.value=.55,u.connect(d),d.connect(f),f.connect(n);let g=e.createOscillator();g.type="sawtooth",g.frequency.value=34;let x=e.createGain();x.gain.value=.38,g.connect(x),x.connect(i.gain),r.start(),a.start(),u.start(),g.start(),this.brakeNodes={o1:r,o2:a,bp:l,nbp:d,lfo:g,am:i,pre:n}}syncRain(){let e=this.rain;if(e)if(this.started&&!this.muted){if(e.paused){let t=e.play();t&&t.catch&&t.catch(()=>{})}}else e.paused||e.pause()}start(){this.ensure()&&(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.started=!0,this.syncRain())}setMuted(e){this.muted=!!e,this.master&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.03),this.muted&&this.brakeGain&&this.brakeGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.03),this.syncRain()}update(e,t){if(!this.ready||!this.started||this.ctx.state!=="running")return;let n=this.ctx.currentTime,i=Pe(e.rpm||900,700,8600),r=Pe(e.throttle||0,0,1),a=Pe(e.speed||0,0,80),o=Pe(e.slip||0,0,1.4);if(this.engineNode){let l=e.car==="r34"?6:4;this.engineCyl!==l&&(this.engineCyl=l,this.engineNode.port.postMessage(this.engineParams(l))),this.engineRpmParam&&this.engineRpmParam.setTargetAtTime(i,n,.03),this.engineThrottleParam&&this.engineThrottleParam.setTargetAtTime(r,n,.03),this.engineOut&&this.engineOut.gain.setTargetAtTime((e.reverse?.75:1)*(.72+r*.18+i/8600*.16),n,.05),this.engineGains&&this.engineGains.outlet.gain.setTargetAtTime(l===6?.03:.04,n,.05)}let c=Pe(o,0,1.25);if(this.scG.gain.setTargetAtTime(c*.16*(.7+.3*Math.sin(n*31)*.2+.15),n,.05),this.scBp.frequency.setTargetAtTime(1050+a*22+c*420,n,.08),this.wG.gain.setTargetAtTime(Pe(a/42,0,1.2)*.11,n,.08),this.sG.gain.setTargetAtTime(Pe(a/30,0,1.1)*.075+c*.04,n,.06),this.brakeGain&&this.brakeNodes){let h=(e.reverse?0:Pe(e.brake||0,0,1))*Pe(a/1.5,0,1),u=this.brakeNodes,d=1220+Math.min(a,34)*13;u.o1.frequency.setTargetAtTime(d,n,.04),u.o2.frequency.setTargetAtTime(d*1.5,n,.04),u.bp.frequency.setTargetAtTime(d*1.28,n,.05),u.nbp.frequency.setTargetAtTime(d*1.9,n,.05),u.lfo.frequency.setTargetAtTime(18+a*1.1,n,.06),this.brakeGain.gain.setTargetAtTime(h>.02?1e-4+h*.2:1e-4,n,h>.02?.03:.06)}this.levels={engine:this.engineOut?+this.engineOut.gain.value.toFixed(2):0,screech:c,wind:a}}};var Xm=s=>document.getElementById(s);function vo(s,e){return String(Math.floor(s)).padStart(e,"0")}function qm(s){s=Math.max(0,s);let e=Math.floor(s/60),t=Math.floor(s%60),n=Math.floor(s*100%100);return`${vo(e,2)}:${vo(t,2)}:${vo(n,2)}`}var Tl=class{constructor(){this.el={};for(let n of["hud","rpmBars","gearHud","speedHud","rpmHud","timeHud","totalScoreHud","bestHud","titleBest","runFill","resetBtn","centerMessage","centerTitle","centerSub","toast","startScreen","resultsScreen","loadingScreen","loadStatus","startBtn","restartBtn","garagePanel","garageClose","carFileBtn","carFileInput","resultsGarageBtn","crashFlash","titleBackdrop","finalScore","finalBest","finalTime","finalSpeed","pauseScreen","pauseModes","pauseMuteBtn","studioTitle","specYear","specName","specEngine","specPower","specWeight","specZero","specTop","specTorque","specDrive","specGear","specBarPower","specBarGrip","specBarDrift","specBarWeight"])this.el[n]=Xm(n);let e=this.el.rpmBars;this.bars=[];let t=14;if(e){e.innerHTML="";for(let n=0;n<t;n++){let i=document.createElement("i");n>=9&&i.classList.add("red"),e.appendChild(i),this.bars.push(i)}}this.N=t,this._last={rpmLit:-1,gear:"",speed:"",rpm:"",time:"",score:"",best:"",runFill:-1},this._msgTimer=0,this._toastTimer=0}setLoading(e){this.el.loadStatus&&(this.el.loadStatus.textContent=e)}setBest(e){let t=String(Math.max(0,Math.round(e||0)));this.el.bestHud&&(this.el.bestHud.textContent=t),this.el.titleBest&&(this.el.titleBest.textContent=t),this._last.best=t}showHud(e){this.el.hud&&(this.el.hud.classList.toggle("is-hidden",!e),this.el.hud.setAttribute("aria-hidden",e?"false":"true"))}setTitleMode(e){document.body.classList.toggle("title-mode",e)}showScreen(e,t){let n=this.el[e]||Xm(e);n&&n.classList.toggle("is-hidden",!t)}setStudioSpecs(e,t){if(!t)return;let n=this.el,i=(o,c)=>{n[o]&&(n[o].textContent=c)};i("specYear",t.year),i("specName",t.name),i("specEngine",t.engine),i("specPower",t.power),i("specWeight",t.weight),i("specZero",t.zero.toFixed(2)),i("specTop",t.top),i("specTorque",t.torque),i("specDrive",t.drive),i("specGear",t.gearbox),i("studioTitle",t.title||t.code||"");let r=t.weights||{},a=o=>`${Math.round(Math.max(0,Math.min(1,o||0))*100)}%`;n.specBarPower&&(n.specBarPower.style.width=a(Math.max(r.power||0,(r.zero||0)*.82))),n.specBarGrip&&(n.specBarGrip.style.width=a(r.grip)),n.specBarDrift&&(n.specBarDrift.style.width=a(r.drift)),n.specBarWeight&&(n.specBarWeight.style.width=a(r.weight)),document.body.dataset.car=e}_setRpm(e,t){let n=Math.ceil(Math.min(1,Math.max(0,(e-800)/7300))*this.N),i=Math.max(0,Math.min(this.N,n));if(i===this._last.rpmLit)return;let r=this._last.rpmLit;this._last.rpmLit=i;for(let a=0;a<this.N;a++)this.bars[a].classList.toggle("on",a<i)}updateHud(e){if(!this.el.hud)return;this._setRpm(e.rpm,e.throttle);let t=e.reverse?"R":String(e.gear);t!==this._last.gear&&(this._last.gear=t,this.el.gearHud.textContent=t);let n=vo(Math.round(Math.abs(e.kmh)*1),3);n!==this._last.speed&&(this._last.speed=n,this.el.speedHud.textContent=n);let i=vo(Math.round(e.rpm),4);i!==this._last.rpm&&(this._last.rpm=i,this.el.rpmHud.textContent=i);let r=qm(e.time);r!==this._last.time&&(this._last.time=r,this.el.timeHud.textContent=r);let a=String(Math.round(e.score));a!==this._last.score&&(this._last.score=a,this.el.totalScoreHud.textContent=a);let o=String(Math.round(e.best||0));o!==this._last.best&&(this._last.best=o,this.el.bestHud&&(this.el.bestHud.textContent=o),this.el.titleBest&&(this.el.titleBest.textContent=o));let c=Math.round(Math.min(1,Math.max(0,e.runFill))*100)/100;c!==this._last.runFill&&(this._last.runFill=c,this.el.runFill.style.transform=`scaleX(${c})`)}showMessage(e,t="",n="",i=1.8){let r=this.el.centerMessage;r&&(clearTimeout(this._msgTimer),this.el.centerTitle.textContent=e,this.el.centerSub.textContent=t,r.className="show "+n,this._msgTimer=setTimeout(()=>{r.className=n},i*1e3))}toast(e,t=!1,n=2.2){let i=this.el.toast;i&&(i.textContent=e,i.className="show"+(t?" gold":""),clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{i.className=t?"gold":""},n*1e3))}flash(e=1){let t=this.el.crashFlash;t&&(t.style.transition="none",t.style.opacity=String(Math.min(.85,.5*e)),requestAnimationFrame(()=>{t.style.transition="opacity 0.45s ease-out",t.style.opacity="0"}))}openGarage(e){this.el.garagePanel&&(this.el.garagePanel.classList.toggle("open",e),this.el.garagePanel.setAttribute("aria-hidden",e?"false":"true"))}showResults(e){this.el.resultsScreen&&(this.el.finalScore.textContent=String(Math.round(e.score)),this.el.finalBest.textContent=String(Math.round(e.best)),this.el.finalTime.textContent=qm(e.time).replace(/:/g,"."),this.el.finalSpeed.innerHTML=`${String(Math.round(e.topSpeed))} <small>KM/H</small>`,this.showScreen("resultsScreen",!0))}};var Al=class extends ys{constructor(e=null){super();let t=new li;t.deleteAttribute("uv");let n=new rt({side:un}),i=new rt,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new ia(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new Ae(t,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let c=new Ae(t,i);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new Ae(t,i);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new Ae(t,i);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new Ae(t,i);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new Ae(t,i);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new Ae(t,i);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new Ae(t,ga(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new Ae(t,ga(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new Ae(t,ga(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new Ae(t,ga(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let y=new Ae(t,ga(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let v=new Ae(t,ga(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ga(s){let e=new Ot;return e.color.setScalar(s),e}var rr={ae86:{name:"SPRINTER TRUENO AE86",title:"TRUENO AE86",year:"1985",code:"AE86",power:128,torque:149,weight:940,zero:6.57,top:198,drive:"RWD",gearbox:"5MT",engine:"4A-GE 1.6L NA \xB7 16V DOHC",weights:{power:.42,zero:.5,grip:.72,drift:.94,weight:1}},r34:{name:"SKYLINE GT-R R34 V\xB7spec II",title:"SKYLINE GT-R R34",year:"2001",code:"BNR34",power:328,torque:392,weight:1570,zero:4.02,top:256,drive:"AWD ATTESA E-TS",gearbox:"6MT",engine:"RB26DETT 2.6L Twin-Turbo I6",weights:{power:.92,zero:.88,grip:.86,drift:.66,weight:.56}}};function K1(){let s=document.createElement("canvas");s.width=s.height=256;let e=s.getContext("2d"),t=e.createRadialGradient(128,128,10,128,128,128);t.addColorStop(0,"rgba(10, 12, 16, 0.62)"),t.addColorStop(.42,"rgba(10, 12, 16, 0.42)"),t.addColorStop(.74,"rgba(10, 12, 16, 0.13)"),t.addColorStop(1,"rgba(10, 12, 16, 0.0)"),e.fillStyle=t,e.fillRect(0,0,256,256);let n=new fn(s);return n.colorSpace=mt,n}var Rl=class{constructor(e,t,n){this.renderer=e,this.stageScene=t,this.dom=n,this.active=!1,this.car=null,this.kind="ae86",this.scene=new ys,this.camera=new Wt(29,16/9,.1,160),this.scene.add(this.camera);let i=new Vi(e),r=new Al;this.envRT=i.fromScene(r,.035),this.envTex=this.envRT.texture,this.envTex.name="studioEnv",i.dispose(),r.traverse?.(l=>{l.geometry&&l.geometry.dispose?.(),l.material&&l.material.dispose?.()}),this.hemi=new na(16777215,13618116,.62),this.scene.add(this.hemi),this.key=new Jn(16775407,2.35),this.key.position.set(4.2,6.4,5.2),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024);let a=this.key.shadow.camera;a.near=1,a.far=26,a.left=-5.2,a.right=5.2,a.top=5.2,a.bottom=-5.2,this.key.shadow.bias=-9e-4,this.key.shadow.normalBias=.03,this.key.shadow.radius=5,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new Jn(14674431,.85),this.fill.position.set(-6,3.8,3.2),this.scene.add(this.fill),this.rim=new Jn(16777215,2.9),this.rim.position.set(-2.4,4.6,-6.2),this.scene.add(this.rim),this.low=new Jn(16774114,.42),this.low.position.set(3.2,.7,2),this.scene.add(this.low);let o=new Ae(new tn(40,40),new zc({opacity:.17}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,o.name="studioFloor",this.scene.add(o),this.contact=new Ae(new tn(3.6,6.2),new Ot({map:K1(),transparent:!0,depthWrite:!1,opacity:.72,fog:!1,toneMapped:!1})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=.003,this.contact.renderOrder=1,this.scene.add(this.contact),this.orbit={yaw:.62,pitch:.215,zoom:1,idle:0,dragging:!1,lx:0,ly:0},this.view={dist:10.9,ty:.52,phone:0},this.autoRotate=.17,this.resetView(!0),this.dom.addEventListener("pointerdown",l=>{if(!(!this.active||l.button!==0)){this.orbit.dragging=!0,this.orbit.lx=l.clientX,this.orbit.ly=l.clientY,this.orbit.idle=0,this.dom.style.cursor="grabbing";try{this.dom.setPointerCapture(l.pointerId)}catch{}}}),window.addEventListener("pointermove",l=>{if(!this.orbit.dragging)return;let h=l.clientX-this.orbit.lx,u=l.clientY-this.orbit.ly;this.orbit.lx=l.clientX,this.orbit.ly=l.clientY,this.orbit.idle=0,this.orbit.yaw-=h*.0062,this.orbit.pitch=Pe(this.orbit.pitch+u*.0032,.035,.62)});let c=()=>{this.orbit.dragging&&(this.orbit.dragging=!1,this.dom.style.cursor="")};window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c),this.dom.addEventListener("wheel",l=>{this.active&&(l.preventDefault(),this.orbit.zoom=Pe(this.orbit.zoom*(1+l.deltaY*85e-5),.72,1.5),this.orbit.idle=0)},{passive:!1})}resetView(e=!1){let t=this.kind==="r34"?{dist:11.8,ty:.58}:{dist:10.9,ty:.52};this.view.dist=t.dist,this.view.ty=t.ty,this.orbit.yaw=.66,this.orbit.pitch=.215,this.orbit.zoom=1,this.orbit.idle=0,e&&(this.orbit.idle=1)}setView(e,t,n=1){e!==void 0&&(this.orbit.yaw=e),t!==void 0&&(this.orbit.pitch=t),this.orbit.zoom=n,this.orbit.idle=0}_studioize(e){this.car=e,this.kind=e.kind==="r34"?"r34":"ae86",this.envStates=[],this.hidden=[],e.root.getWorldPosition?.(new L),this.scene.add(e.root),e.root.position.set(0,0,0),e.root.rotation.set(0,0,0),e.root.visible=!0,e.model&&(e.model.rotation.set(0,0,0),e.model.position.set(0,0,0),e.model.rotation.y=0),e.bodyTilt&&e.bodyTilt.rotation.set(0,0,0),e.blob&&(this.hidden.push([e.blob,e.blob.visible]),e.blob.visible=!1),e.root.traverse(t=>{if(t.isSprite||t.isLight){this.hidden.push([t,t.visible]),t.visible=!1;return}if(t.isMesh&&t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)if(i){if(i.blending===vn){this.hidden.push([t,t.visible]),t.visible=!1;continue}i.isMeshStandardMaterial&&!this.envStates.some(r=>r.m===i)&&(this.envStates.push({m:i,envMap:i.envMap,envMapIntensity:i.envMapIntensity}),i.envMap=this.envTex,i.envMapIntensity=(i.userData.baseEnvIntensity??i.envMapIntensity??1)*.86,i.needsUpdate=!0)}}});for(let t of["FL","FR","RL","RR"]){let n=e.wheels&&e.wheels[t];n&&(n.steer&&(n.steer.rotation.y=0),n.spin&&(n.spin.rotation.x=0))}this.contact.scale.set(this.kind==="r34"?1.1:1,this.kind==="r34"?1.08:1,1),this.resetView(!1)}_restore(){let e=this.car;if(e){for(let t of this.envStates||[])t.m.envMap=t.envMap,t.m.envMapIntensity=t.envMapIntensity,t.m.needsUpdate=!0;for(let[t,n]of this.hidden||[])t.visible=n;this.envStates=[],this.hidden=[],this.stageScene.add(e.root),e.root.visible=!1,e.blob&&(e.blob.visible=!0),this.car=null}}show(e){e&&(this.active&&this.car===e||(this.active&&this._restore(),this.active=!0,this._studioize(e)))}hide(){this.active&&(this._restore(),this.active=!1,this.orbit.dragging=!1,this.dom.style.cursor="")}switchCar(e){!this.active||!e||this.car!==e&&(this._restore(),this._studioize(e))}update(e){if(!this.active)return;let t=this.orbit;t.idle+=e,!t.dragging&&t.idle>2.6&&(t.yaw+=this.autoRotate*e)}render(){if(!this.active)return;let e=this.renderer,t=this.camera,n=this.orbit,i=e.getSize(new me),r=Math.max(1,i.x),a=Math.max(1,i.y);t.aspect=r/a,t.fov=a<560?36:31,t.updateProjectionMatrix();let o=Math.min(410,r*.94),c=Pe(r>720?o/r:0,0,.5),l=this.view.dist*n.zoom*(r<760?1.32:1),h=Math.cos(n.pitch),u=Math.sin(n.pitch),d=Math.sin(n.yaw)*h*l,f=Math.cos(n.yaw)*h*l,g=this.view.ty+u*l;t.position.set(d,g,f);let x=Math.cos(n.yaw),m=-Math.sin(n.yaw),p=Math.tan(t.fov*Math.PI/180*.5)*t.aspect*l,y=c*p*1*x,v=c*p*1*m;t.lookAt(y,this.view.ty-.04,v),this.key.target.position.set(y*.35,this.view.ty*.6,v*.35);let b=e.getRenderTarget(),R=e.autoClear,w=e.shadowMap.autoUpdate;e.getClearColor(this._cc||(this._cc=new pe));let E=e.getClearAlpha();e.setRenderTarget(null),e.autoClear=!0,e.shadowMap.autoUpdate=!0,e.setClearColor(16777215,1),e.info.reset(),e.render(this.scene,t),e.setClearColor(this._cc,E),e.autoClear=R,e.shadowMap.autoUpdate=w,e.setRenderTarget(b)}};var Le=new Tl,rf=document.getElementById("stage"),he=new al(rf);he.resize(window.innerWidth,window.innerHeight);window.addEventListener("resize",()=>he.resize(window.innerWidth,window.innerHeight));window.addEventListener("pointermove",s=>{if(Gt&&Dl&&Qe.freeCam){Qe.freeCam.yaw-=s.movementX*.0032,Qe.freeCam.pitch=Pe(Qe.freeCam.pitch-s.movementY*.0026,-1.35,1.35);return}if(pt!=="title"||bt)return;_o=Pe((s.clientX/Math.max(1,window.innerWidth)-.5)*2,-1,1),Mo=Pe((s.clientY/Math.max(1,window.innerHeight)-.5)*2,-1,1);let e=document.querySelector("#titleBackdrop .tb-bg"),t=document.querySelector("#titleBackdrop .tb-fg");e&&(e.style.transform=`translate3d(${(-_o*9).toFixed(1)}px, ${(-Mo*7).toFixed(1)}px, 0) scale(1.035)`),t&&(t.style.transform=`translate3d(${(-_o*15).toFixed(1)}px, ${(-Mo*11).toFixed(1)}px, 0) scale(1.05)`)});window.addEventListener("pointerleave",()=>{_o=0,Mo=0;let s=document.querySelector("#titleBackdrop .tb-bg"),e=document.querySelector("#titleBackdrop .tb-fg");s&&(s.style.transform="translate3d(0, 0, 0) scale(1.035)"),e&&(e.style.transform="translate3d(0, 0, 0) scale(1.05)")});rf.addEventListener("pointerdown",s=>{!Gt||s.button!==0||(Dl=!0,rf.setPointerCapture(s.pointerId))});window.addEventListener("pointerup",()=>{Dl=!1});var Bn=!1,pt="title",bt=!1,af=!1,Ut=!1,Gt=!1,Dl=!1,xa=0,Cl=0,_o=0,Mo=0,_n=null,on=null,Is=0,it,es,cn,Rt,ii,_t,xt,Yt,Ds,V,Qi=null,ln="pine",j1={},lf={throttle:0,brake:0,hand:0,steer:0},Lt=Object.create(null),$e={connected:!1,id:"",steer:0,throttle:0,brake:0,hand:0,fast:0,axes:[0,0,0,0],dpadUp:0,dpadDown:0,prev:[]};function Pl(s,e){let t=Math.abs(s);return t<e?0:Math.sign(s)*(t-e)/(1-e)}function Z1(){let s=null;try{let g=navigator.getGamepads?navigator.getGamepads():null;if(g)for(let x=0;x<g.length;x++){let m=g[x];if(m&&m.connected!==!1&&m.buttons&&m.axes){s=m;break}}}catch{s=null}if(!s){$e.connected=!1,$e.id="",$e.steer=$e.throttle=$e.brake=$e.hand=$e.fast=0,$e.axes[0]=$e.axes[1]=$e.axes[2]=$e.axes[3]=0,$e.dpadUp=$e.dpadDown=0;for(let g=0;g<$e.prev.length;g++)$e.prev[g]=!1;return}$e.connected=!0,$e.id=s.id||"GAMEPAD";let e=$e.prev,t=g=>{let x=s.buttons[g];return x?typeof x=="number"?x:typeof x.value=="number"?x.value:x.pressed?1:0:0},n=g=>{let x=s.axes[g];return typeof x=="number"&&isFinite(x)?x:0},i=g=>t(g)>.5,r=g=>i(g)&&!e[g],a=Pl(n(0),.12),o=Pl(n(1),.12),c=Pl(n(2),.14),l=Pl(n(3),.14),h=i(12)?1:0,u=i(13)?1:0,d=i(14)?1:0,f=i(15)?1:0;$e.axes[0]=a,$e.axes[1]=o,$e.axes[2]=c,$e.axes[3]=l,$e.steer=Pe(a+f-d,-1,1),$e.throttle=Pe(Math.max(t(7),h),0,1),$e.brake=Pe(Math.max(t(6),u),0,1),$e.hand=i(0)||i(5)?1:0,$e.fast=i(4)||i(5)?1:0,$e.dpadUp=h,$e.dpadDown=u,Bn&&(r(9)&&(bt?qn(!1):Gt?Ti(!1):pt==="title"?wo():ni(!Ut)),r(8)&&(bt?qn(!1):Gt?Ti(!1):pt==="title"?qn(!0):pt==="playing"&&ni(!0)),r(1)&&(Gt?Ti(!1):bt?qn(!1):Ut&&ni(!1)),r(0)&&!Gt&&!bt&&(pt==="title"?wo():Ut&&ni(!1)),bt?(r(4)&&jm(-1),r(5)&&jm(1)):(pt==="title"||pt==="playing"&&Ut)&&(r(4)&&Km(-1),r(5)&&Km(1)),pt==="playing"&&!Ut&&!bt&&(Gt?(r(2)||r(3))&&Ti(!1):(r(2)&&s0(1),r(3)&&Ti(!0),(r(10)||r(11))&&Nl())));for(let g=0;g<16;g++)e[g]=i(g)}var hf=[{back:4.45,height:1.74,look:4.6,lookUp:.82,fov:54,side:1,fovAdd:9},{back:3.95,height:1.34,look:3.6,lookUp:.76,fov:57,side:.72,fovAdd:9},{bumper:!0,fov:64,fovAdd:8}],Qe={mode:0,pos:new L(0,3,-8),look:new L(0,1,0),camYaw:0,fov:57,shake:0,snap:!0,fovKick:0,pitchKick:0,rollCam:0,buzz:0},Ht={x:0,z:0,vx:0,vz:0,y:0,vy:0};function yo(s,e){return Math.atan2(Math.sin(s-e),Math.cos(s-e))}var Ji={theta:.63,radius:7.05,height:1.42,lookAhead:.35,lookSide:.95,lookUp:.62,fov:38},Zm={px:0,py:0,pz:0,lx:0,ly:0,lz:0,fov:Ji.fov};function Jm(s,e){let t=V.yaw,n=Math.sin(t),i=Math.cos(t),r=-Math.cos(t),a=Math.sin(t),o=V.roadY,c=_t&&_t.kind==="r34"?1:0,l=Ji.theta+Math.sin(s*.23)*.14+Math.sin(s*.11+1.2)*.05,h=Ji.radius+c*.5+Math.sin(s*.17+.4)*.22,u=Ji.height+c*.06+Math.sin(s*.29)*.045,d=Math.cos(l)*h,f=Math.sin(l)*h;e.px=V.x+n*d+r*f,e.pz=V.z+i*d+a*f,e.py=o+u;let g=Ji.lookSide+c*.08;return e.lx=V.x+n*Ji.lookAhead+r*g,e.lz=V.z+i*Ji.lookAhead+a*g,e.ly=o+Ji.lookUp,e.fov=Ji.fov,e}function Ri(s){let e=Jm(s,Zm),t=he.camera,n=-Math.cos(V.yaw),i=Math.sin(V.yaw);xa+=(_o-xa)*.08,Cl+=(Mo-Cl)*.08,t.position.set(e.px+n*xa*.34,e.py-Cl*.18,e.pz+i*xa*.34),t.lookAt(e.lx+n*xa*.18,e.ly-Cl*.1,e.lz+i*xa*.18),Math.abs(t.fov-e.fov)>.01&&(t.fov=e.fov,t.updateProjectionMatrix())}function J1(s){Is+=s,Fl(s,lf),Ri(Is);let e=he.camera;it.update(V.s),es.update(s,e,it.road,V.s),it.updateBackdrop(e),cn.update(s*.5),he.updateShadow({x:V.x,y:V.roadY,z:V.z}),To(s),ft.uTime.value=performance.now()*.001;let t=he.grade.uniforms;t.uSpeed.value=0,t.uTime.value=ft.uTime.value,t.uPan.value.set(0,0),Rt&&Rt.update(s,null),he.render(s)}function Q1(){let s=Jm(Is,Zm),e=V.yaw,t=Math.sin(e),n=Math.cos(e),i=-Math.cos(e),r=Math.sin(e),a=s.px-V.x,o=s.pz-V.z,c=Math.atan2(a*i+o*r,a*t+o*n);c<0&&(c+=Math.PI*2),on={t:0,dur:1.8,theta0:c,r0:Math.hypot(a,o),h0:s.py-V.roadY,fov0:s.fov},Qe.snap=!0,Qe.camYaw=V.yaw,Qe.fov=s.fov}var de={seed:1,time:0,score:0,chain:0,chainTimer:0,chainMax:1.45,combo:0,comboTimer:0,wasDrifting:!1,smokeAcc:0,seedLabel:"",bestShown:!1},Ci=0;function $1(){try{let s=parseInt(localStorage.getItem("tougeBest"),10);Ci=Number.isFinite(s)&&s>0?s:0}catch{Ci=0}}function eb(){try{localStorage.setItem("tougeBest",String(Ci))}catch{}}function tb(){let s=Math.round(de.score);return s<=Ci?!1:(Ci=s,eb(),Le&&Le.setBest(Ci),!0)}async function nb(){$1(),Le.setBest(Ci),Le.showScreen("loadingScreen",!0),Le.setLoading("LOADING");let s=new to,e=null,t=!1,n=new Promise(w=>{e=w});s.onLoad=()=>{t=!0,e&&e()},s.onProgress=(w,E,S)=>{let _=S>0?Math.round(E/S*100):0;_>0&&Le.setLoading(`LOADING  ${Math.min(99,_)}%`)},s.onError=w=>console.warn("asset failed:",w);let i=performance.now(),r=window.__bootLog={},a=he.loadEnvironment(Bp,s),o=Pm(s),c=Um(s),l=Lm(s);r.kit=Math.round(performance.now()-i);let[h,u,d]=await Promise.all([a,o,c]);r.models=Math.round(performance.now()-i),Le.setLoading("LOADING"),t||await n,r.textures=Math.round(performance.now()-i);let f=he.scene;it=new ml(f,l,u),es=new Ml(f),cn=new bl(f,ol,cl),Rt=new wl(f),ii=new Sl(f,ol,cl),xt={ae86:d},f.add(d.root),Ds=new El,V=new yl;let g="ae86";try{g=localStorage.getItem("tougeCar")||"ae86"}catch{}ur(xt[g]?g:"ae86");let x=new URLSearchParams(location.search),m=x.get("seed"),p=m!==null&&m!==""?parseInt(m,10)>>>0:Math.random()*4294967295>>>0,y="pine";try{y=localStorage.getItem("tougeMode")||"pine"}catch{}let v=-1;try{let w=parseInt(localStorage.getItem("tougeQuality"),10);w>=0&&w<=2&&(v=w)}catch{}ti=v>=0?v:hb()?2:1;let b=(x.get("mode")||"").toLowerCase(),R=ei[b]?b:ei[y]?y:"pine";rb(),it.setMode(R),Ul(p),ts(R,{rebuild:!1,silent:!0}),Ri(0),lb(),sb(),_n=new Rl(he.renderer,he.scene,he.renderer.domElement),Le.setStudioSpecs(Yt,rr[Yt]),r.world=Math.round(performance.now()-i),fr(),Le.setLoading("WARMING"),await ib([ln]),Ri(0);try{for(let w of["ae86","r34"])xt[w]&&(_n.show(xt[w]),_n.render());_n.hide()}catch(w){console.warn("studio warm",w);try{_n.hide()}catch{}}for(let w in xt)xt[w].root.visible=w===Yt;r.warm=Math.round(performance.now()-i),window.Touge=va,window.__touge=va.debug,he.resize(window.innerWidth,window.innerHeight),Ri(0),Is=0,Le.setLoading("READY"),Le.showScreen("loadingScreen",!1),Le.setTitleMode(!0),Le.showScreen("startScreen",!0),Le.showHud(!1),Bn=!0,va.ready=!0,window.TOUGE_READY=!0,pt="title",$i=performance.now()/1e3,requestAnimationFrame(d0),$m(),Fm().then(w=>{xt.r34=w,w.root.traverse(S=>{S.isMesh&&(S.castShadow=!1)}),f.add(w.root),w.root.visible=Yt==="r34",he.reflection&&he.reflection.hide&&he.reflection.hide.push(w.root),he.probe&&he.probe.hide&&he.probe.hide.push(w.root),he.probe&&he.probe.ready&&t0();let E=document.getElementById("carR34Btn");E&&(E.disabled=!1),g==="r34"&&pt==="title"&&Yt==="ae86"&&ur("r34"),Le.setStudioSpecs(Yt,rr[Yt])}).catch(w=>console.warn("R34 load failed",w))}function Qm(s){ln!==s&&ts(s,{silent:!0});for(let e in xt){for(let t in xt){let n=xt[t],i=t===e;n.root.visible=!0,f0(n.root,V.x,V.roadY+.028,V.z,V.yaw,V.roadHeading??V.yaw,V.grade||0);let r={steer:0,vLong:0,brake:0,hand:0,headlights:i};n.kind==="r34"?$u(n,.016,r):Qu(n,.016,r)}it.updateLOD(V.s,!0),he.updateShadow({x:V.x,y:V.roadY,z:V.z}),he.render(.016)}he.updateProbe(he.scene,V.x,V.roadY+1.15,V.z)}var Il=[],Ym=!1,bo=0;function $m(){if(clearTimeout(bo),bo=0,!Ym){Ym=!0;for(let s of ha)s!==ln&&Il.push(s)}Il.length&&(bo=setTimeout(e0,900))}function e0(){if(bo=0,!Bn||pt!=="title"||bt||document.hidden)return;let s=Il.shift();if(!s)return;let e=ln;try{Qm(s),ln!==e&&ts(e,{silent:!0}),fr();for(let t in xt)xt[t].root.visible=t===Yt;Qe.snap=!0,Fl(.016,lf),it.updateLOD(V.s,!0),he.updateShadow({x:V.x,y:V.roadY,z:V.z}),Ri(Is)}catch(t){if(console.warn("warm",t),ln!==e)try{ts(e,{silent:!0,rebuild:!1})}catch{}}Il.length&&(bo=setTimeout(e0,1100))}async function ib(s=[ln]){let e=performance.now(),t=window.__warmLog=[],n=o=>t.push([o,Math.round(performance.now()-e),he.renderer.info.programs.length]),i=he.renderer,r=[],a=()=>{for(let o of r)o.parent&&o.parent.remove(o),o.geometry.dispose();r.length=0};try{Ri(0),it.updateLOD(V.s,!0),he.scene.traverse(f=>{f.isLight&&f.castShadow&&he.updateShadow({x:V.x,y:V.roadY,z:V.z})});let o=new Set;for(let f of Object.values(it.kit))f&&f.isMaterial&&o.add(f);he.scene.traverse(f=>{let g=f.material;if(g)for(let x of Array.isArray(g)?g:[g])x&&x.isMaterial&&o.add(x)});for(let f of o){let g=new Ae(new tn(.05,.05),f);g.name="warmKit",g.frustumCulled=!1,he.scene.add(g),r.push(g)}he.scene.updateMatrixWorld(!0),he.updateShadow({x:V.x,y:V.roadY,z:V.z}),es.update(.008,he.camera,it.road,V.s),he.scene.updateMatrixWorld(!0),n("setup"),he.composer||he._buildComposer(),i.setRenderTarget(he.composer.readBuffer);let c=i.compile(he.scene,he.camera),l=Math.max(1,c.size),h=!1,u=performance.now();for(;c.size;){for(let f of[...c]){let g=i.properties.get(f).currentProgram;if(!g||!g.program){c.delete(f);continue}let x=!1;try{x=g.isReady()}catch{x=!0}x&&c.delete(f)}if(h||(h=!0,n("queued"),t[t.length-1].push(l)),!c.size)break;if(performance.now()-u>45e3){t.push(["timeout",Math.round(performance.now()-e),c.size]);break}Le.setLoading(`WARMING  ${Math.round((l-c.size)/l*100)}%`),await new Promise(f=>setTimeout(f,16))}a(),i.setRenderTarget(null),n("linked"),Le.setLoading("WARMING"),Ri(0),he.setQuality(2);let d=ln;for(let f of s)Qm(f);ln!==d&&ts(d,{silent:!0}),fr();for(let f in xt)xt[f].root.visible=f===Yt;Fl(.016,lf),it.updateLOD(V.s,!0),he.updateShadow({x:V.x,y:V.roadY,z:V.z}),To(0),Ri(.4),document.body.classList.add("hero-live"),n("render1"),he.render(.016),n("render2")}catch(o){console.warn("warmup",o);try{i.setRenderTarget(null),fr()}catch{}}a(),it.updateLOD(V.s,!0),he.updateShadow({x:V.x,y:V.roadY,z:V.z}),Ri(0)}function t0(){for(let s of["ae86","r34"]){let e=xt[s];e&&e.root.traverse(t=>{if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&i.isMeshStandardMaterial&&!i.userData.probeApplied&&(i.userData.probeApplied=!0,i.userData.baseEnvIntensity=i.envMapIntensity,i.envMap=he.probe.texture,i.envMapIntensity=i.envMapIntensity*1.18)})}}function sb(){let s=he.reflection;s.enabled=!0,s.onHide=n=>{it.setReflectionPass(n),es.group.visible=!n,cn.mesh.visible=!n,cn.sparkPoints.visible=!n,Rt&&(Rt.mesh.visible=!n),ii&&(ii.mesh.visible=!n),_t&&_t.blob&&(_t.blob.visible=!n)};let e=he.probe;he.initProbe()&&t0(),e.enabled=!0,e.hide=[xt.ae86.root,es.group,cn.mesh,cn.sparkPoints,Rt.mesh,ii.mesh],xt.r34&&e.hide.push(xt.r34.root),e.onHide=n=>it.setProbePass(n),To(0)}var of=1;function To(s){let e=he.reflection,t=he.probe,n=hr(),i=n===2;if(e.planeY=V.roadY+.028,e.ox=V.x,e.oz=V.z,e.strength=(ei[ln].refl??1)*of*(i?.92:1),e.enabled=of>0&&n>=1,ft.uReflParams.value.x=e.enabled?e.strength:0,ft.uReflBoost.value=i?.55:0,t.enabled&&t.ready){t.timer+=s;let r=i?.4:.9,a=i?3:14,o=Math.hypot(V.x-t.lastX,V.z-t.lastZ);(t.timer>=r||o>a)&&he.updateProbe(he.scene,V.x,V.roadY+1.15,V.z)&&(t.timer=0)}}function rb(){for(let s of["modeSelect","pauseModes"]){let e=document.getElementById(s);if(e){e.innerHTML="";for(let t of ha){let n=ei[t],i=document.createElement("button");i.className="mode-btn jag"+(t===ln?" is-active":""),i.dataset.mode=t,i.type="button",i.setAttribute("role","radio"),i.setAttribute("aria-checked",t===ln?"true":"false"),i.title=n.name,i.innerHTML=`<span class="mode-num">${n.num}</span><span class="mode-name">${n.name}</span>`,i.addEventListener("click",()=>{ts(t),i.blur()}),e.appendChild(i)}}}}function ab(){for(let s of document.querySelectorAll(".mode-btn")){let e=s.dataset.mode===ln;s.classList.toggle("is-active",e),s.setAttribute("aria-checked",e?"true":"false")}}function ts(s,e={}){if(!ei[s])return;let n=ln!==s;ln=s;let i=ei[s];he&&he.setMode(i),it&&it.setMode(s,V?V.s:void 0,{rebuild:e.rebuild!==!1}),es&&es.setMode(i),cn&&cn.setFog(i.fog,i.fogDensity),ft&&(ft.uRain.value=i.rain,ft.uWet.value=i.wet,ft.uPetal.value=i.petalFloor??0,ft.uGrassTint.value.setRGB(i.terrainTint[0],i.terrainTint[1],i.terrainTint[2]),ft.uBright.value=i.bright??0),ab(),he&&he.probe&&he.probe.ready&&(he.probe.timer=1e9);try{localStorage.setItem("tougeMode",s)}catch{}n&&pt!=="title"&&!e.silent&&Le&&Le.toast(i.name,!0,1.4)}function Ul(s){de.seed=s>>>0||1,de.seedLabel=de.seed.toString(16).toUpperCase().padStart(8,"0"),de.time=0,de.score=0,de.chain=0,de.chainTimer=0,de.combo=0,de.comboTimer=0,de.wasDrifting=!1,de.smokeAcc=0,de.bestShown=!1,it.setSeed(de.seed,da);let e=it.road.frameAt(da,{});V.resetOnRoad(e,1.55),Qe.camYaw=V.yaw,Qe.snap=!0,Qe.shake=0,Qe.fov=hf[Qe.mode].fov,Qe.fovKick=0,Qe.rollCam=0,Qe._wasShifting=!1,cn&&cn.clear(),Rt&&Rt.clear(),ii&&ii.clear(),Le&&(Le._last.score="",Le._last.time="",Le._last.runFill=-1,Le._last.rpm="",Le._last.speed="",Le._last.gear="",Le.updateHud({rpm:V.rpm,gear:V.gear,kmh:0,time:0,score:0,best:Ci,runFill:0,reverse:!1,throttle:0}))}function wo(){!Bn||pt==="playing"||(Ds.start(),pt==="title"&&(bt&&qn(!1),Ut&&ni(!1),Q1(),Le.setTitleMode(!1),Le.showScreen("startScreen",!1),Le.showHud(!0),pt="playing",dr(),Ai=0,$i=performance.now()/1e3,or=16.7,cr=0,Eo=0,Le.showMessage("DESCENT",`SEED ${de.seedLabel}`,"",2)))}function ni(s){Bn&&(s=!!s&&pt==="playing"&&!bt,Ut!==s&&(Ut=s,document.body.classList.toggle("is-paused",s),Le.showScreen("pauseScreen",s),dr(),$i=performance.now()/1e3,s&&Le.toast("PAUSED",!1,.9)))}function Ti(s=!Gt){if(!(!Bn||pt!=="playing"||bt||Ut&&s)&&(s=!!s,Gt!==s)){if(Gt=s,Dl=!1,s){let e=he.camera.getWorldDirection(new L);Qe.freeCam={px:he.camera.position.x,py:he.camera.position.y,pz:he.camera.position.z,yaw:Math.atan2(e.x,e.z),pitch:Math.asin(Pe(e.y,-1,1))}}else Qe.freeCam=null,Qe.snap=!0;document.body.classList.toggle("photo-mode",s),dr(),$i=performance.now()/1e3,Le.toast(s?"PHOTO MODE":"PHOTO MODE OFF",!1,1.2)}}function n0(){Bn&&(Gt&&Ti(!1),bt&&qn(!1),Ut=!1,document.body.classList.remove("is-paused"),Le.showScreen("pauseScreen",!1),pt="title",Ul(de.seed),on=null,Is=0,Le.setTitleMode(!0),Le.showHud(!1),Le.showScreen("startScreen",!0),Ri(0),dr(),$i=performance.now()/1e3,$m())}function i0(){Ds.start(),Ut&&ni(!1),bt&&qn(!1),Ul(Math.random()*4294967295>>>0),Le.showScreen("pauseScreen",!1),Le.showHud(!0),pt="playing",dr(),on&&(on=null),Qe.snap=!0,Ai=0,$i=performance.now()/1e3,or=16.7,cr=0,Eo=0,Le.showMessage("RUN",`SEED ${de.seedLabel}`,"",1.8)}function Nl(){if(pt!=="playing"||!Bn||Ut)return;let s=Pe(V.s,da-16,V.s+.01),e=it.road.frameAt(s,{});V.resetOnRoad(e,0),Qe.camYaw=V.yaw,Qe.snap=!0,Qe.shake=0,de.chain=0,de.chainTimer=0,de.combo=0,de.wasDrifting=!1,Ai=0,Le.toast("RESET",!0,1.5)}function ob(){if(Qi)return{throttle:Pe(Qi.throttle||0,0,1),brake:Pe(Qi.brake||0,0,1),hand:Pe(Qi.hand||0,0,1),steer:Pe(Qi.steer||0,-1,1)};let s=Lt.KeyW||Lt.ArrowUp,e=Lt.KeyS||Lt.ArrowDown,t=Lt.KeyA||Lt.ArrowLeft,i=(Lt.KeyD||Lt.ArrowRight?1:0)-(t?1:0),r=$e.connected?$e:null;return{throttle:Pe(Math.max(s?1:0,r?r.throttle:0),0,1),brake:Pe(Math.max(e?1:0,r?r.brake:0),0,1),hand:Pe(Math.max(Lt.Space?1:0,r?r.hand:0),0,1),steer:Pe(i!==0?i:r?r.steer:0,-1,1)}}function cb(s){if(!s)return!1;let e=s.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||s.isContentEditable}function s0(s=1){if(pt!=="playing"||Ut||bt||Gt)return;let e=hf.length;Qe.mode=(Qe.mode+(s>0?1:e-1))%e,Qe.snap=!0,Le.toast(["CHASE CAM","LOW CHASE CAM","BUMPER CAM"][Qe.mode],!1,1.1)}function Km(s=1){if(!Bn||bt)return;let e=ha.length,t=ha[(ha.indexOf(ln)+(s>0?1:e-1))%e];t!==ln&&(ts(t,{silent:!0}),Le.toast(ei[t].name,!0,1.2))}function jm(s=1){if(!bt||!xt)return;let e=["ae86","r34"].filter(n=>xt[n]);if(e.length<2)return;let t=e[(e.indexOf(Yt)+(s>0?1:e.length-1)+e.length)%e.length];t!==Yt&&(ur(t),Le.toast(t==="r34"?"R34 SELECTED":"AE86 SELECTED",!0,1.1))}window.addEventListener("keydown",s=>{if(!cb(s.target)&&(Lt[s.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&(pt!=="title"||s.code==="Space")&&s.preventDefault(),!s.repeat)){if(s.code==="Enter"&&pt==="title"&&!bt){wo();return}if(s.code==="Escape"){if(Gt){Ti(!1);return}if(bt){qn(!1);return}if(Ut){ni(!1);return}if(pt==="playing"){ni(!0);return}return}if(s.code==="KeyF"&&pt==="playing"&&!bt&&!Ut){Ti();return}if(!Gt){if(s.code==="KeyP"){if(bt||pt!=="playing")return;ni(!Ut);return}if(!(pt!=="playing"||Ut)){if(s.code==="KeyR"){Nl();return}if(s.code==="KeyC"){s0(1);return}if(s.code==="KeyM"){l0();return}if(s.code==="KeyG"){qn();return}}}}});window.addEventListener("keyup",s=>{Lt[s.code]=!1});window.addEventListener("blur",()=>{for(let s in Lt)Lt[s]=!1});window.addEventListener("gamepadconnected",()=>{Bn&&Le.toast("CONTROLLER CONNECTED",!0,1.4)});window.addEventListener("gamepaddisconnected",()=>{Bn&&Le.toast("CONTROLLER DISCONNECTED",!1,1.4)});var r0={ae86:1,r34:.55},cf={};function a0(s){let e=cf[s];return typeof e=="number"?e:r0[s]??.75}function o0(s,e){!s||!s.root||s.root.traverse(t=>{t.isMesh&&(t.castShadow=!!e)})}function ur(s){if(!xt||!xt[s])return;Yt=s,_t=xt[s],V&&V.setProfile(s);for(let n in xt){let i=n===s;xt[n].root.visible=i,o0(xt[n],i&&bt),i&&(xt[n].steerVis=0,xt[n].wheelSpin=0,xt[n].rearSpin=0,xt[n].rollS=0,xt[n].pitchS=0)}_n&&bt&&_n.switchCar(_t),Rt&&(Rt.setCar(s),Rt.carGain=a0(s)),ii&&ii.clear();let e=document.getElementById("carAe86Btn"),t=document.getElementById("carR34Btn");e&&e.classList.toggle("on",s==="ae86"),t&&t.classList.toggle("on",s==="r34"),document.body.classList.toggle("car-r34",s==="r34"),Le&&Le.setStudioSpecs&&rr[s]&&Le.setStudioSpecs(s,rr[s]),Qe.snap=!0,he.probe&&he.probe.ready&&(he.probe.timer=1e9);try{localStorage.setItem("tougeCar",s)}catch{}}var ar=!1,ya={hover:new Audio("assets/audio/ui-hover.mp3"),click:new Audio("assets/audio/ui-click.mp3")};ya.hover.preload="auto";ya.hover.volume=.42;ya.click.preload="auto";ya.click.volume=.55;function c0(s){if(ar)return;let e=ya[s];try{e.currentTime=0;let t=e.play();t&&t.catch&&t.catch(()=>{})}catch{}}document.addEventListener("pointerover",s=>{if(s.pointerType==="touch")return;let e=s.target&&s.target.closest?s.target.closest(".jag"):null;!e||e.disabled||s.relatedTarget&&e.contains(s.relatedTarget)||c0("hover")});document.addEventListener("click",s=>{let e=s.target&&s.target.closest?s.target.closest(".jag"):null;!e||e.disabled||c0("click")});function dr(){let s=ar||bt||Ut||Gt||pt==="title";Ds&&Ds.setMuted(s);let e=ar?"UNMUTE AUDIO":"MUTE AUDIO",t=document.getElementById("pauseMuteBtn");t&&(t.textContent=ar?"AUDIO OFF":"AUDIO ON",t.title=e)}function l0(){ar=!ar,dr(),Le.toast(ar?"AUDIO MUTED":"AUDIO ON",!1,1.1)}function qn(s){if(!Bn)return;let e=s===void 0?!bt:!!s;bt!==e&&(bt=e,document.body.classList.toggle("garage-open",e),Le.openGarage(e),o0(_t,e),e?(Ut&&Le.showScreen("pauseScreen",!1),_n&&_n.show(_t),Le.setStudioSpecs&&rr[Yt]&&Le.setStudioSpecs(Yt,rr[Yt])):(_n&&_n.hide(),_t&&(_t.root.visible=!0),Qe.snap=!0,Ai=0,pt==="playing"&&Ut&&Le.showScreen("pauseScreen",!0)),dr())}function lb(){let s=(e,t,n)=>{let i=document.getElementById(e);i&&i.addEventListener(t,n)};s("startBtn","click",()=>wo()),s("titleGarageBtn","click",()=>qn(!0)),s("resetBtn","click",()=>Nl()),s("pauseResumeBtn","click",()=>ni(!1)),s("pauseGarageBtn","click",()=>{Ut&&qn(!0)}),s("pauseRestartBtn","click",()=>i0()),s("pauseQuitBtn","click",()=>n0()),s("pauseMuteBtn","click",()=>l0()),s("photoExitBtn","click",()=>Ti(!1)),s("garageClose","click",()=>qn(!1)),s("carAe86Btn","click",()=>{ur("ae86"),Le.toast("AE86 SELECTED",!0,1.1)}),s("carR34Btn","click",()=>{ur("r34"),Le.toast("R34 SELECTED",!0,1.1)}),document.querySelectorAll(".auto-quality-toggle").forEach(e=>e.addEventListener("click",()=>u0(!lr))),document.querySelectorAll(".q-chip").forEach(e=>{e.addEventListener("click",()=>{let t=Pe(parseInt(e.dataset.q,10)||0,0,2);va.setQuality(t),Le.toast(`QUALITY ${So[t]}`,!1,.9)})}),document.querySelectorAll("button").forEach(e=>e.addEventListener("click",()=>e.blur()))}var $i=performance.now()/1e3,Ai=0,or=16.7,cr=0,ti=1,Ls=0,lr=!0,h0=[0,1,2],So=["LOW","NORMAL","ULTRA"];function hr(){return Math.max(0,h0[ti]-Ls)}function u0(s){lr=!!s,cr=0,Ls=0,fr()}function hb(){try{let s=he.renderer.getContext(),e=s.getExtension("WEBGL_debug_renderer_info"),t=String(e?s.getParameter(e.UNMASKED_RENDERER_WEBGL):s.getParameter(s.RENDERER)||"");return!t||/swiftshader|llvmpipe|softpipe|software|basic render/i.test(t)?!1:/(rtx\s?\d|geforce\s?(gtx\s?)?(10[6-9]0|1[6-9]\d0|2\d{3}|3\d{3}|4\d{3})|radeon\s?(rx\s?)?(\d{3,4}|vii)|apple\s?m[1-9]|arc\s?a\d{3}|adreno\s?(7|8)\d\d)/i.test(t)}catch{return!1}}var Eo=0,ub=0;function fb(){for(let s of V.events){if(s.type!=="impact")continue;let e=s.strength;Qe.shake=Math.min(1.4,Math.max(Qe.shake,.18+e*.075));let t=V.yaw,n=-Math.cos(t),i=Math.sin(t),r=s.side<0?n:-n,a=s.side<0?i:-i,o=Math.sin(t),c=Math.cos(t);cn.sparkBurst(s.x,V.roadY+.55,s.z,r*.7+o*.3,a*.7+c*.3,e),cn.burst(s.x,V.roadY+.3,s.z,r,a,e),Le.showMessage("U HIT THE WALL!!!","","crash",1.6),e>3.2?(de.chain=0,de.chainTimer=0,de.combo=0,de.wasDrifting=!1):e>1.5&&de.chain>30&&(de.chain*=.6)}}function db(){if(de.chain<1){de.chain=0,de.chainTimer=0,de.wasDrifting=!1;return}let s=1+Math.min(5,de.combo)*.12,e=Math.round(de.chain*s);de.score+=e;let t=tb()&&!de.bestShown;t&&(de.bestShown=!0),Le.showMessage(t?"NEW BEST":"BANKED",`+${e} PTS${de.combo>0?`  \xB7  x${s.toFixed(2)} CHAIN`:""}${t?"  \xB7  BEST RUN":""}`,"gold",t?1.9:1.55),de.chain=0,de.chainTimer=0,de.comboTimer=3.4,de.wasDrifting=!1}function pb(s){let e=V.telemetry,t=!!e.drifting&&e.vLong>3&&!e.reverse;if(t&&!de.wasDrifting&&(de.combo=de.comboTimer>0?de.combo+1:0),de.wasDrifting=t,t){let n=Math.min(1.05,Math.abs(e.beta)),i=Pe(e.speed,0,46);de.chain+=i*n*36*s,de.chainTimer=de.chainMax,de.comboTimer=0}else de.chain>.5?(de.chainTimer-=s,de.chainTimer<=0&&db()):(de.chain=0,de.chainTimer=0);de.comboTimer>0&&(de.comboTimer-=s)}function mb(s){let e=V.telemetry,t=V.yaw,n=Math.sin(t),i=Math.cos(t),r=-Math.cos(t),a=Math.sin(t),o=V.roadY+.03,c=Math.abs(e.beta),l=e.throttle>.6&&e.wheelSpin>.22&&e.vLong>.4,h=e.hand>.1&&e.speed>3.2;if((e.sliding||l||h)&&e.speed>2.4&&e.vLong>.6){let d=Pe(c*1.75+Math.max(0,e.wheelSpin)*.55+(h?.4:0)+(l?.25:0),.22,1.2),f=Pe((e.speed-2.2)/7.5,.22,1),g=(14+25*d*(e.hand>.1?1.2:1))*f;de.smokeAcc+=g*s;let x=0;for(;de.smokeAcc>=1&&x++<6;){de.smokeAcc-=1;let m=Math.random()<.5?1:-1,p=V.x+n*-1.16+r*(m*.7),y=V.z+i*-1.16+a*(m*.7),v=(e.vLat>=0?1:-1)*(.35+.55*d)*(m*.35+.65),b=r*v-n*.25*m,R=a*v-i*.25*m;cn.tyreSmoke(p,o,y,V.vx,V.vz,b,R,d),Math.random()<.34&&cn.tyreMist(p,o,y,V.vx,V.vz,b*.6,R*.6,d)}}else de.smokeAcc=Math.min(de.smokeAcc,.5);if(e.speed>7.5&&e.vLong>4){let d=Pe((e.speed-6)*.11,0,1.05)*34;for(de.sprayAcc=(de.sprayAcc||0)+d*s;de.sprayAcc>=1;){de.sprayAcc-=1;let f=Math.random()<.5?1:-1,g=Math.random()<.3,x=g?1.27:-1.16,m=V.x+n*x+r*(f*.7),p=V.z+i*x+a*(f*.7);cn.spray(m,o,p,V.vx,V.vz,Pe(e.speed/26,.3,1.15)*(g?.72:1))}}if(e.scrape>.3&&V.speed>3.2&&V.contactSide){Qe.shake=Math.max(Qe.shake,.04+e.scrape*.09),de.scrapeAcc=(de.scrapeAcc||0)+s*(16+30*e.scrape);let d=V.contactSide;for(;de.scrapeAcc>=1;){de.scrapeAcc-=1;let f=(Math.random()-.35)*.6,g=-d*r+n*f,x=-d*a+i*f;cn.sparkBurst(V.contactX,V.roadY+.4,V.contactZ,g,x,.35+e.scrape*.85)}}else de.scrapeAcc=0}function f0(s,e,t,n,i,r,a){let o=i-r;s.position.set(e,t,n),s.rotation.order="YXZ",s.rotation.set(Math.atan(a*Math.cos(o)),i,Math.atan(a*Math.sin(o)))}function Fl(s,e){let t=V.telemetry;f0(_t.root,V.x,V.roadY+.028,V.z,V.yaw,V.roadHeading??V.yaw,V.grade||0);let n=Pe(V.heave||0,-.05,.05);_t.rollS=V.roll||0,_t.pitchS=V.pitch||0,_t.model.rotation.z=0,_t.model.rotation.x=0;let i=Pe(_t.pitchS*1.12,-.08,.072),r=Pe(_t.rollS*1.15,-.085,.085);_t.bodyTilt&&(_t.bodyTilt.rotation.x=_t.kind==="r34"?-i:i,_t.bodyTilt.rotation.z=_t.kind==="r34"?-r:r),_t.model.position.y=n+Math.sin(de.time*10.7)*.0022+Math.sin(de.time*17.3)*.001,_t.rearSpin=(_t.rearSpin||0)+Pe(V.wheelSpin,0,2.2)*22*s;let a={steer:V.steer,vLong:V.vLong,brake:t.brake,hand:t.hand,headlights:!0};_t.kind==="r34"?$u(_t,s,a):Qu(_t,s,a)}function gb(s){let e=Qe.freeCam;if(!Gt||!e)return;let n=7.5*(Lt.ShiftLeft||Lt.ShiftRight||$e.fast?3.2:1)*s,i=Math.cos(e.pitch),r=Math.sin(e.yaw)*i,a=Math.sin(e.pitch),o=Math.cos(e.yaw)*i,c=Math.cos(e.yaw),l=-Math.sin(e.yaw),h=(Lt.KeyW||Lt.ArrowUp?1:0)-(Lt.KeyS||Lt.ArrowDown?1:0),u=(Lt.KeyD||Lt.ArrowRight?1:0)-(Lt.KeyA||Lt.ArrowLeft?1:0),d=(Lt.KeyE?1:0)-(Lt.KeyQ?1:0),f=0,g=0;$e.connected&&(h-=$e.axes[1],u+=$e.axes[0],d+=$e.dpadUp-$e.dpadDown,f=$e.axes[2],g=$e.axes[3]),h=Pe(h,-1,1),u=Pe(u,-1,1),d=Pe(d,-1,1),e.px+=(r*h+c*u)*n,e.py+=(a*h+d)*n,e.pz+=(o*h+l*u)*n,(f||g)&&(e.yaw-=f*1.9*s,e.pitch=Pe(e.pitch-g*1.5*s,-1.35,1.35))}function xb(s){let e=he.camera,t=Qe,n=t.snap,i=hf[t.mode],r=V.telemetry||{},a=V.yaw,o=Math.sin(a),c=Math.cos(a),l=-Math.cos(a),h=Math.sin(a),u=V.speed,d=Pe(u/40,0,1),f=V.roadY,g=performance.now()*.001,x=Pe(r.beta||0,-1.05,1.05),m=Pe(Math.abs(x)/.45,0,1),p=a;r.vLong>2.2&&!V.reverse&&(p=Math.atan2(V.vx,V.vz));let y=Pe(m*1.15,0,1),v=a+yo(p,a)*(.16+.42*y);t.snap&&(t.camYaw=v);let b=t.mode===0?4.6:6.2;t.camYaw+=yo(v,t.camYaw)*(1-Math.exp(-s*b)),r.shifting&&!t._wasShifting&&(t.fovKick=-1.7,t.pitchKick=.0022),t._wasShifting=!!r.shifting,t.fovKick*=Math.exp(-s*9),t.pitchKick*=Math.exp(-s*7);let R=-Math.cos(t.camYaw),w=Math.sin(t.camYaw);if(i.bumper){let F=V.x+o*1.62,N=V.z+c*1.62,T=f+.92+vb()*.8+(V.heave||0)*0,C=t.camYaw+yo(a,t.camYaw)*.35,P=V.x+Math.sin(C)*18,B=V.z+Math.cos(C)*18,z=f+.62+(V.pitch||0)*4;if(t.snap)t.pos.set(F,T,N),t.look.set(P,z,B),t.snap=!1,t.fov=i.fov,t.rollCam=0;else{let O=1-Math.exp(-s*30),W=1-Math.exp(-s*22);t.pos.x+=(F-t.pos.x)*O,t.pos.y+=(T-t.pos.y)*O,t.pos.z+=(N-t.pos.z)*O,t.look.x+=(P-t.look.x)*W,t.look.y+=(z-t.look.y)*W,t.look.z+=(B-t.look.z)*W}t.rollCam=Xn(t.rollCam,Pe((V.roll||0)*1.35,-.075,.075),1-Math.exp(-s*8)),t.fov=Xn(t.fov,i.fov+d*i.fovAdd*.85+y*3.2+t.fovKick,1-Math.exp(-s*3.4))}else{let F=Pe(x*1.25,-.62,.62),N=i.back+d*.95+y*.42,T=V.x-Math.sin(t.camYaw)*N+R*F*i.side*.72,C=V.z-Math.cos(t.camYaw)*N+w*F*i.side*.72,P=f;if(it&&it.road){let q=it.road.locate(T,C,V.s,j1);q&&q.frame&&(P=q.frame.y)}let B=Pe(P-f,-2.2,2.2),z=P+i.height+d*.1-B*.22+(V.heave||0)*.35+Math.sin(t.camYaw*3.1+de.time*.7)*.012,O=t.camYaw+yo(a,t.camYaw)*.55,W=i.look+d*2.6,Y=V.x+Math.sin(O)*W+l*F*.55*i.side,X=V.z+Math.cos(O)*W+h*F*.55*i.side,H=f+i.lookUp+d*.08+t.pitchKick;if(t.snap)t.pos.set(T,z,C),t.look.set(Y,H,X),Ht.x=T,Ht.z=C,Ht.y=z,Ht.vx=Ht.vz=Ht.vy=0,t.snap=!1,t.fov=i.fov,t.rollCam=0;else{let q=t.mode===0?10.5:12.5,Z=.92,te=q*q,Q=2*Z*q;Ht.vx+=(te*(T-Ht.x)-Q*Ht.vx)*s,Ht.vz+=(te*(C-Ht.z)-Q*Ht.vz)*s,Ht.vy+=(te*.72*(z-Ht.y)-Q*.85*Ht.vy)*s,Ht.x+=Ht.vx*s,Ht.z+=Ht.vz*s,Ht.y+=Ht.vy*s,t.pos.set(Ht.x,Ht.y,Ht.z);let le=1-Math.exp(-s*11.5),ie=1-Math.exp(-s*9);t.look.x+=(Y-t.look.x)*le,t.look.z+=(X-t.look.z)*le,t.look.y+=(H-t.look.y)*ie}t.rollCam=Xn(t.rollCam,Pe((V.roll||0)*.42+x*.035,-.05,.05),1-Math.exp(-s*6)),t.fov=Xn(t.fov,i.fov+d*i.fovAdd+y*4.4+t.fovKick,1-Math.exp(-s*3))}t.shake=Math.max(0,t.shake-s*2.4);let E=t.shake*t.shake,S=(.0016+.0052*d*d)*(t.mode===2?1.5:1),_=(Math.sin(g*61.3)+Math.sin(g*37.1))*.045*E+Math.sin(g*74)*S,M=(Math.sin(g*53.7)+Math.sin(g*29.3))*.05*E+Math.sin(g*91)*S*1.15;if(e.position.set(t.pos.x+R*_*.55,t.pos.y+M,t.pos.z+w*_*.55),e.lookAt(t.look.x+_*.55,t.look.y+M*.8,t.look.z),Math.abs(t.rollCam)>1e-4&&e.rotateZ(t.rollCam),on){on.t+=Math.min(s,.05);let F=Pe(on.t/on.dur,0,1),N=F*F*F*(F*(F*6-15)+10),T=V.yaw,C=Math.sin(T),P=Math.cos(T),B=-Math.cos(T),z=Math.sin(T),O=t.pos.x-V.x,W=t.pos.z-V.z,Y=Math.atan2(O*B+W*z,O*C+W*P);Y<0&&(Y+=Math.PI*2),Y<Math.PI*.6&&(Y=Math.PI);let X=Math.hypot(O,W),H=t.pos.y-V.roadY,q=Math.sin(Math.PI*N),Z=Xn(on.theta0,Y,N)+q*.32,te=Xn(on.r0,X,N)+q*.65,Q=Xn(on.h0,H,N)+q*.28;e.position.set(V.x+C*Math.cos(Z)*te+B*Math.sin(Z)*te,V.roadY+Q,V.z+P*Math.cos(Z)*te+z*Math.sin(Z)*te);let le=V.x+C*.5+B*.85,ie=V.z+P*.5+z*.85,ce=V.roadY+.56;e.lookAt(Xn(le,t.look.x,N),Xn(ce,t.look.y,N),Xn(ie,t.look.z,N));let we=q*.055;we>1e-4&&e.rotateZ(we),t.fov=Xn(on.fov0,t.fov,N),F>=1&&(on=null,t.snap=!1),e.fov=t.fov,e.updateProjectionMatrix()}if(Gt&&t.freeCam){let F=t.freeCam,N=Math.cos(F.pitch);e.position.set(F.px,F.py,F.pz),e.lookAt(F.px+Math.sin(F.yaw)*N*12,F.py+Math.sin(F.pitch)*12,F.pz+Math.cos(F.yaw)*N*12)}Math.abs(e.fov-t.fov)>.008&&(e.fov=t.fov,e.updateProjectionMatrix());let U=he.grade.uniforms;if(U.uSpeed.value=Gt?0:Pe((u-12)/42,0,1)*.8,U.uTime.value=g,s>5e-4&&!Gt&&!n){e.updateMatrixWorld();let F=e.matrixWorld.elements,N=Math.atan2(-F[8],-F[10]),T=Math.asin(Pe(-F[9],-1,1));if(t._mbYaw!==void 0){let C=yo(N,t._mbYaw),P=T-t._mbPitch,B=e.fov*Math.PI/180,z=2*Math.atan(Math.tan(B*.5)*e.aspect),O=C/z*.85,W=-(P/B)*.85,Y=Math.hypot(O,W);Y>.036&&(O*=.036/Y,W*=.036/Y);let X=Math.min(1,s*24);U.uPan.value.x+=(O-U.uPan.value.x)*X,U.uPan.value.y+=(W-U.uPan.value.y)*X}t._mbYaw=N,t._mbPitch=T}else t._mbYaw=void 0,t._mbPitch=void 0,U.uPan.value.set(0,0)}function vb(){return Pe(V.heave||0,-.05,.05)}var Ll=[];function d0(s){if(requestAnimationFrame(d0),!Bn)return;Z1();let e=s/1e3,t=Math.max(0,e-$i)*1e3,n=e-$i;$i=e,n>0||(n=.016),n>.1&&(n=.1);let i=Math.min(n,.05);if(bt){_n&&(_n.update(i),_n.render());return}if(pt==="title"){J1(i);return}let r=performance.now(),a=af||Ut||Gt,o=a?{throttle:0,brake:0,hand:0,steer:0}:ob(),c=o;if(on&&!a&&!Qi){let u=on.t/on.dur;u<.8&&(c={...o,throttle:Math.max(o.throttle,.42+.08*Math.sin(u*Math.PI))})}if(!a){Ai+=i;let u=1/60,d=0;for(;Ai>=u&&d<4;)V.step(u,c,it.road,V.s),fb(),Ai-=u,d++;Ai>u*4&&(Ai=0),de.time+=i,pb(i),mb(i)}it.update(V.s),Fl(a?0:i,c),cn.floorY=V.roadY+.03,cn.update(a?0:i),gb(i),xb(Gt?0:a?1e-4:i),es.update(a?0:i,he.camera,it.road,V.s),it.updateBackdrop(he.camera),he.updateShadow({x:V.x,y:V.roadY,z:V.z}),To(a?0:i),ft.uTime.value=performance.now()*.001;let l=V.telemetry,h=1+Math.min(5,de.combo)*.12;if(Le.updateHud({rpm:V.rpm,gear:V.gear,kmh:Math.max(0,V.reverse?0:V.vLong)*3.6,time:de.time,score:de.score+de.chain*h,best:Ci,runFill:de.chain>.5?de.chainTimer/de.chainMax:0,reverse:V.reverse,throttle:c.throttle}),Ds.update({rpm:V.rpm,throttle:c.throttle,speed:V.speed,brake:c.brake,car:Yt,slip:Math.abs(l.beta)*2.4+Math.max(0,l.wheelSpin)*.5+(l.hand>.1&&V.speed>2?.45:0),reverse:V.reverse},i),Rt&&!a&&(Rt.carGain=a0(Yt),Rt.update(i,{car:Yt,road:it.road,s:V.s,x:V.x,z:V.z,yaw:V.yaw,speed:V.speed,brake:l.brake||0,hand:l.hand||0})),ii&&!a&&ii.update(i,{car:Yt,road:it.road,s:V.s,x:V.x,z:V.z,yaw:V.yaw,speed:V.speed,vLat:V.vLat||0,wheelSpin:l.wheelSpin||0,brake:l.brake||0,hand:l.hand||0,throttle:l.throttle||0}),he.render(i),Ll.push({gap:+t.toFixed(1),cpu:+(performance.now()-r).toFixed(1)}),Ll.length>60&&Ll.shift(),or=Xn(or,n*1e3,.04),Eo+=n,cr+=n,pt==="playing"&&!a&&lr&&cr>1&&Eo>1){cr=0;let u=ti===2?3:2;or>18.6&&Ls<u&&(Ls++,fr(),Le.toast(`AUTO QUALITY \xB7 ${So[hr()]} \xB7 ${Math.round(he.pixelRatio*100)}%`,!1,1.15))}ub++}function fr(){let s=window.devicePixelRatio||1,e=hr(),t;e===2?t=Math.min(s,1.35):e===1?t=Math.min(s,1):t=Math.min(s,1)*(Ls>h0[ti]?.72:.85),he.setPixelRatio(t),he.setQuality(e),he.probe&&(he.probe.enabled=e>=1,he.probe.enabled&&(he.probe.timer=1e9)),V&&To(0),yb()}function yb(){document.querySelectorAll(".q-chip").forEach(s=>{let e=(parseInt(s.dataset.q,10)||0)===ti;s.classList.toggle("on",e),s.setAttribute("aria-pressed",e?"true":"false")}),document.querySelectorAll(".auto-quality-toggle").forEach(s=>{s.textContent=`AUTO ${lr?"ON":"OFF"} \xB7 ${So[hr()]}`,s.classList.toggle("off",!lr),s.setAttribute("aria-pressed",lr?"true":"false"),s.title="Step down when frame time exceeds 18.6 ms"})}function _b(){Qe.camYaw=V.yaw,Qe.snap=!0,Qe.shake=0,on=null}var va={ready:!1,version:"2.0",get state(){return pt},get seed(){return de.seed},get physics(){return V},get world(){return it},get camera(){return he.camera},get renderer(){return he.renderer},get car(){return _t},get cars(){return xt},get activeCar(){return Yt},get mode(){return ln},get best(){return Ci},get gamepad(){return $e},setMode:s=>ts(s),setCar:ur,get audio(){return Ds},get scene(){return he.scene},get ui(){return Le},start:wo,restart:i0,reset:Nl,photoMode:Ti,newRun:s=>Ul(s),teleport(s,e=0,t=0,n=0){if(!Bn)return;let i=it.road.frameAt(s,{});V.resetOnRoad(i,e),V.yaw=i.h+t,V.vx=Math.sin(V.yaw)*n,V.vz=Math.cos(V.yaw)*n,V.s=s,V.d=e,_b(),Rt&&Rt.clear(),ii&&ii.clear(),it.update(s),Ai=0},setQuality(s){ti=Pe(Math.round(+s||0),0,2),Ls=0,cr=0,Eo=0,fr();try{localStorage.setItem("tougeQuality",String(ti))}catch{}},getQuality(){return{preset:ti,name:So[ti],tier:hr(),auto:lr}},debug:{keys:Lt,get pad(){return $e},get uiSfx(){return ya},drive(s){Qi=s},release(){Qi=null},pause(s){af=!!s},setPause(s){ni(!!s)},quitToTitle(){n0()},openGarage(s){qn(s===void 0?!0:!!s)},setView(s,e,t){_n&&_n.setView(s,e,t)},setBurn(s){Rt&&(Rt.gain=Math.max(0,+s||0))},setCarGain(s,e){s in r0&&(cf[s]=Math.max(0,+e||0),Rt&&Yt===s&&(Rt.carGain=cf[s]))},setRefl(s){of=+s||0},camera(s){Qe.mode=Pe(s,0,2),Qe.snap=!0},setCar(s){ur(s)},setMode(s){ts(s)},freeCam(s){Qe.freeCam=s||null},get run(){return de},get stage(){return he},get camState(){return Qe},get audioObj(){return Ds},get smoke(){return cn},get trail(){return Rt},get weatherObj(){return es},get input(){return Qi},get frameLog(){return Ll},get studio(){return _n},get pausedGame(){return Ut},get camShift(){return on},get titleTime(){return Is},setTitleTime(s){Is=+s||0},setAutoQuality(s){u0(s)},get quality(){return Ls},get preset(){return ti},get tier(){return hr()},stats(){return{fps:+(1e3/Math.max(.01,or)).toFixed(1),ms:+or.toFixed(1),calls:he.renderer.info.render.calls,tris:he.renderer.info.render.triangles,chunks:it.chunks.size,queue:it.queue.length,qLevel:Ls,preset:ti,presetName:So[ti],tier:hr(),pixelRatio:he.pixelRatio,tiles:it.tiles?it.tiles.size:0,farQ:it._farQueue?it._farQueue.length:0,buildMs:Math.round(it.buildMs),tileMs:Math.round(it._tileMs||0),builds:it.buildCount,state:pt,paused:bt||Ut||af||Gt,photoMode:Gt,pauseMenu:Ut,garage:bt,car:Yt,mode:ln,camShift:!!on,trail:Rt?+(Rt.gain*Rt.carGain).toFixed(2):0,trailPts:Rt?Rt.pts[0].length:0,trailI:Rt?+Rt.intensity.toFixed(2):0,refl:`${he.reflection.w}x${he.reflection.h}@${he.reflection.every} ${he.reflection.lastMs.toFixed(1)}ms`,probe:`${he.probe.lastMs.toFixed(1)}ms x${he.probe.updates}`}},snapshot(){let s=V.telemetry;return{s:V.s,d:V.d,x:V.x,y:V.roadY,z:V.z,yaw:V.yaw,speed:V.speed,vLong:V.vLong,vLat:V.vLat,beta:s.beta,rpm:V.rpm,gear:V.gear,drifting:s.drifting,sliding:s.sliding,wheelSpin:s.wheelSpin,steer:V.steer,score:de.score,chain:de.chain,time:de.time,chainTimer:de.chainTimer,seed:de.seed}}}};window.Touge=va;window.__touge=va.debug;nb().catch(s=>{console.error("BOOT FAILED",s);let e=document.getElementById("loadStatus");e&&(e.textContent="BOOT FAILED: "+(s&&s.message?s.message:s))});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
