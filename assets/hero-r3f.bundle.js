var nM=Object.create;var jv=Object.defineProperty;var iM=Object.getOwnPropertyDescriptor;var rM=Object.getOwnPropertyNames;var sM=Object.getPrototypeOf,oM=Object.prototype.hasOwnProperty;var Rs=(r,e,t)=>()=>{if(t)throw t[0];try{return r&&(e=r(r=0)),e}catch(s){throw t=[s],s}};var ir=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var aM=(r,e,t,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of rM(e))!oM.call(r,o)&&o!==t&&jv(r,o,{get:()=>e[o],enumerable:!(s=iM(e,o))||s.enumerable});return r};var wr=(r,e,t)=>(t=r!=null?nM(sM(r)):{},aM(e||!r||!r.__esModule?jv(t,"default",{value:r,enumerable:!0}):t,r));function lM(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function cM(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Sl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function sb(){let r=Sl("canvas");return r.style.display="block",r}function rm(...r){let e="THREE."+r.shift();ya?ya("log",e,...r):console.log(e,...r)}function ob(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ut(...r){r=ob(r);let e="THREE."+r.shift();if(ya)ya("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function ht(...r){r=ob(r);let e="THREE."+r.shift();if(ya)ya("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Rr(...r){let e=r.join(" ");e in Jv||(Jv[e]=!0,ut(...r))}function ab(r,e,t){return new Promise(function(s,o){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}function Ca(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ti[r&255]+ti[r>>8&255]+ti[r>>16&255]+ti[r>>24&255]+"-"+ti[e&255]+ti[e>>8&255]+"-"+ti[e>>16&15|64]+ti[e>>24&255]+"-"+ti[t&63|128]+ti[t>>8&255]+"-"+ti[t>>16&255]+ti[t>>24&255]+ti[s&255]+ti[s>>8&255]+ti[s>>16&255]+ti[s>>24&255]).toLowerCase()}function Ft(r,e,t){return Math.max(e,Math.min(t,r))}function sm(r,e){return(r%e+e)%e}function fM(r,e,t,s,o){return s+(r-e)*(o-s)/(t-e)}function dM(r,e,t){return r!==e?(t-r)/(e-r):0}function yl(r,e,t){return(1-t)*r+t*e}function hM(r,e,t,s){return yl(r,e,1-Math.exp(-t*s))}function pM(r,e=1){return e-Math.abs(sm(r,e*2)-e)}function mM(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function gM(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function vM(r,e){return r+Math.floor(Math.random()*(e-r+1))}function yM(r,e){return r+Math.random()*(e-r)}function bM(r){return r*(.5-Math.random())}function _M(r){r!==void 0&&(Zv=r);let e=Zv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xM(r){return r*vl}function SM(r){return r*ba}function MM(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function wM(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Ql(r){return Math.pow(2,Math.floor(Math.log2(r)))}function TM(r,e,t,s,o){let l=Math.cos,c=Math.sin,d=l(t/2),p=c(t/2),m=l((e+s)/2),g=c((e+s)/2),b=l((e-s)/2),y=c((e-s)/2),S=l((s-e)/2),M=c((s-e)/2);switch(o){case"XYX":r.set(d*g,p*b,p*y,d*m);break;case"YZY":r.set(p*y,d*g,p*b,d*m);break;case"ZXZ":r.set(p*b,p*y,d*g,d*m);break;case"XZX":r.set(d*g,p*M,p*S,d*m);break;case"YXY":r.set(p*S,d*g,p*M,d*m);break;case"ZYZ":r.set(p*M,p*S,d*g,d*m);break;default:ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function om(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ub(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=om(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function cb(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=om(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}function EM(){let r={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(o,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===Qt&&(o.r=rs(o.r),o.g=rs(o.g),o.b=rs(o.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Qt&&(o.r=ga(o.r),o.g=ga(o.g),o.b=ga(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ls?_l:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,c){return o.copy(this.spaces[c].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[mo]:{primaries:e,whitePoint:s,transfer:_l,toXYZ:Qv,fromXYZ:ey,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:s,transfer:Qt,toXYZ:Qv,fromXYZ:ey,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),r}function rs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ga(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function ip(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Wc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}function lp(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function gp(r,e,t,s,o){for(let l=0,c=r.length-3;l<=c;l+=3){fo.fromArray(r,l);let d=o.x*Math.abs(fo.x)+o.y*Math.abs(fo.y)+o.z*Math.abs(fo.z),p=e.dot(fo),m=t.dot(fo),g=s.dot(fo);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>d)return!1}return!0}function GM(r,e,t,s,o,l,c,d){let p;if(e.side===fi?p=s.intersectTriangle(c,l,o,!0,d):p=s.intersectTriangle(o,l,c,e.side===Lr,d),p===null)return null;Mc.copy(d),Mc.applyMatrix4(r.matrixWorld);let m=t.ray.origin.distanceTo(Mc);return m<t.near||m>t.far?null:{distance:m,point:Mc.clone(),object:r}}function wc(r,e,t,s,o,l,c,d,p,m){r.getVertexAttribute("position",d,gc),r.getVertexAttribute("position",p,vc),r.getVertexAttribute("position",m,yc);let g=GM(r,e,t,s,gc,vc,yc,py);if(g){let b=new q;Tl.getBarycoord(py,gc,vc,yc,b),o&&(r.getVertexAttribute("uv",d,bc),r.getVertexAttribute("uv",p,_c),r.getVertexAttribute("uv",m,xc),g.uv=new Mt().addScaledVector(bc,b.x).addScaledVector(_c,b.y).addScaledVector(xc,b.z)),l&&(r.getVertexAttribute("uv1",d,bc),r.getVertexAttribute("uv1",p,_c),r.getVertexAttribute("uv1",m,xc),g.uv1=new Mt().addScaledVector(bc,b.x).addScaledVector(_c,b.y).addScaledVector(xc,b.z)),c&&(r.getVertexAttribute("normal",d,fy),r.getVertexAttribute("normal",p,dy),r.getVertexAttribute("normal",m,hy),g.normal=new q().addScaledVector(fy,b.x).addScaledVector(dy,b.y).addScaledVector(hy,b.z),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));let y={a:d,b:p,c:m,normal:new q,materialIndex:0};Tl.getNormal(gc,vc,yc,y.normal),g.face=y,g.barycoord=b}return g}function Ac(r,e,t,s,o,l,c){let d=r.geometry.attributes.position;if(Jc.fromBufferAttribute(d,o),Zc.fromBufferAttribute(d,l),t.distanceSqToSegment(Jc,Zc,Sp,vy)>s)return;Sp.applyMatrix4(r.matrixWorld);let m=e.ray.origin.distanceTo(Sp);if(!(m<e.near||m>e.far))return{distance:m,point:vy.clone().applyMatrix4(r.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:r}}function wo(r){let e={};for(let t in r){e[t]={};for(let s in r[t]){let o=r[t][s];if(_y(o))o.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone();else if(Array.isArray(o))if(_y(o[0])){let l=[];for(let c=0,d=o.length;c<d;c++)l[c]=o[c].clone();e[t][s]=l}else e[t][s]=o.slice();else e[t][s]=o}}return e}function ii(r){let e={};for(let t=0;t<r.length;t++){let s=wo(r[t]);for(let o in s)e[o]=s[o]}return e}function _y(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function XM(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function am(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}function ha(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Rc(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function hb(r,e,t,s,o){let l=1-r;return l*l*l*e+3*l*l*r*t+3*l*r*r*s+r*r*r*o}function YM(r,e,t,s,o){let l=1-r;return 3*l*l*(t-e)+6*l*r*(s-t)+3*r*r*(o-s)}function jM(r,e,t,s,o){let l=(r-e)/(o-e);for(let c=0;c<8;c++){let d=hb(l,e,t,s,o)-r;if(Math.abs(d)<1e-10)break;let p=YM(l,e,t,s,o);if(Math.abs(p)<1e-10)break;l=Math.max(0,Math.min(1,l-d/p))}return l}function xy(r,e){for(let t=0,s=r.length;t!==s;t+=2)r[t]+=e}function Sy(r,e){for(let t=0,s=r.length;t!==s;t+=2)r[t]*=e}function Ey(r,e){return r.distance-e.distance}function Rp(r,e,t,s){let o=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(o=!1),o===!0&&s===!0){let l=r.children;for(let c=0,d=l.length;c<d;c++)Rp(l[c],e,t,!0)}}function cm(r,e,t,s){let o=rw(s);switch(t){case Jp:return r*e;case Kp:return r*e/o.components*o.byteLength;case yf:return r*e/o.components*o.byteLength;case Gs:return r*e*2/o.components*o.byteLength;case bf:return r*e*2/o.components*o.byteLength;case Zp:return r*e*3/o.components*o.byteLength;case zi:return r*e*4/o.components*o.byteLength;case _f:return r*e*4/o.components*o.byteLength;case $l:case Yl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case jl:case Jl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Sf:case wf:return Math.max(r,16)*Math.max(e,8)/4;case xf:case Mf:return Math.max(r,8)*Math.max(e,8)/2;case Tf:case Ef:case Rf:case Cf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Af:case Zl:case Pf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case If:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Nf:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Lf:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Df:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case kf:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ff:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Uf:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Of:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case zf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Bf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Hf:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Vf:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Gf:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Wf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Xf:case qf:case $f:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Yf:case jf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Kl:case Jf:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rw(r){switch(r){case di:case qp:return{byteLength:1,components:1};case Ra:case $p:case fr:return{byteLength:2,components:1};case gf:case vf:return{byteLength:2,components:4};case cr:case mf:case Ji:return{byteLength:4,components:1};case Yp:case jp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}var Ay,Pp,Ry,Ip,yo,Aa,Bs,Lr,fi,Dr,bo,Hs,Np,Lp,Dp,Cy,_o,Py,Iy,Ny,Ly,Dy,ky,Fy,Uy,kp,Fp,Oy,zy,By,Hy,Vy,Gy,Wy,Xy,qy,Dc,kc,Fc,va,Uc,Oc,zc,Bc,Up,$y,Yy,ji,Op,zp,Bp,Wl,Hp,Vp,Gp,Wp,as,Vs,Xl,ql,Hc,Ar,Vc,Mn,pf,Xp,Gn,jy,xo,di,qp,$p,Ra,mf,cr,Ji,fr,gf,vf,So,Yp,jp,Jp,Zp,zi,Pr,kr,Kp,yf,Gs,bf,_f,$l,Yl,jl,Jl,xf,Sf,Mf,wf,Tf,Ef,Af,Rf,Cf,Zl,Pf,If,Nf,Lf,Df,kf,Ff,Uf,Of,zf,Bf,Hf,Vf,Gf,Wf,Xf,qf,$f,Yf,jf,Kl,Jf,bl,Gc,Nc,Mp,wp,Tp,Ep,Jy,Qp,Zy,ls,Dn,mo,_l,Qt,Lc,Ky,Qy,eb,tb,em,nb,ib,tm,nm,rb,Zf,im,Yi,xl,uM,Jv,ya,lb,Ir,ti,Zv,vl,ba,Mo,Mt,Nr,q,tp,Kv,vt,np,Qv,ey,Nt,ia,Wc,AM,_a,RM,rp,ui,fn,Xc,Fi,Ml,qc,pn,ra,rr,CM,PM,Cs,sc,Li,ty,ny,Ls,ss,IM,iy,sa,Qr,oc,dl,NM,LM,ry,sy,oy,ay,DM,oa,sp,op,ap,ur,Cr,kM,xa,fb,sr,uo,Ot,ni,wl,or,es,up,ts,aa,la,ly,cp,fp,dp,hp,pp,mp,Tl,Ds,ns,ar,ac,ua,ca,fa,Ps,Is,co,hl,lc,uc,fo,FM,Ln,cc,UM,ki,El,Al,ln,OM,pl,vp,go,zM,$i,yp,da,Di,ml,Tr,fc,dc,ci,bp,BM,HM,lr,VM,ks,is,_p,hc,pc,Sa,$c,uy,ho,mc,cy,gc,vc,yc,fy,dy,hy,bc,_c,xc,xp,Sc,py,Mc,Ui,Yc,po,WM,Tc,vo,my,jc,Ma,Jc,Zc,gy,gl,Ec,Sp,vy,Kc,yy,by,Rl,Cl,Pl,os,Il,Nl,Fs,Ll,wa,Dl,kl,Fl,Ul,Ol,zl,db,qM,$M,Si,Qc,ef,tf,Us,nf,rf,sf,of,Oi,Os,af,lf,uf,Bl,zs,cf,ff,pb,df,Cc,Pc,Er,Hl,Ns,My,wy,li,Ta,pa,ma,Ea,hf,lm,JM,um,ZM,KM,QM,ew,tw,nw,iw,Ic,Ap,cn,kC,Ty,Vl,Gl,Cp,fm=Rs(()=>{Ay=0,Pp=1,Ry=2,Ip=0,yo=1,Aa=2,Bs=3,Lr=0,fi=1,Dr=2,bo=0,Hs=1,Np=2,Lp=3,Dp=4,Cy=5,_o=100,Py=101,Iy=102,Ny=103,Ly=104,Dy=200,ky=201,Fy=202,Uy=203,kp=204,Fp=205,Oy=206,zy=207,By=208,Hy=209,Vy=210,Gy=211,Wy=212,Xy=213,qy=214,Dc=0,kc=1,Fc=2,va=3,Uc=4,Oc=5,zc=6,Bc=7,Up=0,$y=1,Yy=2,ji=0,Op=1,zp=2,Bp=3,Wl=4,Hp=5,Vp=6,Gp=7,Wp=300,as=301,Vs=302,Xl=303,ql=304,Hc=1e3,Ar=1001,Vc=1002,Mn=1003,pf=1004,Xp=1005,Gn=1006,jy=1007,xo=1008,di=1009,qp=1010,$p=1011,Ra=1012,mf=1013,cr=1014,Ji=1015,fr=1016,gf=1017,vf=1018,So=1020,Yp=35902,jp=35899,Jp=1021,Zp=1022,zi=1023,Pr=1026,kr=1027,Kp=1028,yf=1029,Gs=1030,bf=1031,_f=1033,$l=33776,Yl=33777,jl=33778,Jl=33779,xf=35840,Sf=35841,Mf=35842,wf=35843,Tf=36196,Ef=37492,Af=37496,Rf=37488,Cf=37489,Zl=37490,Pf=37491,If=37808,Nf=37809,Lf=37810,Df=37811,kf=37812,Ff=37813,Uf=37814,Of=37815,zf=37816,Bf=37817,Hf=37818,Vf=37819,Gf=37820,Wf=37821,Xf=36492,qf=36494,$f=36495,Yf=36283,jf=36284,Kl=36285,Jf=36286,bl=2300,Gc=2301,Nc=2302,Mp=2303,wp=2400,Tp=2401,Ep=2402,Jy=3200,Qp=0,Zy=1,ls="",Dn="srgb",mo="srgb-linear",_l="linear",Qt="srgb",Lc=7680,Ky=519,Qy=512,eb=513,tb=514,em=515,nb=516,ib=517,tm=518,nm=519,rb=35044,Zf=35048,im="300 es",Yi=2e3,xl=2001;uM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(uM.Float16Array=Float16Array);Jv={},ya=null;lb={[Dc]:Dc,[Fc]:zc,[Uc]:Uc,[va]:Oc,[kc]:kc,[zc]:Fc,[Bc]:Bc,[Oc]:va},Ir=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){let s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){let s=this._listeners;if(s===void 0)return;let o=s[e];if(o!==void 0){let l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let s=t[e.type];if(s!==void 0){e.target=this;let o=s.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zv=1234567,vl=Math.PI/180,ba=180/Math.PI;Mo={DEG2RAD:vl,RAD2DEG:ba,generateUUID:Ca,clamp:Ft,euclideanModulo:sm,mapLinear:fM,inverseLerp:dM,lerp:yl,damp:hM,pingpong:pM,smoothstep:mM,smootherstep:gM,randInt:vM,randFloat:yM,randFloatSpread:bM,seededRandom:_M,degToRad:xM,radToDeg:SM,isPowerOfTwo:MM,ceilPowerOfTwo:wM,floorPowerOfTwo:Ql,setQuaternionFromProperEuler:TM,normalize:cb,denormalize:ub},Mt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Ft(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(Ft(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*s-c*o+e.x,this.y=l*o+c*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nr=class{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,c,d){let p=s[o+0],m=s[o+1],g=s[o+2],b=s[o+3],y=l[c+0],S=l[c+1],M=l[c+2],R=l[c+3];if(b!==R||p!==y||m!==S||g!==M){let x=p*y+m*S+g*M+b*R;x<0&&(y=-y,S=-S,M=-M,R=-R,x=-x);let v=1-d;if(x<.9995){let T=Math.acos(x),F=Math.sin(T);v=Math.sin(v*T)/F,d=Math.sin(d*T)/F,p=p*v+y*d,m=m*v+S*d,g=g*v+M*d,b=b*v+R*d}else{p=p*v+y*d,m=m*v+S*d,g=g*v+M*d,b=b*v+R*d;let T=1/Math.sqrt(p*p+m*m+g*g+b*b);p*=T,m*=T,g*=T,b*=T}}e[t]=p,e[t+1]=m,e[t+2]=g,e[t+3]=b}static multiplyQuaternionsFlat(e,t,s,o,l,c){let d=s[o],p=s[o+1],m=s[o+2],g=s[o+3],b=l[c],y=l[c+1],S=l[c+2],M=l[c+3];return e[t]=d*M+g*b+p*S-m*y,e[t+1]=p*M+g*y+m*b-d*S,e[t+2]=m*M+g*S+d*y-p*b,e[t+3]=g*M-d*b-p*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let s=e._x,o=e._y,l=e._z,c=e._order,d=Math.cos,p=Math.sin,m=d(s/2),g=d(o/2),b=d(l/2),y=p(s/2),S=p(o/2),M=p(l/2);switch(c){case"XYZ":this._x=y*g*b+m*S*M,this._y=m*S*b-y*g*M,this._z=m*g*M+y*S*b,this._w=m*g*b-y*S*M;break;case"YXZ":this._x=y*g*b+m*S*M,this._y=m*S*b-y*g*M,this._z=m*g*M-y*S*b,this._w=m*g*b+y*S*M;break;case"ZXY":this._x=y*g*b-m*S*M,this._y=m*S*b+y*g*M,this._z=m*g*M+y*S*b,this._w=m*g*b-y*S*M;break;case"ZYX":this._x=y*g*b-m*S*M,this._y=m*S*b+y*g*M,this._z=m*g*M-y*S*b,this._w=m*g*b+y*S*M;break;case"YZX":this._x=y*g*b+m*S*M,this._y=m*S*b+y*g*M,this._z=m*g*M-y*S*b,this._w=m*g*b-y*S*M;break;case"XZY":this._x=y*g*b-m*S*M,this._y=m*S*b-y*g*M,this._z=m*g*M+y*S*b,this._w=m*g*b+y*S*M;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,s=t[0],o=t[4],l=t[8],c=t[1],d=t[5],p=t[9],m=t[2],g=t[6],b=t[10],y=s+d+b;if(y>0){let S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(g-p)*S,this._y=(l-m)*S,this._z=(c-o)*S}else if(s>d&&s>b){let S=2*Math.sqrt(1+s-d-b);this._w=(g-p)/S,this._x=.25*S,this._y=(o+c)/S,this._z=(l+m)/S}else if(d>b){let S=2*Math.sqrt(1+d-s-b);this._w=(l-m)/S,this._x=(o+c)/S,this._y=.25*S,this._z=(p+g)/S}else{let S=2*Math.sqrt(1+b-s-d);this._w=(c-o)/S,this._x=(l+m)/S,this._y=(p+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let s=this.angleTo(e);if(s===0)return this;let o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let s=e._x,o=e._y,l=e._z,c=e._w,d=t._x,p=t._y,m=t._z,g=t._w;return this._x=s*g+c*d+o*m-l*p,this._y=o*g+c*p+l*d-s*m,this._z=l*g+c*m+s*p-o*d,this._w=c*g-s*d-o*p-l*m,this._onChangeCallback(),this}slerp(e,t){let s=e._x,o=e._y,l=e._z,c=e._w,d=this.dot(e);d<0&&(s=-s,o=-o,l=-l,c=-c,d=-d);let p=1-t;if(d<.9995){let m=Math.acos(d),g=Math.sin(m);p=Math.sin(p*m)/g,t=Math.sin(t*m)/g,this._x=this._x*p+s*t,this._y=this._y*p+o*t,this._z=this._z*p+l*t,this._w=this._w*p+c*t,this._onChangeCallback()}else this._x=this._x*p+s*t,this._y=this._y*p+o*t,this._z=this._z*p+l*t,this._w=this._w*p+c*t,this.normalize();return this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,s=0){this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,s=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*c,this}applyQuaternion(e){let t=this.x,s=this.y,o=this.z,l=e.x,c=e.y,d=e.z,p=e.w,m=2*(c*o-d*s),g=2*(d*t-l*o),b=2*(l*s-c*t);return this.x=t+p*m+c*b-d*g,this.y=s+p*g+d*m-l*b,this.z=o+p*b+l*g-c*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Ft(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let s=e.x,o=e.y,l=e.z,c=t.x,d=t.y,p=t.z;return this.x=o*p-l*d,this.y=l*c-s*p,this.z=s*d-o*c,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return tp.copy(this).projectOnVector(e),this.sub(tp)}reflect(e){return this.sub(tp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(Ft(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){let o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tp=new q,Kv=new Nr,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,s,o,l,c,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,c,d,p,m)}set(e,t,s,o,l,c,d,p,m){let g=this.elements;return g[0]=e,g[1]=o,g[2]=d,g[3]=t,g[4]=l,g[5]=p,g[6]=s,g[7]=c,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,o=t.elements,l=this.elements,c=s[0],d=s[3],p=s[6],m=s[1],g=s[4],b=s[7],y=s[2],S=s[5],M=s[8],R=o[0],x=o[3],v=o[6],T=o[1],F=o[4],I=o[7],D=o[2],C=o[5],_=o[8];return l[0]=c*R+d*T+p*D,l[3]=c*x+d*F+p*C,l[6]=c*v+d*I+p*_,l[1]=m*R+g*T+b*D,l[4]=m*x+g*F+b*C,l[7]=m*v+g*I+b*_,l[2]=y*R+S*T+M*D,l[5]=y*x+S*F+M*C,l[8]=y*v+S*I+M*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],d=e[5],p=e[6],m=e[7],g=e[8];return t*c*g-t*d*m-s*l*g+s*d*p+o*l*m-o*c*p}invert(){let e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],d=e[5],p=e[6],m=e[7],g=e[8],b=g*c-d*m,y=d*p-g*l,S=m*l-c*p,M=t*b+s*y+o*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=b*R,e[1]=(o*m-g*s)*R,e[2]=(d*s-o*c)*R,e[3]=y*R,e[4]=(g*t-o*p)*R,e[5]=(o*l-d*t)*R,e[6]=S*R,e[7]=(s*p-m*t)*R,e[8]=(c*t-s*l)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,c,d){let p=Math.cos(l),m=Math.sin(l);return this.set(s*p,s*m,-s*(p*c+m*d)+c+e,-o*m,o*p,-o*(-m*c+p*d)+d+t,0,0,1),this}scale(e,t){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(np.makeScale(e,t)),this}rotate(e){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(np.makeRotation(-e)),this}translate(e,t){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(np.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}},np=new vt,Qv=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ey=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Nt=EM();Wc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{ia===void 0&&(ia=Sl("canvas")),ia.width=e.width,ia.height=e.height;let o=ia.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),s=ia}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sl("canvas");t.width=e.width,t.height=e.height;let s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);let o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=rs(l[c]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){let t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(rs(t[s]/255)*255):t[s]=rs(t[s]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},AM=0,_a=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=Ca(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,d=o.length;c<d;c++)o[c].isDataTexture?l.push(ip(o[c].image)):l.push(ip(o[c]))}else l=ip(o);s.url=l}return t||(e.images[this.uuid]=s),s}};RM=0,rp=new q,ui=class r extends Ir{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,s=Ar,o=Ar,l=Gn,c=xo,d=zi,p=di,m=r.DEFAULT_ANISOTROPY,g=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:RM++}),this.uuid=Ca(),this.name="",this.source=new _a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rp).x}get height(){return this.source.getSize(rp).y}get depth(){return this.source.getSize(rp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let s=e[t];if(s===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let o=this[t];if(o===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&s&&o.isVector2&&s.isVector2||o&&s&&o.isVector3&&s.isVector3||o&&s&&o.isMatrix3&&s.isMatrix3?o.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hc:e.x=e.x-Math.floor(e.x);break;case Ar:e.x=e.x<0?0:1;break;case Vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hc:e.y=e.y-Math.floor(e.y);break;case Ar:e.y=e.y<0?0:1;break;case Vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=Wp;ui.DEFAULT_ANISOTROPY=1;fn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,s=0,o=1){this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,s=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*s+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*s+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*s+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*s+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ft(e.w,-1,1);this.w=2*Math.acos(t);let s=Math.sqrt(1-t*t);return s<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/s,this.y=e.y/s,this.z=e.z/s),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l,p=e.elements,m=p[0],g=p[4],b=p[8],y=p[1],S=p[5],M=p[9],R=p[2],x=p[6],v=p[10];if(Math.abs(g-y)<.01&&Math.abs(b-R)<.01&&Math.abs(M-x)<.01){if(Math.abs(g+y)<.1&&Math.abs(b+R)<.1&&Math.abs(M+x)<.1&&Math.abs(m+S+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let F=(m+1)/2,I=(S+1)/2,D=(v+1)/2,C=(g+y)/4,_=(b+R)/4,P=(M+x)/4;return F>I&&F>D?F<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(F),o=C/s,l=_/s):I>D?I<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(I),s=C/o,l=P/o):D<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(D),s=_/l,o=P/l),this.set(s,o,l,t),this}let T=Math.sqrt((x-M)*(x-M)+(b-R)*(b-R)+(y-g)*(y-g));return Math.abs(T)<.001&&(T=1),this.x=(x-M)/T,this.y=(b-R)/T,this.z=(y-g)/T,this.w=Math.acos((m+S+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this.w=Ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this.w=Ft(this.w,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Ft(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends Ir{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new fn(0,0,e,t),this.scissorTest=!1,this.viewport=new fn(0,0,e,t),this.textures=[];let o=s.count;for(let l=0;l<o;l++)this.textures[l]=new ui({width:e,height:t,depth:s.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++){let d=this.textures[l],p=d.images?d.images[0]:d.image;p.width=e,p.height=t,p.depth=s,d.isData3DTexture!==!0&&(d.isArrayTexture=p.depth>1)}let o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=s),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let o=Object.assign({},e.textures[t].image);this.textures[t].source=new _a(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends Xc{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}},Ml=class extends ui{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},qc=class extends ui{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},pn=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,s,o,l,c,d,p,m,g,b,y,S,M,R,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,c,d,p,m,g,b,y,S,M,R,x)}set(e,t,s,o,l,c,d,p,m,g,b,y,S,M,R,x){let v=this.elements;return v[0]=e,v[4]=t,v[8]=s,v[12]=o,v[1]=l,v[5]=c,v[9]=d,v[13]=p,v[2]=m,v[6]=g,v[10]=b,v[14]=y,v[3]=S,v[7]=M,v[11]=R,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){let t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,s=e.elements,o=1/ra.setFromMatrixColumn(e,0).length(),l=1/ra.setFromMatrixColumn(e,1).length(),c=1/ra.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*c,t[9]=s[9]*c,t[10]=s[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,s=e.x,o=e.y,l=e.z,c=Math.cos(s),d=Math.sin(s),p=Math.cos(o),m=Math.sin(o),g=Math.cos(l),b=Math.sin(l);if(e.order==="XYZ"){let y=c*g,S=c*b,M=d*g,R=d*b;t[0]=p*g,t[4]=-p*b,t[8]=m,t[1]=S+M*m,t[5]=y-R*m,t[9]=-d*p,t[2]=R-y*m,t[6]=M+S*m,t[10]=c*p}else if(e.order==="YXZ"){let y=p*g,S=p*b,M=m*g,R=m*b;t[0]=y+R*d,t[4]=M*d-S,t[8]=c*m,t[1]=c*b,t[5]=c*g,t[9]=-d,t[2]=S*d-M,t[6]=R+y*d,t[10]=c*p}else if(e.order==="ZXY"){let y=p*g,S=p*b,M=m*g,R=m*b;t[0]=y-R*d,t[4]=-c*b,t[8]=M+S*d,t[1]=S+M*d,t[5]=c*g,t[9]=R-y*d,t[2]=-c*m,t[6]=d,t[10]=c*p}else if(e.order==="ZYX"){let y=c*g,S=c*b,M=d*g,R=d*b;t[0]=p*g,t[4]=M*m-S,t[8]=y*m+R,t[1]=p*b,t[5]=R*m+y,t[9]=S*m-M,t[2]=-m,t[6]=d*p,t[10]=c*p}else if(e.order==="YZX"){let y=c*p,S=c*m,M=d*p,R=d*m;t[0]=p*g,t[4]=R-y*b,t[8]=M*b+S,t[1]=b,t[5]=c*g,t[9]=-d*g,t[2]=-m*g,t[6]=S*b+M,t[10]=y-R*b}else if(e.order==="XZY"){let y=c*p,S=c*m,M=d*p,R=d*m;t[0]=p*g,t[4]=-b,t[8]=m*g,t[1]=y*b+R,t[5]=c*g,t[9]=S*b-M,t[2]=M*b-S,t[6]=d*g,t[10]=R*b+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(CM,e,PM)}lookAt(e,t,s){let o=this.elements;return Li.subVectors(e,t),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),Cs.crossVectors(s,Li),Cs.lengthSq()===0&&(Math.abs(s.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),Cs.crossVectors(s,Li)),Cs.normalize(),sc.crossVectors(Li,Cs),o[0]=Cs.x,o[4]=sc.x,o[8]=Li.x,o[1]=Cs.y,o[5]=sc.y,o[9]=Li.y,o[2]=Cs.z,o[6]=sc.z,o[10]=Li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,o=t.elements,l=this.elements,c=s[0],d=s[4],p=s[8],m=s[12],g=s[1],b=s[5],y=s[9],S=s[13],M=s[2],R=s[6],x=s[10],v=s[14],T=s[3],F=s[7],I=s[11],D=s[15],C=o[0],_=o[4],P=o[8],O=o[12],L=o[1],B=o[5],W=o[9],H=o[13],Z=o[2],K=o[6],se=o[10],Q=o[14],he=o[3],re=o[7],me=o[11],Ne=o[15];return l[0]=c*C+d*L+p*Z+m*he,l[4]=c*_+d*B+p*K+m*re,l[8]=c*P+d*W+p*se+m*me,l[12]=c*O+d*H+p*Q+m*Ne,l[1]=g*C+b*L+y*Z+S*he,l[5]=g*_+b*B+y*K+S*re,l[9]=g*P+b*W+y*se+S*me,l[13]=g*O+b*H+y*Q+S*Ne,l[2]=M*C+R*L+x*Z+v*he,l[6]=M*_+R*B+x*K+v*re,l[10]=M*P+R*W+x*se+v*me,l[14]=M*O+R*H+x*Q+v*Ne,l[3]=T*C+F*L+I*Z+D*he,l[7]=T*_+F*B+I*K+D*re,l[11]=T*P+F*W+I*se+D*me,l[15]=T*O+F*H+I*Q+D*Ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],c=e[1],d=e[5],p=e[9],m=e[13],g=e[2],b=e[6],y=e[10],S=e[14],M=e[3],R=e[7],x=e[11],v=e[15],T=p*S-m*y,F=d*S-m*b,I=d*y-p*b,D=c*S-m*g,C=c*y-p*g,_=c*b-d*g;return t*(R*T-x*F+v*I)-s*(M*T-x*D+v*C)+o*(M*F-R*D+v*_)-l*(M*I-R*C+x*_)}determinantAffine(){let e=this.elements,t=e[0],s=e[4],o=e[8],l=e[1],c=e[5],d=e[9],p=e[2],m=e[6],g=e[10];return t*(c*g-d*m)-s*(l*g-d*p)+o*(l*m-c*p)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){let o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){let e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],d=e[5],p=e[6],m=e[7],g=e[8],b=e[9],y=e[10],S=e[11],M=e[12],R=e[13],x=e[14],v=e[15],T=t*d-s*c,F=t*p-o*c,I=t*m-l*c,D=s*p-o*d,C=s*m-l*d,_=o*m-l*p,P=g*R-b*M,O=g*x-y*M,L=g*v-S*M,B=b*x-y*R,W=b*v-S*R,H=y*v-S*x,Z=T*H-F*W+I*B+D*L-C*O+_*P;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/Z;return e[0]=(d*H-p*W+m*B)*K,e[1]=(o*W-s*H-l*B)*K,e[2]=(R*_-x*C+v*D)*K,e[3]=(y*C-b*_-S*D)*K,e[4]=(p*L-c*H-m*O)*K,e[5]=(t*H-o*L+l*O)*K,e[6]=(x*I-M*_-v*F)*K,e[7]=(g*_-y*I+S*F)*K,e[8]=(c*W-d*L+m*P)*K,e[9]=(s*L-t*W-l*P)*K,e[10]=(M*C-R*I+v*T)*K,e[11]=(b*I-g*C-S*T)*K,e[12]=(d*O-c*B-p*P)*K,e[13]=(t*B-s*O+o*P)*K,e[14]=(R*F-M*D-x*T)*K,e[15]=(g*D-b*F+y*T)*K,this}scale(e){let t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let s=Math.cos(t),o=Math.sin(t),l=1-s,c=e.x,d=e.y,p=e.z,m=l*c,g=l*d;return this.set(m*c+s,m*d-o*p,m*p+o*d,0,m*d+o*p,g*d+s,g*p-o*c,0,m*p-o*d,g*p+o*c,l*p*p+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,c){return this.set(1,s,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){let o=this.elements,l=t._x,c=t._y,d=t._z,p=t._w,m=l+l,g=c+c,b=d+d,y=l*m,S=l*g,M=l*b,R=c*g,x=c*b,v=d*b,T=p*m,F=p*g,I=p*b,D=s.x,C=s.y,_=s.z;return o[0]=(1-(R+v))*D,o[1]=(S+I)*D,o[2]=(M-F)*D,o[3]=0,o[4]=(S-I)*C,o[5]=(1-(y+v))*C,o[6]=(x+T)*C,o[7]=0,o[8]=(M+F)*_,o[9]=(x-T)*_,o[10]=(1-(y+R))*_,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){let o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];let l=this.determinantAffine();if(l===0)return s.set(1,1,1),t.identity(),this;let c=ra.set(o[0],o[1],o[2]).length(),d=ra.set(o[4],o[5],o[6]).length(),p=ra.set(o[8],o[9],o[10]).length();l<0&&(c=-c),rr.copy(this);let m=1/c,g=1/d,b=1/p;return rr.elements[0]*=m,rr.elements[1]*=m,rr.elements[2]*=m,rr.elements[4]*=g,rr.elements[5]*=g,rr.elements[6]*=g,rr.elements[8]*=b,rr.elements[9]*=b,rr.elements[10]*=b,t.setFromRotationMatrix(rr),s.x=c,s.y=d,s.z=p,this}makePerspective(e,t,s,o,l,c,d=Yi,p=!1){let m=this.elements,g=2*l/(t-e),b=2*l/(s-o),y=(t+e)/(t-e),S=(s+o)/(s-o),M,R;if(p)M=l/(c-l),R=c*l/(c-l);else if(d===Yi)M=-(c+l)/(c-l),R=-2*c*l/(c-l);else if(d===xl)M=-c/(c-l),R=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=b,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,t,s,o,l,c,d=Yi,p=!1){let m=this.elements,g=2/(t-e),b=2/(s-o),y=-(t+e)/(t-e),S=-(s+o)/(s-o),M,R;if(p)M=1/(c-l),R=c/(c-l);else if(d===Yi)M=-2/(c-l),R=-(c+l)/(c-l);else if(d===xl)M=-1/(c-l),R=-l/(c-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=b,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=M,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){let t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}},ra=new q,rr=new pn,CM=new q(0,0,0),PM=new q(1,1,1),Cs=new q,sc=new q,Li=new q,ty=new pn,ny=new Nr,Ls=class r{constructor(e=0,t=0,s=0,o=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){let o=e.elements,l=o[0],c=o[4],d=o[8],p=o[1],m=o[5],g=o[9],b=o[2],y=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(Ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-b,l),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-b,S),this._z=Math.atan2(-c,m)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-Ft(b,-1,1)),Math.abs(b)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-c,m));break;case"YZX":this._z=Math.asin(Ft(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-b,l)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-g,S),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return ty.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ty,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ny.setFromEuler(this),this.setFromQuaternion(ny,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ls.DEFAULT_ORDER="XYZ";ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},IM=0,iy=new q,sa=new Nr,Qr=new pn,oc=new q,dl=new q,NM=new q,LM=new Nr,ry=new q(1,0,0),sy=new q(0,1,0),oy=new q(0,0,1),ay={type:"added"},DM={type:"removed"},oa={type:"childadded",child:null},sp={type:"childremoved",child:null},op=!0,ap=!0,ur=class r extends Ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:IM++}),this.uuid=Ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new q,t=new Ls,s=new Nr,o=new q(1,1,1);function l(){s.setFromEuler(t,!1)}function c(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new pn},normalMatrix:{value:new vt}}),this.matrix=new pn,this.matrixWorld=new pn,this.matrixAutoUpdate=op,this.matrixWorldAutoUpdate=ap,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.multiply(sa),this}rotateOnWorldAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.premultiply(sa),this}rotateX(e){return this.rotateOnAxis(ry,e)}rotateY(e){return this.rotateOnAxis(sy,e)}rotateZ(e){return this.rotateOnAxis(oy,e)}translateOnAxis(e,t){return iy.copy(e).applyQuaternion(this.quaternion),this.position.add(iy.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ry,e)}translateY(e){return this.translateOnAxis(sy,e)}translateZ(e){return this.translateOnAxis(oy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qr.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?oc.copy(e):oc.set(e,t,s);let o=this.parent;this.updateWorldMatrix(!0,!1),dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qr.lookAt(dl,oc,this.up):Qr.lookAt(oc,dl,this.up),this.quaternion.setFromRotationMatrix(Qr),o&&(Qr.extractRotation(o.matrixWorld),sa.setFromRotationMatrix(Qr),this.quaternion.premultiply(sa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ay),oa.child=e,this.dispatchEvent(oa),oa.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(DM),sp.child=e,this.dispatchEvent(sp),sp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ay),oa.child=e,this.dispatchEvent(oa),oa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){let c=this.children[s].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);let o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,e,NM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,LM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,s=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*s-l[8]*o,l[13]+=s-l[1]*t-l[5]*s-l[9]*o,l[14]+=o-l[2]*t-l[6]*s-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t,s=!1){let o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(s=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),t===!0){let l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0,s)}return s}toJSON(e){let t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);let d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){let p=d.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){let b=p[m];l(e.shapes,b)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(l(e.materials,this.material[p]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){let p=this.animations[d];o.animations.push(l(e.animations,p))}}if(t){let d=c(e.geometries),p=c(e.materials),m=c(e.textures),g=c(e.images),b=c(e.shapes),y=c(e.skeletons),S=c(e.animations),M=c(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),b.length>0&&(s.shapes=b),y.length>0&&(s.skeletons=y),S.length>0&&(s.animations=S),M.length>0&&(s.nodes=M)}return s.object=o,s;function c(d){let p=[];for(let m in d){let g=d[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){let o=e.children[s];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),op}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Rr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),op=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ap}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Rr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ap=e}};ur.DEFAULT_UP=new q(0,1,0);Cr=class extends ur{constructor(){super(),this.isGroup=!0,this.type="Group"}},kM={type:"move"},xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,c=null,d=this._targetRay,p=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){c=!0;for(let R of e.hand.values()){let x=t.getJointPose(R,s),v=this._getHandJoint(m,R);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let g=m.joints["index-finger-tip"],b=m.joints["thumb-tip"],y=g.position.distanceTo(b.position),S=.02,M=.005;m.inputState.pinching&&y>S+M?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-M&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(kM)))}return d!==null&&(d.visible=o!==null),p!==null&&(p.visible=l!==null),m!==null&&(m.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let s=new Cr;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}},fb={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},uo={h:0,s:0,l:0};Ot=class{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){let o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,s,o=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=s,Nt.colorSpaceToWorking(this,o),this}setHSL(e,t,s,o=Nt.workingColorSpace){if(e=sm(e,1),t=Ft(t,0,1),s=Ft(s,0,1),t===0)this.r=this.g=this.b=s;else{let l=s<=.5?s*(1+t):s+t-s*t,c=2*s-l;this.r=lp(c,l,e+1/3),this.g=lp(c,l,e),this.b=lp(c,l,e-1/3)}return Nt.colorSpaceToWorking(this,o),this}setStyle(e,t=Dn){function s(l){l!==void 0&&parseFloat(l)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l,c=o[1],d=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){let l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){let s=fb[e.toLowerCase()];return s!==void 0?this.setHex(s,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return Nt.workingToColorSpace(ni.copy(this),e),Math.round(Ft(ni.r*255,0,255))*65536+Math.round(Ft(ni.g*255,0,255))*256+Math.round(Ft(ni.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(ni.copy(this),t);let s=ni.r,o=ni.g,l=ni.b,c=Math.max(s,o,l),d=Math.min(s,o,l),p,m,g=(d+c)/2;if(d===c)p=0,m=0;else{let b=c-d;switch(m=g<=.5?b/(c+d):b/(2-c-d),c){case s:p=(o-l)/b+(o<l?6:0);break;case o:p=(l-s)/b+2;break;case l:p=(s-o)/b+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(ni.copy(this),t),e.r=ni.r,e.g=ni.g,e.b=ni.b,e}getStyle(e=Dn){Nt.workingToColorSpace(ni.copy(this),e);let t=ni.r,s=ni.g,o=ni.b;return e!==Dn?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,t,s){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+t,sr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(sr),e.getHSL(uo),sr.s===0&&(sr.h=uo.h),uo.s===0&&(uo.h=sr.h);let s=yl(sr.h,uo.h,t),o=yl(sr.s,uo.s,t),l=yl(sr.l,uo.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new Ot;Ot.NAMES=fb;wl=class extends ur{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ls,this.environmentIntensity=1,this.environmentRotation=new Ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},or=new q,es=new q,up=new q,ts=new q,aa=new q,la=new q,ly=new q,cp=new q,fp=new q,dp=new q,hp=new fn,pp=new fn,mp=new fn,Tl=class r{constructor(e=new q,t=new q,s=new q){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),or.subVectors(e,t),o.cross(or);let l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){or.subVectors(o,t),es.subVectors(s,t),up.subVectors(e,t);let c=or.dot(or),d=or.dot(es),p=or.dot(up),m=es.dot(es),g=es.dot(up),b=c*m-d*d;if(b===0)return l.set(0,0,0),null;let y=1/b,S=(m*p-d*g)*y,M=(c*g-d*p)*y;return l.set(1-S-M,M,S)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,s,o,l,c,d,p){return this.getBarycoord(e,t,s,o,ts)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,ts.x),p.addScaledVector(c,ts.y),p.addScaledVector(d,ts.z),p)}static getInterpolatedAttribute(e,t,s,o,l,c){return hp.setScalar(0),pp.setScalar(0),mp.setScalar(0),hp.fromBufferAttribute(e,t),pp.fromBufferAttribute(e,s),mp.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(hp,l.x),c.addScaledVector(pp,l.y),c.addScaledVector(mp,l.z),c}static isFrontFacing(e,t,s,o){return or.subVectors(s,t),es.subVectors(e,t),or.cross(es).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return or.subVectors(this.c,this.b),es.subVectors(this.a,this.b),or.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return r.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let s=this.a,o=this.b,l=this.c,c,d;aa.subVectors(o,s),la.subVectors(l,s),cp.subVectors(e,s);let p=aa.dot(cp),m=la.dot(cp);if(p<=0&&m<=0)return t.copy(s);fp.subVectors(e,o);let g=aa.dot(fp),b=la.dot(fp);if(g>=0&&b<=g)return t.copy(o);let y=p*b-g*m;if(y<=0&&p>=0&&g<=0&&p-g>0)return c=p/(p-g),t.copy(s).addScaledVector(aa,c);dp.subVectors(e,l);let S=aa.dot(dp),M=la.dot(dp);if(M>=0&&S<=M)return t.copy(l);let R=S*m-p*M;if(R<=0&&m>=0&&M<=0)return d=m/(m-M),t.copy(s).addScaledVector(la,d);let x=g*M-S*b;if(x<=0&&b-g>=0&&S-M>=0)return ly.subVectors(l,o),d=(b-g)/(b-g+(S-M)),t.copy(o).addScaledVector(ly,d);let v=1/(x+R+y);return c=R*v,d=y*v,t.copy(s).addScaledVector(aa,c).addScaledVector(la,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ds=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(ar.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(ar.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let s=ar.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let s=e.geometry;if(s!==void 0){let l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,d=l.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,ar):ar.fromBufferAttribute(l,c),ar.applyMatrix4(e.matrixWorld),this.expandByPoint(ar);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ac.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ac.copy(s.boundingBox)),ac.applyMatrix4(e.matrixWorld),this.union(ac)}let o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ar),ar.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hl),lc.subVectors(this.max,hl),ua.subVectors(e.a,hl),ca.subVectors(e.b,hl),fa.subVectors(e.c,hl),!gp(FM,ua,ca,fa,lc)))return!1;Ps.subVectors(ca,ua),Is.subVectors(fa,ca),co.subVectors(ua,fa);let t=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-co.z,co.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,co.z,0,-co.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-co.y,co.x,0];return gp(t,ua,ca,fa,lc)?(uc.crossVectors(Ps,Is),t=[uc.x,uc.y,uc.z],gp(t,ua,ca,fa,lc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ar).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ar).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new q,new q,new q,new q,new q,new q,new q,new q],ar=new q,ac=new Ds,ua=new q,ca=new q,fa=new q,Ps=new q,Is=new q,co=new q,hl=new q,lc=new q,uc=new q,fo=new q,FM=[1,0,0,0,1,0,0,0,1];Ln=new q,cc=new Mt,UM=0,ki=class extends Ir{constructor(e,t,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:UM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=rb,this.updateRanges=[],this.gpuType=Ji,this.version=0,this._normalizationScale=e!==void 0?om(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix3(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,t,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ub(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cb(e,this.array)}},El=class extends ki{constructor(e,t,s){super(new Uint16Array(e),t,s)}},Al=class extends ki{constructor(e,t,s){super(new Uint32Array(e),t,s)}},ln=class extends ki{constructor(e,t,s){super(new Float32Array(e),t,s)}},OM=new Ds,pl=new q,vp=new q,go=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let s=this.center;t!==void 0?s.copy(t):OM.setFromPoints(e).getCenter(s);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pl.subVectors(e,this.center);let t=pl.lengthSq();if(t>this.radius*this.radius){let s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(pl,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pl.copy(e.center).add(vp)),this.expandByPoint(pl.copy(e.center).sub(vp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zM=0,$i=new pn,yp=new ur,da=new q,Di=new Ds,ml=new Ds,Tr=new q,fc=new q,dc=new q,ci=class r extends Ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zM++}),this.uuid=Ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lM(e)?Al:El)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let l=new vt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,s){return $i.makeTranslation(e,t,s),this.applyMatrix4($i),this}scale(e,t,s){return $i.makeScale(e,t,s),this.applyMatrix4($i),this}lookAt(e){return yp.lookAt(e),yp.updateMatrix(),this.applyMatrix4(yp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];s.push(c.x,c.y,c.z||0)}this.setAttribute("position",new ln(s,3))}else{let s=Math.min(e.length,t.count);for(let o=0;o<s;o++){let l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let l=t[s];Di.setFromBufferAttribute(l),this.morphTargetsRelative?(fc.addVectors(this.boundingBox.min,Di.min),dc.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(fc),this.boundingBox.expandByPoint(dc)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let s=this.boundingSphere.center;if(Di.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){let d=t[l];ml.setFromBufferAttribute(d),this.morphTargetsRelative?(fc.addVectors(Di.min,ml.min),dc.addVectors(Di.max,ml.max),Di.expandByPoint(fc),Di.expandByPoint(dc)):(Di.expandByPoint(ml.min),Di.expandByPoint(ml.max))}Di.getCenter(s);let o=0;for(let l=0,c=e.count;l<c;l++)Tr.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(Tr));if(t)for(let l=0,c=t.length;l<c;l++){let d=t[l],p=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)Tr.fromBufferAttribute(d,m),p&&(da.fromBufferAttribute(e,m),Tr.add(da)),o=Math.max(o,s.distanceToSquared(Tr))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=t.position,o=t.normal,l=t.uv,c=this.getAttribute("tangent");(c===void 0||c.count!==s.count)&&(c=new ki(new Float32Array(4*s.count),4),this.setAttribute("tangent",c));let d=[],p=[],m=new Uint8Array(s.count);for(let O=0;O<s.count;O++)d[O]=new q,p[O]=new q;let g=new q,b=new q,y=new q,S=new Mt,M=new Mt,R=new Mt,x=new q,v=new q;function T(O,L,B){m[O]=m[L]=m[B]=1,g.fromBufferAttribute(s,O),b.fromBufferAttribute(s,L),y.fromBufferAttribute(s,B),S.fromBufferAttribute(l,O),M.fromBufferAttribute(l,L),R.fromBufferAttribute(l,B),b.sub(g),y.sub(g),M.sub(S),R.sub(S);let W=1/(M.x*R.y-R.x*M.y);isFinite(W)&&(x.copy(b).multiplyScalar(R.y).addScaledVector(y,-M.y).multiplyScalar(W),v.copy(y).multiplyScalar(M.x).addScaledVector(b,-R.x).multiplyScalar(W),d[O].add(x),d[L].add(x),d[B].add(x),p[O].add(v),p[L].add(v),p[B].add(v))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let O=0,L=F.length;O<L;++O){let B=F[O],W=B.start,H=B.count;for(let Z=W,K=Math.min(e.count,W+H);Z<K;Z+=3)T(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let I=new q,D=new q,C=new q,_=new q;function P(O){C.fromBufferAttribute(o,O),_.copy(C);let L=d[O];I.copy(L),I.sub(C.multiplyScalar(C.dot(L))).normalize(),I.lengthSq()===0&&(Math.abs(_.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(_,I).normalize()),D.crossVectors(_,L);let W=D.dot(p[O])<0?-1:1;c.setXYZW(O,I.x,I.y,I.z,W)}for(let O=0,L=s.count;O<L;++O)m[O]&&P(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==t.count)s=new ki(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let y=0,S=s.count;y<S;y++)s.setXYZ(y,0,0,0);let o=new q,l=new q,c=new q,d=new q,p=new q,m=new q,g=new q,b=new q;if(e)for(let y=0,S=e.count;y<S;y+=3){let M=e.getX(y+0),R=e.getX(y+1),x=e.getX(y+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,R),c.fromBufferAttribute(t,x),g.subVectors(c,l),b.subVectors(o,l),g.cross(b),d.fromBufferAttribute(s,M),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,x),d.add(g),p.add(g),m.add(g),s.setXYZ(M,d.x,d.y,d.z),s.setXYZ(R,p.x,p.y,p.z),s.setXYZ(x,m.x,m.y,m.z)}else for(let y=0,S=t.count;y<S;y+=3)o.fromBufferAttribute(t,y+0),l.fromBufferAttribute(t,y+1),c.fromBufferAttribute(t,y+2),g.subVectors(c,l),b.subVectors(o,l),g.cross(b),s.setXYZ(y+0,g.x,g.y,g.z),s.setXYZ(y+1,g.x,g.y,g.z),s.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)Tr.fromBufferAttribute(e,t),Tr.normalize(),e.setXYZ(t,Tr.x,Tr.y,Tr.z)}toNonIndexed(){function e(d,p){let m=d.array,g=d.itemSize,b=d.normalized,y=new m.constructor(p.length*g),S=0,M=0;for(let R=0,x=p.length;R<x;R++){d.isInterleavedBufferAttribute?S=p[R]*d.data.stride+d.offset:S=p[R]*g;for(let v=0;v<g;v++)y[M++]=m[S++]}return new ki(y,g,b)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,s=this.index.array,o=this.attributes;for(let d in o){let p=o[d],m=e(p,s);t.setAttribute(d,m)}let l=this.morphAttributes;for(let d in l){let p=[],m=l[d];for(let g=0,b=m.length;g<b;g++){let y=m[g],S=e(y,s);p.push(S)}t.morphAttributes[d]=p}t.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let d=0,p=c.length;d<p;d++){let m=c[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let p=this.parameters;for(let m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let s=this.attributes;for(let p in s){let m=s[p];e.data.attributes[p]=m.toJSON(e.data)}let o={},l=!1;for(let p in this.morphAttributes){let m=this.morphAttributes[p],g=[];for(let b=0,y=m.length;b<y;b++){let S=m[b];g.push(S.toJSON(e.data))}g.length>0&&(o[p]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));let d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let s=e.index;s!==null&&this.setIndex(s.clone());let o=e.attributes;for(let m in o){let g=o[m];this.setAttribute(m,g.clone(t))}let l=e.morphAttributes;for(let m in l){let g=[],b=l[m];for(let y=0,S=b.length;y<S;y++)g.push(b[y].clone(t));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;let c=e.groups;for(let m=0,g=c.length;m<g;m++){let b=c[m];this.addGroup(b.start,b.count,b.materialIndex)}let d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());let p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bp=new q,BM=new q,HM=new vt,lr=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){let o=bp.subVectors(s,t).cross(BM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,s=!0){let o=e.delta(bp),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let c=-(e.start.dot(this.normal)+this.constant)/l;return s===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(o,c)}intersectsLine(e){let t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let s=t||HM.getNormalMatrix(e),o=this.coplanarPoint(bp).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},VM=0,ks=class extends Ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:VM++}),this.uuid=Ca(),this.name="",this.type="Material",this.blending=Hs,this.side=Lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kp,this.blendDst=Fp,this.blendEquation=_o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ky,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lc,this.stencilZFail=Lc,this.stencilZPass=Lc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let s=e[t];if(s===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let o=this[t];if(o===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector2&&s&&s.isVector2||o&&o.isEuler&&s&&s.isEuler||o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){let c=[];for(let d in l){let p=l[d];delete p.metadata,c.push(p)}return c}if(t){let l=o(e.textures),c=o(e.images);l.length>0&&(s.textures=l),c.length>0&&(s.images=c)}return s}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new lr().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Mt().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,s=null;if(t!==null){let o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},is=new q,_p=new q,hc=new q,pc=new q,Sa=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){_p.copy(e).add(t).multiplyScalar(.5),hc.copy(t).sub(e).normalize(),pc.copy(this.origin).sub(_p);let l=e.distanceTo(t)*.5,c=-this.direction.dot(hc),d=pc.dot(this.direction),p=-pc.dot(hc),m=pc.lengthSq(),g=Math.abs(1-c*c),b,y,S,M;if(g>0)if(b=c*p-d,y=c*d-p,M=l*g,b>=0)if(y>=-M)if(y<=M){let R=1/g;b*=R,y*=R,S=b*(b+c*y+2*d)+y*(c*b+y+2*p)+m}else y=l,b=Math.max(0,-(c*y+d)),S=-b*b+y*(y+2*p)+m;else y=-l,b=Math.max(0,-(c*y+d)),S=-b*b+y*(y+2*p)+m;else y<=-M?(b=Math.max(0,-(-c*l+d)),y=b>0?-l:Math.min(Math.max(-l,-p),l),S=-b*b+y*(y+2*p)+m):y<=M?(b=0,y=Math.min(Math.max(-l,-p),l),S=y*(y+2*p)+m):(b=Math.max(0,-(c*l+d)),y=b>0?l:Math.min(Math.max(-l,-p),l),S=-b*b+y*(y+2*p)+m);else y=c>0?-l:l,b=Math.max(0,-(c*y+d)),S=-b*b+y*(y+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,b),o&&o.copy(_p).addScaledVector(hc,y),S}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let s=is.dot(this.direction),o=is.dot(is)-s*s,l=e.radius*e.radius;if(o>l)return null;let c=Math.sqrt(l-o),d=s-c,p=s+c;return p<0?null:d<0?this.at(p,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){let s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,c,d,p,m=1/this.direction.x,g=1/this.direction.y,b=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,o=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,o=(e.min.x-y.x)*m),g>=0?(l=(e.min.y-y.y)*g,c=(e.max.y-y.y)*g):(l=(e.max.y-y.y)*g,c=(e.min.y-y.y)*g),s>c||l>o||((l>s||isNaN(s))&&(s=l),(c<o||isNaN(o))&&(o=c),b>=0?(d=(e.min.z-y.z)*b,p=(e.max.z-y.z)*b):(d=(e.max.z-y.z)*b,p=(e.min.z-y.z)*b),s>p||d>o)||((d>s||s!==s)&&(s=d),(p<o||o!==o)&&(o=p),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,s,o,l){let c=this.origin,d=this.direction,p=d.x,m=d.y,g=d.z,b=e.x-c.x,y=e.y-c.y,S=e.z-c.z,M=t.x-c.x,R=t.y-c.y,x=t.z-c.z,v=s.x-c.x,T=s.y-c.y,F=s.z-c.z,I=Math.abs(p),D=Math.abs(m),C=Math.abs(g),_,P,O,L,B,W,H,Z,K,se,Q,he;if(I>=D&&I>=C?(O=p,W=b,K=M,he=v,p>=0?(_=m,P=g,L=y,B=S,H=R,Z=x,se=T,Q=F):(_=g,P=m,L=S,B=y,H=x,Z=R,se=F,Q=T)):D>=C?(O=m,W=y,K=R,he=T,m>=0?(_=g,P=p,L=S,B=b,H=x,Z=M,se=F,Q=v):(_=p,P=g,L=b,B=S,H=M,Z=x,se=v,Q=F)):(O=g,W=S,K=x,he=F,g>=0?(_=p,P=m,L=b,B=y,H=M,Z=R,se=v,Q=T):(_=m,P=p,L=y,B=b,H=R,Z=M,se=T,Q=v)),O===0)return null;let re=_/O,me=P/O,Ne=1/O,Le=L-re*W,$e=B-me*W,le=H-re*K,Pe=Z-me*K,Oe=se-re*he,Ye=Q-me*he,De=Oe*Pe-Ye*le,Ke=Le*Ye-$e*Oe,_t=le*$e-Pe*Le;if(o){if(De<0||Ke<0||_t<0)return null}else if((De<0||Ke<0||_t<0)&&(De>0||Ke>0||_t>0))return null;let _e=De+Ke+_t;if(_e===0)return null;let Xe=Ne*(De*W+Ke*K+_t*he);return(_e>0?Xe<0:Xe>0)?null:this.at(Xe/_e,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$c=class extends ks{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.combine=Up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uy=new pn,ho=new Sa,mc=new go,cy=new q,gc=new q,vc=new q,yc=new q,fy=new q,dy=new q,hy=new q,bc=new Mt,_c=new Mt,xc=new Mt,xp=new fn,Sc=new fn,py=new q,Mc=new q,Ui=class extends ur{constructor(e=new ci,t=new $c){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){let o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){let d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,s){let o=this.geometry,l=o.attributes[e],c=o.morphAttributes[e],d=o.morphTargetsRelative;s.fromBufferAttribute(l,t);let p=this.morphTargetInfluences;if(c&&p){Sc.setScalar(0);for(let m=0,g=c.length;m<g;m++){let b=p[m];b!==0&&(xp.fromBufferAttribute(c[m],t),d?Sc.addScaledVector(xp,b):Sc.addScaledVector(xp.sub(s),b))}s.add(Sc)}return s}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),mc.copy(s.boundingSphere),mc.applyMatrix4(l),ho.copy(e.ray).recast(e.near),!(mc.containsPoint(ho.origin)===!1&&(ho.intersectSphere(mc,cy)===null||ho.origin.distanceToSquared(cy)>(e.far-e.near)**2))&&(uy.copy(l).invert(),ho.copy(e.ray).applyMatrix4(uy),!(s.boundingBox!==null&&ho.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,ho)))}_computeIntersections(e,t,s){let o,l=this.geometry,c=this.material,d=l.index,p=l.attributes.position,m=l.attributes.uv,g=l.attributes.uv1,b=l.attributes.normal,y=l.groups,S=l.drawRange;if(d!==null)if(Array.isArray(c))for(let M=0,R=y.length;M<R;M++){let x=y[M],v=c[x.materialIndex],T=Math.max(x.start,S.start),F=Math.min(d.count,Math.min(x.start+x.count,S.start+S.count));for(let I=T,D=F;I<D;I+=3){let C=d.getX(I),_=d.getX(I+1),P=d.getX(I+2);o=wc(this,v,e,s,m,g,b,C,_,P),o&&(o.faceIndex=Math.floor(I/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{let M=Math.max(0,S.start),R=Math.min(d.count,S.start+S.count);for(let x=M,v=R;x<v;x+=3){let T=d.getX(x),F=d.getX(x+1),I=d.getX(x+2);o=wc(this,c,e,s,m,g,b,T,F,I),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(p!==void 0)if(Array.isArray(c))for(let M=0,R=y.length;M<R;M++){let x=y[M],v=c[x.materialIndex],T=Math.max(x.start,S.start),F=Math.min(p.count,Math.min(x.start+x.count,S.start+S.count));for(let I=T,D=F;I<D;I+=3){let C=I,_=I+1,P=I+2;o=wc(this,v,e,s,m,g,b,C,_,P),o&&(o.faceIndex=Math.floor(I/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{let M=Math.max(0,S.start),R=Math.min(p.count,S.start+S.count);for(let x=M,v=R;x<v;x+=3){let T=x,F=x+1,I=x+2;o=wc(this,c,e,s,m,g,b,T,F,I),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}};Yc=class extends ui{constructor(e=null,t=1,s=1,o,l,c,d,p,m=Mn,g=Mn,b,y){super(null,c,d,p,m,g,o,l,b,y),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},po=new go,WM=new Mt(.5,.5),Tc=new q,vo=class{constructor(e=new lr,t=new lr,s=new lr,o=new lr,l=new lr,c=new lr){this.planes=[e,t,s,o,l,c]}set(e,t,s,o,l,c){let d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(s),d[3].copy(o),d[4].copy(l),d[5].copy(c),this}copy(e){let t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Yi,s=!1){let o=this.planes,l=e.elements,c=l[0],d=l[1],p=l[2],m=l[3],g=l[4],b=l[5],y=l[6],S=l[7],M=l[8],R=l[9],x=l[10],v=l[11],T=l[12],F=l[13],I=l[14],D=l[15];if(o[0].setComponents(m-c,S-g,v-M,D-T).normalize(),o[1].setComponents(m+c,S+g,v+M,D+T).normalize(),o[2].setComponents(m+d,S+b,v+R,D+F).normalize(),o[3].setComponents(m-d,S-b,v-R,D-F).normalize(),s)o[4].setComponents(p,y,x,I).normalize(),o[5].setComponents(m-p,S-y,v-x,D-I).normalize();else if(o[4].setComponents(m-p,S-y,v-x,D-I).normalize(),t===Yi)o[5].setComponents(m+p,S+y,v+x,D+I).normalize();else if(t===xl)o[5].setComponents(p,y,x,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),po.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),po.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(po)}intersectsSprite(e){po.center.set(0,0,0);let t=WM.distanceTo(e.center);return po.radius=.7071067811865476+t,po.applyMatrix4(e.matrixWorld),this.intersectsSphere(po)}intersectsSphere(e){let t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){let t=this.planes;for(let s=0;s<6;s++){let o=t[s];if(Tc.x=o.normal.x>0?e.max.x:e.min.x,Tc.y=o.normal.y>0?e.max.y:e.min.y,Tc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},my=new pn,jc=class r{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,s=this._frustums;for(let o=0;o<t.length;o++){let l=t[o];my.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),s[o]===void 0&&(s[o]=new vo),s[o].setFromProjectionMatrix(my,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,s=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new vo),t[o].copy(s[o]);return this._count=e._count,this}clone(){return new r().copy(this)}},Ma=class extends ks{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jc=new q,Zc=new q,gy=new pn,gl=new Sa,Ec=new go,Sp=new q,vy=new q,Kc=class extends ur{constructor(e=new ci,t=new Ma){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,s=[0];for(let o=1,l=t.count;o<l;o++)Jc.fromBufferAttribute(t,o-1),Zc.fromBufferAttribute(t,o),s[o]=s[o-1],s[o]+=Jc.distanceTo(Zc);e.setAttribute("lineDistance",new ln(s,1))}else ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let s=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,c=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ec.copy(s.boundingSphere),Ec.applyMatrix4(o),Ec.radius+=l,e.ray.intersectsSphere(Ec)===!1)return;gy.copy(o).invert(),gl.copy(e.ray).applyMatrix4(gy);let d=l/o.getMaxScaleOnAxis(),p=d*d,m=this.isLineSegments?2:1,g=s.index,y=s.attributes.position;if(g!==null){let S=Math.max(0,c.start),M=Math.min(g.count,c.start+c.count);for(let R=S,x=M-1;R<x;R+=m){let v=g.getX(R),T=g.getX(R+1),F=Ac(this,e,gl,p,v,T,R);F&&t.push(F)}if(this.isLineLoop){let R=g.getX(M-1),x=g.getX(S),v=Ac(this,e,gl,p,R,x,M-1);v&&t.push(v)}}else{let S=Math.max(0,c.start),M=Math.min(y.count,c.start+c.count);for(let R=S,x=M-1;R<x;R+=m){let v=Ac(this,e,gl,p,R,R+1,R);v&&t.push(v)}if(this.isLineLoop){let R=Ac(this,e,gl,p,M-1,S,M-1);R&&t.push(R)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){let o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){let d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}};yy=new q,by=new q,Rl=class extends Kc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,s=[];for(let o=0,l=t.count;o<l;o+=2)yy.fromBufferAttribute(t,o),by.fromBufferAttribute(t,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+yy.distanceTo(by);e.setAttribute("lineDistance",new ln(s,1))}else ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Cl=class extends ui{constructor(e=[],t=as,s,o,l,c,d,p,m,g){super(e,t,s,o,l,c,d,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pl=class extends ui{constructor(e,t,s,o,l,c,d,p,m){super(e,t,s,o,l,c,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}},os=class extends ui{constructor(e,t,s=cr,o,l,c,d=Mn,p=Mn,m,g=Pr,b=1){if(g!==Pr&&g!==kr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let y={width:e,height:t,depth:b};super(y,o,l,c,d,p,g,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _a(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Il=class extends os{constructor(e,t=cr,s=as,o,l,c=Mn,d=Mn,p,m=Pr){let g={width:e,height:e,depth:1},b=[g,g,g,g,g,g];super(e,e,t,s,o,l,c,d,p,m),this.image=b,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Nl=class extends ui{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fs=class r extends ci{constructor(e=1,t=1,s=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:c};let d=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);let p=[],m=[],g=[],b=[],y=0,S=0;M("z","y","x",-1,-1,s,t,e,c,l,0),M("z","y","x",1,-1,s,t,-e,c,l,1),M("x","z","y",1,1,e,s,t,o,c,2),M("x","z","y",1,-1,e,s,-t,o,c,3),M("x","y","z",1,-1,e,t,s,o,l,4),M("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(p),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(g,3)),this.setAttribute("uv",new ln(b,2));function M(R,x,v,T,F,I,D,C,_,P,O){let L=I/_,B=D/P,W=I/2,H=D/2,Z=C/2,K=_+1,se=P+1,Q=0,he=0,re=new q;for(let me=0;me<se;me++){let Ne=me*B-H;for(let Le=0;Le<K;Le++){let $e=Le*L-W;re[R]=$e*T,re[x]=Ne*F,re[v]=Z,m.push(re.x,re.y,re.z),re[R]=0,re[x]=0,re[v]=C>0?1:-1,g.push(re.x,re.y,re.z),b.push(Le/_),b.push(1-me/P),Q+=1}}for(let me=0;me<P;me++)for(let Ne=0;Ne<_;Ne++){let Le=y+Ne+K*me,$e=y+Ne+K*(me+1),le=y+(Ne+1)+K*(me+1),Pe=y+(Ne+1)+K*me;p.push(Le,$e,Pe),p.push($e,le,Pe),he+=6}d.addGroup(S,he,O),S+=he,y+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ll=class r extends ci{constructor(e=1,t=1,s=4,o=8,l=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:s,radialSegments:o,heightSegments:l},t=Math.max(0,t),s=Math.max(1,Math.floor(s)),o=Math.max(3,Math.floor(o)),l=Math.max(1,Math.floor(l));let c=[],d=[],p=[],m=[],g=t/2,b=Math.PI/2*e,y=t,S=2*b+y,M=s*2+l,R=o+1,x=new q,v=new q;for(let T=0;T<=M;T++){let F=0,I=0,D=0,C=0;if(T<=s){let O=T/s,L=O*Math.PI/2;I=-g-e*Math.cos(L),D=e*Math.sin(L),C=-e*Math.cos(L),F=O*b}else if(T<=s+l){let O=(T-s)/l;I=-g+O*t,D=e,C=0,F=b+O*y}else{let O=(T-s-l)/s,L=O*Math.PI/2;I=g+e*Math.sin(L),D=e*Math.cos(L),C=e*Math.sin(L),F=b+y+O*b}let _=Math.max(0,Math.min(1,F/S)),P=0;T===0?P=-.5/o:T===M&&(P=.5/o);for(let O=0;O<=o;O++){let L=O/o,B=L*Math.PI*2,W=Math.sin(B),H=Math.cos(B);v.x=-D*H,v.y=I,v.z=D*W,d.push(v.x,v.y,v.z),x.set(-D*H,C,D*W),x.normalize(),p.push(x.x,x.y,x.z),m.push(L+P,_)}if(T>0){let O=(T-1)*R;for(let L=0;L<o;L++){let B=O+L,W=O+L+1,H=T*R+L,Z=T*R+L+1;c.push(B,W,H),c.push(W,Z,H)}}}this.setIndex(c),this.setAttribute("position",new ln(d,3)),this.setAttribute("normal",new ln(p,3)),this.setAttribute("uv",new ln(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wa=class r extends ci{constructor(e=[],t=[],s=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:s,detail:o};let l=[],c=[];d(o),m(s),g(),this.setAttribute("position",new ln(l,3)),this.setAttribute("normal",new ln(l.slice(),3)),this.setAttribute("uv",new ln(c,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function d(T){let F=new q,I=new q,D=new q;for(let C=0;C<t.length;C+=3)S(t[C+0],F),S(t[C+1],I),S(t[C+2],D),p(F,I,D,T)}function p(T,F,I,D){let C=D+1,_=[];for(let P=0;P<=C;P++){_[P]=[];let O=T.clone().lerp(I,P/C),L=F.clone().lerp(I,P/C),B=C-P;for(let W=0;W<=B;W++)W===0&&P===C?_[P][W]=O:_[P][W]=O.clone().lerp(L,W/B)}for(let P=0;P<C;P++)for(let O=0;O<2*(C-P)-1;O++){let L=Math.floor(O/2);O%2===0?(y(_[P][L+1]),y(_[P+1][L]),y(_[P][L])):(y(_[P][L+1]),y(_[P+1][L+1]),y(_[P+1][L]))}}function m(T){let F=new q;for(let I=0;I<l.length;I+=3)F.x=l[I+0],F.y=l[I+1],F.z=l[I+2],F.normalize().multiplyScalar(T),l[I+0]=F.x,l[I+1]=F.y,l[I+2]=F.z}function g(){let T=new q;for(let F=0;F<l.length;F+=3){T.x=l[F+0],T.y=l[F+1],T.z=l[F+2];let I=x(T)/2/Math.PI+.5,D=v(T)/Math.PI+.5;c.push(I,1-D)}M(),b()}function b(){for(let T=0;T<c.length;T+=6){let F=c[T+0],I=c[T+2],D=c[T+4],C=Math.max(F,I,D),_=Math.min(F,I,D);C>.9&&_<.1&&(F<.2&&(c[T+0]+=1),I<.2&&(c[T+2]+=1),D<.2&&(c[T+4]+=1))}}function y(T){l.push(T.x,T.y,T.z)}function S(T,F){let I=T*3;F.x=e[I+0],F.y=e[I+1],F.z=e[I+2]}function M(){let T=new q,F=new q,I=new q,D=new q,C=new Mt,_=new Mt,P=new Mt;for(let O=0,L=0;O<l.length;O+=9,L+=6){T.set(l[O+0],l[O+1],l[O+2]),F.set(l[O+3],l[O+4],l[O+5]),I.set(l[O+6],l[O+7],l[O+8]),C.set(c[L+0],c[L+1]),_.set(c[L+2],c[L+3]),P.set(c[L+4],c[L+5]),D.copy(T).add(F).add(I).divideScalar(3);let B=x(D);R(C,L+0,T,B),R(_,L+2,F,B),R(P,L+4,I,B)}}function R(T,F,I,D){D<0&&T.x===1&&(c[F]=T.x-1),I.x===0&&I.z===0&&(c[F]=D/2/Math.PI+.5)}function x(T){return Math.atan2(T.z,-T.x)}function v(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},Dl=class r extends wa{constructor(e=1,t=0){let s=(1+Math.sqrt(5))/2,o=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,l,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},kl=class r extends wa{constructor(e=1,t=0){let s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Fl=class r extends ci{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};let l=e/2,c=t/2,d=Math.floor(s),p=Math.floor(o),m=d+1,g=p+1,b=e/d,y=t/p,S=[],M=[],R=[],x=[];for(let v=0;v<g;v++){let T=v*y-c;for(let F=0;F<m;F++){let I=F*b-l;M.push(I,-T,0),R.push(0,0,1),x.push(F/d),x.push(1-v/p)}}for(let v=0;v<p;v++)for(let T=0;T<d;T++){let F=T+m*v,I=T+m*(v+1),D=T+1+m*(v+1),C=T+1+m*v;S.push(F,I,C),S.push(I,D,C)}this.setIndex(S),this.setAttribute("position",new ln(M,3)),this.setAttribute("normal",new ln(R,3)),this.setAttribute("uv",new ln(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ul=class r extends ci{constructor(e=1,t=32,s=16,o=0,l=Math.PI*2,c=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:o,phiLength:l,thetaStart:c,thetaLength:d},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));let p=Math.min(c+d,Math.PI),m=0,g=[],b=new q,y=new q,S=[],M=[],R=[],x=[];for(let v=0;v<=s;v++){let T=[],F=v/s,I=c+F*d,D=e*Math.cos(I),C=Math.sqrt(e*e-D*D),_=0;v===0&&c===0?_=.5/t:v===s&&p===Math.PI&&(_=-.5/t);for(let P=0;P<=t;P++){let O=P/t,L=o+O*l;b.x=-C*Math.cos(L),b.y=D,b.z=C*Math.sin(L),M.push(b.x,b.y,b.z),y.copy(b).normalize(),R.push(y.x,y.y,y.z),x.push(O+_,1-F),T.push(m++)}g.push(T)}for(let v=0;v<s;v++)for(let T=0;T<t;T++){let F=g[v][T+1],I=g[v][T],D=g[v+1][T],C=g[v+1][T+1];(v!==0||c>0)&&S.push(F,I,C),(v!==s-1||p<Math.PI)&&S.push(I,D,C)}this.setIndex(S),this.setAttribute("position",new ln(M,3)),this.setAttribute("normal",new ln(R,3)),this.setAttribute("uv",new ln(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ol=class r extends wa{constructor(e=1,t=0){let s=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],o=[2,1,0,0,3,2,1,3,0,2,3,1];super(s,o,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},zl=class r extends ci{constructor(e=1,t=.4,s=12,o=48,l=Math.PI*2,c=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:s,tubularSegments:o,arc:l,thetaStart:c,thetaLength:d},s=Math.floor(s),o=Math.floor(o);let p=[],m=[],g=[],b=[],y=new q,S=new q,M=new q;for(let R=0;R<=s;R++){let x=c+R/s*d;for(let v=0;v<=o;v++){let T=v/o*l;S.x=(e+t*Math.cos(x))*Math.cos(T),S.y=(e+t*Math.cos(x))*Math.sin(T),S.z=t*Math.sin(x),m.push(S.x,S.y,S.z),y.x=e*Math.cos(T),y.y=e*Math.sin(T),M.subVectors(S,y).normalize(),g.push(M.x,M.y,M.z),b.push(v/o),b.push(R/s)}}for(let R=1;R<=s;R++)for(let x=1;x<=o;x++){let v=(o+1)*R+x-1,T=(o+1)*(R-1)+x-1,F=(o+1)*(R-1)+x,I=(o+1)*R+x;p.push(v,T,I),p.push(T,F,I)}this.setIndex(p),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(g,3)),this.setAttribute("uv",new ln(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};db={clone:wo,merge:ii},qM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$M=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends ks{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qM,this.fragmentShader=$M,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wo(e.uniforms),this.uniformsGroups=XM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let o in this.uniforms){let c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let s={};for(let o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let s in e.uniforms){let o=e.uniforms[s];switch(this.uniforms[s]={},o.type){case"t":this.uniforms[s].value=t[o.value]||null;break;case"c":this.uniforms[s].value=new Ot().setHex(o.value);break;case"v2":this.uniforms[s].value=new Mt().fromArray(o.value);break;case"v3":this.uniforms[s].value=new q().fromArray(o.value);break;case"v4":this.uniforms[s].value=new fn().fromArray(o.value);break;case"m3":this.uniforms[s].value=new vt().fromArray(o.value);break;case"m4":this.uniforms[s].value=new pn().fromArray(o.value);break;default:this.uniforms[s].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qc=class extends Si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ef=class extends ks{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tf=class extends ks{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Us=class{constructor(e,t,s,o){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new t.constructor(s),this.sampleValues=t,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,s=this._cachedIndex,o=t[s],l=t[s-1];e:{t:{let c;n:{i:if(!(e<o)){for(let d=s+2;;){if(o===void 0){if(e<l)break i;return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===d)break;if(l=o,o=t[++s],e<o)break t}c=t.length;break n}if(!(e>=l)){let d=t[1];e<d&&(s=2,l=d);for(let p=s-2;;){if(l===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===p)break;if(o=l,l=t[--s-1],e>=l)break t}c=s,s=0;break n}break e}for(;s<c;){let d=s+c>>>1;e<t[d]?c=d:s=d+1}if(o=t[s],l=t[s-1],l===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,l,o)}return this.interpolate_(s,l,e,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o;for(let c=0;c!==o;++c)t[c]=s[l+c];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nf=class extends Us{constructor(e,t,s,o){super(e,t,s,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wp,endingEnd:wp}}intervalChanged_(e,t,s){let o=this.parameterPositions,l=e-2,c=e+1,d=o[l],p=o[c];if(d===void 0)switch(this.getSettings_().endingStart){case Tp:l=e,d=2*t-s;break;case Ep:l=o.length-2,d=t+o[l]-o[l+1];break;default:l=e,d=s}if(p===void 0)switch(this.getSettings_().endingEnd){case Tp:c=e,p=2*s-t;break;case Ep:c=1,p=s+o[1]-o[0];break;default:c=e-1,p=t}let m=(s-t)*.5,g=this.valueSize;this._weightPrev=m/(t-d),this._weightNext=m/(p-s),this._offsetPrev=l*g,this._offsetNext=c*g}interpolate_(e,t,s,o){let l=this.resultBuffer,c=this.sampleValues,d=this.valueSize,p=e*d,m=p-d,g=this._offsetPrev,b=this._offsetNext,y=this._weightPrev,S=this._weightNext,M=(s-t)/(o-t),R=M*M,x=R*M,v=-y*x+2*y*R-y*M,T=(1+y)*x+(-1.5-2*y)*R+(-.5+y)*M+1,F=(-1-S)*x+(1.5+S)*R+.5*M,I=S*x-S*R;for(let D=0;D!==d;++D)l[D]=v*c[g+D]+T*c[m+D]+F*c[p+D]+I*c[b+D];return l}},rf=class extends Us{constructor(e,t,s,o){super(e,t,s,o)}interpolate_(e,t,s,o){let l=this.resultBuffer,c=this.sampleValues,d=this.valueSize,p=e*d,m=p-d,g=(s-t)/(o-t),b=1-g;for(let y=0;y!==d;++y)l[y]=c[m+y]*b+c[p+y]*g;return l}},sf=class extends Us{constructor(e,t,s,o){super(e,t,s,o)}interpolate_(e){return this.copySampleValue_(e-1)}},of=class extends Us{interpolate_(e,t,s,o){let l=this.resultBuffer,c=this.sampleValues,d=this.valueSize,p=e*d,m=p-d,g=this.inTangents,b=this.outTangents;if(!g||!b){let M=(s-t)/(o-t),R=1-M;for(let x=0;x!==d;++x)l[x]=c[m+x]*R+c[p+x]*M;return l}let y=d*2,S=e-1;for(let M=0;M!==d;++M){let R=c[m+M],x=c[p+M],v=S*y+M*2,T=b[v],F=b[v+1],I=e*y+M*2,D=g[I],C=g[I+1],_=jM(s,t,T,D,o);l[M]=hb(_,R,F,C,x)}return l}};Oi=class{constructor(e,t,s,o){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ha(t,this.TimeBufferType),this.values=ha(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,s;if(t.toJSON!==this.toJSON)s=t.toJSON(e);else{s={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};let o=e.getInterpolation();o!==e.DefaultInterpolation&&(s.interpolation=o),Rc(e.settings)&&(s.settings={inTangents:ha(e.settings.inTangents,Array),outTangents:ha(e.settings.outTangents,Array)})}return s.type=e.ValueTypeName,s}InterpolantFactoryMethodDiscrete(e){return new sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new of(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bl:t=this.InterpolantFactoryMethodDiscrete;break;case Gc:t=this.InterpolantFactoryMethodLinear;break;case Nc:t=this.InterpolantFactoryMethodSmooth;break;case Mp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return ut("KeyframeTrack:",s),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bl;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return Nc;case this.InterpolantFactoryMethodBezier:return Mp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let s=0,o=t.length;s!==o;++s)t[s]+=e;Rc(this.settings)&&(xy(this.settings.inTangents,e),xy(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let s=0,o=t.length;s!==o;++s)t[s]*=e;Rc(this.settings)&&(Sy(this.settings.inTangents,e),Sy(this.settings.outTangents,e))}return this}trim(e,t){let s=this.times,o=s.length,l=0,c=o-1;for(;l!==o&&s[l]<e;)++l;for(;c!==-1&&s[c]>t;)--c;if(++c,l!==0||c!==o){l>=c&&(c=Math.max(c,1),l=c-1);let d=this.getValueSize();this.times=s.slice(l,c),this.values=this.values.slice(l*d,c*d)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let s=this.times,o=this.values,l=s.length;l===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let c=null;for(let d=0;d!==l;d++){let p=s[d];if(typeof p=="number"&&isNaN(p)){ht("KeyframeTrack: Time is not a valid number.",this,d,p),e=!1;break}if(c!==null&&c>p){ht("KeyframeTrack: Out of order keys.",this,d,p,c),e=!1;break}c=p}if(o!==void 0&&cM(o))for(let d=0,p=o.length;d!==p;++d){let m=o[d];if(isNaN(m)){ht("KeyframeTrack: Value is not a valid number.",this,d,m),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===Nc,l=e.length-1,c=1;for(let d=1;d<l;++d){let p=!1,m=e[d],g=e[d+1];if(m!==g&&(d!==1||m!==e[0]))if(o)p=!0;else{let b=d*s,y=b-s,S=b+s;for(let M=0;M!==s;++M){let R=t[b+M];if(R!==t[y+M]||R!==t[S+M]){p=!0;break}}}if(p){if(d!==c){e[c]=e[d];let b=d*s,y=c*s;for(let S=0;S!==s;++S)t[y+S]=t[b+S]}++c}}if(l>0){e[c]=e[l];for(let d=l*s,p=c*s,m=0;m!==s;++m)t[p+m]=t[d+m];++c}return c!==e.length?(this.times=e.slice(0,c),this.values=t.slice(0,c*s)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),s=this.constructor,o=new s(this.name,e,t);return o.createInterpolant=this.createInterpolant,Rc(this.settings)&&(o.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),o}};Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Gc;Os=class extends Oi{constructor(e,t,s){super(e,t,s)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=bl;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;af=class extends Oi{constructor(e,t,s,o){super(e,t,s,o)}};af.prototype.ValueTypeName="color";lf=class extends Oi{constructor(e,t,s,o){super(e,t,s,o)}};lf.prototype.ValueTypeName="number";uf=class extends Us{constructor(e,t,s,o){super(e,t,s,o)}interpolate_(e,t,s,o){let l=this.resultBuffer,c=this.sampleValues,d=this.valueSize,p=(s-t)/(o-t),m=e*d;for(let g=m+d;m!==g;m+=4)Nr.slerpFlat(l,0,c,m-d,c,m,p);return l}},Bl=class extends Oi{constructor(e,t,s,o){super(e,t,s,o)}InterpolantFactoryMethodLinear(e){return new uf(this.times,this.values,this.getValueSize(),e)}};Bl.prototype.ValueTypeName="quaternion";Bl.prototype.InterpolantFactoryMethodSmooth=void 0;zs=class extends Oi{constructor(e,t,s){super(e,t,s)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=bl;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;cf=class extends Oi{constructor(e,t,s,o){super(e,t,s,o)}};cf.prototype.ValueTypeName="vector";ff=class{constructor(e,t,s){let o=this,l=!1,c=0,d=0,p,m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=s,this._abortController=null,this.itemStart=function(g){d++,l===!1&&o.onStart!==void 0&&o.onStart(g,c,d),l=!0},this.itemEnd=function(g){c++,o.onProgress!==void 0&&o.onProgress(g,c,d),c===d&&(l=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(g){o.onError!==void 0&&o.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),p?p(g):g},this.setURLModifier=function(g){return p=g,this},this.addHandler=function(g,b){return m.push(g,b),this},this.removeHandler=function(g){let b=m.indexOf(g);return b!==-1&&m.splice(b,2),this},this.getHandler=function(g){for(let b=0,y=m.length;b<y;b+=2){let S=m[b],M=m[b+1];if(S.global&&(S.lastIndex=0),S.test(g))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pb=new ff,df=class{constructor(e){this.manager=e!==void 0?e:pb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let s=this;return new Promise(function(o,l){s.load(e,o,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};df.DEFAULT_MATERIAL_NAME="__DEFAULT";Cc=new q,Pc=new Nr,Er=new q,Hl=class extends ur{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pn,this.projectionMatrix=new pn,this.projectionMatrixInverse=new pn,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cc,Pc,Er),Er.x===1&&Er.y===1&&Er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,Pc,Er.set(1,1,1)).invert()}updateWorldMatrix(e,t,s=!1){let o=super.updateWorldMatrix(e,t,s);return this.matrixWorld.decompose(Cc,Pc,Er),Er.x===1&&Er.y===1&&Er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,Pc,Er.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}},Ns=new q,My=new Mt,wy=new Mt,li=class extends Hl{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,My,wy),t.subVectors(wy,My)}setViewOffset(e,t,s,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vl*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o,c=this.view;if(this.view!==null&&this.view.enabled){let p=c.fullWidth,m=c.fullHeight;l+=c.offsetX*o/p,t-=c.offsetY*s/m,o*=c.width/p,s*=c.height/m}let d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ta=class extends Hl{constructor(e=-1,t=1,s=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,l=s-e,c=s+e,d=o+t,p=o-t;if(this.view!==null&&this.view.enabled){let m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,c=l+m*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(l,c,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pa=-90,ma=1,Ea=class extends ur{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new li(pa,ma,e,t);o.layers=this.layers,this.add(o);let l=new li(pa,ma,e,t);l.layers=this.layers,this.add(l);let c=new li(pa,ma,e,t);c.layers=this.layers,this.add(c);let d=new li(pa,ma,e,t);d.layers=this.layers,this.add(d);let p=new li(pa,ma,e,t);p.layers=this.layers,this.add(p);let m=new li(pa,ma,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[s,o,l,c,d,p]=t;for(let m of t)this.remove(m);if(e===Yi)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===xl)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[l,c,d,p,m,g]=this.children,b=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let R=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(s,0,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(s,1,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(s,2,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(s,3,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(s,4,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),s.texture.mipmapsAutoUpdate=R,e.setRenderTarget(s,5,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(b,y,S),e.xr.enabled=M,s.texture.needsPMREMUpdate=!0}},hf=class extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lm="\\[\\]\\.:\\/",JM=new RegExp("["+lm+"]","g"),um="[^"+lm+"]",ZM="[^"+lm.replace("\\.","")+"]",KM=/((?:WC+[\/:])*)/.source.replace("WC",um),QM=/(WCOD+)?/.source.replace("WCOD",ZM),ew=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",um),tw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",um),nw=new RegExp("^"+KM+QM+ew+tw+"$"),iw=["material","materials","bones","map"],Ic=["__proto__","constructor","prototype"],Ap=class{constructor(e,t,s){let o=s||cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,o)}getValue(e,t){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];o!==void 0&&o.getValue(e,t)}setValue(e,t){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,l=s.length;o!==l;++o)s[o].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].unbind()}},cn=class r{constructor(e,t,s){this.path=t,this.parsedPath=s||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,s){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,s):new r(e,t,s)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(JM,"")}static parseTrackName(e){let t=nw.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let s={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let l=s.nodeName.substring(o+1);iw.indexOf(l)!==-1&&(s.nodeName=s.nodeName.substring(0,o),s.objectName=l)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return s}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let s=e.skeleton.getBoneByName(t);if(s!==void 0)return s}if(e.children){let s=function(l){for(let c=0;c<l.length;c++){let d=l[c];if(d.name===t||d.uuid===t)return d;let p=s(d.children);if(p)return p}return null},o=s(e.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let s=this.resolvedProperty;for(let o=0,l=s.length;o!==l;++o)e[t++]=s[o]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let s=this.resolvedProperty;for(let o=0,l=s.length;o!==l;++o)s[o]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let s=this.resolvedProperty;for(let o=0,l=s.length;o!==l;++o)s[o]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let s=this.resolvedProperty;for(let o=0,l=s.length;o!==l;++o)s[o]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,s=t.objectName,o=t.propertyName,l=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ic.includes(s)||Ic.includes(t.objectIndex)||Ic.includes(o)||Ic.includes(l)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(s){let m=t.objectIndex;switch(s){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===m){m=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[s]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[s]}if(m!==void 0){if(e[m]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[m]}}let c=e[o];if(c===void 0){let m=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+m+"."+o+" but it wasn't found.",e);return}let d=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?d=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(d=this.Versioning.MatrixWorldNeedsUpdate);let p=this.BindingType.Direct;if(l!==void 0){if(o==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[l]!==void 0&&(l=e.morphTargetDictionary[l])}if(c[l]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}p=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=l}else c.fromArray!==void 0&&c.toArray!==void 0?(p=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(p=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=o;this.getValue=this.GetterByBindingType[p],this.setValue=this.SetterByBindingTypeAndVersioning[p][d]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Ap;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];kC=new Float32Array(1),Ty=new pn,Vl=class{constructor(e,t,s=0,o=1/0){this.ray=new Sa(e,t),this.near=s,this.far=o,this.camera=null,this.layers=new ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ty.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ty),this}intersectObject(e,t=!0,s=[]){return Rp(e,this,s,t),s.sort(Ey),s}intersectObjects(e,t=!0,s=[]){for(let o=0,l=e.length;o<l;o++)Rp(e[o],this,s,t);return s.sort(Ey),s}};Gl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ut("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Cp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,s,o){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,s,o)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let s=0;s<4;s++)this.elements[s]=e[s+t];return this}set(e,t,s,o){let l=this.elements;return l[0]=e,l[2]=t,l[1]=s,l[3]=o,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Fb(){let r=null,e=!1,t=null,s=null;function o(l,c){s=r.requestAnimationFrame(o),t(l,c)}return{start:function(){e!==!0&&t!==null&&r!==null&&(s=r.requestAnimationFrame(o),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function ow(r){let e=new WeakMap;function t(p,m){let g=p.array,b=p.usage,y=g.byteLength,S=r.createBuffer();r.bindBuffer(m,S),r.bufferData(m,g,b),p.onUploadCallback();let M;if(g instanceof Float32Array)M=r.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)M=r.HALF_FLOAT;else if(g instanceof Uint16Array)M=r.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=r.SHORT;else if(g instanceof Uint32Array)M=r.UNSIGNED_INT;else if(g instanceof Int32Array)M=r.INT;else if(g instanceof Int8Array)M=r.BYTE;else if(g instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:p.version,size:y}}function s(p,m,g){let b=m.array,y=m.updateRanges;if(r.bindBuffer(g,p),y.length===0)r.bufferSubData(g,0,b);else{y.sort(o);let S=0;for(let M=1;M<y.length;M++){let R=y[S],x=y[M];x.start<=R.start+R.count+1?R.count=Math.max(R.count,x.start+x.count-R.start):(++S,y[S]=x)}y.length=S+1;for(let M=0,R=y.length;M<R;M++){let x=y[M];r.bufferSubData(g,x.start*b.BYTES_PER_ELEMENT,b,x.start,x.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(p,m){return p.start-m.start}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function c(p){p.isInterleavedBufferAttribute&&(p=p.data);let m=e.get(p);m&&(r.deleteBuffer(m.buffer),e.delete(p))}function d(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){let b=e.get(p);(!b||b.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}let g=e.get(p);if(g===void 0)e.set(p,t(p,m));else if(g.version<p.version){if(g.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,p,m),g.version=p.version}}return{get:l,remove:c,update:d}}function td(r,e,t){return new nu(r,{minFilter:xo,generateMipmaps:e,type:fr,colorSpace:mo,depthBuffer:t})}function Na(r,e,t){return new Si({name:r,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:fi,blending:bo,depthTest:!1,depthWrite:!1})}function mb(r){return Na(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gb(r){return Na(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function VE(){return Na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function WE(r,e,t,s,o,l){let c=new Ot(0),d=o===!0?0:1,p,m,g=null,b=0,y=null,S=new WeakMap,M=null;function R(D){let C=D.isScene===!0?D.background:null;if(C&&C.isTexture){let _=C.mapping;(_===as||_===Vs||_===Xl||_===ql)&&D.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=x(D):C=e.get(C)}return C}function x(D){let C=D.background,_=S.get(D);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},S.set(D,_));let P=D.backgroundBlurriness;if(_.texture!==C||_.version!==C.pmremVersion||_.blurriness!==P){let O=C.image;if(!(O&&(C.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;M===null&&(M=new pm(r)),_.renderTarget=M.fromTexture(C,P,_.renderTarget),_.texture!==C&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),C.addEventListener("dispose",_.onTextureDispose),_.texture=C),_.version=C.pmremVersion,_.blurriness=P}return _.renderTarget.texture}function v(D){let C=!1,_=R(D);_===null?F(c,d):_&&_.isColor&&(F(_,1),C=!0);let P=r.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,l):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(r.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function T(D,C){let _=R(C);_&&_.isCubeTexture?(m===void 0&&(m=new Ui(new Fs(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:wo(Ur.backgroundCube.uniforms),vertexShader:Ur.backgroundCube.vertexShader,fragmentShader:Ur.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(P,O,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=_,m.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(GE.makeRotationFromEuler(C.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(Ub),m.material.toneMapped=Nt.getTransfer(_.colorSpace)!==Qt,(g!==_||b!==_.version||y!==r.toneMapping)&&(m.material.needsUpdate=!0,g=_,b=_.version,y=r.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null)):_&&_.isTexture&&(p===void 0&&(p=new Ui(new Fl(2,2),new Si({name:"BackgroundMaterial",uniforms:wo(Ur.background.uniforms),vertexShader:Ur.background.vertexShader,fragmentShader:Ur.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=_,p.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,p.material.toneMapped=Nt.getTransfer(_.colorSpace)!==Qt,_.matrixAutoUpdate===!0&&_.updateMatrix(),p.material.uniforms.uvTransform.value.copy(_.matrix),(g!==_||b!==_.version||y!==r.toneMapping)&&(p.material.needsUpdate=!0,g=_,b=_.version,y=r.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null))}function F(D,C){D.getRGB(Kf,am(r)),t.buffers.color.setClear(Kf.r,Kf.g,Kf.b,C,l)}function I(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),S=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return c},setClearColor:function(D,C=1){c.set(D),d=C,F(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(D){d=D,F(c,d)},render:v,addToRenderList:T,dispose:I}}function XE(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},o=y(null),l=o,c=!1;function d(B,W,H,Z,K){let se=!1,Q=b(B,Z,H,W);l!==Q&&(l=Q,m(l.object)),se=S(B,Z,H,K),se&&M(B,Z,H,K),K!==null&&e.update(K,r.ELEMENT_ARRAY_BUFFER),(se||c)&&(c=!1,I(B,W,H,Z),K!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function p(){return r.createVertexArray()}function m(B){return r.bindVertexArray(B)}function g(B){return r.deleteVertexArray(B)}function b(B,W,H,Z){let K=Z.wireframe===!0,se=s[W.id];se===void 0&&(se={},s[W.id]=se);let Q=B.isInstancedMesh===!0?B.id:0,he=se[Q];he===void 0&&(he={},se[Q]=he);let re=he[H.id];re===void 0&&(re={},he[H.id]=re);let me=re[K];return me===void 0&&(me=y(p()),re[K]=me),me}function y(B){let W=[],H=[],Z=[];for(let K=0;K<t;K++)W[K]=0,H[K]=0,Z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:H,attributeDivisors:Z,object:B,attributes:{},index:null}}function S(B,W,H,Z){let K=l.attributes,se=W.attributes,Q=0,he=H.getAttributes();for(let re in he)if(he[re].location>=0){let Ne=K[re],Le=se[re];if(Le===void 0&&(re==="instanceMatrix"&&B.instanceMatrix&&(Le=B.instanceMatrix),re==="instanceColor"&&B.instanceColor&&(Le=B.instanceColor)),Ne===void 0||Ne.attribute!==Le||Le&&Ne.data!==Le.data)return!0;Q++}return l.attributesNum!==Q||l.index!==Z}function M(B,W,H,Z){let K={},se=W.attributes,Q=0,he=H.getAttributes();for(let re in he)if(he[re].location>=0){let Ne=se[re];Ne===void 0&&(re==="instanceMatrix"&&B.instanceMatrix&&(Ne=B.instanceMatrix),re==="instanceColor"&&B.instanceColor&&(Ne=B.instanceColor));let Le={};Le.attribute=Ne,Ne&&Ne.data&&(Le.data=Ne.data),K[re]=Le,Q++}l.attributes=K,l.attributesNum=Q,l.index=Z}function R(){let B=l.newAttributes;for(let W=0,H=B.length;W<H;W++)B[W]=0}function x(B){v(B,0)}function v(B,W){let H=l.newAttributes,Z=l.enabledAttributes,K=l.attributeDivisors;H[B]=1,Z[B]===0&&(r.enableVertexAttribArray(B),Z[B]=1),K[B]!==W&&(r.vertexAttribDivisor(B,W),K[B]=W)}function T(){let B=l.newAttributes,W=l.enabledAttributes;for(let H=0,Z=W.length;H<Z;H++)W[H]!==B[H]&&(r.disableVertexAttribArray(H),W[H]=0)}function F(B,W,H,Z,K,se,Q){Q===!0?r.vertexAttribIPointer(B,W,H,K,se):r.vertexAttribPointer(B,W,H,Z,K,se)}function I(B,W,H,Z){R();let K=Z.attributes,se=H.getAttributes(),Q=W.defaultAttributeValues;for(let he in se){let re=se[he];if(re.location>=0){let me=K[he];if(me===void 0&&(he==="instanceMatrix"&&B.instanceMatrix&&(me=B.instanceMatrix),he==="instanceColor"&&B.instanceColor&&(me=B.instanceColor)),me!==void 0){let Ne=me.normalized,Le=me.itemSize,$e=e.get(me);if($e===void 0)continue;let le=$e.buffer,Pe=$e.type,Oe=$e.bytesPerElement,Ye=Pe===r.INT||Pe===r.UNSIGNED_INT||me.gpuType===mf;if(me.isInterleavedBufferAttribute){let De=me.data,Ke=De.isInterleavedBuffer===!0?De.stride:De.itemSize,_t=me.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let _e=0;_e<re.locationSize;_e++)v(re.location+_e,De.meshPerAttribute);B.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let _e=0;_e<re.locationSize;_e++)x(re.location+_e);r.bindBuffer(r.ARRAY_BUFFER,le);for(let _e=0;_e<re.locationSize;_e++)F(re.location+_e,Le/re.locationSize,Pe,Ne,Ke*Oe,(_t+Le/re.locationSize*_e)*Oe,Ye)}else{if(me.isInstancedBufferAttribute){for(let De=0;De<re.locationSize;De++)v(re.location+De,me.meshPerAttribute);B.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let De=0;De<re.locationSize;De++)x(re.location+De);r.bindBuffer(r.ARRAY_BUFFER,le);for(let De=0;De<re.locationSize;De++)F(re.location+De,Le/re.locationSize,Pe,Ne,Le*Oe,Le/re.locationSize*De*Oe,Ye)}}else if(Q!==void 0){let Ne=Q[he];if(Ne!==void 0)switch(Ne.length){case 2:r.vertexAttrib2fv(re.location,Ne);break;case 3:r.vertexAttrib3fv(re.location,Ne);break;case 4:r.vertexAttrib4fv(re.location,Ne);break;default:r.vertexAttrib1fv(re.location,Ne)}}}}T()}function D(){O();for(let B in s){let W=s[B];for(let H in W){let Z=W[H];for(let K in Z){let se=Z[K];for(let Q in se)g(se[Q].object),delete se[Q];delete Z[K]}}delete s[B]}}function C(B){if(s[B.id]===void 0)return;let W=s[B.id];for(let H in W){let Z=W[H];for(let K in Z){let se=Z[K];for(let Q in se)g(se[Q].object),delete se[Q];delete Z[K]}}delete s[B.id]}function _(B){for(let W in s){let H=s[W];for(let Z in H){let K=H[Z];if(K[B.id]===void 0)continue;let se=K[B.id];for(let Q in se)g(se[Q].object),delete se[Q];delete K[B.id]}}}function P(B){for(let W in s){let H=s[W],Z=B.isInstancedMesh===!0?B.id:0,K=H[Z];if(K!==void 0){for(let se in K){let Q=K[se];for(let he in Q)g(Q[he].object),delete Q[he];delete K[se]}delete H[Z],Object.keys(H).length===0&&delete s[W]}}}function O(){L(),c=!0,l!==o&&(l=o,m(l.object))}function L(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:O,resetDefaultState:L,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfObject:P,releaseStatesOfProgram:_,initAttributes:R,enableAttribute:x,disableUnusedAttributes:T}}function qE(r,e,t){let s;function o(p){s=p}function l(p,m){r.drawArrays(s,p,m),t.update(m,s,1)}function c(p,m,g){g!==0&&(r.drawArraysInstanced(s,p,m,g),t.update(m,s,g))}function d(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,g);let y=0;for(let S=0;S<g;S++)y+=m[S];t.update(y,s,1)}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function $E(r,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");o=r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(_){return!(_!==zi&&s.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(_){let P=_===fr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==di&&_!==Ji&&!P&&s.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function p(_){if(_==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp",g=p(m);g!==m&&(ut("WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);let b=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),y=t.logarithmicDepthBuffer===!0&&b===!1;t.reversedDepthBuffer===!0&&b===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&b===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let S=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=r.getParameter(r.MAX_TEXTURE_SIZE),x=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),T=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),F=r.getParameter(r.MAX_VARYING_VECTORS),I=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),D=r.getParameter(r.MAX_SAMPLES),C=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:p,textureFormatReadable:c,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:y,reversedDepthBuffer:b,maxTextures:S,maxVertexTextures:M,maxTextureSize:R,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:T,maxVaryings:F,maxFragmentUniforms:I,maxSamples:D,samples:C}}function YE(r){let e=this,t=null,s=0,o=!1,l=!1,c=new lr,d=new vt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(b,y){let S=b.length!==0||y||s!==0||o;return o=y,s=b.length,S},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(b,y){t=g(b,y,0)},this.setState=function(b,y,S){let M=b.clippingPlanes,R=b.clipIntersection,x=b.clipShadows,v=r.get(b);if(!o||M===null||M.length===0||l&&!x)l?g(null):m();else{let T=l?0:s,F=T*4,I=v.clippingState||null;p.value=I,I=g(M,y,F,S);for(let D=0;D!==F;++D)I[D]=t[D];v.clippingState=I,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=T}};function m(){p.value!==t&&(p.value=t,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(b,y,S,M){let R=b!==null?b.length:0,x=null;if(R!==0){if(x=p.value,M!==!0||x===null){let v=S+R*4,T=y.matrixWorldInverse;d.getNormalMatrix(T),(x===null||x.length<v)&&(x=new Float32Array(v));for(let F=0,I=S;F!==R;++F,I+=4)c.copy(b[F]).applyMatrix4(T,d),c.normal.toArray(x,I),x[I+3]=c.constant}p.value=x,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,x}}function eA(){return Na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ob}u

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
	`)}function tA(){return Na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zb}},`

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
	`)}function nA(){return Na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${JE}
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
	`)}function iA(r){let e=new WeakMap,t=new WeakMap,s=null;function o(y,S=!1){return y==null?null:S?c(y):l(y)}function l(y){if(y&&y.isTexture){let S=y.mapping;if(S===Xl||S===ql)if(e.has(y)){let M=e.get(y).texture;return d(M,y.mapping)}else{let M=y.image;if(M&&M.height>0){let R=new nu(M.height);return R.fromEquirectangularTexture(r,y),e.set(y,R),y.addEventListener("dispose",m),d(R.texture,y.mapping)}else return null}}return y}function c(y){if(y&&y.isTexture&&y.isPMREMTexture!==!0){let S=y.mapping,M=S===Xl||S===ql,R=S===as||S===Vs;if(M||R){let x=t.get(y),v=x!==void 0?x.texture.pmremVersion:0;if(y.isRenderTargetTexture&&y.pmremVersion!==v)return s===null&&(s=new nd(r)),x=M?s.fromEquirectangular(y,x):s.fromCubemap(y,x),x.texture.pmremVersion=y.pmremVersion,t.set(y,x),x.texture;if(x!==void 0)return x.texture;{let T=y.image;return M&&T&&T.height>0||R&&T&&p(T)?(s===null&&(s=new nd(r)),x=M?s.fromEquirectangular(y):s.fromCubemap(y),x.texture.pmremVersion=y.pmremVersion,t.set(y,x),y.addEventListener("dispose",g),x.texture):null}}}return y}function d(y,S){return S===Xl?y.mapping=as:S===ql&&(y.mapping=Vs),y}function p(y){let S=0,M=6;for(let R=0;R<M;R++)y[R]!==void 0&&S++;return S===M}function m(y){let S=y.target;S.removeEventListener("dispose",m);let M=e.get(S);M!==void 0&&(e.delete(S),M.dispose())}function g(y){let S=y.target;S.removeEventListener("dispose",g);let M=t.get(S);M!==void 0&&(t.delete(S),M.dispose())}function b(){e=new WeakMap,t=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:o,dispose:b}}function rA(r){let e={};function t(s){if(e[s]!==void 0)return e[s];let o=r.getExtension(s);return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){let o=t(s);return o===null&&Rr("WebGLRenderer: "+s+" extension not supported."),o}}}function sA(r,e,t,s){let o={},l=new WeakMap,c=new FinalizationRegistry(M=>delete o[M]);function d(M){p(M.target)}function p(M){M.index!==null&&e.remove(M.index);for(let x in M.attributes)e.remove(M.attributes[x]);M.removeEventListener("dispose",d),delete o[M.id],c.unregister(M);let R=l.get(M);R&&(e.remove(R),l.delete(M)),s.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function m(M,R){return o[R.id]!==void 0||(R.addEventListener("dispose",d),o[R.id]=new WeakRef(R),c.register(R,R.id,R),t.memory.geometries++),R}function g(M){let R=M.attributes;for(let x in R)e.update(R[x],r.ARRAY_BUFFER)}function b(M){let R=M.index,x=M.attributes.position,v=0;if(x===void 0)return;let T=R!==null?R.count:x.count-1,F=x.count>=65535?Al:El,I=new F(Math.ceil(T/3)*6,1),D=I.array;if(R!==null){let _=R.array;v=R.version;for(let P=0,O=0;P<T;P+=3){let L=_[P+0],B=_[P+1],W=_[P+2];D[O++]=L,D[O++]=B,D[O++]=B,D[O++]=W,D[O++]=W,D[O++]=L}}else{v=x.version;for(let _=0,P=0;_<T;_+=3){let O=_+0,L=_+1,B=_+2;D[P++]=O,D[P++]=L,D[P++]=L,D[P++]=B,D[P++]=B,D[P++]=O}}I.version=v;let C=l.get(M);C&&e.remove(C),l.set(M,I)}function y(M){let R=l.get(M);if(R){let x=M.index;x!==null&&R.version<x.version&&b(M)}else b(M);return l.get(M)}function S(){for(let M in o){let R=o[M].deref();R!==void 0&&p(R)}}return{get:m,update:g,getWireframeAttribute:y,dispose:S}}function oA(r,e,t){let s;function o(b){s=b}let l,c;function d(b){l=b.type,c=b.bytesPerElement}function p(b,y){r.drawElements(s,y,l,b*c),t.update(y,s,1)}function m(b,y,S){S!==0&&(r.drawElementsInstanced(s,y,l,b*c,S),t.update(y,s,S))}function g(b,y,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,l,b,0,S);let R=0;for(let x=0;x<S;x++)R+=y[x];t.update(R,s,1)}this.setMode=o,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=g}function aA(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,c,d){switch(t.calls++,c){case r.TRIANGLES:t.triangles+=d*(l/3);break;case r.LINES:t.lines+=d*(l/2);break;case r.LINE_STRIP:t.lines+=d*(l-1);break;case r.LINE_LOOP:t.lines+=d*l;break;case r.POINTS:t.points+=d*l;break;default:ht("WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function lA(r,e,t){let s=new WeakMap,o=new fn;function l(c,d,p){let m=c.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,b=g!==void 0?g.length:0,y=s.get(d);if(y===void 0||y.count!==b){let O=function(){_.dispose(),s.delete(d),d.removeEventListener("dispose",O)};y!==void 0&&y.texture.dispose();let S=d.morphAttributes.position!==void 0,M=d.morphAttributes.normal!==void 0,R=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],v=d.morphAttributes.normal||[],T=d.morphAttributes.color||[],F=0;S===!0&&(F=1),M===!0&&(F=2),R===!0&&(F=3);let I=d.attributes.position.count*F,D=1;I>e.maxTextureSize&&(D=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let C=new Float32Array(I*D*4*b),_=new Ml(C,I,D,b);_.type=Ji,_.needsUpdate=!0;let P=F*4;for(let L=0;L<b;L++){let B=x[L],W=v[L],H=T[L],Z=I*D*4*L;for(let K=0;K<B.count;K++){let se=K*P;S===!0&&(o.fromBufferAttribute(B,K),C[Z+se+0]=o.x,C[Z+se+1]=o.y,C[Z+se+2]=o.z,C[Z+se+3]=0),M===!0&&(o.fromBufferAttribute(W,K),C[Z+se+4]=o.x,C[Z+se+5]=o.y,C[Z+se+6]=o.z,C[Z+se+7]=0),R===!0&&(o.fromBufferAttribute(H,K),C[Z+se+8]=o.x,C[Z+se+9]=o.y,C[Z+se+10]=o.z,C[Z+se+11]=H.itemSize===4?o.w:1)}}y={count:b,texture:_,size:new Mt(I,D)},s.set(d,y),d.addEventListener("dispose",O)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",c.morphTexture,t);else{let S=0;for(let R=0;R<m.length;R++)S+=m[R];let M=d.morphTargetsRelative?1:1-S;p.getUniforms().setValue(r,"morphTargetBaseInfluence",M),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",y.texture,t),p.getUniforms().setValue(r,"morphTargetsTextureSize",y.size)}return{update:l}}function uA(r,e,t,s,o){let l=new WeakMap;function c(m){let g=o.render.frame,b=m.geometry,y=e.get(m,b);if(l.get(y)!==g&&(e.update(y),l.set(y,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),l.get(m)!==g&&(t.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&t.update(m.instanceColor,r.ARRAY_BUFFER),l.set(m,g))),m.isSkinnedMesh){let S=m.skeleton;l.get(S)!==g&&(S.update(),l.set(S,g))}return y}function d(){l=new WeakMap}function p(m){let g=m.target;g.removeEventListener("dispose",p),s.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:c,dispose:d}}function fA(r,e,t,s,o,l){let c=new Fi(e,t,{type:r,depthBuffer:o,stencilBuffer:l,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),d=null,p=null,m=null,g=new ci;g.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new ln([0,2,0,0,2,0],2));let b=new Qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),y=new Ui(g,b),S=new Ta(-1,1,1,-1,0,1),M=null,R=null,x=!1,v,T=null,F=[],I=!1,D=performance.now();this.setSize=function(C,_){c.setSize(C,_),d!==null&&d.setSize(C,_),p!==null&&p.setSize(C,_);for(let P=0;P<F.length;P++){let O=F[P];O.setSize&&O.setSize(C,_)}},this.setEffects=function(C){F=C,I=F.length>0&&F[0].isRenderPass===!0;let _=c.width,P=c.height;F.length>0&&d===null&&(d=new Fi(_,P,{type:fr,depthBuffer:!1,stencilBuffer:!1}),p=new Fi(_,P,{type:fr,depthBuffer:!1,stencilBuffer:!1}));let O=o===!0&&F.some(L=>L.needsDepthTexture===!0);O!==(c.depthTexture!==null)&&(O===!0&&m===null&&(m=new os(_,P),l===!0&&(m.format=kr,m.type=So)),c.dispose(),c.depthTexture=O?m:null,c.resolveDepthBuffer=O,c.storeMultisampledDepthBuffer=O);for(let L=0;L<F.length;L++){let B=F[L];B.setSize&&B.setSize(_,P),O&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(m)}},this.begin=function(C,_){if(x||C.toneMapping===ji&&F.length===0)return!1;if(T=_,_!==null){let P=_.width,O=_.height;(c.width!==P||c.height!==O)&&this.setSize(P,O)}return I===!1&&C.setRenderTarget(c),v=C.toneMapping,C.toneMapping=ji,!0},this.hasRenderPass=function(){return I},this.end=function(C){C.toneMapping=v,x=!0;let _=performance.now(),P=(_-D)/1e3;D=_;let O=c,L=d;for(let B=0;B<F.length;B++){let W=F[B];W.enabled!==!1&&(W.render(C,L,O,P),W.needsSwap!==!1&&(O=L,L=L===d?p:d))}if(M!==C.outputColorSpace||R!==C.toneMapping){M=C.outputColorSpace,R=C.toneMapping,b.defines={},Nt.getTransfer(M)===Qt&&(b.defines.SRGB_TRANSFER="");let B=cA[R];B&&(b.defines[B]=""),b.needsUpdate=!0}b.uniforms.tDiffuse.value=O.texture,C.setRenderTarget(T),C.render(y,S),T=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){c.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),m!==null&&m.dispose(),g.dispose(),b.dispose()}}function La(r,e,t){let s=r[0];if(s<=0||s>0)return r;let o=e*t,l=bb[o];if(l===void 0&&(l=new Float32Array(o),bb[o]=l),e!==0){s.toArray(l,0);for(let c=1,d=0;c!==e;++c)d+=t,r[c].toArray(l,d)}return l}function Fn(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function Un(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function id(r,e){let t=_b[e];t===void 0&&(t=new Int32Array(e),_b[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function dA(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function hA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;r.uniform2fv(this.addr,e),Un(t,e)}}function pA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;r.uniform3fv(this.addr,e),Un(t,e)}}function mA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;r.uniform4fv(this.addr,e),Un(t,e)}}function gA(r,e){let t=this.cache,s=e.elements;if(s===void 0){if(Fn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,s))return;Mb.set(s),r.uniformMatrix2fv(this.addr,!1,Mb),Un(t,s)}}function vA(r,e){let t=this.cache,s=e.elements;if(s===void 0){if(Fn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,s))return;Sb.set(s),r.uniformMatrix3fv(this.addr,!1,Sb),Un(t,s)}}function yA(r,e){let t=this.cache,s=e.elements;if(s===void 0){if(Fn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,s))return;xb.set(s),r.uniformMatrix4fv(this.addr,!1,xb),Un(t,s)}}function bA(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function _A(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;r.uniform2iv(this.addr,e),Un(t,e)}}function xA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;r.uniform3iv(this.addr,e),Un(t,e)}}function SA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;r.uniform4iv(this.addr,e),Un(t,e)}}function MA(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function wA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;r.uniform2uiv(this.addr,e),Un(t,e)}}function TA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;r.uniform3uiv(this.addr,e),Un(t,e)}}function EA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;r.uniform4uiv(this.addr,e),Un(t,e)}}function rd(r){return r.version===0&&(r.compareFunction=nm,r.needsUpdate=!0),r}function AA(r,e,t){let s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_2D_SHADOW?l=rd(Hb):l=Bb,t.setTexture2D(e||l,o)}function RA(r,e,t){let s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||Wb,o)}function CA(r,e,t){let s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_CUBE_SHADOW?l=rd(Vb):l=Xb,t.setTextureCube(e||l,o)}function PA(r,e,t){let s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||Gb,o)}function IA(r){switch(r){case 5126:return dA;case 35664:return hA;case 35665:return pA;case 35666:return mA;case 35674:return gA;case 35675:return vA;case 35676:return yA;case 5124:case 35670:return bA;case 35667:case 35671:return _A;case 35668:case 35672:return xA;case 35669:case 35673:return SA;case 5125:return MA;case 36294:return wA;case 36295:return TA;case 36296:return EA;case 35678:case 36198:case 36298:case 36306:case 35682:return AA;case 35679:case 36299:case 36307:return RA;case 35680:case 36300:case 36308:case 36293:return CA;case 36289:case 36303:case 36311:case 36292:return PA}}function NA(r,e){r.uniform1fv(this.addr,e)}function LA(r,e){let t=La(e,this.size,2);r.uniform2fv(this.addr,t)}function DA(r,e){let t=La(e,this.size,3);r.uniform3fv(this.addr,t)}function kA(r,e){let t=La(e,this.size,4);r.uniform4fv(this.addr,t)}function FA(r,e){let t=La(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function UA(r,e){let t=La(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function OA(r,e){let t=La(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function zA(r,e){r.uniform1iv(this.addr,e)}function BA(r,e){r.uniform2iv(this.addr,e)}function HA(r,e){r.uniform3iv(this.addr,e)}function VA(r,e){r.uniform4iv(this.addr,e)}function GA(r,e){r.uniform1uiv(this.addr,e)}function WA(r,e){r.uniform2uiv(this.addr,e)}function XA(r,e){r.uniform3uiv(this.addr,e)}function qA(r,e){r.uniform4uiv(this.addr,e)}function $A(r,e,t){let s=this.cache,o=e.length,l=id(t,o);Fn(s,l)||(r.uniform1iv(this.addr,l),Un(s,l));let c;this.type===r.SAMPLER_2D_SHADOW?c=rd(Hb):c=Bb;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||c,l[d])}function YA(r,e,t){let s=this.cache,o=e.length,l=id(t,o);Fn(s,l)||(r.uniform1iv(this.addr,l),Un(s,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||Wb,l[c])}function jA(r,e,t){let s=this.cache,o=e.length,l=id(t,o);Fn(s,l)||(r.uniform1iv(this.addr,l),Un(s,l));let c;this.type===r.SAMPLER_CUBE_SHADOW?c=rd(Vb):c=Xb;for(let d=0;d!==o;++d)t.setTextureCube(e[d]||c,l[d])}function JA(r,e,t){let s=this.cache,o=e.length,l=id(t,o);Fn(s,l)||(r.uniform1iv(this.addr,l),Un(s,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||Gb,l[c])}function ZA(r){switch(r){case 5126:return NA;case 35664:return LA;case 35665:return DA;case 35666:return kA;case 35674:return FA;case 35675:return UA;case 35676:return OA;case 5124:case 35670:return zA;case 35667:case 35671:return BA;case 35668:case 35672:return HA;case 35669:case 35673:return VA;case 5125:return GA;case 36294:return WA;case 36295:return XA;case 36296:return qA;case 35678:case 36198:case 36298:case 36306:case 35682:return $A;case 35679:case 36299:case 36307:return YA;case 35680:case 36300:case 36308:case 36293:return jA;case 36289:case 36303:case 36311:case 36292:return JA}}function wb(r,e){r.seq.push(e),r.map[e.id]=e}function KA(r,e,t){let s=r.name,o=s.length;for(dm.lastIndex=0;;){let l=dm.exec(s),c=dm.lastIndex,d=l[1],p=l[2]==="]",m=l[3];if(p&&(d=d|0),m===void 0||m==="["&&c+2===o){wb(t,m===void 0?new mm(d,r,e):new gm(d,r,e));break}else{let b=t.map[d];b===void 0&&(b=new vm(d),wb(t,b)),t=b}}}function Tb(r,e,t){let s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}function t2(r,e){let t=r.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){let d=c+1;s.push(`${d===e?">":" "} ${d}: ${t[c]}`)}return s.join(`
`)}function n2(r){Nt._getMatrix(Eb,Nt.workingColorSpace,r);let e=`mat3( ${Eb.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(r)){case _l:return[e,"LinearTransferOETF"];case Qt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Ab(r,e,t){let s=r.getShaderParameter(e,r.COMPILE_STATUS),l=(r.getShaderInfoLog(e)||"").trim();if(s&&l==="")return"";let c=/ERROR: 0:(\d+)/.exec(l);if(c){let d=parseInt(c[1]);return t.toUpperCase()+`

`+l+`

`+t2(r.getShaderSource(e),d)}else return l}function i2(r,e){let t=n2(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function s2(r,e){let t=r2[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function o2(){Nt.getLuminanceCoefficients(Qf);let r=Qf.x.toFixed(4),e=Qf.y.toFixed(4),t=Qf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a2(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tu).join(`
`)}function l2(r){let e=[];for(let t in r){let s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function u2(r,e){let t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){let l=r.getActiveAttrib(e,o),c=l.name,d=1;l.type===r.FLOAT_MAT2&&(d=2),l.type===r.FLOAT_MAT3&&(d=3),l.type===r.FLOAT_MAT4&&(d=4),t[c]={type:l.type,location:r.getAttribLocation(e,c),locationSize:d}}return t}function tu(r){return r!==""}function Rb(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cb(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ym(r){return r.replace(c2,f2)}function f2(r,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ym(t)}function Pb(r){return r.replace(d2,h2)}function h2(r,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Ib(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function m2(r){return p2[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function v2(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":g2[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}function b2(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":y2[r.combine]||"ENVMAP_BLENDING_NONE"}function _2(r,e,t,s){let o=r.getContext(),l=t.defines,c=t.vertexShader,d=t.fragmentShader,p=m2(t),m=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=v2(t),b=b2(t),y=a2(t),S=l2(l),M=o.createProgram(),R,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(tu).join(`
`),R.length>0&&(R+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(tu).join(`
`),x.length>0&&(x+=`
`)):(R=[Ib(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tu).join(`
`),x=[Ib(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",t.envMap?"#define "+b:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?Et.tonemapping_pars_fragment:"",t.toneMapping!==ji?s2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,i2("linearToOutputTexel",t.outputColorSpace),o2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tu).join(`
`)),c=ym(c),c=Rb(c,t),c=Cb(c,t),d=ym(d),d=Rb(d,t),d=Cb(d,t),c=Pb(c),d=Pb(d),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,R=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,x=["#define varying in",t.glslVersion===im?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===im?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let T=v+R+c,F=v+x+d,I=Tb(o,o.VERTEX_SHADER,T),D=Tb(o,o.FRAGMENT_SHADER,F);o.attachShader(M,I),o.attachShader(M,D),t.index0AttributeName!==void 0?o.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(M,0,"position"),o.linkProgram(M);function C(L){if(r.debug.checkShaderErrors){let B=o.getProgramInfoLog(M)||"",W=o.getShaderInfoLog(I)||"",H=o.getShaderInfoLog(D)||"",Z=B.trim(),K=W.trim(),se=H.trim(),Q=!0,he=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,M,I,D);else{let re=Ab(o,I,"vertex"),me=Ab(o,D,"fragment");ht("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Z+`
`+re+`
`+me)}else Z!==""?ut("WebGLProgram: Program Info Log:",Z):(K===""||se==="")&&(he=!1);he&&(L.diagnostics={runnable:Q,programLog:Z,vertexShader:{log:K,prefix:R},fragmentShader:{log:se,prefix:x}})}o.deleteShader(I),o.deleteShader(D),_=new Pa(o,M),P=u2(o,M)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let P;this.getAttributes=function(){return P===void 0&&C(this),P};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=o.getProgramParameter(M,QA)),O},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e2++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=I,this.fragmentShader=D,this}function S2(r){return r===Gs||r===Zl||r===Kl}function M2(r,e,t,s,o,l){let c=new ss,d=new bm,p=new Set,m=[],g=new Map,b=s.logarithmicDepthBuffer,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(_){return p.add(_),_===0?"uv":`uv${_}`}function M(_,P,O,L,B,W){let H=L.fog,Z=B.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,se=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Q=e.get(_.envMap||K,se),he=y[_.type],re=s.precision;_.precision!==null&&(re=s.getMaxPrecision(_.precision),re!==_.precision&&ut("WebGLProgram.getParameters:",_.precision,"not supported, using",re,"instead."));let me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ne=me!==void 0?me.length:0,Le=0;Z.morphAttributes.position!==void 0&&(Le=1),Z.morphAttributes.normal!==void 0&&(Le=2),Z.morphAttributes.color!==void 0&&(Le=3);let $e,le,Pe,Oe;if(he){let xe=Ur[he];$e=xe.vertexShader,le=xe.fragmentShader}else{$e=_.vertexShader,le=_.fragmentShader;let xe=d.getVertexShaderStage(_),it=d.getFragmentShaderStage(_);d.update(_,xe,it),Pe=xe.id,Oe=it.id}let Ye=r.getRenderTarget(),De=r.state.buffers.depth.getReversed(),Ke=B.isInstancedMesh===!0,_t=B.isBatchedMesh===!0,_e=!!_.map,Xe=!!_.matcap,qe=!!Q,Ve=qe&&Q.isPMREMTexture===!0,Qe=!!_.aoMap,et=!!_.lightMap,gt=!!_.bumpMap&&_.wireframe===!1,at=!!_.normalMap,dt=!!_.displacementMap,tt=!!_.emissiveMap,Rt=!!_.metalnessMap,Xt=!!_.roughnessMap,qt=_.anisotropy>0,z=_.clearcoat>0,Jt=_.diffuseRoughness>0,wt=_.dispersion>0,lt=_.retroreflectivity>0,pe=_.iridescence>0,$t=_.sheen>0,nt=_.transmission>0,rt=qt&&!!_.anisotropyMap,N=z&&!!_.clearcoatMap,w=z&&!!_.clearcoatNormalMap,j=z&&!!_.clearcoatRoughnessMap,ve=Jt&&!!_.diffuseRoughnessMap,fe=pe&&!!_.iridescenceMap,Ee=pe&&!!_.iridescenceThicknessMap,G=$t&&!!_.sheenColorMap,X=$t&&!!_.sheenRoughnessMap,Y=!!_.specularMap,ce=!!_.specularColorMap,Se=!!_.specularIntensityMap,k=nt&&!!_.transmissionMap,te=nt&&!!_.thicknessMap,ue=!!_.gradientMap,be=!!_.alphaMap,ge=_.alphaTest>0,Me=!!_.alphaHash,Je=!!_.extensions,de=ji;_.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(de=r.toneMapping);let Re=Ve?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,ze={shaderID:he,shaderType:_.type,shaderName:_.name,vertexShader:$e,fragmentShader:le,defines:_.defines,customVertexShaderID:Pe,customFragmentShaderID:Oe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:re,batching:_t,batchingColor:_t&&B._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&B.instanceColor!==null,instancingMorph:Ke&&B.morphTexture!==null,outputColorSpace:Ye===null?r.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:_e,matcap:Xe,envMap:qe,envMapMode:qe&&Q.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?Re.length-1:null,envMapSize:Ve?Re[0].width:null,aoMap:Qe,lightMap:et,bumpMap:gt,normalMap:at,displacementMap:dt,emissiveMap:tt,normalMapObjectSpace:at&&_.normalMapType===Zy,normalMapTangentSpace:at&&_.normalMapType===Qp,packedNormalMap:at&&_.normalMapType===Qp&&S2(_.normalMap.format),metalnessMap:Rt,roughnessMap:Xt,anisotropy:qt,anisotropyMap:rt,clearcoat:z,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:j,diffuseRoughness:Jt,diffuseRoughnessMap:ve,dispersion:wt,retroreflection:lt,iridescence:pe,iridescenceMap:fe,iridescenceThicknessMap:Ee,sheen:$t,sheenColorMap:G,sheenRoughnessMap:X,specularMap:Y,specularColorMap:ce,specularIntensityMap:Se,transmission:nt,transmissionMap:k,thicknessMap:te,gradientMap:ue,opaque:_.transparent===!1&&_.blending===Hs&&_.alphaToCoverage===!1,alphaMap:be,alphaTest:ge,alphaHash:Me,combine:_.combine,mapUv:_e&&S(_.map.channel),aoMapUv:Qe&&S(_.aoMap.channel),lightMapUv:et&&S(_.lightMap.channel),bumpMapUv:gt&&S(_.bumpMap.channel),normalMapUv:at&&S(_.normalMap.channel),displacementMapUv:dt&&S(_.displacementMap.channel),emissiveMapUv:tt&&S(_.emissiveMap.channel),metalnessMapUv:Rt&&S(_.metalnessMap.channel),roughnessMapUv:Xt&&S(_.roughnessMap.channel),anisotropyMapUv:rt&&S(_.anisotropyMap.channel),clearcoatMapUv:N&&S(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&S(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&S(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&S(_.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&S(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&S(_.iridescenceThicknessMap.channel),sheenColorMapUv:G&&S(_.sheenColorMap.channel),sheenRoughnessMapUv:X&&S(_.sheenRoughnessMap.channel),specularMapUv:Y&&S(_.specularMap.channel),specularColorMapUv:ce&&S(_.specularColorMap.channel),specularIntensityMapUv:Se&&S(_.specularIntensityMap.channel),transmissionMapUv:k&&S(_.transmissionMap.channel),thicknessMapUv:te&&S(_.thicknessMap.channel),alphaMapUv:be&&S(_.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(at||qt),vertexNormals:!!Z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(_e||be),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||Z.attributes.normal===void 0&&at===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:b,reversedDepthBuffer:De,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Le,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(xe=>xe.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&O.length>0,shadowMapType:r.shadowMap.type,toneMapping:de,decodeVideoTexture:_e&&_.map.isVideoTexture===!0&&Nt.getTransfer(_.map.colorSpace)===Qt,decodeVideoTextureEmissive:tt&&_.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(_.emissiveMap.colorSpace)===Qt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dr,flipSided:_.side===fi,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&_.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ze.vertexUv1s=p.has(1),ze.vertexUv2s=p.has(2),ze.vertexUv3s=p.has(3),p.clear(),ze}function R(_){let P=[];if(_.shaderID?P.push(_.shaderID):(P.push(_.customVertexShaderID),P.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)P.push(O),P.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(x(P,_),v(P,_)),P.push(_.customProgramCacheKey),P.join()}function x(_,P){_.push(P.precision),_.push(P.outputColorSpace),_.push(P.envMapMode),_.push(P.envMapPMREM),_.push(P.envMapMaxLod),_.push(P.envMapSize),_.push(P.mapUv),_.push(P.alphaMapUv),_.push(P.lightMapUv),_.push(P.aoMapUv),_.push(P.bumpMapUv),_.push(P.normalMapUv),_.push(P.displacementMapUv),_.push(P.emissiveMapUv),_.push(P.metalnessMapUv),_.push(P.roughnessMapUv),_.push(P.anisotropyMapUv),_.push(P.clearcoatMapUv),_.push(P.clearcoatNormalMapUv),_.push(P.clearcoatRoughnessMapUv),_.push(P.diffuseRoughnessMapUv),_.push(P.iridescenceMapUv),_.push(P.iridescenceThicknessMapUv),_.push(P.sheenColorMapUv),_.push(P.sheenRoughnessMapUv),_.push(P.specularMapUv),_.push(P.specularColorMapUv),_.push(P.specularIntensityMapUv),_.push(P.transmissionMapUv),_.push(P.thicknessMapUv),_.push(P.combine),_.push(P.fogExp2),_.push(P.sizeAttenuation),_.push(P.morphTargetsCount),_.push(P.numSunLights),_.push(P.numDirLights),_.push(P.numPointLights),_.push(P.numSpotLights),_.push(P.numSpotLightMaps),_.push(P.numHemiLights),_.push(P.numRectAreaLights),_.push(P.numSunLightShadows),_.push(P.numDirLightShadows),_.push(P.numPointLightShadows),_.push(P.numSpotLightShadows),_.push(P.numSpotLightShadowsWithMaps),_.push(P.numLightProbeGrids),_.push(P.shadowMapType),_.push(P.toneMapping),_.push(P.numClippingPlanes),_.push(P.numClipIntersection),_.push(P.depthPacking)}function v(_,P){c.disableAll(),P.instancing&&c.enable(0),P.instancingColor&&c.enable(1),P.instancingMorph&&c.enable(2),P.matcap&&c.enable(3),P.envMap&&c.enable(4),P.normalMapObjectSpace&&c.enable(5),P.normalMapTangentSpace&&c.enable(6),P.clearcoat&&c.enable(7),P.iridescence&&c.enable(8),P.alphaTest&&c.enable(9),P.vertexColors&&c.enable(10),P.vertexAlphas&&c.enable(11),P.vertexUv1s&&c.enable(12),P.vertexUv2s&&c.enable(13),P.vertexUv3s&&c.enable(14),P.vertexTangents&&c.enable(15),P.anisotropy&&c.enable(16),P.alphaHash&&c.enable(17),P.batching&&c.enable(18),P.dispersion&&c.enable(19),P.retroreflection&&c.enable(24),P.diffuseRoughness&&c.enable(25),P.batchingColor&&c.enable(20),P.gradientMap&&c.enable(21),P.packedNormalMap&&c.enable(22),P.vertexNormals&&c.enable(23),_.push(c.mask),c.disableAll(),P.fog&&c.enable(0),P.useFog&&c.enable(1),P.flatShading&&c.enable(2),P.logarithmicDepthBuffer&&c.enable(3),P.reversedDepthBuffer&&c.enable(4),P.skinning&&c.enable(5),P.morphTargets&&c.enable(6),P.morphNormals&&c.enable(7),P.morphColors&&c.enable(8),P.premultipliedAlpha&&c.enable(9),P.shadowMapEnabled&&c.enable(10),P.doubleSided&&c.enable(11),P.flipSided&&c.enable(12),P.useDepthPacking&&c.enable(13),P.dithering&&c.enable(14),P.transmission&&c.enable(15),P.sheen&&c.enable(16),P.opaque&&c.enable(17),P.pointsUvs&&c.enable(18),P.decodeVideoTexture&&c.enable(19),P.decodeVideoTextureEmissive&&c.enable(20),P.alphaToCoverage&&c.enable(21),P.numLightProbeGrids>0&&c.enable(22),P.hasPositionAttribute&&c.enable(23),_.push(c.mask)}function T(_){let P=y[_.type],O;if(P){let L=Ur[P];O=db.clone(L.uniforms)}else O=_.uniforms;return O}function F(_,P){let O=g.get(P);return O!==void 0?++O.usedTimes:(O=new _2(r,P,_,o),m.push(O),g.set(P,O)),O}function I(_){if(--_.usedTimes===0){let P=m.indexOf(_);m[P]=m[m.length-1],m.pop(),g.delete(_.cacheKey),_.destroy()}}function D(_){d.remove(_)}function C(){d.dispose()}return{getParameters:M,getProgramCacheKey:R,getUniforms:T,acquireProgram:F,releaseProgram:I,releaseShaderCache:D,programs:m,dispose:C}}function w2(){let r=new WeakMap;function e(c){return r.has(c)}function t(c){let d=r.get(c);return d===void 0&&(d={},r.set(c,d)),d}function s(c){r.delete(c)}function o(c,d,p){r.get(c)[d]=p}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function T2(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Nb(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Lb(){let r=[],e=0,t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function c(y){let S=0;return y.isInstancedMesh&&(S+=2),y.isSkinnedMesh&&(S+=1),S}function d(y,S,M,R,x,v){let T=r[e];return T===void 0?(T={id:y.id,object:y,geometry:S,material:M,materialVariant:c(y),groupOrder:R,renderOrder:y.renderOrder,z:x,group:v},r[e]=T):(T.id=y.id,T.object=y,T.geometry=S,T.material=M,T.materialVariant=c(y),T.groupOrder=R,T.renderOrder=y.renderOrder,T.z=x,T.group=v),e++,T}function p(y,S,M,R,x,v,T){T.reversedDepth===!0&&(x=-x);let F=d(y,S,M,R,x,v);M.transmission>0?s.push(F):M.transparent===!0?o.push(F):t.push(F)}function m(y,S,M,R,x,v){let T=d(y,S,M,R,x,v);M.transmission>0?s.unshift(T):M.transparent===!0?o.unshift(T):t.unshift(T)}function g(y,S){t.length>1&&t.sort(y||T2),s.length>1&&s.sort(S||Nb),o.length>1&&o.sort(S||Nb)}function b(){for(let y=e,S=r.length;y<S;y++){let M=r[y];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:p,unshift:m,finish:b,sort:g}}function E2(){let r=new WeakMap;function e(s,o){let l=r.get(s),c;return l===void 0?(c=new Lb,r.set(s,[c])):o>=l.length?(c=new Lb,l.push(c)):c=l[o],c}function t(){r=new WeakMap}return{get:e,dispose:t}}function A2(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new Ot};break;case"SpotLight":t={position:new q,direction:new q,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":t={color:new Ot,position:new q,halfWidth:new q,halfHeight:new q};break}return r[e.id]=t,t}}}function R2(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}function P2(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function I2(r){let e=new A2,t=R2(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new q,l=new pn,c=new pn;function d(m){let g=0,b=0,y=0,S=0,M=0,R=0,x=0,v=0,T=0,F=0,I=0,D=0,C=0,_=0,P=0,O=0;m.sort(P2);for(let B=0,W=m.length;B<W;B++){let H=m[B],Z=H.color,K=H.intensity,se=H.distance,Q=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Gs?Q=H.shadow.map.texture:Q=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)g+=Z.r*K,b+=Z.g*K,y+=Z.b*K;else if(H.isSunLight){let he=e.get(H);if(he.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let re=H.shadow,me=t.get(H);me.shadowIntensity=re.intensity,me.shadowBias=re.bias,me.shadowNormalBias=re.normalBias,me.shadowRadius=re.radius,me.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),s.sunShadow[M]=me,s.sunShadowMap[M]=Q;let Ne=re.getViewportCount();for(let Le=0;Le<Ne;Le++)s.sunShadowMatrix[R+Le]=re.getMatrix(Le),s.sunShadowCascade[R+Le]=re._cascadeData[Le];R+=Ne,M++}s.sun[S]=he,S++}else if(H.isDirectionalLight){let he=e.get(H);if(he.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let re=H.shadow,me=t.get(H);me.shadowIntensity=re.intensity,me.shadowBias=re.bias,me.shadowNormalBias=re.normalBias,me.shadowRadius=re.radius,me.shadowMapSize=re.mapSize,s.directionalShadow[x]=me,s.directionalShadowMap[x]=Q,s.directionalShadowMatrix[x]=H.shadow.matrix,D++}s.directional[x]=he,x++}else if(H.isSpotLight){let he=e.get(H);he.position.setFromMatrixPosition(H.matrixWorld),he.color.copy(Z).multiplyScalar(K),he.distance=se,he.coneCos=Math.cos(H.angle),he.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),he.decay=H.decay,s.spot[T]=he;let re=H.shadow;if(H.map&&(s.spotLightMap[P]=H.map,P++,re.updateMatrices(H),H.castShadow&&O++),s.spotLightMatrix[T]=re.matrix,H.castShadow){let me=t.get(H);me.shadowIntensity=re.intensity,me.shadowBias=re.bias,me.shadowNormalBias=re.normalBias,me.shadowRadius=re.radius,me.shadowMapSize=re.mapSize,s.spotShadow[T]=me,s.spotShadowMap[T]=Q,_++}T++}else if(H.isRectAreaLight){let he=e.get(H);he.color.copy(Z).multiplyScalar(K),he.halfWidth.set(H.width*.5,0,0),he.halfHeight.set(0,H.height*.5,0),s.rectArea[F]=he,F++}else if(H.isPointLight){let he=e.get(H);if(he.color.copy(H.color).multiplyScalar(H.intensity),he.distance=H.distance,he.decay=H.decay,H.castShadow){let re=H.shadow,me=t.get(H);me.shadowIntensity=re.intensity,me.shadowBias=re.bias,me.shadowNormalBias=re.normalBias,me.shadowRadius=re.radius,me.shadowMapSize=re.mapSize,me.shadowCameraNear=re.camera.near,me.shadowCameraFar=re.camera.far,s.pointShadow[v]=me,s.pointShadowMap[v]=Q,s.pointShadowMatrix[v]=H.shadow.matrix,C++}s.point[v]=he,v++}else if(H.isHemisphereLight){let he=e.get(H);he.skyColor.copy(H.color).multiplyScalar(K),he.groundColor.copy(H.groundColor).multiplyScalar(K),s.hemi[I]=he,I++}}F>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Be.LTC_FLOAT_1,s.rectAreaLTC2=Be.LTC_FLOAT_2):(s.rectAreaLTC1=Be.LTC_HALF_1,s.rectAreaLTC2=Be.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=b,s.ambient[2]=y;let L=s.hash;(L.sunLength!==S||L.directionalLength!==x||L.pointLength!==v||L.spotLength!==T||L.rectAreaLength!==F||L.hemiLength!==I||L.numSunShadows!==M||L.numDirectionalShadows!==D||L.numPointShadows!==C||L.numSpotShadows!==_||L.numSpotMaps!==P)&&(s.sun.length=S,s.directional.length=x,s.spot.length=T,s.rectArea.length=F,s.point.length=v,s.hemi.length=I,s.sunShadow.length=M,s.sunShadowMap.length=M,s.sunShadowMatrix.length=R,s.sunShadowCascade.length=R,s.directionalShadow.length=D,s.directionalShadowMap.length=D,s.directionalShadowMatrix.length=D,s.pointShadow.length=C,s.pointShadowMap.length=C,s.pointShadowMatrix.length=C,s.spotShadow.length=_,s.spotShadowMap.length=_,s.spotLightMatrix.length=_+P-O,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=O,L.sunLength=S,L.directionalLength=x,L.pointLength=v,L.spotLength=T,L.rectAreaLength=F,L.hemiLength=I,L.numSunShadows=M,L.numDirectionalShadows=D,L.numPointShadows=C,L.numSpotShadows=_,L.numSpotMaps=P,s.version=C2++)}function p(m,g){let b=0,y=0,S=0,M=0,R=0,x=0,v=g.matrixWorldInverse;for(let T=0,F=m.length;T<F;T++){let I=m[T];if(I.isSunLight){let D=s.sun[b];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(v),b++}else if(I.isDirectionalLight){let D=s.directional[y];D.direction.setFromMatrixPosition(I.matrixWorld),o.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(v),y++}else if(I.isSpotLight){let D=s.spot[M];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(v),D.direction.setFromMatrixPosition(I.matrixWorld),o.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(v),M++}else if(I.isRectAreaLight){let D=s.rectArea[R];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(v),c.identity(),l.copy(I.matrixWorld),l.premultiply(v),c.extractRotation(l),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),D.halfWidth.applyMatrix4(c),D.halfHeight.applyMatrix4(c),R++}else if(I.isPointLight){let D=s.point[S];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(v),S++}else if(I.isHemisphereLight){let D=s.hemi[x];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(v),x++}}}return{setup:d,setupView:p,state:s}}function Db(r){let e=new I2(r),t=[],s=[],o=[];function l(b){g.camera=b,t.length=0,s.length=0,o.length=0}function c(b){b.isLightProbeGrid?o.push(b):t.push(b)}function d(b){s.push(b)}function p(){e.setup(t),o.sort((b,y)=>b.priority-y.priority||b.id-y.id)}function m(b){e.setupView(t,b)}let g={lightsArray:t,shadowsArray:s,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:g,setupLights:p,setupLightsView:m,pushLight:c,pushShadow:d}}function N2(r){let e=new WeakMap;function t(o,l=0){let c=e.get(o),d;return c===void 0?(d=new Db(r),e.set(o,[d])):l>=c.length?(d=new Db(r),c.push(d)):d=c[l],d}function s(){e=new WeakMap}return{get:t,dispose:s}}function U2(r,e,t){let s=new vo,o=new Mt,l=new Mt,c=new fn,d=new ef,p=new tf,m={},g=t.maxTextureSize,b={[Lr]:fi,[fi]:Lr,[Dr]:Dr},y=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:L2,fragmentShader:D2}),S=y.clone();S.defines.HORIZONTAL_PASS=1;let M=new ci;M.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new Ui(M,y),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let v=this.type;this.render=function(C,_,P){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;this.type===Aa&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yo);let O=r.getRenderTarget(),L=r.getActiveCubeFace(),B=r.getActiveMipmapLevel(),W=r.state;W.setBlending(bo),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let H=v!==this.type;H&&_.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(K=>K.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,K=C.length;Z<K;Z++){let se=C[Z],Q=se.shadow;if(Q===void 0){ut("WebGLShadowMap:",se,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;o.copy(Q.mapSize);let he=Q.getFrameExtents();o.multiply(he),l.copy(Q.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/he.x),o.x=l.x*he.x,Q.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/he.y),o.y=l.y*he.y,Q.mapSize.y=l.y));let re=r.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=re,Q.map===null||H===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Bs){if(se.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Fi(o.x,o.y,{format:Gs,type:fr,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),Q.map.texture.name=se.name+".shadowMap",Q.map.depthTexture=new os(o.x,o.y,Ji),Q.map.depthTexture.name=se.name+".shadowMapDepth",Q.map.depthTexture.format=Pr,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Mn,Q.map.depthTexture.magFilter=Mn}else se.isPointLight?(Q.map=new nu(o.x),Q.map.depthTexture=new Il(o.x,cr)):(Q.map=new Fi(o.x,o.y),Q.map.depthTexture=new os(o.x,o.y,cr)),Q.map.depthTexture.name=se.name+".shadowMap",Q.map.depthTexture.format=Pr,this.type===yo?(Q.map.depthTexture.compareFunction=re?tm:em,Q.map.depthTexture.minFilter=Gn,Q.map.depthTexture.magFilter=Gn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Mn,Q.map.depthTexture.magFilter=Mn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==o.x||Q.map.height!==o.y)&&Q.map.setSize(o.x,o.y);let me=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();se.isPointLight!==!0&&Q.updateMatrices(se,P);let Ne=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:P.layers;for(let Le=0;Le<me;Le++){let $e=Q.getCamera(Le);if(se.isPointLight){let le=Q.camera,Pe=Q.matrix,Oe=se.distance||le.far;Oe!==le.far&&(le.far=Oe,le.updateProjectionMatrix()),eu.setFromMatrixPosition(se.matrixWorld),le.position.copy(eu),hm.copy(le.position),hm.add(k2[Le]),le.up.copy(F2[Le]),le.lookAt(hm),le.updateMatrixWorld(),Pe.makeTranslation(-eu.x,-eu.y,-eu.z),kb.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(kb,le.coordinateSystem,le.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)r.setRenderTarget(Q.map,Le),r.clear();else{Le===0&&(r.setRenderTarget(Q.map),r.clear());let le=Q.getViewport(Le);c.set(l.x*le.x,l.y*le.y,l.x*le.z,l.y*le.w),W.viewport(c)}s=Q.getFrustum(Le),I(_,P,$e,se,Ne,this.type)}Q.isPointLightShadow!==!0&&this.type===Bs&&T(Q,P),Q.needsUpdate=!1}v=this.type,x.needsUpdate=!1,r.setRenderTarget(O,L,B)};function T(C,_){let P=e.update(R);y.defines.VSM_SAMPLES!==C.blurSamples&&(y.defines.VSM_SAMPLES=C.blurSamples,S.defines.VSM_SAMPLES=C.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),C.mapPass===null?C.mapPass=new Fi(o.x,o.y,{format:Gs,type:fr}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),y.uniforms.shadow_pass.value=C.map.depthTexture,y.uniforms.resolution.value.set(C.map.width,C.map.height),y.uniforms.radius.value=C.radius,r.setRenderTarget(C.mapPass),r.clear(),r.renderBufferDirect(_,null,P,y,R,null),S.uniforms.shadow_pass.value=C.mapPass.texture,S.uniforms.resolution.value.set(C.map.width,C.map.height),S.uniforms.radius.value=C.radius,r.setRenderTarget(C.map),r.clear(),r.renderBufferDirect(_,null,P,S,R,null)}function F(C,_,P,O){let L=null,B=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)L=B;else if(L=P.isPointLight===!0?p:d,r.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let W=L.uuid,H=_.uuid,Z=m[W];Z===void 0&&(Z={},m[W]=Z);let K=Z[H];K===void 0&&(K=L.clone(),Z[H]=K,_.addEventListener("dispose",D)),L=K}if(L.visible=_.visible,L.wireframe=_.wireframe,O===Bs?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:b[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,P.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let W=r.properties.get(L);W.light=P}return L}function I(C,_,P,O,L,B){if(C.visible===!1)return;if(C.layers.test(L)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&B===Bs)&&(!C.frustumCulled||C.intersectsFrustum(s))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let Z=e.update(C),K=C.material;if(Array.isArray(K)){let se=Z.groups;for(let Q=0,he=se.length;Q<he;Q++){let re=se[Q],me=K[re.materialIndex];if(me&&me.visible){let Ne=F(C,me,O,B);C.onBeforeShadow(r,C,_,P,Z,Ne,re),r.renderBufferDirect(P,null,Z,Ne,C,re),C.onAfterShadow(r,C,_,P,Z,Ne,re)}}}else if(K.visible){let se=F(C,K,O,B);C.onBeforeShadow(r,C,_,P,Z,se,null),r.renderBufferDirect(P,null,Z,se,C,null),C.onAfterShadow(r,C,_,P,Z,se,null)}}let H=C.children;for(let Z=0,K=H.length;Z<K;Z++)I(H[Z],_,P,O,L,B)}function D(C){C.target.removeEventListener("dispose",D);for(let P in m){let O=m[P],L=C.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}}function O2(r,e){function t(){let k=!1,te=new fn,ue=null,be=new fn(0,0,0,0);return{setMask:function(ge){ue!==ge&&!k&&(r.colorMask(ge,ge,ge,ge),ue=ge)},setLocked:function(ge){k=ge},setClear:function(ge,Me,Je,de,Re){Re===!0&&(ge*=de,Me*=de,Je*=de),te.set(ge,Me,Je,de),be.equals(te)===!1&&(r.clearColor(ge,Me,Je,de),be.copy(te))},reset:function(){k=!1,ue=null,be.set(-1,0,0,0)}}}function s(){let k=!1,te=!1,ue=null,be=null,ge=null;return{setReversed:function(Me){if(te!==Me){let Je=e.get("EXT_clip_control");Me?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),te=Me;let de=ge;ge=null,this.setClear(de)}},getReversed:function(){return te},setTest:function(Me){Me?De(r.DEPTH_TEST):Ke(r.DEPTH_TEST)},setMask:function(Me){ue!==Me&&!k&&(r.depthMask(Me),ue=Me)},setFunc:function(Me){if(te&&(Me=lb[Me]),be!==Me){switch(Me){case Dc:r.depthFunc(r.NEVER);break;case kc:r.depthFunc(r.ALWAYS);break;case Fc:r.depthFunc(r.LESS);break;case va:r.depthFunc(r.LEQUAL);break;case Uc:r.depthFunc(r.EQUAL);break;case Oc:r.depthFunc(r.GEQUAL);break;case zc:r.depthFunc(r.GREATER);break;case Bc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}be=Me}},setLocked:function(Me){k=Me},setClear:function(Me){ge!==Me&&(ge=Me,te&&(Me=1-Me),r.clearDepth(Me))},reset:function(){k=!1,ue=null,be=null,ge=null,te=!1}}}function o(){let k=!1,te=null,ue=null,be=null,ge=null,Me=null,Je=null,de=null,Re=null;return{setTest:function(ze){k||(ze?De(r.STENCIL_TEST):Ke(r.STENCIL_TEST))},setMask:function(ze){te!==ze&&!k&&(r.stencilMask(ze),te=ze)},setFunc:function(ze,xe,it){(ue!==ze||be!==xe||ge!==it)&&(r.stencilFunc(ze,xe,it),ue=ze,be=xe,ge=it)},setOp:function(ze,xe,it){(Me!==ze||Je!==xe||de!==it)&&(r.stencilOp(ze,xe,it),Me=ze,Je=xe,de=it)},setLocked:function(ze){k=ze},setClear:function(ze){Re!==ze&&(r.clearStencil(ze),Re=ze)},reset:function(){k=!1,te=null,ue=null,be=null,ge=null,Me=null,Je=null,de=null,Re=null}}}let l=new t,c=new s,d=new o,p={},m=new WeakMap,g={},b={},y={},S=new WeakMap,M=[],R=null,x=!1,v=null,T=null,F=null,I=null,D=null,C=null,_=null,P=new Ot(0,0,0),O=0,L=!1,B=null,W=null,H=null,Z=null,K=null,se=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,he=0,re=r.getParameter(r.VERSION);re.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(re)[1]),Q=he>=1):re.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),Q=he>=2);let me=null,Ne={},Le=r.getParameter(r.SCISSOR_BOX),$e=r.getParameter(r.VIEWPORT),le=new fn().fromArray(Le),Pe=new fn().fromArray($e);function Oe(k,te,ue,be){let ge=new Uint8Array(4),Me=r.createTexture();r.bindTexture(k,Me),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Je=0;Je<ue;Je++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(te,0,r.RGBA,1,1,be,0,r.RGBA,r.UNSIGNED_BYTE,ge):r.texImage2D(te+Je,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ge);return Me}let Ye={};Ye[r.TEXTURE_2D]=Oe(r.TEXTURE_2D,r.TEXTURE_2D,1),Ye[r.TEXTURE_CUBE_MAP]=Oe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[r.TEXTURE_2D_ARRAY]=Oe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ye[r.TEXTURE_3D]=Oe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),d.setClear(0),De(r.DEPTH_TEST),c.setFunc(va),at(!1),dt(Pp),De(r.CULL_FACE),et(bo);function De(k){g[k]!==!0&&(r.enable(k),g[k]=!0)}function Ke(k){g[k]!==!1&&(r.disable(k),g[k]=!1)}function _t(k,te){return k===r.FRAMEBUFFER?y[r.DRAW_FRAMEBUFFER]===te&&y[r.READ_FRAMEBUFFER]===te?!1:(r.bindFramebuffer(r.FRAMEBUFFER,te),y[r.DRAW_FRAMEBUFFER]=te,y[r.READ_FRAMEBUFFER]=te,!0):y[k]===te?!1:(r.bindFramebuffer(k,te),y[k]=te,!0)}function _e(k){return k===r.FRAMEBUFFER&&(k=r.DRAW_FRAMEBUFFER),y[k]||null}function Xe(k,te){let ue=M,be=!1;if(k){ue=S.get(te),ue===void 0&&(ue=[],S.set(te,ue));let ge=k.textures;if(ue.length!==ge.length||ue[0]!==r.COLOR_ATTACHMENT0){for(let Me=0,Je=ge.length;Me<Je;Me++)ue[Me]=r.COLOR_ATTACHMENT0+Me;ue.length=ge.length,be=!0}}else ue[0]!==r.BACK&&(ue[0]=r.BACK,be=!0);be&&r.drawBuffers(ue)}function qe(k){return R!==k?(r.useProgram(k),R=k,!0):!1}let Ve={[_o]:r.FUNC_ADD,[Py]:r.FUNC_SUBTRACT,[Iy]:r.FUNC_REVERSE_SUBTRACT};Ve[Ny]=r.MIN,Ve[Ly]=r.MAX;let Qe={[Dy]:r.ZERO,[ky]:r.ONE,[Fy]:r.SRC_COLOR,[kp]:r.SRC_ALPHA,[Vy]:r.SRC_ALPHA_SATURATE,[By]:r.DST_COLOR,[Oy]:r.DST_ALPHA,[Uy]:r.ONE_MINUS_SRC_COLOR,[Fp]:r.ONE_MINUS_SRC_ALPHA,[Hy]:r.ONE_MINUS_DST_COLOR,[zy]:r.ONE_MINUS_DST_ALPHA,[Gy]:r.CONSTANT_COLOR,[Wy]:r.ONE_MINUS_CONSTANT_COLOR,[Xy]:r.CONSTANT_ALPHA,[qy]:r.ONE_MINUS_CONSTANT_ALPHA};function et(k,te,ue,be,ge,Me,Je,de,Re,ze){if(k===bo){x===!0&&(Ke(r.BLEND),x=!1);return}if(x===!1&&(De(r.BLEND),x=!0),k!==Cy){if(k!==v||ze!==L){if((T!==_o||D!==_o)&&(r.blendEquation(r.FUNC_ADD),T=_o,D=_o),ze)switch(k){case Hs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Np:r.blendFunc(r.ONE,r.ONE);break;case Lp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Dp:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ht("WebGLState: Invalid blending: ",k);break}else switch(k){case Hs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Np:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Lp:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dp:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",k);break}F=null,I=null,C=null,_=null,P.set(0,0,0),O=0,v=k,L=ze}return}ge=ge||te,Me=Me||ue,Je=Je||be,(te!==T||ge!==D)&&(r.blendEquationSeparate(Ve[te],Ve[ge]),T=te,D=ge),(ue!==F||be!==I||Me!==C||Je!==_)&&(r.blendFuncSeparate(Qe[ue],Qe[be],Qe[Me],Qe[Je]),F=ue,I=be,C=Me,_=Je),(de.equals(P)===!1||Re!==O)&&(r.blendColor(de.r,de.g,de.b,Re),P.copy(de),O=Re),v=k,L=!1}function gt(k,te){k.side===Dr?Ke(r.CULL_FACE):De(r.CULL_FACE);let ue=k.side===fi;te&&(ue=!ue),at(ue),k.blending===Hs&&k.transparent===!1?et(bo):et(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),c.setFunc(k.depthFunc),c.setTest(k.depthTest),c.setMask(k.depthWrite),l.setMask(k.colorWrite);let be=k.stencilWrite;d.setTest(be),be&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Rt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?De(r.SAMPLE_ALPHA_TO_COVERAGE):Ke(r.SAMPLE_ALPHA_TO_COVERAGE)}function at(k){B!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),B=k)}function dt(k){k!==Ay?(De(r.CULL_FACE),k!==W&&(k===Pp?r.cullFace(r.BACK):k===Ry?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ke(r.CULL_FACE),W=k}function tt(k){k!==H&&(Q&&r.lineWidth(k),H=k)}function Rt(k,te,ue){k?(De(r.POLYGON_OFFSET_FILL),(Z!==te||K!==ue)&&(Z=te,K=ue,c.getReversed()&&(te=-te,ue=-ue),r.polygonOffset(te,ue))):Ke(r.POLYGON_OFFSET_FILL)}function Xt(k){k?De(r.SCISSOR_TEST):Ke(r.SCISSOR_TEST)}function qt(k){k===void 0&&(k=r.TEXTURE0+se-1),me!==k&&(r.activeTexture(k),me=k)}function z(k,te,ue){ue===void 0&&(me===null?ue=r.TEXTURE0+se-1:ue=me);let be=Ne[ue];be===void 0&&(be={type:void 0,texture:void 0},Ne[ue]=be),(be.type!==k||be.texture!==te)&&(me!==ue&&(r.activeTexture(ue),me=ue),r.bindTexture(k,te||Ye[k]),be.type=k,be.texture=te)}function Jt(){let k=Ne[me];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function wt(){try{r.compressedTexImage2D(...arguments)}catch(k){ht("WebGLState:",k)}}function lt(){try{r.compressedTexImage3D(...arguments)}catch(k){ht("WebGLState:",k)}}function pe(){try{r.texSubImage2D(...arguments)}catch(k){ht("WebGLState:",k)}}function $t(){try{r.texSubImage3D(...arguments)}catch(k){ht("WebGLState:",k)}}function nt(){try{r.compressedTexSubImage2D(...arguments)}catch(k){ht("WebGLState:",k)}}function rt(){try{r.compressedTexSubImage3D(...arguments)}catch(k){ht("WebGLState:",k)}}function N(){try{r.texStorage2D(...arguments)}catch(k){ht("WebGLState:",k)}}function w(){try{r.texStorage3D(...arguments)}catch(k){ht("WebGLState:",k)}}function j(){try{r.texImage2D(...arguments)}catch(k){ht("WebGLState:",k)}}function ve(){try{r.texImage3D(...arguments)}catch(k){ht("WebGLState:",k)}}function fe(k){return b[k]!==void 0?b[k]:r.getParameter(k)}function Ee(k,te){b[k]!==te&&(r.pixelStorei(k,te),b[k]=te)}function G(k){le.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),le.copy(k))}function X(k){Pe.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),Pe.copy(k))}function Y(k,te){let ue=m.get(te);ue===void 0&&(ue=new WeakMap,m.set(te,ue));let be=ue.get(k);be===void 0&&(be=r.getUniformBlockIndex(te,k.name),r.uniformBlockBinding(te,be,be),ue.set(k,be))}function ce(k,te,ue){let ge=m.get(te).get(k);p[ge]!==ue&&(r.bindBufferBase(r.UNIFORM_BUFFER,ge,ue),p[ge]=ue)}function Se(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),c.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),g={},b={},me=null,Ne={},y={},p={},S=new WeakMap,M=[],R=null,x=!1,v=null,T=null,F=null,I=null,D=null,C=null,_=null,P=new Ot(0,0,0),O=0,L=!1,B=null,W=null,H=null,Z=null,K=null,le.set(0,0,r.canvas.width,r.canvas.height),Pe.set(0,0,r.canvas.width,r.canvas.height),l.reset(),c.reset(),d.reset()}return{buffers:{color:l,depth:c,stencil:d},enable:De,disable:Ke,bindFramebuffer:_t,getBoundFramebuffer:_e,drawBuffers:Xe,useProgram:qe,setBlending:et,setMaterial:gt,setFlipSided:at,setCullFace:dt,setLineWidth:tt,setPolygonOffset:Rt,setScissorTest:Xt,activeTexture:qt,bindTexture:z,unbindTexture:Jt,compressedTexImage2D:wt,compressedTexImage3D:lt,texImage2D:j,texImage3D:ve,pixelStorei:Ee,getParameter:fe,updateUBOMapping:Y,uniformBlockBinding:ce,texStorage2D:N,texStorage3D:w,texSubImage2D:pe,texSubImage3D:$t,compressedTexSubImage2D:nt,compressedTexSubImage3D:rt,scissor:G,viewport:X,reset:Se}}function z2(r,e,t,s,o,l,c){let d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Mt,g=new WeakMap,b=new Set,y,S=new WeakMap,M=new Set,R=new FinalizationRegistry(N=>M.delete(N)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,w){return x?new OffscreenCanvas(N,w):Sl("canvas")}function T(N,w,j){let ve=1,fe=rt(N);if((fe.width>j||fe.height>j)&&(ve=j/Math.max(fe.width,fe.height)),ve<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Ee=Math.floor(ve*fe.width),G=Math.floor(ve*fe.height);y===void 0&&(y=v(Ee,G));let X=w?v(Ee,G):y;return X.width=Ee,X.height=G,X.getContext("2d").drawImage(N,0,0,Ee,G),ut("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Ee+"x"+G+")."),X}else return"data"in N&&ut("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),N;return N}function F(N){return N.type===Ji&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function I(N){r.generateMipmap(N)}function D(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function C(N,w,j,ve,fe,Ee=!1){if(N!==null){if(r[N]!==void 0)return r[N];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let G;ve&&(G=e.get("EXT_texture_norm16"),G||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=w;if(w===r.RED&&(j===r.FLOAT&&(X=r.R32F),j===r.HALF_FLOAT&&(X=r.R16F),j===r.UNSIGNED_BYTE&&(X=r.R8),j===r.UNSIGNED_SHORT&&G&&(X=G.R16_EXT),j===r.SHORT&&G&&(X=G.R16_SNORM_EXT)),w===r.RED_INTEGER&&(j===r.UNSIGNED_BYTE&&(X=r.R8UI),j===r.UNSIGNED_SHORT&&(X=r.R16UI),j===r.UNSIGNED_INT&&(X=r.R32UI),j===r.BYTE&&(X=r.R8I),j===r.SHORT&&(X=r.R16I),j===r.INT&&(X=r.R32I)),w===r.RG&&(j===r.FLOAT&&(X=r.RG32F),j===r.HALF_FLOAT&&(X=r.RG16F),j===r.UNSIGNED_BYTE&&(X=r.RG8),j===r.UNSIGNED_SHORT&&G&&(X=G.RG16_EXT),j===r.SHORT&&G&&(X=G.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(j===r.UNSIGNED_BYTE&&(X=r.RG8UI),j===r.UNSIGNED_SHORT&&(X=r.RG16UI),j===r.UNSIGNED_INT&&(X=r.RG32UI),j===r.BYTE&&(X=r.RG8I),j===r.SHORT&&(X=r.RG16I),j===r.INT&&(X=r.RG32I)),w===r.RGB_INTEGER&&(j===r.UNSIGNED_BYTE&&(X=r.RGB8UI),j===r.UNSIGNED_SHORT&&(X=r.RGB16UI),j===r.UNSIGNED_INT&&(X=r.RGB32UI),j===r.BYTE&&(X=r.RGB8I),j===r.SHORT&&(X=r.RGB16I),j===r.INT&&(X=r.RGB32I)),w===r.RGBA_INTEGER&&(j===r.UNSIGNED_BYTE&&(X=r.RGBA8UI),j===r.UNSIGNED_SHORT&&(X=r.RGBA16UI),j===r.UNSIGNED_INT&&(X=r.RGBA32UI),j===r.BYTE&&(X=r.RGBA8I),j===r.SHORT&&(X=r.RGBA16I),j===r.INT&&(X=r.RGBA32I)),w===r.RGB&&(j===r.UNSIGNED_SHORT&&G&&(X=G.RGB16_EXT),j===r.SHORT&&G&&(X=G.RGB16_SNORM_EXT),j===r.UNSIGNED_INT_5_9_9_9_REV&&(X=r.RGB9_E5),j===r.UNSIGNED_INT_10F_11F_11F_REV&&(X=r.R11F_G11F_B10F)),w===r.RGBA){let Y=Ee?_l:Nt.getTransfer(fe);j===r.FLOAT&&(X=r.RGBA32F),j===r.HALF_FLOAT&&(X=r.RGBA16F),j===r.UNSIGNED_BYTE&&(X=Y===Qt?r.SRGB8_ALPHA8:r.RGBA8),j===r.UNSIGNED_SHORT&&G&&(X=G.RGBA16_EXT),j===r.SHORT&&G&&(X=G.RGBA16_SNORM_EXT),j===r.UNSIGNED_SHORT_4_4_4_4&&(X=r.RGBA4),j===r.UNSIGNED_SHORT_5_5_5_1&&(X=r.RGB5_A1)}return(X===r.R16F||X===r.R32F||X===r.RG16F||X===r.RG32F||X===r.RGBA16F||X===r.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function _(N,w){let j;return N?w===null||w===cr||w===So?j=r.DEPTH24_STENCIL8:w===Ji?j=r.DEPTH32F_STENCIL8:w===Ra&&(j=r.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===cr||w===So?j=r.DEPTH_COMPONENT24:w===Ji?j=r.DEPTH_COMPONENT32F:w===Ra&&(j=r.DEPTH_COMPONENT16),j}function P(N,w){return F(N)===!0||N.isFramebufferTexture&&N.minFilter!==Mn&&N.minFilter!==Gn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function O(N){let w=new WeakRef(N);s.get(N).__ref=w,M.add(w),R.register(N,w,w)}function L(N){let w=s.get(N).__ref;w!==void 0&&(M.delete(w),R.unregister(w))}function B(N){H(N.target)}function W(N){Z(N.target)}function H(N){N.removeEventListener("dispose",B),L(N),se(N),N.isVideoTexture&&g.delete(N),N.isHTMLTexture&&b.delete(N)}function Z(N){N.removeEventListener("dispose",W),L(N),he(N)}function K(){for(let N of M){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?Z(w):H(w))}M.clear(),b.clear()}function se(N){let w=s.get(N);if(w.__webglInit===void 0)return;let j=N.source,ve=S.get(j);if(ve){let fe=ve[w.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&Q(N),Object.keys(ve).length===0&&S.delete(j)}s.remove(N)}function Q(N){let w=s.get(N);r.deleteTexture(w.__webglTexture);let j=N.source,ve=S.get(j);delete ve[w.__cacheKey],c.memory.textures--}function he(N){let w=s.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let j=N.depthTexture;if(j&&j.renderTarget===N&&H(j),N.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(w.__webglFramebuffer[fe]))for(let Ee=0;Ee<w.__webglFramebuffer[fe].length;Ee++)r.deleteFramebuffer(w.__webglFramebuffer[fe][Ee]);else r.deleteFramebuffer(w.__webglFramebuffer[fe]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[fe])}else{if(Array.isArray(w.__webglFramebuffer))for(let fe=0;fe<w.__webglFramebuffer.length;fe++)r.deleteFramebuffer(w.__webglFramebuffer[fe]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let fe=0;fe<w.__webglColorRenderbuffer.length;fe++)w.__webglColorRenderbuffer[fe]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[fe]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ve=N.textures;for(let fe=0,Ee=ve.length;fe<Ee;fe++){let G=s.get(ve[fe]);G.__webglTexture&&(r.deleteTexture(G.__webglTexture),c.memory.textures--),s.remove(ve[fe])}s.remove(N)}let re=0;function me(){re=0}function Ne(){return re}function Le(N){re=N}function $e(){let N=re;return N>=o.maxTextures&&ut("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+o.maxTextures),re+=1,N}function le(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function Pe(N,w){let j=s.get(N);if(N.isVideoTexture&&$t(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let ve=N.image;if(ve===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{et(j,N,w);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,j.__webglTexture,r.TEXTURE0+w)}function Oe(N,w){let j=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){et(j,N,w);return}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,j.__webglTexture,r.TEXTURE0+w)}function Ye(N,w){let j=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){et(j,N,w);return}t.bindTexture(r.TEXTURE_3D,j.__webglTexture,r.TEXTURE0+w)}function De(N,w){let j=s.get(N);if(N.version>0&&j.__version!==N.version){gt(j,N,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture,r.TEXTURE0+w)}let Ke={[Hc]:r.REPEAT,[Ar]:r.CLAMP_TO_EDGE,[Vc]:r.MIRRORED_REPEAT},_t={[Mn]:r.NEAREST,[pf]:r.NEAREST_MIPMAP_NEAREST,[Xp]:r.NEAREST_MIPMAP_LINEAR,[Gn]:r.LINEAR,[jy]:r.LINEAR_MIPMAP_NEAREST,[xo]:r.LINEAR_MIPMAP_LINEAR},_e={[Qy]:r.NEVER,[nm]:r.ALWAYS,[eb]:r.LESS,[em]:r.LEQUAL,[tb]:r.EQUAL,[tm]:r.GEQUAL,[nb]:r.GREATER,[ib]:r.NOTEQUAL};function Xe(N,w){let j=w.magFilter,ve=w.minFilter;if(w.type===Ji&&w.format!==Pr&&w.format!==kr&&e.has("OES_texture_float_linear")===!1&&((j!==Mn||ve!==Mn&&ve!==pf)&&Rr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Mn,ve=ve!==Mn&&ve!==Gn&&w.mipmaps.length>0?pf:Mn),r.texParameteri(N,r.TEXTURE_WRAP_S,Ke[w.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,Ke[w.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,Ke[w.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,_t[j]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,_t[ve]),w.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,_e[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mn||w.minFilter!==Xp&&w.minFilter!==xo||w.type===Ji&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||s.get(w).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");r.texParameterf(N,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy}}}function qe(N,w){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",B),O(w));let ve=w.source,fe=S.get(ve);fe===void 0&&(fe={},S.set(ve,fe));let Ee=le(w);if(Ee!==N.__cacheKey){fe[Ee]===void 0&&(fe[Ee]={texture:r.createTexture(),usedTimes:0},c.memory.textures++,j=!0),fe[Ee].usedTimes++;let G=fe[N.__cacheKey];G!==void 0&&(fe[N.__cacheKey].usedTimes--,G.usedTimes===0&&Q(w)),N.__cacheKey=Ee,N.__webglTexture=fe[Ee].texture}return j}function Ve(N,w,j){return Math.floor(Math.floor(N/j)/w)}function Qe(N,w,j,ve){let Ee=N.updateRanges;if(Ee.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,j,ve,w.data);else{Ee.sort((Se,k)=>Se.start-k.start);let G=0;for(let Se=1;Se<Ee.length;Se++){let k=Ee[G],te=Ee[Se],ue=k.start+k.count,be=Ve(te.start,w.width,4),ge=Ve(k.start,w.width,4);te.start<=ue+1&&be===ge&&Ve(te.start+te.count-1,w.width,4)===be?k.count=Math.max(k.count,te.start+te.count-k.start):(++G,Ee[G]=te)}Ee.length=G+1;let X=t.getParameter(r.UNPACK_ROW_LENGTH),Y=t.getParameter(r.UNPACK_SKIP_PIXELS),ce=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let Se=0,k=Ee.length;Se<k;Se++){let te=Ee[Se],ue=Math.floor(te.start/4),be=Math.ceil(te.count/4),ge=ue%w.width,Me=Math.floor(ue/w.width),Je=be,de=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(r.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(r.TEXTURE_2D,0,ge,Me,Je,de,j,ve,w.data)}N.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,X),t.pixelStorei(r.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(r.UNPACK_SKIP_ROWS,ce)}}function et(N,w,j){let ve=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ve=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ve=r.TEXTURE_3D);let fe=qe(N,w),Ee=w.source;t.bindTexture(ve,N.__webglTexture,r.TEXTURE0+j);let G=s.get(Ee);if(Ee.version!==G.__version||fe===!0){if(t.activeTexture(r.TEXTURE0+j),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let de=Nt.getPrimaries(Nt.workingColorSpace),Re=w.colorSpace===ls?null:Nt.getPrimaries(w.colorSpace),ze=w.colorSpace===ls||de===Re?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let Y=T(w.image,!1,o.maxTextureSize);Y=nt(w,Y);let ce=l.convert(w.format,w.colorSpace),Se=l.convert(w.type),k=C(w.internalFormat,ce,Se,w.normalized,w.colorSpace,w.isVideoTexture);Xe(ve,w);let te,ue=w.mipmaps,be=w.isVideoTexture!==!0,ge=G.__version===void 0||fe===!0,Me=Ee.dataReady,Je=P(w,Y);if(w.isDepthTexture)k=_(w.format===kr,w.type),ge&&(be?t.texStorage2D(r.TEXTURE_2D,1,k,Y.width,Y.height):t.texImage2D(r.TEXTURE_2D,0,k,Y.width,Y.height,0,ce,Se,null));else if(w.isDataTexture)if(ue.length>0){be&&ge&&t.texStorage2D(r.TEXTURE_2D,Je,k,ue[0].width,ue[0].height);for(let de=0,Re=ue.length;de<Re;de++)te=ue[de],be?Me&&t.texSubImage2D(r.TEXTURE_2D,de,0,0,te.width,te.height,ce,Se,te.data):t.texImage2D(r.TEXTURE_2D,de,k,te.width,te.height,0,ce,Se,te.data);w.generateMipmaps=!1}else be?(ge&&t.texStorage2D(r.TEXTURE_2D,Je,k,Y.width,Y.height),Me&&Qe(w,Y,ce,Se)):t.texImage2D(r.TEXTURE_2D,0,k,Y.width,Y.height,0,ce,Se,Y.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){be&&ge&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Je,k,ue[0].width,ue[0].height,Y.depth);for(let de=0,Re=ue.length;de<Re;de++)if(te=ue[de],w.format!==zi)if(ce!==null)if(be){if(Me)if(w.layerUpdates.size>0){let ze=cm(te.width,te.height,w.format,w.type);for(let xe of w.layerUpdates){let it=te.data.subarray(xe*ze/te.data.BYTES_PER_ELEMENT,(xe+1)*ze/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,de,0,0,xe,te.width,te.height,1,ce,it)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,Y.depth,ce,te.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,de,k,te.width,te.height,Y.depth,0,te.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Me&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,Y.depth,ce,Se,te.data):t.texImage3D(r.TEXTURE_2D_ARRAY,de,k,te.width,te.height,Y.depth,0,ce,Se,te.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{be&&ge&&t.texStorage2D(r.TEXTURE_2D,Je,k,ue[0].width,ue[0].height);for(let de=0,Re=ue.length;de<Re;de++)te=ue[de],w.format!==zi?ce!==null?be?Me&&t.compressedTexSubImage2D(r.TEXTURE_2D,de,0,0,te.width,te.height,ce,te.data):t.compressedTexImage2D(r.TEXTURE_2D,de,k,te.width,te.height,0,te.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Me&&t.texSubImage2D(r.TEXTURE_2D,de,0,0,te.width,te.height,ce,Se,te.data):t.texImage2D(r.TEXTURE_2D,de,k,te.width,te.height,0,ce,Se,te.data)}else if(w.isDataArrayTexture)if(be){if(ge&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Je,k,Y.width,Y.height,Y.depth),Me)if(w.layerUpdates.size>0){let de=cm(Y.width,Y.height,w.format,w.type);for(let Re of w.layerUpdates){let ze=Y.data.subarray(Re*de/Y.data.BYTES_PER_ELEMENT,(Re+1)*de/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Re,Y.width,Y.height,1,ce,Se,ze)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ce,Se,Y.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,k,Y.width,Y.height,Y.depth,0,ce,Se,Y.data);else if(w.isData3DTexture)be?(ge&&t.texStorage3D(r.TEXTURE_3D,Je,k,Y.width,Y.height,Y.depth),Me&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ce,Se,Y.data)):t.texImage3D(r.TEXTURE_3D,0,k,Y.width,Y.height,Y.depth,0,ce,Se,Y.data);else if(w.isFramebufferTexture){if(ge)if(be)t.texStorage2D(r.TEXTURE_2D,Je,k,Y.width,Y.height);else{let de=Y.width,Re=Y.height;for(let ze=0;ze<Je;ze++)t.texImage2D(r.TEXTURE_2D,ze,k,de,Re,0,ce,Se,null),de>>=1,Re>>=1}}else if(w.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let de=r.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==de){de.appendChild(Y),b.add(w),de.onpaint=it=>{let st=it.changedElements;for(let Tt of b)st.includes(Tt.image)&&(Tt.needsUpdate=!0)},de.requestPaint();return}let Re;try{Re=de.getElementImageDefaultSize(Y)}catch(it){if(it.name!=="InvalidStateError")throw it;de.requestPaint();return}let ze=Math.ceil(Re.width),xe=Math.ceil(Re.height);if(ze===0||xe===0)return;(ge||N.__width!==ze||N.__height!==xe)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,ze,xe,0,r.RGBA,r.UNSIGNED_BYTE,null),N.__width=ze,N.__height=xe),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,Y,{width:ze,height:xe}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ue.length>0){if(be&&ge){let de=rt(ue[0]);t.texStorage2D(r.TEXTURE_2D,Je,k,de.width,de.height)}for(let de=0,Re=ue.length;de<Re;de++)te=ue[de],be?Me&&t.texSubImage2D(r.TEXTURE_2D,de,0,0,ce,Se,te):t.texImage2D(r.TEXTURE_2D,de,k,ce,Se,te);w.generateMipmaps=!1}else if(be){if(ge){let de=rt(Y);t.texStorage2D(r.TEXTURE_2D,Je,k,de.width,de.height)}Me&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ce,Se,Y)}else t.texImage2D(r.TEXTURE_2D,0,k,ce,Se,Y);F(w)&&w.mipmapsAutoUpdate===!0&&I(ve),G.__version=Ee.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function gt(N,w,j){if(w.image.length!==6)return;let ve=qe(N,w),fe=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+j);let Ee=s.get(fe);if(fe.version!==Ee.__version||ve===!0){t.activeTexture(r.TEXTURE0+j);let G=Nt.getPrimaries(Nt.workingColorSpace),X=w.colorSpace===ls?null:Nt.getPrimaries(w.colorSpace),Y=w.colorSpace===ls||G===X?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ce=w.isCompressedTexture||w.image[0].isCompressedTexture,Se=w.image[0]&&w.image[0].isDataTexture,k=[];for(let xe=0;xe<6;xe++)!ce&&!Se?k[xe]=T(w.image[xe],!0,o.maxCubemapSize):k[xe]=Se?w.image[xe].image:w.image[xe],k[xe]=nt(w,k[xe]);let te=k[0],ue=l.convert(w.format,w.colorSpace),be=l.convert(w.type),ge=C(w.internalFormat,ue,be,w.normalized,w.colorSpace),Me=w.isVideoTexture!==!0,Je=Ee.__version===void 0||ve===!0,de=fe.dataReady,Re=P(w,te);Xe(r.TEXTURE_CUBE_MAP,w);let ze;if(w.isDepthTexture){if(ge=_(w.format===kr,w.type),Je)if(Me)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ge,te.width,te.height);else for(let xe=0;xe<6;xe++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,te.width,te.height,0,ue,be,null)}else if(ce){Me&&Je&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,ge,te.width,te.height);for(let xe=0;xe<6;xe++){ze=k[xe].mipmaps;for(let it=0;it<ze.length;it++){let st=ze[it];w.format!==zi?ue!==null?Me?de&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,0,0,st.width,st.height,ue,st.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,ge,st.width,st.height,0,st.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,0,0,st.width,st.height,ue,be,st.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,ge,st.width,st.height,0,ue,be,st.data)}}}else{if(ze=w.mipmaps,Me&&Je){ze.length>0&&Re++;let xe=rt(k[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,ge,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Se){Me?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,k[xe].width,k[xe].height,ue,be,k[xe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,k[xe].width,k[xe].height,0,ue,be,k[xe].data);for(let it=0;it<ze.length;it++){let Tt=ze[it].image[xe].image;Me?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,0,0,Tt.width,Tt.height,ue,be,Tt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,ge,Tt.width,Tt.height,0,ue,be,Tt.data)}}else{Me?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ue,be,k[xe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,ue,be,k[xe]);for(let it=0;it<ze.length;it++){let st=ze[it];Me?de&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,0,0,ue,be,st.image[xe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,ge,ue,be,st.image[xe])}}}F(w)&&w.mipmapsAutoUpdate===!0&&I(r.TEXTURE_CUBE_MAP),Ee.__version=fe.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function at(N,w,j,ve,fe,Ee){let G=l.convert(j.format,j.colorSpace),X=l.convert(j.type),Y=C(j.internalFormat,G,X,j.normalized,j.colorSpace),ce=s.get(w),Se=s.get(j);if(Se.__renderTarget=w,!ce.__hasExternalTextures){let k=Math.max(1,w.width>>Ee),te=Math.max(1,w.height>>Ee);fe===r.TEXTURE_3D||fe===r.TEXTURE_2D_ARRAY?t.texImage3D(fe,Ee,Y,k,te,w.depth,0,G,X,null):t.texImage2D(fe,Ee,Y,k,te,0,G,X,null)}t.bindFramebuffer(r.FRAMEBUFFER,N),pe(w)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ve,fe,Se.__webglTexture,0,lt(w)):(fe===r.TEXTURE_2D||fe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ve,fe,Se.__webglTexture,Ee),t.bindFramebuffer(r.FRAMEBUFFER,null)}function dt(N,w,j){if(r.bindRenderbuffer(r.RENDERBUFFER,N),w.depthBuffer){let ve=w.depthTexture,fe=ve&&ve.isDepthTexture?ve.type:null,Ee=_(w.stencilBuffer,fe),G=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;pe(w)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,lt(w),Ee,w.width,w.height):j?r.renderbufferStorageMultisample(r.RENDERBUFFER,lt(w),Ee,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Ee,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,G,r.RENDERBUFFER,N)}else{let ve=w.textures;for(let fe=0;fe<ve.length;fe++){let Ee=ve[fe],G=l.convert(Ee.format,Ee.colorSpace),X=l.convert(Ee.type),Y=C(Ee.internalFormat,G,X,Ee.normalized,Ee.colorSpace);pe(w)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,lt(w),Y,w.width,w.height):j?r.renderbufferStorageMultisample(r.RENDERBUFFER,lt(w),Y,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Y,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function tt(N,w,j){let ve=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=s.get(w.depthTexture);fe.__renderTarget=w;let Ee=ve?w.depthTexture.image[0]:w.depthTexture.image;(!fe.__webglTexture||Ee.width!==w.width||Ee.height!==w.height)&&(Ee.width=w.width,Ee.height=w.height,w.depthTexture.needsUpdate=!0),ve?De(w.depthTexture,0):Pe(w.depthTexture,0);let G=fe.__webglTexture,X=lt(w),Y=ve?r.TEXTURE_CUBE_MAP_POSITIVE_X+j:r.TEXTURE_2D,ce=w.depthTexture.format===kr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Pr)pe(w)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ce,Y,G,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,ce,Y,G,0);else if(w.depthTexture.format===kr)pe(w)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ce,Y,G,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,ce,Y,G,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(N){let w=s.get(N),j=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let ve=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ve){let fe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ve.removeEventListener("dispose",fe)};ve.addEventListener("dispose",fe),w.__depthDisposeCallback=fe}w.__boundDepthTexture=ve}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(j)for(let ve=0;ve<6;ve++)tt(w.__webglFramebuffer[ve],N,ve);else N.texture.mipmaps.length>0?tt(w.__webglFramebuffer[0],N,0):tt(w.__webglFramebuffer,N,0);else if(j){w.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[ve]),w.__webglDepthbuffer[ve]===void 0)w.__webglDepthbuffer[ve]=r.createRenderbuffer(),dt(w.__webglDepthbuffer[ve],N,!1);else{let fe=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ee=w.__webglDepthbuffer[ve];r.bindRenderbuffer(r.RENDERBUFFER,Ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,fe,r.RENDERBUFFER,Ee)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),dt(w.__webglDepthbuffer,N,!1);else{let fe=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ee=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,fe,r.RENDERBUFFER,Ee)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Xt(N,w,j){let ve=s.get(N);w!==void 0&&at(ve.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),j!==void 0&&Rt(N)}function qt(N){let w=N.texture,j=s.get(N),ve=s.get(w);N.addEventListener("dispose",W),O(N);let fe=N.textures,Ee=N.isWebGLCubeRenderTarget===!0,G=fe.length>1;if(G||(ve.__webglTexture===void 0&&(ve.__webglTexture=r.createTexture()),ve.__version=w.version,c.memory.textures++),Ee){j.__webglFramebuffer=[];for(let X=0;X<6;X++)if(w.mipmaps.length>0){j.__webglFramebuffer[X]=[];for(let Y=0;Y<w.mipmaps.length;Y++)j.__webglFramebuffer[X][Y]=r.createFramebuffer()}else j.__webglFramebuffer[X]=r.createFramebuffer()}else{if(w.mipmaps.length>0){j.__webglFramebuffer=[];for(let X=0;X<w.mipmaps.length;X++)j.__webglFramebuffer[X]=r.createFramebuffer()}else j.__webglFramebuffer=r.createFramebuffer();if(G)for(let X=0,Y=fe.length;X<Y;X++){let ce=s.get(fe[X]);ce.__webglTexture===void 0&&(ce.__webglTexture=r.createTexture(),c.memory.textures++)}if(N.samples>0&&pe(N)===!1){j.__webglMultisampledFramebuffer=r.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let X=0;X<fe.length;X++){let Y=fe[X];j.__webglColorRenderbuffer[X]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,j.__webglColorRenderbuffer[X]);let ce=l.convert(Y.format,Y.colorSpace),Se=l.convert(Y.type),k=C(Y.internalFormat,ce,Se,Y.normalized,Y.colorSpace,N.isXRRenderTarget===!0),te=lt(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,te,k,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+X,r.RENDERBUFFER,j.__webglColorRenderbuffer[X])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=r.createRenderbuffer(),dt(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(r.TEXTURE_CUBE_MAP,ve.__webglTexture),Xe(r.TEXTURE_CUBE_MAP,w);for(let X=0;X<6;X++)if(w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)at(j.__webglFramebuffer[X][Y],N,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,Y);else at(j.__webglFramebuffer[X],N,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);F(w)?I(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(G){for(let X=0,Y=fe.length;X<Y;X++){let ce=fe[X],Se=s.get(ce),k=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(k=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(k,Se.__webglTexture),Xe(k,ce),at(j.__webglFramebuffer,N,ce,r.COLOR_ATTACHMENT0+X,k,0),F(ce)&&I(k)}t.unbindTexture()}else{let X=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(X=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(X,ve.__webglTexture),Xe(X,w),w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)at(j.__webglFramebuffer[Y],N,w,r.COLOR_ATTACHMENT0,X,Y);else at(j.__webglFramebuffer,N,w,r.COLOR_ATTACHMENT0,X,0);F(w)?I(X):w.mipmaps.length>0&&r.texParameteri(X,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Rt(N)}function z(N){let w=N.textures;for(let j=0,ve=w.length;j<ve;j++){let fe=w[j];if(F(fe)&&fe.mipmapsAutoUpdate===!0){let Ee=D(N),G=s.get(fe).__webglTexture;t.bindTexture(Ee,G),I(Ee),t.unbindTexture()}}}let Jt=[];function wt(N){if(N.samples>0){if(pe(N)===!1){let w=N.textures,j=N.width,ve=N.height,fe=r.COLOR_BUFFER_BIT,Ee=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,G=s.get(N),X=w.length>1;if(X)for(let ce=0;ce<w.length;ce++)t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,G.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,G.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,G.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,G.__webglFramebuffer);for(let ce=0;ce<w.length;ce++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(fe|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(fe|=r.STENCIL_BUFFER_BIT)),X){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,G.__webglColorRenderbuffer[ce]);let Se=s.get(w[ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Se,0)}r.blitFramebuffer(0,0,j,ve,0,0,j,ve,fe,r.NEAREST),p===!0&&(Jt.length=0,Jt.push(r.COLOR_ATTACHMENT0+ce),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Jt.push(Ee),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),X)for(let ce=0;ce<w.length;ce++){t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,G.__webglColorRenderbuffer[ce]);let Se=s.get(w[ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,G.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,Se,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,G.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&p){let w=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function lt(N){return Math.min(o.maxSamples,N.samples)}function pe(N){let w=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $t(N){let w=c.render.frame;g.get(N)!==w&&(g.set(N,w),N.update())}function nt(N,w){let j=N.colorSpace,ve=N.format,fe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==mo&&j!==ls&&(Nt.getTransfer(j)===Qt?(ve!==zi||fe!==di)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",j)),w}function rt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=$e,this.resetTextureUnits=me,this.getTextureUnits=Ne,this.setTextureUnits=Le,this.setTexture2D=Pe,this.setTexture2DArray=Oe,this.setTexture3D=Ye,this.setTextureCube=De,this.rebindTextures=Xt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=pe,this.dispose=K}function B2(r,e){function t(s,o=ls){let l,c=Nt.getTransfer(o);if(s===di)return r.UNSIGNED_BYTE;if(s===gf)return r.UNSIGNED_SHORT_4_4_4_4;if(s===vf)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Yp)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===jp)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===qp)return r.BYTE;if(s===$p)return r.SHORT;if(s===Ra)return r.UNSIGNED_SHORT;if(s===mf)return r.INT;if(s===cr)return r.UNSIGNED_INT;if(s===Ji)return r.FLOAT;if(s===fr)return r.HALF_FLOAT;if(s===Jp)return r.ALPHA;if(s===Zp)return r.RGB;if(s===zi)return r.RGBA;if(s===Pr)return r.DEPTH_COMPONENT;if(s===kr)return r.DEPTH_STENCIL;if(s===Kp)return r.RED;if(s===yf)return r.RED_INTEGER;if(s===Gs)return r.RG;if(s===bf)return r.RG_INTEGER;if(s===_f)return r.RGBA_INTEGER;if(s===$l||s===Yl||s===jl||s===Jl)if(c===Qt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===$l)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Yl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===$l)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Yl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===jl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Jl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===xf||s===Sf||s===Mf||s===wf)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===xf)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Sf)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Mf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===wf)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Tf||s===Ef||s===Af||s===Rf||s===Cf||s===Zl||s===Pf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===Tf||s===Ef)return c===Qt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===Af)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(s===Rf)return l.COMPRESSED_R11_EAC;if(s===Cf)return l.COMPRESSED_SIGNED_R11_EAC;if(s===Zl)return l.COMPRESSED_RG11_EAC;if(s===Pf)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===If||s===Nf||s===Lf||s===Df||s===kf||s===Ff||s===Uf||s===Of||s===zf||s===Bf||s===Hf||s===Vf||s===Gf||s===Wf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===If)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Nf)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Lf)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Df)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===kf)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ff)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Uf)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Of)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===zf)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Bf)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Hf)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Vf)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Gf)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Wf)return c===Qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Xf||s===qf||s===$f)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===Xf)return c===Qt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===qf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===$f)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Yf||s===jf||s===Kl||s===Jf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===Yf)return l.COMPRESSED_RED_RGTC1_EXT;if(s===jf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Kl)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Jf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===So?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}function W2(r,e){function t(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function s(x,v){v.color.getRGB(x.fogColor.value,am(r)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function o(x,v,T,F,I){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?l(x,v):v.isMeshLambertMaterial?(l(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(l(x,v),b(x,v)):v.isMeshPhongMaterial?(l(x,v),g(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(l(x,v),y(x,v),v.isMeshPhysicalMaterial&&S(x,v,I)):v.isMeshMatcapMaterial?(l(x,v),M(x,v)):v.isMeshDepthMaterial?l(x,v):v.isMeshDistanceMaterial?(l(x,v),R(x,v)):v.isMeshNormalMaterial?l(x,v):v.isLineBasicMaterial?(c(x,v),v.isLineDashedMaterial&&d(x,v)):v.isPointsMaterial?p(x,v,T,F):v.isSpriteMaterial?m(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function l(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,t(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===fi&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,t(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===fi&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,t(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,t(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);let T=e.get(v),F=T.envMap,I=T.envMapRotation;F&&(x.envMap.value=F,x.envMapRotation.value.setFromMatrix4(G2.makeRotationFromEuler(I)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(qb),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,x.aoMapTransform))}function c(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform))}function d(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function p(x,v,T,F){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*T,x.scale.value=F*.5,v.map&&(x.map.value=v.map,t(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function m(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function g(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function b(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function y(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function S(x,v,T){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===fi&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=T.texture,x.transmissionSamplerSize.value.set(T.width,T.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,v){v.matcap&&(x.matcap.value=v.matcap)}function R(x,v){let T=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(T.matrixWorld),x.nearDistance.value=T.shadow.camera.near,x.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function X2(r,e,t,s){let o={},l={};function c(T,F){let I=F.program;s.uniformBlockBinding(T,I,o[T.id])}function d(T,F){let I=o[T.id];I===void 0&&(M(T),I=p(T),o[T.id]=I,T.addEventListener("dispose",x));let D=F.program;s.updateUBOMapping(T,D);let C=e.render.frame;l[T.id]!==C&&(m(T),l[T.id]=C)}function p(T){let F=r.createBuffer(),I=T.__size,D=T.usage;return r.bindBuffer(r.UNIFORM_BUFFER,F),r.bufferData(r.UNIFORM_BUFFER,I,D),r.bindBuffer(r.UNIFORM_BUFFER,null),F}function m(T){let F=o[T.id],I=T.uniforms,D=T.__cache;r.bindBuffer(r.UNIFORM_BUFFER,F);for(let C=0,_=I.length;C<_;C++){let P=I[C];if(Array.isArray(P))for(let O=0,L=P.length;O<L;O++)g(P[O],C,O,D);else g(P,C,0,D)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function g(T,F,I,D){if(y(T,F,I,D)===!0){let C=T.__offset,_=T.value;if(Array.isArray(_)){let P=0;for(let O=0;O<_.length;O++){let L=_[O],B=R(L,!0);b(L,T.__data,P),P+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else b(_,T.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,C,T.__data)}}function b(T,F,I){typeof T=="number"||typeof T=="boolean"?F[I]=T:T.isMatrix3?(F[I]=T.elements[0],F[I+1]=T.elements[1],F[I+2]=T.elements[2],F[I+3]=0,F[I+4]=T.elements[3],F[I+5]=T.elements[4],F[I+6]=T.elements[5],F[I+7]=0,F[I+8]=T.elements[6],F[I+9]=T.elements[7],F[I+10]=T.elements[8],F[I+11]=0):ArrayBuffer.isView(T)?F.set(T.subarray(0,F.length-I),I):T.toArray(F,I)}function y(T,F,I,D){let C=T.value,_=F+"_"+I;if(Array.isArray(C)){D[_]===void 0&&(D[_]=[]);let P=D[_],O=!1;for(let L=0;L<C.length;L++)S(C[L],P,L)===!0&&(O=!0);return O}return S(C,D,_)}function S(T,F,I){if(F[I]===void 0)return typeof T=="number"||typeof T=="boolean"?F[I]=T:ArrayBuffer.isView(T)?F[I]=T.slice():F[I]=T.clone(),!0;{let D=F[I];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return F[I]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(D.equals(T)===!1)return D.copy(T),!0}}return!1}function M(T){let F=T.uniforms,I=0,D=16;for(let _=0,P=F.length;_<P;_++){let O=Array.isArray(F[_])?F[_]:[F[_]];for(let L=0,B=O.length;L<B;L++){let W=O[L],H=Array.isArray(W.value)?W.value:[W.value],Z=Array.isArray(F[_])||Array.isArray(W.value),K=I;for(let Q=0,he=H.length;Q<he;Q++){let re=H[Q],me=R(re,Z),Ne=I%D,Le=Ne%me.boundary,$e=Ne+Le;I+=Le,$e!==0&&D-$e<me.storage&&(I+=D-$e),Q===0&&(K=I),I+=me.storage}let se=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new se((I-K)/Float32Array.BYTES_PER_ELEMENT),W.__offset=K}}let C=I%D;return C>0&&(I+=D-C),T.__size=I,T.__cache={},this}function R(T,F){let I={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(I.boundary=4,I.storage=4):T.isVector2?(I.boundary=8,I.storage=8):T.isVector3||T.isColor?(I.boundary=16,I.storage=12):T.isVector4?(I.boundary=16,I.storage=16):T.isMatrix3?(I.boundary=16,I.storage=48):T.isMatrix4?(I.boundary=16,I.storage=64):T.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(I.boundary=16,I.storage=T.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",T),F===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function x(T){let F=T.target;F.removeEventListener("dispose",x),r.deleteBuffer(o[F.id]),delete o[F.id],delete l[F.id]}function v(){for(let T in o)r.deleteBuffer(o[T]);o={},l={}}return{bind:c,update:d,dispose:v}}function $2(){return Fr===null&&(Fr=new Yc(q2,16,16,Gs,fr),Fr.name="DFG_LUT",Fr.minFilter=Gn,Fr.magFilter=Gn,Fr.wrapS=Ar,Fr.wrapT=Ar,Fr.generateMipmaps=!1,Fr.needsUpdate=!0),Fr}var aw,lw,uw,cw,fw,dw,hw,pw,mw,gw,vw,yw,bw,_w,xw,Sw,Mw,ww,Tw,Ew,Aw,Rw,Cw,Pw,Iw,Nw,Lw,Dw,kw,Fw,Uw,Ow,zw,Bw,Hw,Vw,Gw,Ww,Xw,qw,$w,Yw,jw,Jw,Zw,Kw,Qw,eT,tT,nT,iT,rT,sT,oT,aT,lT,uT,cT,fT,dT,hT,pT,mT,gT,vT,yT,bT,_T,xT,ST,MT,wT,TT,ET,AT,RT,CT,PT,IT,NT,LT,DT,kT,FT,UT,OT,zT,BT,HT,VT,GT,WT,XT,qT,$T,YT,jT,JT,ZT,KT,QT,eE,tE,nE,iE,rE,sE,oE,aE,lE,uE,cE,fE,dE,hE,pE,mE,gE,vE,yE,bE,_E,xE,SE,ME,wE,TE,EE,AE,RE,CE,PE,IE,NE,LE,DE,kE,FE,UE,OE,zE,Et,nu,ed,BE,vb,HE,pm,Be,Ur,Kf,GE,Ub,yb,jE,JE,Ob,zb,ZE,KE,QE,nd,cA,Bb,Hb,Vb,Gb,Wb,Xb,bb,_b,xb,Sb,Mb,mm,gm,vm,dm,Pa,QA,e2,Eb,r2,Qf,c2,d2,p2,g2,y2,x2,bm,_m,C2,L2,D2,k2,F2,kb,eu,hm,H2,V2,xm,Sm,G2,qb,q2,Fr,Ia,Mm=Rs(()=>{fm();fm();aw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lw=`#ifdef USE_ALPHAHASH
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
#endif`,uw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hw=`#ifdef USE_AOMAP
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
#endif`,pw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mw=`#ifdef USE_BATCHING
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
#endif`,gw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_w=`#ifdef USE_IRIDESCENCE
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
#endif`,xw=`#ifdef USE_BUMPMAP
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
#endif`,Sw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ww=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ew=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Aw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pw=`#define PI 3.141592653589793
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
} // validated`,Iw=`vec3 transformedNormal = objectNormal;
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
#endif`,Nw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ow=`#ifdef USE_ENVMAP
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
#endif`,zw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bw=`#ifdef USE_ENVMAP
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
#endif`,Hw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vw=`#ifdef USE_ENVMAP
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
#endif`,Gw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ww=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$w=`#ifdef USE_GRADIENTMAP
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
}`,Yw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kw=`#ifdef USE_ANISOTROPY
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
#endif`,Qw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iT=`PhysicalMaterial material;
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
#endif`,rT=`uniform sampler2D dfgLUT;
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
}`,sT=`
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
#endif`,oT=`#if defined( RE_IndirectDiffuse )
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
#endif`,aT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,uT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gT=`#if defined( USE_POINTS_UV )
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
#endif`,vT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_T=`#if defined( USE_MORPHCOLORS )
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
#endif`,xT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ST=`#ifdef USE_MORPHTARGETS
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
#endif`,MT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,TT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ET=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,CT=`#ifdef USE_NORMALMAP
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
#endif`,PT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,NT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,DT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,FT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,UT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,OT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,BT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,HT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,VT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,XT=`float getShadowMask() {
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
}`,qT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$T=`#ifdef USE_SKINNING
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
#endif`,YT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jT=`#ifdef USE_SKINNING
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
#endif`,JT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ZT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,KT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,QT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eE=`#ifdef USE_TRANSMISSION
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
#endif`,tE=`#ifdef USE_TRANSMISSION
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
#endif`,nE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aE=`uniform sampler2D t2D;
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
}`,lE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uE=`uniform float backgroundBlurriness;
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
}`,cE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dE=`#include <common>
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
}`,hE=`#if DEPTH_PACKING == 3200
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
}`,pE=`#define DISTANCE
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
}`,mE=`#define DISTANCE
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
}`,gE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yE=`uniform float scale;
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
}`,bE=`uniform vec3 diffuse;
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
}`,_E=`#include <common>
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
}`,xE=`uniform vec3 diffuse;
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
}`,SE=`#define LAMBERT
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
}`,ME=`#define LAMBERT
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
}`,wE=`#define MATCAP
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
}`,TE=`#define MATCAP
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
}`,EE=`#define NORMAL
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
}`,AE=`#define NORMAL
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
}`,RE=`#define PHONG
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
}`,CE=`#define PHONG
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
}`,PE=`#define STANDARD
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
}`,IE=`#define STANDARD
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
}`,NE=`#define TOON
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
}`,LE=`#define TOON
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
}`,DE=`uniform float size;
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
}`,kE=`uniform vec3 diffuse;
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
}`,FE=`#include <common>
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
}`,UE=`uniform vec3 color;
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
}`,OE=`uniform float rotation;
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
}`,zE=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:aw,alphahash_pars_fragment:lw,alphamap_fragment:uw,alphamap_pars_fragment:cw,alphatest_fragment:fw,alphatest_pars_fragment:dw,aomap_fragment:hw,aomap_pars_fragment:pw,batching_pars_vertex:mw,batching_vertex:gw,begin_vertex:vw,beginnormal_vertex:yw,bsdfs:bw,iridescence_fragment:_w,bumpmap_pars_fragment:xw,clipping_planes_fragment:Sw,clipping_planes_pars_fragment:Mw,clipping_planes_pars_vertex:ww,clipping_planes_vertex:Tw,color_fragment:Ew,color_pars_fragment:Aw,color_pars_vertex:Rw,color_vertex:Cw,common:Pw,defaultnormal_vertex:Iw,displacementmap_pars_vertex:Nw,displacementmap_vertex:Lw,emissivemap_fragment:Dw,emissivemap_pars_fragment:kw,colorspace_fragment:Fw,colorspace_pars_fragment:Uw,envmap_fragment:Ow,envmap_common_pars_fragment:zw,envmap_pars_fragment:Bw,envmap_pars_vertex:Hw,envmap_physical_pars_fragment:Kw,envmap_vertex:Vw,fog_vertex:Gw,fog_pars_vertex:Ww,fog_fragment:Xw,fog_pars_fragment:qw,gradientmap_pars_fragment:$w,lightmap_pars_fragment:Yw,lights_lambert_fragment:jw,lights_lambert_pars_fragment:Jw,lights_pars_begin:Zw,lights_toon_fragment:Qw,lights_toon_pars_fragment:eT,lights_phong_fragment:tT,lights_phong_pars_fragment:nT,lights_physical_fragment:iT,lights_physical_pars_fragment:rT,lights_fragment_begin:sT,lights_fragment_maps:oT,lights_fragment_end:aT,lightprobes_pars_fragment:lT,logdepthbuf_fragment:uT,logdepthbuf_pars_fragment:cT,logdepthbuf_pars_vertex:fT,logdepthbuf_vertex:dT,map_fragment:hT,map_pars_fragment:pT,map_particle_fragment:mT,map_particle_pars_fragment:gT,metalnessmap_fragment:vT,metalnessmap_pars_fragment:yT,morphinstance_vertex:bT,morphcolor_vertex:_T,morphnormal_vertex:xT,morphtarget_pars_vertex:ST,morphtarget_vertex:MT,normal_fragment_begin:wT,normal_fragment_maps:TT,normal_pars_fragment:ET,normal_pars_vertex:AT,normal_vertex:RT,normalmap_pars_fragment:CT,clearcoat_normal_fragment_begin:PT,clearcoat_normal_fragment_maps:IT,clearcoat_pars_fragment:NT,iridescence_pars_fragment:LT,opaque_fragment:DT,packing:kT,premultiplied_alpha_fragment:FT,project_vertex:UT,dithering_fragment:OT,dithering_pars_fragment:zT,roughnessmap_fragment:BT,roughnessmap_pars_fragment:HT,shadowmap_pars_fragment:VT,shadowmap_pars_vertex:GT,shadowmap_vertex:WT,shadowmask_pars_fragment:XT,skinbase_vertex:qT,skinning_pars_vertex:$T,skinning_vertex:YT,skinnormal_vertex:jT,specularmap_fragment:JT,specularmap_pars_fragment:ZT,tonemapping_fragment:KT,tonemapping_pars_fragment:QT,transmission_fragment:eE,transmission_pars_fragment:tE,uv_pars_fragment:nE,uv_pars_vertex:iE,uv_vertex:rE,worldpos_vertex:sE,background_vert:oE,background_frag:aE,backgroundCube_vert:lE,backgroundCube_frag:uE,cube_vert:cE,cube_frag:fE,depth_vert:dE,depth_frag:hE,distance_vert:pE,distance_frag:mE,equirect_vert:gE,equirect_frag:vE,linedashed_vert:yE,linedashed_frag:bE,meshbasic_vert:_E,meshbasic_frag:xE,meshlambert_vert:SE,meshlambert_frag:ME,meshmatcap_vert:wE,meshmatcap_frag:TE,meshnormal_vert:EE,meshnormal_frag:AE,meshphong_vert:RE,meshphong_frag:CE,meshphysical_vert:PE,meshphysical_frag:IE,meshtoon_vert:NE,meshtoon_frag:LE,points_vert:DE,points_frag:kE,shadow_vert:FE,shadow_frag:UE,sprite_vert:OE,sprite_frag:zE},nu=class extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new Cl(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Fs(5,5,5),l=new Si({name:"CubemapFromEquirect",uniforms:wo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:fi,blending:bo});l.uniforms.tEquirect.value=t;let c=new Ui(o,l),d=t.minFilter;return t.minFilter===xo&&(t.minFilter=Gn),new Ea(1,10,this).update(e,c),t.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,s=!0,o=!0){let l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,s,o);e.setRenderTarget(l)}},ed=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ea(1,10,null),this._boxMesh=new Ui(new Fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let s;return e.mapping===as||e.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=gb(this._name)),s=this._cubemapMaterial,s.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mb(this._name)),s=this._equirectMaterial),s.uniforms.envMap.value=e,this.render(t,0,s),t}render(e,t,s){let o=this._boxMesh,l=this._cubeCamera;o.material=s,l.renderTarget=e,l.activeMipmapLevel=t;let c=e.width>>t;e.viewport.set(0,0,c,c),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gb(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mb(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};BE=256,vb=256,HE=512,pm=class{constructor(e){this._cubeMapGenerator=new ed(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,s=null){let o=t*9-1,l=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,c=Math.min(Math.max(Ql(6/l),16),BE),d=Math.min(2*c,vb),p=2/d,m=2/c,g=Math.max(Math.sqrt(Math.max(l*l-m*m/3-p*p/6,0)),.25*m);s!==null&&s.width!==c&&(s.dispose(),s=null),s===null&&(s=td(c,!1,!1),s.texture.minFilter=Gn);let b=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=VE());let y=this._blurMaterial.uniforms;return y.envMap.value=b.texture,y.falloff.value=-.5/(g*g),y.level.value=Math.log2(b.width/d),y.sourceSize.value=d,y.radius.value=c>16?Math.ceil(4*g/p):0,this._cubeMapGenerator.render(s,0,this._blurMaterial),s}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,o=e.mapping===as||e.mapping===Vs?t[0].width||t[0].image.width:t.width/8,l=Math.min(Math.max(Ql(o),vb),HE);return this._sourceTarget!==null&&this._sourceTarget.width!==l&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=td(l,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Be={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Ur={basic:{uniforms:ii([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:ii([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:ii([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:ii([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:ii([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:ii([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:ii([Be.points,Be.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:ii([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:ii([Be.common,Be.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:ii([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:ii([Be.sprite,Be.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:ii([Be.common,Be.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:ii([Be.lights,Be.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Ur.physical={uniforms:ii([Ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};Kf={r:0,b:0,g:0},GE=new pn,Ub=new vt;Ub.set(-1,0,0,0,1,0,0,0,1);yb=256,jE=3,JE=20,Ob=256,zb=16,ZE=3,KE=new q,QE=new Ot,nd=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ed(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,s=.1,o=100,l={}){let{size:c=256,position:d=KE}=l,p=this._renderer;this._setSize(c);let m=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);let b=p.autoClear,y=p.autoClearColor,S=p.autoClearDepth,M=p.autoClearStencil,R=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,R===null&&(e.background=p.getClearColor(QE));let x=new Ea(s,o,g);return x.position.copy(d),x.update(p,e),p.autoClear=b,p.autoClearColor=y,p.autoClearDepth=S,p.autoClearStencil=M,e.background=R,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(m,t)),this._applyPMREM(m),m}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yb,Ql(e))}_fromTexture(e,t){e.mapping===as||e.mapping===Vs?this._setSize(e.image.length===0?yb:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let s=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(s),s}_allocateTarget(){let e=this._cubeSize,t=td(e,!1,!1),s=Math.log2(e)-jE;for(let o=0;o<=s;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==t||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=td(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=eA(),this._integrationMaterial=tA());let t=this._cubeSize,s=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;let l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/zb);for(let c=0;c<=s;c++){let d=r.lodToRoughness(c,s);if(c>s-ZE)l.roughness.value=d,this._cubeMapGenerator.render(e,c,this._integrationMaterial);else{let p=d>0?Math.log2(t)+.5*Math.log2(6/(Ob*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=p,this._cubeMapGenerator.render(e,c,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nA());let s=this._blurMaterial,o=s.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._cubeMapGenerator.render(e,0,s),o.envMap.value=e.texture,this._cubeMapGenerator.render(l,0,s)}};cA={[Op]:"LINEAR_TONE_MAPPING",[zp]:"REINHARD_TONE_MAPPING",[Bp]:"CINEON_TONE_MAPPING",[Wl]:"ACES_FILMIC_TONE_MAPPING",[Vp]:"AGX_TONE_MAPPING",[Gp]:"NEUTRAL_TONE_MAPPING",[Hp]:"CUSTOM_TONE_MAPPING"};Bb=new ui,Hb=new os(1,1),Vb=new Il(1),Gb=new Ml,Wb=new qc,Xb=new Cl,bb=[],_b=[],xb=new Float32Array(16),Sb=new Float32Array(9),Mb=new Float32Array(4);mm=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=IA(t.type)}},gm=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ZA(t.type)}},vm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){let o=this.seq;for(let l=0,c=o.length;l!==c;++l){let d=o[l];d.setValue(e,t[d.id],s)}}},dm=/(\w+)(\])?(\[|\.)?/g;Pa=class{constructor(e,t){this.seq=[],this.map={};let s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){let d=e.getActiveUniform(t,c),p=e.getUniformLocation(t,d.name);KA(d,p,this)}let o=[],l=[];for(let c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(c):l.push(c);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,s,o){let l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){let o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,c=t.length;l!==c;++l){let d=t[l],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,o)}}static seqWithValue(e,t){let s=[];for(let o=0,l=e.length;o!==l;++o){let c=e[o];c.id in t&&s.push(c)}return s}};QA=37297,e2=0;Eb=new vt;r2={[Op]:"Linear",[zp]:"Reinhard",[Bp]:"Cineon",[Wl]:"ACESFilmic",[Vp]:"AgX",[Gp]:"Neutral",[Hp]:"Custom"};Qf=new q;c2=/^[ \t]*#include +<([\w\d./]+)>/gm;d2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;p2={[yo]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};g2={[Vs]:"ENVMAP_MODE_REFRACTION"};y2={[Up]:"ENVMAP_BLENDING_MULTIPLY",[$y]:"ENVMAP_BLENDING_MIX",[Yy]:"ENVMAP_BLENDING_ADD"};x2=0,bm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,s){let o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){let t=this.shaderCache,s=t.get(e);return s===void 0&&(s=new _m(e),t.set(e,s)),s}},_m=class{constructor(e){this.id=x2++,this.code=e,this.usedTimes=0}};C2=0;L2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D2=`uniform sampler2D shadow_pass;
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
}`,k2=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],F2=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],kb=new pn,eu=new q,hm=new q;H2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V2=`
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

}`,xm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let s=new Nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,s=new Si({vertexShader:H2,fragmentShader:V2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ui(new Fl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sm=class extends Ir{constructor(e,t){super();let s=this,o=null,l=1,c=null,d="local-floor",p=1,m=null,g=null,b=null,y=null,S=null,M=null,R=typeof XRWebGLBinding<"u",x=new xm,v={},T=t.getContextAttributes(),F=null,I=null,D=[],C=[],_=new Mt,P=null,O=null,L=new li;L.viewport=new fn;let B=new li;B.viewport=new fn;let W=[L,B],H=new hf,Z=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Pe=D[le];return Pe===void 0&&(Pe=new xa,D[le]=Pe),Pe.getTargetRaySpace()},this.getControllerGrip=function(le){let Pe=D[le];return Pe===void 0&&(Pe=new xa,D[le]=Pe),Pe.getGripSpace()},this.getHand=function(le){let Pe=D[le];return Pe===void 0&&(Pe=new xa,D[le]=Pe),Pe.getHandSpace()};function se(le){let Pe=C.indexOf(le.inputSource);if(Pe===-1)return;let Oe=D[Pe];Oe!==void 0&&(Oe.update(le.inputSource,le.frame,m||c),Oe.dispatchEvent({type:le.type,data:le.inputSource}))}function Q(){o.removeEventListener("select",se),o.removeEventListener("selectstart",se),o.removeEventListener("selectend",se),o.removeEventListener("squeeze",se),o.removeEventListener("squeezestart",se),o.removeEventListener("squeezeend",se),o.removeEventListener("end",Q),o.removeEventListener("inputsourceschange",he);for(let le=0;le<D.length;le++){let Pe=C[le];Pe!==null&&(C[le]=null,D[le].disconnect(Pe))}Z=null,K=null,x.reset();for(let le in v)delete v[le];if(e.setRenderTarget(F),S=null,y=null,b=null,o=null,I=null,$e.stop(),s.isPresenting=!1,e.setPixelRatio(P),e.setSize(_.width,_.height,!1),O!==null){let le=O.camera;le.fov=O.fov,le.zoom=O.zoom,le.updateProjectionMatrix(),O=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){l=le,s.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){d=le,s.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||c},this.setReferenceSpace=function(le){m=le},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return b===null&&R&&(b=new XRWebGLBinding(o,t)),b},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(le){if(o=le,o!==null){if(F=e.getRenderTarget(),o.addEventListener("select",se),o.addEventListener("selectstart",se),o.addEventListener("selectend",se),o.addEventListener("squeeze",se),o.addEventListener("squeezestart",se),o.addEventListener("squeezeend",se),o.addEventListener("end",Q),o.addEventListener("inputsourceschange",he),T.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(_),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Ye=null,De=null;T.depth&&(De=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=T.stencil?kr:Pr,Ye=T.stencil?So:cr);let Ke={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:l};b=this.getBinding(),y=b.createProjectionLayer(Ke),o.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),I=new Fi(y.textureWidth,y.textureHeight,{format:zi,type:di,depthTexture:new os(y.textureWidth,y.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}else{let Oe={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(o,t,Oe),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),I=new Fi(S.framebufferWidth,S.framebufferHeight,{format:zi,type:di,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),m=null,c=await o.requestReferenceSpace(d),$e.setContext(o),$e.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function he(le){for(let Pe=0;Pe<le.removed.length;Pe++){let Oe=le.removed[Pe],Ye=C.indexOf(Oe);Ye>=0&&(C[Ye]=null,D[Ye].disconnect(Oe))}for(let Pe=0;Pe<le.added.length;Pe++){let Oe=le.added[Pe],Ye=C.indexOf(Oe);if(Ye===-1){for(let Ke=0;Ke<D.length;Ke++)if(Ke>=C.length){C.push(Oe),Ye=Ke;break}else if(C[Ke]===null){C[Ke]=Oe,Ye=Ke;break}if(Ye===-1)break}let De=D[Ye];De&&De.connect(Oe)}}function re(le,Pe){Pe===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Pe.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(o===null)return;let Pe=le.near,Oe=le.far;x.texture!==null&&(x.depthNear>0&&(Pe=x.depthNear),x.depthFar>0&&(Oe=x.depthFar)),H.near=B.near=L.near=Pe,H.far=B.far=L.far=Oe,(Z!==H.near||K!==H.far)&&(o.updateRenderState({depthNear:H.near,depthFar:H.far}),Z=H.near,K=H.far),H.layers.mask=le.layers.mask|6,L.layers.mask=H.layers.mask&-5,B.layers.mask=H.layers.mask&-3;let Ye=le.parent,De=H.cameras;re(H,Ye);for(let Ke=0;Ke<De.length;Ke++)re(De[Ke],Ye);H.projectionMatrix.copy(L.projectionMatrix),H.projectionMatrixInverse.copy(L.projectionMatrixInverse),O===null&&le.isPerspectiveCamera&&(O={camera:le,fov:le.fov,zoom:le.zoom}),me(le,H,Ye)};function me(le,Pe,Oe){Oe===null?le.matrix.copy(Pe.matrixWorld):(le.matrix.copy(Oe.matrixWorld),le.matrix.invert(),le.matrix.multiply(Pe.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Pe.projectionMatrix),le.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=ba*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(y===null&&S===null))return p},this.setFoveation=function(le){p=le,y!==null&&(y.fixedFoveation=le),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=le)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(H)},this.getCameraTexture=function(le){return v[le]};let Ne=null;function Le(le,Pe){if(g=Pe.getViewerPose(m||c),M=Pe,g!==null){let Oe=g.views;S!==null&&(e.setRenderTargetFramebuffer(I,S.framebuffer),e.setRenderTarget(I));let Ye=!1;Oe.length!==H.cameras.length&&(H.cameras.length=0,Ye=!0);for(let _e=0;_e<Oe.length;_e++){let Xe=Oe[_e],qe=null;if(S!==null)qe=S.getViewport(Xe);else{let Qe=b.getViewSubImage(y,Xe);qe=Qe.viewport,_e===0&&(e.setRenderTargetTextures(I,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(I))}let Ve=W[_e];Ve===void 0&&(Ve=new li,Ve.layers.enable(_e),Ve.viewport=new fn,W[_e]=Ve),Ve.matrix.fromArray(Xe.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Xe.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(qe.x,qe.y,qe.width,qe.height),_e===0&&(H.matrix.copy(Ve.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ye===!0&&H.cameras.push(Ve)}let De=o.enabledFeatures;if(De&&De.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&R){b=s.getBinding();let _e=b.getDepthInformation(Oe[0]);_e&&_e.isValid&&_e.texture&&x.init(_e,o.renderState)}if(De&&De.includes("camera-access")&&R){e.state.unbindTexture(),b=s.getBinding();for(let _e=0;_e<Oe.length;_e++){let Xe=Oe[_e].camera;if(Xe){let qe=v[Xe];qe||(qe=new Nl,v[Xe]=qe);let Ve=b.getCameraImage(Xe);qe.sourceTexture=Ve}}}}for(let Oe=0;Oe<D.length;Oe++){let Ye=C[Oe],De=D[Oe];Ye!==null&&De!==void 0&&De.update(Ye,Pe,m||c)}Ne&&Ne(le,Pe),Pe.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Pe}),M=null}let $e=new Fb;$e.setAnimationLoop(Le),this.setAnimationLoop=function(le){Ne=le},this.dispose=function(){}}},G2=new pn,qb=new vt;qb.set(-1,0,0,0,1,0,0,0,1);q2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fr=null;Ia=class{constructor(e={}){let{canvas:t=sb(),context:s=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:b=!1,reversedDepthBuffer:y=!1,outputBufferType:S=di}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=c;let R=S,x=new Set([_f,bf,yf]),v=new Set([di,cr,Ra,So,gf,vf]),T=new Uint32Array(4),F=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,C=null,_=[],P=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,B=!1,W=null,H=null,Z=null,K=null;this._outputColorSpace=Dn;let se=0,Q=0,he=null,re=-1,me=null,Ne=new fn,Le=new fn,$e=null,le=new Ot(0),Pe=0,Oe=t.width,Ye=t.height,De=1,Ke=null,_t=null,_e=new fn(0,0,Oe,Ye),Xe=new fn(0,0,Oe,Ye),qe=!1,Ve=new vo,Qe=new jc,et=!1,gt=!1,at=new pn,dt=new q,tt=new fn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function qt(){return he===null?De:1}let z=s;function Jt(A,V){return t.getContext(A,V)}let wt,lt,pe,$t,nt,rt,N,w,j,ve,fe,Ee,G,X,Y,ce,Se,k,te,ue,be,ge,Me;try{let A={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:b};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",xe,!1),z===null){let V="webgl2";if(z=Jt(V,A),z===null)throw Jt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(A){throw t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ht("WebGLRenderer: "+A.message),A}function Je(){wt=new rA(z),wt.init(),be=new B2(z,wt),lt=new $E(z,wt,e,be),pe=new O2(z,wt),lt.reversedDepthBuffer&&y&&pe.buffers.depth.setReversed(!0),H=z.createFramebuffer(),Z=z.createFramebuffer(),K=z.createFramebuffer(),$t=new aA(z),nt=new w2,rt=new z2(z,wt,pe,nt,lt,be,$t),N=new iA(L),w=new ow(z),ge=new XE(z,w),j=new sA(z,w,$t,ge),ve=new uA(z,j,w,ge,$t),k=new lA(z,lt,rt),Y=new YE(nt),fe=new M2(L,N,wt,lt,ge,Y),Ee=new W2(L,nt),G=new E2,X=new N2(wt),Se=new WE(L,N,pe,ve,M,p),ce=new U2(L,ve,lt),Me=new X2(z,$t,lt,pe),te=new qE(z,wt,$t),ue=new oA(z,wt,$t),$t.programs=fe.programs,L.capabilities=lt,L.extensions=wt,L.properties=nt,L.renderLists=G,L.shadowMap=ce,L.state=pe,L.info=$t}R!==di&&(O=new fA(R,t.width,t.height,d,o,l));let de=new Sm(L,z);this.xr=de,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=wt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=wt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(A){A===void 0||A===De||(De=A,this.setSize(Oe,Ye,!1))},this.getSize=function(A){return A.set(Oe,Ye)},this.setSize=function(A,V,ne=!0){if(de.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=A,Ye=V,t.width=Math.floor(A*De),t.height=Math.floor(V*De),ne===!0&&(t.style.width=A+"px",t.style.height=V+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(Oe*De,Ye*De).floor()},this.setDrawingBufferSize=function(A,V,ne){Oe=A,Ye=V,De=ne,t.width=Math.floor(A*ne),t.height=Math.floor(V*ne),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(R===di){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Ne)},this.getViewport=function(A){return A.copy(_e)},this.setViewport=function(A,V,ne,J){A.isVector4?_e.set(A.x,A.y,A.z,A.w):_e.set(A,V,ne,J),pe.viewport(Ne.copy(_e).multiplyScalar(qt()).round())},this.getScissor=function(A){return A.copy(Xe)},this.setScissor=function(A,V,ne,J){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,V,ne,J),pe.scissor(Le.copy(Xe).multiplyScalar(qt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(A){pe.setScissorTest(qe=A)},this.setOpaqueSort=function(A){Ke=A},this.setTransparentSort=function(A){_t=A},this.getClearColor=function(A){return A.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,ne=!0){let J=0;if(A){let ee=!1;if(he!==null){let we=he.texture.format;ee=x.has(we)}if(ee){let we=he.texture.type,Fe=v.has(we),Ce=Se.getClearColor(),Ue=Se.getClearAlpha(),Ze=Ce.r,He=Ce.g,je=Ce.b;Fe?(T[0]=Ze,T[1]=He,T[2]=je,T[3]=Ue,z.clearBufferuiv(z.COLOR,0,T)):(F[0]=Ze,F[1]=He,F[2]=je,F[3]=Ue,z.clearBufferiv(z.COLOR,0,F))}else J|=z.COLOR_BUFFER_BIT}V&&(J|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),W=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),O!==null&&O.dispose(),Se.dispose(),G.dispose(),X.dispose(),rt.dispose(),nt.dispose(),N.dispose(),ve.dispose(),j.dispose(),ge.dispose(),Me.dispose(),fe.dispose(),de.dispose(),de.removeEventListener("sessionstart",Ht),de.removeEventListener("sessionend",pt),zt.stop()};function Re(A){A.preventDefault(),rm("WebGLRenderer: Context Lost."),B=!0}function ze(){rm("WebGLRenderer: Context Restored."),B=!1;let A=$t.autoReset,V=ce.enabled,ne=ce.autoUpdate,J=ce.needsUpdate,ee=ce.type;Je(),$t.autoReset=A,ce.enabled=V,ce.autoUpdate=ne,ce.needsUpdate=J,ce.type=ee}function xe(A){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function it(A){let V=A.target;V.removeEventListener("dispose",it),st(V)}function st(A){Tt(A),nt.remove(A)}function Tt(A){let V=nt.get(A).programs;V!==void 0&&(V.forEach(function(ne){fe.releaseProgram(ne)}),(A.isShaderMaterial||A.isNodeMaterial)&&fe.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,ne,J,ee,we){V===null&&(V=Rt);let Fe=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ce=Vr(A,V,ne,J,ee);pe.setMaterial(J,Fe);let Ue=ne.index,Ze=1;if(J.wireframe===!0){if(Ue=j.getWireframeAttribute(ne),Ue===void 0)return;Ze=2}let He=ne.drawRange,je=ne.attributes.position,Ie=He.start*Ze,bt=(He.start+He.count)*Ze;we!==null&&(Ie=Math.max(Ie,we.start*Ze),bt=Math.min(bt,(we.start+we.count)*Ze)),Ue!==null?(Ie=Math.max(Ie,0),bt=Math.min(bt,Ue.count)):je!=null&&(Ie=Math.max(Ie,0),bt=Math.min(bt,je.count));let Zt=bt-Ie;if(Zt<0||Zt===1/0)return;ge.setup(ee,J,Ce,ne,Ue);let Ct,Bt=te;if(Ue!==null&&(Ct=w.get(Ue),Bt=ue,Bt.setIndex(Ct)),ee.isMesh)J.wireframe===!0?(pe.setLineWidth(J.wireframeLinewidth*qt()),Bt.setMode(z.LINES)):Bt.setMode(z.TRIANGLES);else if(ee.isLine){let sn=J.linewidth;sn===void 0&&(sn=1),pe.setLineWidth(sn*qt()),ee.isLineSegments?Bt.setMode(z.LINES):ee.isLineLoop?Bt.setMode(z.LINE_LOOP):Bt.setMode(z.LINE_STRIP)}else ee.isPoints?Bt.setMode(z.POINTS):ee.isSprite&&Bt.setMode(z.TRIANGLES);if(ee.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let sn=ee._multiDrawStarts,Ge=ee._multiDrawCounts,Gt=ee._multiDrawCount,ot=Ue?w.get(Ue).bytesPerElement:1,gi=nt.get(J).currentProgram.getUniforms();for(let wn=0;wn<Gt;wn++)gi.setValue(z,"_gl_DrawID",wn),Bt.render(sn[wn]/ot,Ge[wn])}else if(ee.isInstancedMesh)Bt.renderInstances(Ie,Zt,ee.count);else if(ne.isInstancedBufferGeometry){let sn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ge=Math.min(ne.instanceCount,sn);Bt.renderInstances(Ie,Zt,Ge)}else Bt.render(Ie,Zt)};function en(A,V,ne,J){W!==null&&A.isNodeMaterial&&W.setObject(J,A),et===!0&&Y.setState(A,ne,!1),A.transparent===!0&&A.side===Dr&&A.forceSinglePass===!1?(A.side=fi,A.needsUpdate=!0,On(A,V,J),A.side=Lr,A.needsUpdate=!0,On(A,V,J),A.side=Dr):On(A,V,J)}this.compile=function(A,V,ne=null){ne===null&&(ne=A),W!==null&&W.renderStart(A,V,ne),C=X.get(ne),C.init(V),P.push(C),ne.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(C.pushLight(ee),ee.castShadow&&C.pushShadow(ee))}),A!==ne&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(C.pushLight(ee),ee.castShadow&&C.pushShadow(ee))}),C.setupLights(),W!==null&&W.updateLights(C.state.lightsArray),gt=this.localClippingEnabled,et=Y.init(this.clippingPlanes,gt),et===!0&&Y.setGlobalState(this.clippingPlanes,V),W!==null&&ce.render(C.state.shadowsArray,ne,V);let J=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let we=ee.material;if(we)if(Array.isArray(we))for(let Fe=0;Fe<we.length;Fe++){let Ce=we[Fe];en(Ce,ne,V,ee),J.add(Ce)}else en(we,ne,V,ee),J.add(we)}),C=P.pop(),W!==null&&W.renderEnd(),J},this.compileAsync=function(A,V,ne=null){let J=this.compile(A,V,ne);return new Promise(ee=>{function we(){if(J.forEach(function(Fe){let Ue=nt.get(Fe).currentProgram;(Ue===void 0||Ue.isReady())&&J.delete(Fe)}),J.size===0){ee(A);return}setTimeout(we,10)}wt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let xt=null;function pi(A){xt&&xt(A)}function Ht(){zt.stop()}function pt(){zt.start()}let zt=new Fb;zt.setAnimationLoop(pi),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(A){xt=A,de.setAnimationLoop(A),A===null?zt.stop():zt.start()},de.addEventListener("sessionstart",Ht),de.addEventListener("sessionend",pt),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;W!==null&&W.renderStart(A,V);let ne=de.enabled===!0&&de.isPresenting===!0,J=O!==null&&(he===null||ne)&&O.begin(L,he);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(V),V=de.getCamera()),A.isScene===!0&&A.onBeforeRender(L,A,V,he),C=X.get(A,P.length),C.init(V),C.state.textureUnits=rt.getTextureUnits(),P.push(C),at.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Qe.setFromArrayCamera(V):Ve.setFromProjectionMatrix(at,Yi,V.reversedDepth),gt=this.localClippingEnabled,et=Y.init(this.clippingPlanes,gt),D=G.get(A,_.length),D.init(),_.push(D),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Fe=L.xr.getDepthSensingMesh();Fe!==null&&dn(Fe,V,-1/0,L.sortObjects)}dn(A,V,0,L.sortObjects),D.finish(),W!==null&&W.updateLights(C.state.lightsArray),L.sortObjects===!0&&D.sort(Ke,_t),Xt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Xt&&Se.addToRenderList(D,A),this.info.autoReset===!0&&this.info.reset(),et===!0&&Y.beginShadows();let ee=C.state.shadowsArray;if(ce.render(ee,A,V),et===!0&&Y.endShadows(),(J&&O.hasRenderPass())===!1){let Fe=D.opaque,Ce=D.transmissive;if(C.setupLights(),V.isArrayCamera){let Ue=V.cameras;if(Ce.length>0)for(let Ze=0,He=Ue.length;Ze<He;Ze++){let je=Ue[Ze];Kn(Fe,Ce,A,je)}Xt&&Se.render(A);for(let Ze=0,He=Ue.length;Ze<He;Ze++){let je=Ue[Ze];vn(D,A,je,je.viewport)}}else Ce.length>0&&Kn(Fe,Ce,A,V),Xt&&Se.render(A),vn(D,A,V)}he!==null&&Q===0&&(rt.updateMultisampleRenderTarget(he),rt.updateRenderTargetMipmap(he)),J&&O.end(L),A.isScene===!0&&A.onAfterRender(L,A,V),ge.resetDefaultState(),re=-1,me=null,P.pop(),P.length>0?(C=P[P.length-1],rt.setTextureUnits(C.state.textureUnits),et===!0&&Y.setGlobalState(L.clippingPlanes,C.state.camera)):C=null,_.pop(),_.length>0?D=_[_.length-1]:D=null,W!==null&&W.renderEnd()};function dn(A,V,ne,J){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)C.pushLight(A),A.castShadow&&C.pushShadow(A);else if(A.isSprite){let Fe=V.isArrayCamera?Qe:Ve;if(!A.frustumCulled||A.intersectsFrustum(Fe)){J&&tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(at);let Ce=ve.update(A),Ue=A.material;Ue.visible&&D.push(A,Ce,Ue,ne,tt.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let Fe=V.isArrayCamera?Qe:Ve;if(!A.frustumCulled||A.intersectsFrustum(Fe)){let Ce=ve.update(A),Ue=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),tt.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),tt.copy(Ce.boundingSphere.center)),tt.applyMatrix4(A.matrixWorld).applyMatrix4(at)),Array.isArray(Ue)){let Ze=Ce.groups;for(let He=0,je=Ze.length;He<je;He++){let Ie=Ze[He],bt=Ue[Ie.materialIndex];bt&&bt.visible&&D.push(A,Ce,bt,ne,tt.z,Ie,V)}}else Ue.visible&&D.push(A,Ce,Ue,ne,tt.z,null,V)}}}let we=A.children;for(let Fe=0,Ce=we.length;Fe<Ce;Fe++)dn(we[Fe],V,ne,J)}function vn(A,V,ne,J){let{opaque:ee,transmissive:we,transparent:Fe}=A;C.setupLightsView(ne),et===!0&&Y.setGlobalState(L.clippingPlanes,ne),J&&pe.viewport(Ne.copy(J)),ee.length>0&&mi(ee,V,ne),we.length>0&&mi(we,V,ne),Fe.length>0&&mi(Fe,V,ne),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Kn(A,V,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[J.id]===void 0){let Ie=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[J.id]=new Fi(1,1,{generateMipmaps:!0,type:Ie?fr:di,minFilter:xo,samples:Math.max(4,lt.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let we=C.state.transmissionRenderTarget[J.id],Fe=J.viewport||Ne;we.setSize(Fe.z*L.transmissionResolutionScale,Fe.w*L.transmissionResolutionScale);let Ce=L.getRenderTarget(),Ue=L.getActiveCubeFace(),Ze=L.getActiveMipmapLevel();L.setRenderTarget(we),L.getClearColor(le),Pe=L.getClearAlpha(),Pe<1&&L.setClearColor(16777215,.5),L.clear(),Xt&&Se.render(ne);let He=L.toneMapping;L.toneMapping=ji;let je=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),C.setupLightsView(J),et===!0&&Y.setGlobalState(L.clippingPlanes,J),mi(A,ne,J),rt.updateMultisampleRenderTarget(we),rt.updateRenderTargetMipmap(we),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let bt=0,Zt=V.length;bt<Zt;bt++){let Ct=V[bt],{object:Bt,geometry:sn,material:Ge,group:Gt}=Ct;if(Ge.side===Dr&&Bt.layers.test(J.layers)){let ot=Ge.side;Ge.side=fi,Ge.needsUpdate=!0,Ki(Bt,ne,J,sn,Ge,Gt),Ge.side=ot,Ge.needsUpdate=!0,Ie=!0}}Ie===!0&&(rt.updateMultisampleRenderTarget(we),rt.updateRenderTargetMipmap(we))}L.setRenderTarget(Ce,Ue,Ze),L.setClearColor(le,Pe),je!==void 0&&(J.viewport=je),L.toneMapping=He}function mi(A,V,ne){let J=V.isScene===!0?V.overrideMaterial:null;for(let ee=0,we=A.length;ee<we;ee++){let Fe=A[ee],{object:Ce,geometry:Ue,group:Ze}=Fe,He=Fe.material;He.allowOverride===!0&&J!==null&&(He=J),Ce.layers.test(ne.layers)&&Ki(Ce,V,ne,Ue,He,Ze)}}function Ki(A,V,ne,J,ee,we){W!==null&&ee.isNodeMaterial&&W.setObject(A,ee),A.onBeforeRender(L,V,ne,J,ee,we),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(L,V,ne,J,A,we),ee.transparent===!0&&ee.side===Dr&&ee.forceSinglePass===!1?(ee.side=fi,ee.needsUpdate=!0,L.renderBufferDirect(ne,V,J,ee,A,we),ee.side=Lr,ee.needsUpdate=!0,L.renderBufferDirect(ne,V,J,ee,A,we),ee.side=Dr):L.renderBufferDirect(ne,V,J,ee,A,we),A.onAfterRender(L,V,ne,J,ee,we)}function si(A){let V=0;for(let ne of A)ne.texture!==null&&V++;return V}function On(A,V,ne){V.isScene!==!0&&(V=Rt);let J=nt.get(A),ee=C.state.lights,we=C.state.shadowsArray,Fe=ee.state.version,Ce=fe.getParameters(A,ee.state,we,V,ne,C.state.lightProbeGridArray),Ue=fe.getProgramCacheKey(Ce),Ze=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,J.fog=V.fog;let He=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=N.get(A.envMap||J.environment,He),J.envMapRotation=J.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",it),Ze=new Map,J.programs=Ze,J.programVariants=new Map);let je=Ze.get(Ue);if(je!==void 0){if(J.currentProgram===je&&J.lightsStateVersion===Fe)return dr(A,Ce),je}else Ce.uniforms=fe.getUniforms(A),W!==null&&A.isNodeMaterial&&W.build(A,ne,Ce),A.onBeforeCompile(Ce,L),je=fe.acquireProgram(Ce,Ue),Ze.set(Ue,je),J.uniforms=Ce.uniforms;let Ie=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=Y.uniform),dr(A,Ce),J.needsLights=Gr(A),J.lightsStateVersion=Fe,J.needsLights&&(Ie.ambientLightColor.value=ee.state.ambient,Ie.sunLights.value=ee.state.sun,Ie.sunLightShadows.value=ee.state.sunShadow,Ie.directionalLights.value=ee.state.directional,Ie.directionalLightShadows.value=ee.state.directionalShadow,Ie.spotLights.value=ee.state.spot,Ie.spotLightShadows.value=ee.state.spotShadow,Ie.rectAreaLights.value=ee.state.rectArea,Ie.ltc_1.value=ee.state.rectAreaLTC1,Ie.ltc_2.value=ee.state.rectAreaLTC2,Ie.pointLights.value=ee.state.point,Ie.pointLightShadows.value=ee.state.pointShadow,Ie.hemisphereLights.value=ee.state.hemi,Ie.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ie.sunShadowCascade.value=ee.state.sunShadowCascade,Ie.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ie.spotLightMatrix.value=ee.state.spotLightMatrix,Ie.spotLightMap.value=ee.state.spotLightMap,Ie.pointShadowMatrix.value=ee.state.pointShadowMatrix),J.numLightProbeGrids=si(C.state.lightProbeGridArray),J.currentProgram=je,J.uniformsList=null,je}function Hr(A,V,ne,J,ee){let we=nt.get(A),Fe=we.currentProgram.id+","+J+","+ee,Ce=we.programVariants.get(Fe);return Ce===void 0?(Ce=On(A,V,ne),we.programVariants.set(Fe,Ce)):(we.currentProgram=Ce,we.uniformsList=null,we.outputColorSpace=J,we.toneMapping=ee),Ce}function fs(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Pa.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function dr(A,V){let ne=nt.get(A);ne.outputColorSpace=V.outputColorSpace,ne.batching=V.batching,ne.batchingColor=V.batchingColor,ne.instancing=V.instancing,ne.instancingColor=V.instancingColor,ne.instancingMorph=V.instancingMorph,ne.skinning=V.skinning,ne.morphTargets=V.morphTargets,ne.morphNormals=V.morphNormals,ne.morphColors=V.morphColors,ne.morphTargetsCount=V.morphTargetsCount,ne.numClippingPlanes=V.numClippingPlanes,ne.numIntersection=V.numClipIntersection,ne.vertexAlphas=V.vertexAlphas,ne.vertexTangents=V.vertexTangents,ne.toneMapping=V.toneMapping}function Vr(A,V,ne,J,ee){V.isScene!==!0&&(V=Rt),rt.resetTextureUnits();let we=V.fog,Fe=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?V.environment:null,Ce=he===null?L.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Nt.workingColorSpace,Ue=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ze=N.get(J.envMap||Fe,Ue),He=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,je=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ie=!!ne.morphAttributes.position,bt=!!ne.morphAttributes.normal,Zt=!!ne.morphAttributes.color,Ct=ji;J.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ct=L.toneMapping);let Bt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,sn=Bt!==void 0?Bt.length:0,Ge=nt.get(J),Gt=C.state.lights;if(et===!0&&(gt===!0||A!==me)){let nn=A===me&&J.id===re;Y.setState(J,A,nn)}let ot=!1,gi=!1;J.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Gt.state.version||ee.isBatchedMesh&&Ge.batching===!1||!ee.isBatchedMesh&&Ge.batching===!0||ee.isBatchedMesh&&Ge.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ge.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ge.instancing===!1||!ee.isInstancedMesh&&Ge.instancing===!0||ee.isSkinnedMesh&&Ge.skinning===!1||!ee.isSkinnedMesh&&Ge.skinning===!0||ee.isInstancedMesh&&Ge.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ge.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ge.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ge.instancingMorph===!1&&ee.morphTexture!==null||Ge.envMap!==Ze||J.fog===!0&&Ge.fog!==we||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Y.numPlanes||Ge.numIntersection!==Y.numIntersection)||Ge.vertexAlphas!==He||Ge.vertexTangents!==je||Ge.morphTargets!==Ie||Ge.morphNormals!==bt||Ge.morphColors!==Zt||Ge.morphTargetsCount!==sn||Ge.numLightProbeGrids!==si(C.state.lightProbeGridArray)?ot=!0:(Ge.outputColorSpace!==Ce||Ge.toneMapping!==Ct)&&(gi=!0):(ot=!0,Ge.__version=J.version);let wn=Ge.currentProgram;(ot===!0||gi===!0)&&(wn=gi===!0?Hr(J,V,ee,Ce,Ct):On(J,V,ee),W&&J.isNodeMaterial&&W.onUpdateProgram(J,wn,Ge));let Wr=!1,Bi=!1,Wn=!1,Pt=wn.getUniforms(),Tn=Ge.uniforms;if(pe.useProgram(wn.program)&&(Wr=!0,Bi=!0,Wn=!0),J.id!==re&&(re=J.id,Bi=!0),Wr||me!==A){pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Pt.setValue(z,"projectionMatrix",A.projectionMatrix),Pt.setValue(z,"viewMatrix",A.matrixWorldInverse);let En=Pt.map.cameraPosition;En!==void 0&&En.setValue(z,dt.setFromMatrixPosition(A.matrixWorld)),lt.logarithmicDepthBuffer&&Pt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Pt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),me!==A&&(me=A,Bi=!0,Wn=!0)}if(Ge.needsLights&&(Gt.state.sunShadowMap.length>0&&Pt.setValue(z,"sunShadowMap",Gt.state.sunShadowMap,rt),Gt.state.directionalShadowMap.length>0&&Pt.setValue(z,"directionalShadowMap",Gt.state.directionalShadowMap,rt),Gt.state.spotShadowMap.length>0&&Pt.setValue(z,"spotShadowMap",Gt.state.spotShadowMap,rt),Gt.state.pointShadowMap.length>0&&Pt.setValue(z,"pointShadowMap",Gt.state.pointShadowMap,rt)),ee.isSkinnedMesh){Pt.setOptional(z,ee,"bindMatrix"),Pt.setOptional(z,ee,"bindMatrixInverse");let nn=ee.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Pt.setValue(z,"boneTexture",nn.boneTexture,rt))}ee.isBatchedMesh&&(Pt.setOptional(z,ee,"batchingTexture"),Pt.setValue(z,"batchingTexture",ee._matricesTexture,rt),Pt.setOptional(z,ee,"batchingIdTexture"),Pt.setValue(z,"batchingIdTexture",ee._indirectTexture,rt),Pt.setOptional(z,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Pt.setValue(z,"batchingColorTexture",ee._colorsTexture,rt));let oi=ne.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&k.update(ee,ne,wn),(Bi||Ge.receiveShadow!==ee.receiveShadow)&&(Ge.receiveShadow=ee.receiveShadow,Pt.setValue(z,"receiveShadow",ee.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&V.environment!==null&&(Tn.envMapIntensity.value=V.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=$2()),Bi){if(Pt.setValue(z,"toneMappingExposure",L.toneMappingExposure),Ge.needsLights&&Ao(Tn,Wn),we&&J.fog===!0&&Ee.refreshFogUniforms(Tn,we),Ee.refreshMaterialUniforms(Tn,J,De,Ye,C.state.transmissionRenderTarget[A.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let nn=I,En=0;for(let Mi of C.state.lightProbeGridArray)Mi.texture!==null&&(nn.textures[En]=Mi.texture,nn.min[En]=Mi.boundingBox.min,nn.max[En]=Mi.boundingBox.max,nn.resolution[En]=Mi.resolution,nn.intensity[En]=Mi.intensity,En++);for(let Mi in nn)nn[Mi].length=En;Tn.probesSH.value=nn.textures,Tn.probesMin.value=nn.min,Tn.probesMax.value=nn.max,Tn.probesResolution.value=nn.resolution,Tn.probesIntensity.value=nn.intensity}Pa.upload(z,fs(Ge),Tn,rt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Pa.upload(z,fs(Ge),Tn,rt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Pt.setValue(z,"center",ee.center),Pt.setValue(z,"modelViewMatrix",ee.modelViewMatrix),Pt.setValue(z,"normalMatrix",ee.normalMatrix),Pt.setValue(z,"modelMatrix",ee.matrixWorld),J.uniformsGroups!==void 0){let nn=J.uniformsGroups;for(let En=0,Mi=nn.length;En<Mi;En++){let Ha=nn[En];Me.update(Ha,wn),Me.bind(Ha,wn)}}return wn}function Ao(A,V){A.ambientLightColor.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Gr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(A,V,ne){let J=nt.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),nt.get(A.texture).__webglTexture=V,nt.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let ne=nt.get(A);ne.__webglFramebuffer=V,ne.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,ne=0){he=A,se=V,Q=ne;let J=null,ee=!1,we=!1;if(A){let Ce=nt.get(A);if(Ce.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(z.FRAMEBUFFER,Ce.__webglFramebuffer),Ne.copy(A.viewport),Le.copy(A.scissor),$e=A.scissorTest,pe.viewport(Ne),pe.scissor(Le),pe.setScissorTest($e),re=-1;return}else if(Ce.__webglFramebuffer===void 0)rt.setupRenderTarget(A);else if(Ce.__hasExternalTextures)rt.rebindTextures(A,nt.get(A.texture).__webglTexture,nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(Ce.__boundDepthTexture!==He){if(He!==null&&nt.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(we=!0);let Ze=nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ze[V])?J=Ze[V][ne]:J=Ze[V],ee=!0):A.samples>0&&rt.useMultisampledRTT(A)===!1?J=nt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ze)?J=Ze[ne]:J=Ze,Ne.copy(A.viewport),Le.copy(A.scissor),$e=A.scissorTest}else Ne.copy(_e).multiplyScalar(De).round(),Le.copy(Xe).multiplyScalar(De).round(),$e=qe;if(ne!==0&&(J=H),pe.bindFramebuffer(z.FRAMEBUFFER,J)&&pe.drawBuffers(A,J),pe.viewport(Ne),pe.scissor(Le),pe.setScissorTest($e),ee){let Ce=nt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ce.__webglTexture,ne)}else if(we){let Ce=V;for(let Ue=0;Ue<A.textures.length;Ue++){let Ze=nt.get(A.textures[Ue]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ue,Ze.__webglTexture,ne,Ce)}}else if(A!==null&&ne!==0){let Ce=nt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ce.__webglTexture,ne)}re=-1};function ds(A){let V=nt.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=lt.textureFormatReadable(A.format),V.__typeReadable=lt.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,ne,J,ee,we,Fe,Ce=0){if(!(A&&A.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ue=Ue[Fe]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Ze=pe.getBoundFramebuffer(z.READ_FRAMEBUFFER);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ue);try{let He=A.textures[Ce],je=He.format,Ie=He.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ce);let bt=ds(He);if(bt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-J&&ne>=0&&ne<=A.height-ee&&z.readPixels(V,ne,J,ee,be.convert(je),be.convert(Ie),we)}finally{pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(A,V,ne,J,ee,we,Fe,Ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ue=Ue[Fe]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(V>=0&&V<=A.width-J&&ne>=0&&ne<=A.height-ee){let Ze=pe.getBoundFramebuffer(z.READ_FRAMEBUFFER);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ue);let He=A.textures[Ce],je=He.format,Ie=He.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ce);let bt=ds(He);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Zt),z.bufferData(z.PIXEL_PACK_BUFFER,we.byteLength,z.STREAM_READ),z.readPixels(V,ne,J,ee,be.convert(je),be.convert(Ie),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ze);let Ct=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ab(z,Ct,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Zt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,we),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Zt),z.deleteSync(Ct),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,ne=0){let J=Math.pow(2,-ne),ee=Math.floor(A.image.width*J),we=Math.floor(A.image.height*J),Fe=V!==null?V.x:0,Ce=V!==null?V.y:0;rt.setTexture2D(A,0),pe.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ne,0,0,Fe,Ce,ee,we),pe.unbindTexture()},this.copyTextureToTexture=function(A,V,ne=null,J=null,ee=0,we=0){let Fe,Ce,Ue,Ze,He,je,Ie,bt,Zt,Ct=A.isCompressedTexture?A.mipmaps[we]:A.image;if(ne!==null)Fe=ne.max.x-ne.min.x,Ce=ne.max.y-ne.min.y,Ue=ne.isBox3?ne.max.z-ne.min.z:1,Ze=ne.min.x,He=ne.min.y,je=ne.isBox3?ne.min.z:0;else{let Pt=Math.pow(2,-ee);Fe=Math.floor(A.width*Pt),Ce=Math.floor(A.height*Pt),A.isDataArrayTexture?Ue=Ct.depth:A.isData3DTexture?Ue=Math.floor(Ct.depth*Pt):Ue=1,Ze=0,He=0,je=0}J!==null?(Ie=J.x,bt=J.y,Zt=J.z):(Ie=0,bt=0,Zt=0);let Bt=be.convert(V.format),sn=be.convert(V.type),Ge;V.isData3DTexture?(rt.setTexture3D(V,0),Ge=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(rt.setTexture2DArray(V,0),Ge=z.TEXTURE_2D_ARRAY):(rt.setTexture2D(V,0),Ge=z.TEXTURE_2D),pe.activeTexture(z.TEXTURE0),pe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),pe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),pe.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let Gt=pe.getParameter(z.UNPACK_ROW_LENGTH),ot=pe.getParameter(z.UNPACK_IMAGE_HEIGHT),gi=pe.getParameter(z.UNPACK_SKIP_PIXELS),wn=pe.getParameter(z.UNPACK_SKIP_ROWS),Wr=pe.getParameter(z.UNPACK_SKIP_IMAGES);pe.pixelStorei(z.UNPACK_ROW_LENGTH,Ct.width),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct.height),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ze),pe.pixelStorei(z.UNPACK_SKIP_ROWS,He),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,je);let Bi=A.isDataArrayTexture||A.isData3DTexture,Wn=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Pt=nt.get(A),Tn=nt.get(V),oi=nt.get(Pt.__renderTarget),nn=nt.get(Tn.__renderTarget);pe.bindFramebuffer(z.READ_FRAMEBUFFER,oi.__webglFramebuffer),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let En=0;En<Ue;En++)Bi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nt.get(A).__webglTexture,ee,je+En),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nt.get(V).__webglTexture,we,Zt+En)),z.blitFramebuffer(Ze,He,Ze+Fe,He+Ce,Ie,bt,Ie+Fe,bt+Ce,z.DEPTH_BUFFER_BIT,z.NEAREST);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||nt.has(A)){let Pt=nt.get(A),Tn=nt.get(V);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Z),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,K);for(let oi=0;oi<Ue;oi++)Bi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pt.__webglTexture,ee,je+oi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pt.__webglTexture,ee),Wn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tn.__webglTexture,we,Zt+oi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tn.__webglTexture,we),ee!==0?z.blitFramebuffer(Ze,He,Ze+Fe,He+Ce,Ie,bt,Ie+Fe,bt+Ce,z.COLOR_BUFFER_BIT,z.NEAREST):Wn?z.copyTexSubImage3D(Ge,we,Ie,bt,Zt+oi,Ze,He,Fe,Ce):z.copyTexSubImage2D(Ge,we,Ie,bt,Ze,He,Fe,Ce);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Wn?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Ge,we,Ie,bt,Zt,Fe,Ce,Ue,Bt,sn,Ct.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Ge,we,Ie,bt,Zt,Ct.width,Ct.height,Ue,Bt,Ct.data):z.texSubImage3D(Ge,we,Ie,bt,Zt,Fe,Ce,Ue,Bt,sn,Ct):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,we,Ie,bt,Fe,Ce,Bt,sn,Ct.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,we,Ie,bt,Ct.width,Ct.height,Bt,Ct.data):z.texSubImage2D(z.TEXTURE_2D,we,Ie,bt,Fe,Ce,Bt,sn,Ct);pe.pixelStorei(z.UNPACK_ROW_LENGTH,Gt),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ot),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,gi),pe.pixelStorei(z.UNPACK_SKIP_ROWS,wn),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,Wr),we===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&z.generateMipmap(Ge),pe.unbindTexture()},this.initRenderTarget=function(A){nt.get(A).__webglFramebuffer===void 0&&rt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?rt.setTextureCube(A,0):A.isData3DTexture?rt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?rt.setTexture2DArray(A,0):rt.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){se=0,Q=0,he=null,pe.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}}});var o_=ir(yt=>{"use strict";var Em=Symbol.for("react.transitional.element"),Y2=Symbol.for("react.portal"),j2=Symbol.for("react.fragment"),J2=Symbol.for("react.strict_mode"),Z2=Symbol.for("react.profiler"),K2=Symbol.for("react.consumer"),Q2=Symbol.for("react.context"),eR=Symbol.for("react.forward_ref"),tR=Symbol.for("react.suspense"),nR=Symbol.for("react.memo"),Kb=Symbol.for("react.lazy"),iR=Symbol.for("react.activity"),rR=Symbol.for("react.view_transition"),Yb=Symbol.iterator;function sR(r){return r===null||typeof r!="object"?null:(r=Yb&&r[Yb]||r["@@iterator"],typeof r=="function"?r:null)}var Qb={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},e_=Object.assign,t_={};function ka(r,e,t){this.props=r,this.context=e,this.refs=t_,this.updater=t||Qb}ka.prototype.isReactComponent={};ka.prototype.setState=function(r,e){if(typeof r!="object"&&typeof r!="function"&&r!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,r,e,"setState")};ka.prototype.forceUpdate=function(r){this.updater.enqueueForceUpdate(this,r,"forceUpdate")};function n_(){}n_.prototype=ka.prototype;function Am(r,e,t){this.props=r,this.context=e,this.refs=t_,this.updater=t||Qb}var Rm=Am.prototype=new n_;Rm.constructor=Am;e_(Rm,ka.prototype);Rm.isPureReactComponent=!0;var jb=Array.isArray;function Tm(){}var un={H:null,A:null,T:null,S:null},i_=Object.prototype.hasOwnProperty;function Cm(r,e,t){var s=t.ref;return{$$typeof:Em,type:r,key:e,ref:s!==void 0?s:null,props:t}}function oR(r,e){return Cm(r.type,e,r.props)}function Pm(r){return typeof r=="object"&&r!==null&&r.$$typeof===Em}function aR(r){var e={"=":"=0",":":"=2"};return"$"+r.replace(/[=:]/g,function(t){return e[t]})}var Jb=/\/+/g;function wm(r,e){return typeof r=="object"&&r!==null&&r.key!=null?aR(""+r.key):e.toString(36)}function lR(r){switch(r.status){case"fulfilled":return r.value;case"rejected":throw r.reason;default:switch(typeof r.status=="string"?r.then(Tm,Tm):(r.status="pending",r.then(function(e){r.status==="pending"&&(r.status="fulfilled",r.value=e)},function(e){r.status==="pending"&&(r.status="rejected",r.reason=e)})),r.status){case"fulfilled":return r.value;case"rejected":throw r.reason}}throw r}function Da(r,e,t,s,o){var l=typeof r;(l==="undefined"||l==="boolean")&&(r=null);var c=!1;if(r===null)c=!0;else switch(l){case"bigint":case"string":case"number":c=!0;break;case"object":switch(r.$$typeof){case Em:case Y2:c=!0;break;case Kb:return c=r._init,Da(c(r._payload),e,t,s,o)}}if(c)return o=o(r),c=s===""?"."+wm(r,0):s,jb(o)?(t="",c!=null&&(t=c.replace(Jb,"$&/")+"/"),Da(o,e,t,"",function(m){return m})):o!=null&&(Pm(o)&&(o=oR(o,t+(o.key==null||r&&r.key===o.key?"":(""+o.key).replace(Jb,"$&/")+"/")+c)),e.push(o)),1;c=0;var d=s===""?".":s+":";if(jb(r))for(var p=0;p<r.length;p++)s=r[p],l=d+wm(s,p),c+=Da(s,e,t,l,o);else if(p=sR(r),typeof p=="function")for(r=p.call(r),p=0;!(s=r.next()).done;)s=s.value,l=d+wm(s,p++),c+=Da(s,e,t,l,o);else if(l==="object"){if(typeof r.then=="function")return Da(lR(r),e,t,s,o);throw e=String(r),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return c}function sd(r,e,t){if(r==null)return r;var s=[],o=0;return Da(r,s,"","",function(l){return e.call(t,l,o++)}),s}function uR(r){if(r._status===-1){var e=r._result,t=e();t.then(function(s){(r._status===0||r._status===-1)&&(r._status=1,r._result=s,t.status===void 0&&(t.status="fulfilled",t.value=s))},function(s){(r._status===0||r._status===-1)&&(r._status=2,r._result=s,t.status===void 0&&(t.status="rejected",t.reason=s))}),r._status===-1&&(r._status=0,r._result=t)}if(r._status===1)return r._result.default;throw r._result}var Zb=typeof reportError=="function"?reportError:function(r){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof r=="object"&&r!==null&&typeof r.message=="string"?String(r.message):String(r),error:r});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",r);return}console.error(r)};function r_(r){var e=un.T,t={};t.types=e!==null?e.types:null,un.T=t;try{var s=r(),o=un.S;o!==null&&o(t,s),typeof s=="object"&&s!==null&&typeof s.then=="function"&&s.then(Tm,Zb)}catch(l){Zb(l)}finally{e!==null&&t.types!==null&&(e.types=t.types),un.T=e}}function s_(r){var e=un.T;if(e!==null){var t=e.types;t===null?e.types=[r]:t.indexOf(r)===-1&&t.push(r)}else r_(s_.bind(null,r))}var cR={map:sd,forEach:function(r,e,t){sd(r,function(){e.apply(this,arguments)},t)},count:function(r){var e=0;return sd(r,function(){e++}),e},toArray:function(r){return sd(r,function(e){return e})||[]},only:function(r){if(!Pm(r))throw Error("React.Children.only expected to receive a single React element child.");return r}};yt.Activity=iR;yt.Children=cR;yt.Component=ka;yt.Fragment=j2;yt.Profiler=Z2;yt.PureComponent=Am;yt.StrictMode=J2;yt.Suspense=tR;yt.ViewTransition=rR;yt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=un;yt.__COMPILER_RUNTIME={__proto__:null,c:function(r){return un.H.useMemoCache(r)}};yt.addTransitionType=s_;yt.cache=function(r){return function(){return r.apply(null,arguments)}};yt.cacheSignal=function(){return null};yt.cloneElement=function(r,e,t){if(r==null)throw Error("The argument must be a React element, but you passed "+r+".");var s=e_({},r.props),o=r.key;if(e!=null)for(l in e.key!==void 0&&(o=""+e.key),e)!i_.call(e,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&e.ref===void 0||(s[l]=e[l]);var l=arguments.length-2;if(l===1)s.children=t;else if(1<l){for(var c=Array(l),d=0;d<l;d++)c[d]=arguments[d+2];s.children=c}return Cm(r.type,o,s)};yt.createContext=function(r){return r={$$typeof:Q2,_currentValue:r,_currentValue2:r,_threadCount:0,Provider:null,Consumer:null},r.Provider=r,r.Consumer={$$typeof:K2,_context:r},r};yt.createElement=function(r,e,t){var s,o={},l=null;if(e!=null)for(s in e.key!==void 0&&(l=""+e.key),e)i_.call(e,s)&&s!=="key"&&s!=="__self"&&s!=="__source"&&(o[s]=e[s]);var c=arguments.length-2;if(c===1)o.children=t;else if(1<c){for(var d=Array(c),p=0;p<c;p++)d[p]=arguments[p+2];o.children=d}if(r&&r.defaultProps)for(s in c=r.defaultProps,c)o[s]===void 0&&(o[s]=c[s]);return Cm(r,l,o)};yt.createRef=function(){return{current:null}};yt.forwardRef=function(r){return{$$typeof:eR,render:r}};yt.isValidElement=Pm;yt.lazy=function(r){return{$$typeof:Kb,_payload:{_status:-1,_result:r},_init:uR}};yt.memo=function(r,e){return{$$typeof:nR,type:r,compare:e===void 0?null:e}};yt.startTransition=r_;yt.unstable_useCacheRefresh=function(){return un.H.useCacheRefresh()};yt.use=function(r){return un.H.use(r)};yt.useActionState=function(r,e,t){return un.H.useActionState(r,e,t)};yt.useCallback=function(r,e){return un.H.useCallback(r,e)};yt.useContext=function(r){return un.H.useContext(r)};yt.useDebugValue=function(){};yt.useDeferredValue=function(r,e){return un.H.useDeferredValue(r,e)};yt.useEffect=function(r,e){return un.H.useEffect(r,e)};yt.useEffectEvent=function(r){return un.H.useEffectEvent(r)};yt.useId=function(){return un.H.useId()};yt.useImperativeHandle=function(r,e,t){return un.H.useImperativeHandle(r,e,t)};yt.useInsertionEffect=function(r,e){return un.H.useInsertionEffect(r,e)};yt.useLayoutEffect=function(r,e){return un.H.useLayoutEffect(r,e)};yt.useMemo=function(r,e){return un.H.useMemo(r,e)};yt.useOptimistic=function(r,e){return un.H.useOptimistic(r,e)};yt.useReducer=function(r,e,t){return un.H.useReducer(r,e,t)};yt.useRef=function(r){return un.H.useRef(r)};yt.useState=function(r){return un.H.useState(r)};yt.useSyncExternalStore=function(r,e,t){return un.H.useSyncExternalStore(r,e,t)};yt.useTransition=function(){return un.H.useTransition()};yt.version="19.3.1"});var Ws=ir((cN,a_)=>{"use strict";a_.exports=o_()});var u_=ir(od=>{"use strict";var fR=Symbol.for("react.transitional.element"),dR=Symbol.for("react.fragment");function l_(r,e,t){var s=null;if(t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),"key"in e){t={};for(var o in e)o!=="key"&&(t[o]=e[o])}else t=e;return e=t.ref,{$$typeof:fR,type:r,key:s,ref:e!==void 0?e:null,props:t}}od.Fragment=dR;od.jsx=l_;od.jsxs=l_});var Im=ir((dN,c_)=>{"use strict";c_.exports=u_()});var d_=ir(f_=>{"use strict";var Fa=Ws();function hR(r,e){return r===e&&(r!==0||1/r===1/e)||r!==r&&e!==e}var pR=typeof Object.is=="function"?Object.is:hR,mR=Fa.useState,gR=Fa.useEffect,vR=Fa.useLayoutEffect,yR=Fa.useDebugValue;function bR(r,e){var t=e(),s=mR({inst:{value:t,getSnapshot:e}}),o=s[0].inst,l=s[1];return vR(function(){o.value=t,o.getSnapshot=e,Nm(o)&&l({inst:o})},[r,t,e]),gR(function(){return Nm(o)&&l({inst:o}),r(function(){Nm(o)&&l({inst:o})})},[r]),yR(t),t}function Nm(r){var e=r.getSnapshot;r=r.value;try{var t=e();return!pR(r,t)}catch{return!0}}function _R(r,e){return e()}var xR=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?_R:bR;f_.useSyncExternalStore=Fa.useSyncExternalStore!==void 0?Fa.useSyncExternalStore:xR});var p_=ir((pN,h_)=>{"use strict";h_.exports=d_()});var g_=ir(m_=>{"use strict";var ad=Ws(),SR=p_();function MR(r,e){return r===e&&(r!==0||1/r===1/e)||r!==r&&e!==e}var wR=typeof Object.is=="function"?Object.is:MR,TR=SR.useSyncExternalStore,ER=ad.useRef,AR=ad.useEffect,RR=ad.useMemo,CR=ad.useDebugValue;m_.useSyncExternalStoreWithSelector=function(r,e,t,s,o){var l=ER(null);if(l.current===null){var c={hasValue:!1,value:null};l.current=c}else c=l.current;l=RR(function(){function p(S){if(!m){if(m=!0,g=S,S=s(S),o!==void 0&&c.hasValue){var M=c.value;if(o(M,S))return b=M}return b=S}if(M=b,wR(g,S))return M;var R=s(S);return o!==void 0&&o(M,R)?(g=S,M):(g=S,b=R)}var m=!1,g,b,y=t===void 0?null:t;return[function(){return p(e())},y===null?void 0:function(){return p(y())}]},[e,t,s,o]);var d=TR(r,l[0],l[1]);return AR(function(){c.hasValue=!0,c.value=d},[d]),CR(d),d}});var y_=ir((gN,v_)=>{"use strict";v_.exports=g_()});var b_,__,x_=Rs(()=>{b_=r=>{let e,t=new Set,s=(m,g)=>{let b=typeof m=="function"?m(e):m;if(!Object.is(b,e)){let y=e;e=g??(typeof b!="object"||b===null)?b:Object.assign({},e,b),t.forEach(S=>S(e,y))}},o=()=>e,d={setState:s,getState:o,getInitialState:()=>p,subscribe:m=>(t.add(m),()=>t.delete(m))},p=e=r(s,o,d);return d},__=(r=>r?b_(r):b_)});function NR(r,e=IR,t){let s=PR(r.subscribe,r.getState,r.getInitialState,e,t);return M_.default.useDebugValue(s),s}var M_,w_,PR,IR,S_,T_,E_=Rs(()=>{M_=wr(Ws(),1),w_=wr(y_(),1);x_();({useSyncExternalStoreWithSelector:PR}=w_.default),IR=r=>r;S_=(r,e)=>{let t=__(r),s=(o,l=e)=>NR(t,o,l);return Object.assign(s,t),s},T_=((r,e)=>r?S_(r,e):S_)});function A_(r,e,t=(s,o)=>s===o){if(r===e)return!0;if(!r||!e)return!1;let s=r.length;if(e.length!==s)return!1;for(let o=0;o<s;o++)if(!t(r[o],e[o]))return!1;return!0}function R_(r,e=null,t=!1,s={}){e===null&&(e=[r]);for(let l of To)if(A_(e,l.keys,l.equal)){if(t)return;if(Object.prototype.hasOwnProperty.call(l,"error"))throw l.error;if(Object.prototype.hasOwnProperty.call(l,"response"))return s.lifespan&&s.lifespan>0&&(l.timeout&&clearTimeout(l.timeout),l.timeout=setTimeout(l.remove,s.lifespan)),l.response;if(!t)throw l.promise}let o={keys:e,equal:s.equal,remove:()=>{let l=To.indexOf(o);l!==-1&&To.splice(l,1)},promise:(LR(r)?r:r(...e)).then(l=>{o.response=l,s.lifespan&&s.lifespan>0&&(o.timeout=setTimeout(o.remove,s.lifespan))}).catch(l=>o.error=l)};if(To.push(o),!t)throw o.promise}var LR,To,C_,P_,I_,N_=Rs(()=>{LR=r=>typeof r=="object"&&typeof r.then=="function",To=[];C_=(r,e,t)=>R_(r,e,!1,t),P_=(r,e,t)=>{R_(r,e,!0,t)},I_=r=>{if(r===void 0||r.length===0)To.splice(0,To.length);else{let e=To.find(t=>A_(r,t.keys,t.equal));e&&e.remove()}}});var V_=ir(mn=>{"use strict";function Fm(r,e){var t=r.length;r.push(e);e:for(;0<t;){var s=t-1>>>1,o=r[s];if(0<ld(o,e))r[s]=e,r[t]=o,t=s;else break e}}function Or(r){return r.length===0?null:r[0]}function cd(r){if(r.length===0)return null;var e=r[0],t=r.pop();if(t!==e){r[0]=t;e:for(var s=0,o=r.length,l=o>>>1;s<l;){var c=2*(s+1)-1,d=r[c],p=c+1,m=r[p];if(0>ld(d,t))p<o&&0>ld(m,d)?(r[s]=m,r[p]=t,s=p):(r[s]=d,r[c]=t,s=c);else if(p<o&&0>ld(m,t))r[s]=m,r[p]=t,s=p;else break e}}return e}function ld(r,e){var t=r.sortIndex-e.sortIndex;return t!==0?t:r.id-e.id}mn.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(L_=performance,mn.unstable_now=function(){return L_.now()}):(Lm=Date,D_=Lm.now(),mn.unstable_now=function(){return Lm.now()-D_});var L_,Lm,D_,us=[],Xs=[],DR=1,Zi=null,ri=3,Um=!1,iu=!1,ru=!1,Om=!1,U_=typeof setTimeout=="function"?setTimeout:null,O_=typeof clearTimeout=="function"?clearTimeout:null,k_=typeof setImmediate<"u"?setImmediate:null;function ud(r){for(var e=Or(Xs);e!==null;){if(e.callback===null)cd(Xs);else if(e.startTime<=r)cd(Xs),e.sortIndex=e.expirationTime,Fm(us,e);else break;e=Or(Xs)}}function zm(r){if(ru=!1,ud(r),!iu)if(Or(us)!==null)iu=!0,Oa||(Oa=!0,Ua());else{var e=Or(Xs);e!==null&&Bm(zm,e.startTime-r)}}var Oa=!1,su=-1,z_=5,B_=-1;function H_(){return Om?!0:!(mn.unstable_now()-B_<z_)}function Dm(){if(Om=!1,Oa){var r=mn.unstable_now();B_=r;var e=!0;try{e:{iu=!1,ru&&(ru=!1,O_(su),su=-1),Um=!0;var t=ri;try{t:{for(ud(r),Zi=Or(us);Zi!==null&&!(Zi.expirationTime>r&&H_());){var s=Zi.callback;if(typeof s=="function"){Zi.callback=null,ri=Zi.priorityLevel;var o=s(Zi.expirationTime<=r);if(r=mn.unstable_now(),typeof o=="function"){Zi.callback=o,ud(r),e=!0;break t}Zi===Or(us)&&cd(us),ud(r)}else cd(us);Zi=Or(us)}if(Zi!==null)e=!0;else{var l=Or(Xs);l!==null&&Bm(zm,l.startTime-r),e=!1}}break e}finally{Zi=null,ri=t,Um=!1}e=void 0}}finally{e?Ua():Oa=!1}}}var Ua;typeof k_=="function"?Ua=function(){k_(Dm)}:typeof MessageChannel<"u"?(km=new MessageChannel,F_=km.port2,km.port1.onmessage=Dm,Ua=function(){F_.postMessage(null)}):Ua=function(){U_(Dm,0)};var km,F_;function Bm(r,e){su=U_(function(){r(mn.unstable_now())},e)}mn.unstable_IdlePriority=5;mn.unstable_ImmediatePriority=1;mn.unstable_LowPriority=4;mn.unstable_NormalPriority=3;mn.unstable_Profiling=null;mn.unstable_UserBlockingPriority=2;mn.unstable_cancelCallback=function(r){r.callback=null};mn.unstable_forceFrameRate=function(r){0>r||125<r?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z_=0<r?Math.floor(1e3/r):5};mn.unstable_getCurrentPriorityLevel=function(){return ri};mn.unstable_next=function(r){switch(ri){case 1:case 2:case 3:var e=3;break;default:e=ri}var t=ri;ri=e;try{return r()}finally{ri=t}};mn.unstable_requestPaint=function(){Om=!0};mn.unstable_runWithPriority=function(r,e){switch(r){case 1:case 2:case 3:case 4:case 5:break;default:r=3}var t=ri;ri=r;try{return e()}finally{ri=t}};mn.unstable_scheduleCallback=function(r,e,t){var s=mn.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?s+t:s):t=s,r){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=t+o,r={id:DR++,callback:e,priorityLevel:r,startTime:t,expirationTime:o,sortIndex:-1},t>s?(r.sortIndex=t,Fm(Xs,r),Or(us)===null&&r===Or(Xs)&&(ru?(O_(su),su=-1):ru=!0,Bm(zm,t-s))):(r.sortIndex=o,Fm(us,r),iu||Um||(iu=!0,Oa||(Oa=!0,Ua()))),r};mn.unstable_shouldYield=H_;mn.unstable_wrapCallback=function(r){var e=ri;return function(){var t=ri;ri=e;try{return r.apply(this,arguments)}finally{ri=t}}}});var Hm=ir((SN,G_)=>{"use strict";G_.exports=V_()});function kR(r){let e=gn.useRef(r);return eg(()=>{e.current=r},[r]),e}function tg(r){let e=r.root;for(;e.getState().previousRoot;)e=e.getState().previousRoot;return e}function ng(r){var e;let t=typeof window<"u"?(e=window.devicePixelRatio)!=null?e:2:1;return Array.isArray(r)?Math.min(Math.max(r[0],t),r[1]):r}function UR(r){if(typeof window>"u"||typeof window.matchMedia!="function"||!window.devicePixelRatio)return()=>{};let e,t=()=>{try{var l,c;e=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),typeof((l=e)==null?void 0:l.addEventListener)=="function"?e.addEventListener("change",o):(c=e)==null||c.addListener==null||c.addListener(o)}catch{e=void 0}},s=()=>{var l,c;typeof((l=e)==null?void 0:l.removeEventListener)=="function"?e.removeEventListener("change",o):(c=e)==null||c.removeListener==null||c.removeListener(o),e=void 0},o=()=>{s(),t(),r()};return t(),s}function rx(r){let e={nodes:{},materials:{},meshes:{}};return r&&r.traverse(t=>{t.name&&(e.nodes[t.name]=t),t.material&&!e.materials[t.material.name]&&(e.materials[t.material.name]=t.material),t.isMesh&&!e.meshes[t.name]&&(e.meshes[t.name]=t)}),e}function sx(r){r.type!=="Scene"&&(r.dispose==null||r.dispose());for(let e in r){let t=r[e];t?.type!=="Scene"&&(t==null||t.dispose==null||t.dispose())}}function Ym(r){let e={};for(let t in r)ox.includes(t)||(e[t]=r[t]);return e}function hd(r,e,t,s){let o=r,l=o?.__r3f;return l||(l={root:e,type:t,parent:null,children:[],props:Ym(s),object:o,eventCount:0,handlers:{},previousVisible:void 0,isHidden:!1},o&&(o.__r3f=l)),l}function lu(r,e){if(!e.includes("-"))return{root:r,key:e,target:r[e]};if(e in r)return{root:r,key:e,target:r[e]};let t=r,s=e.split("-");for(let o of s){if(typeof t!="object"||t===null){if(t!==void 0){let l=s.slice(s.indexOf(o)).join("-");return{root:t,key:l,target:void 0}}return{root:r,key:e,target:void 0}}e=o,r=t,t=t[e]}return{root:r,key:e,target:t}}function pd(r,e){if(Rn.str(e.props.attach)){if(X_.test(e.props.attach)){let o=e.props.attach.replace(X_,""),{root:l,key:c}=lu(r.object,o);Array.isArray(l[c])||(l[c]=[])}let{root:t,key:s}=lu(r.object,e.props.attach);e.previousAttach=t[s],t[s]=e.object}else Rn.fun(e.props.attach)&&(e.previousAttach=e.props.attach(r.object,e.object))}function md(r,e){if(Rn.str(e.props.attach)){let{root:t,key:s}=lu(r.object,e.props.attach),o=e.previousAttach;o===void 0?delete t[s]:t[s]=o}else e.previousAttach==null||e.previousAttach(r.object,e.object);delete e.previousAttach}function OR(r){let e=q_.get(r.constructor);try{e||(e=new r.constructor,q_.set(r.constructor,e))}catch{}return e}function zR(r,e){let t={};for(let s in e)if(!jm.includes(s)&&!Rn.equ(e[s],r.props[s])){t[s]=e[s];for(let o in e)o.startsWith(`${s}-`)&&(t[o]=e[o])}for(let s in r.props){if(jm.includes(s)||e.hasOwnProperty(s))continue;let{root:o,key:l}=lu(r.object,s);if(o.constructor&&o.constructor.length===0){let c=OR(o);Rn.und(c)||(t[s]=c[l])}else t[s]=0}return t}function qs(r,e){var t;let s=r.__r3f,o=s&&tg(s).getState(),l=s?.eventCount;for(let d in e){let p=e[d];if(jm.includes(d))continue;if(s&&HR.test(d)){typeof p=="function"?s.handlers[d]=p:delete s.handlers[d],s.eventCount=Object.keys(s.handlers).length;continue}if(p===void 0)continue;if(d==="visible"&&s!=null&&s.isHidden&&s.previousVisible!==void 0){s.previousVisible=p;continue}let{root:m,key:g,target:b}=lu(r,d);if(b===void 0&&(typeof m!="object"||m===null))throw Error(`R3F: Cannot set "${d}". Ensure it is an object before setting "${g}".`);if(b instanceof ss&&p instanceof ss)b.mask=p.mask;else if(b instanceof Ot&&FR(p))b.set(p);else if(b!==null&&typeof b=="object"&&typeof b.set=="function"&&typeof b.copy=="function"&&p!=null&&p.constructor&&b.constructor===p.constructor)b.copy(p);else if(b!==null&&typeof b=="object"&&typeof b.set=="function"&&Array.isArray(p))typeof b.fromArray=="function"?b.fromArray(p):b.set(...p);else if(b!==null&&typeof b=="object"&&typeof b.set=="function"&&typeof p=="number")typeof b.setScalar=="function"?b.setScalar(p):b.set(p);else if(m instanceof Si&&g==="uniforms"&&Rn.obj(p)){Rn.obj(m.uniforms)||(m.uniforms={});let y=m.uniforms,S=p;for(let M in S){let R=S[M],x=y[M];x?Object.assign(x,R):y[M]={...R}}}else{var c;m[g]=p,o&&!o.linear&&BR.includes(g)&&(c=m[g])!=null&&c.isTexture&&m[g].format===zi&&m[g].type===di&&(m[g].colorSpace=Dn)}}if(s!=null&&s.parent&&o!=null&&o.internal&&(t=s.object)!=null&&t.isObject3D&&l!==s.eventCount){let d=s.object,p=o.internal.interaction.indexOf(d);p>-1&&o.internal.interaction.splice(p,1),s.eventCount&&d.raycast!==null&&o.internal.interaction.push(d)}return s&&s.props.attach===void 0&&(s.object.isBufferGeometry?s.props.attach="geometry":s.object.isMaterial&&(s.props.attach="material")),s&&cu(s),r}function cu(r){var e;if(!r.parent)return;r.props.onUpdate==null||r.props.onUpdate(r.object);let t=(e=r.root)==null||e.getState==null?void 0:e.getState();t&&t.internal.frames===0&&t.invalidate()}function VR(r,e){r.manual||(ix(r)?(r.left=e.width/-2,r.right=e.width/2,r.top=e.height/2,r.bottom=e.height/-2):r.aspect=e.width/e.height,r.updateProjectionMatrix())}function GR(r){return(r.eventObject||r.object).uuid+"/"+r.index+r.instanceId}function WR(r,e,t,s){let o=t.get(e);o&&(t.delete(e),t.size===0&&(r.delete(s),o.target.releasePointerCapture(s)))}function XR(r,e,t){let{internal:s}=r.getState();for(let o=0;o<s.interaction.length;o++)s.interaction[o]===e&&(s.interaction[o]=t);for(let o=0;o<s.initialHits.length;o++)s.initialHits[o]===e&&(s.initialHits[o]=t);s.hovered.forEach((o,l)=>{if(o.eventObject===e||o.object===e){s.hovered.delete(l);let c={...o,eventObject:o.eventObject===e?t:o.eventObject,object:o.object===e?t:o.object};s.hovered.set(GR(c),c)}}),s.capturedMap.forEach(o=>{for(let[l,c]of Array.from(o)){let{intersection:d}=c;l!==e&&d.object!==e&&d.eventObject!==e||(l===e&&o.delete(l),o.set(l===e?t:l,{...c,intersection:{...d,object:d.object===e?t:d.object,eventObject:d.eventObject===e?t:d.eventObject}}))}})}function qR(r,e){let{internal:t}=r.getState();t.interaction=t.interaction.filter(s=>s!==e),t.initialHits=t.initialHits.filter(s=>s!==e),t.hovered.forEach((s,o)=>{(s.eventObject===e||s.object===e)&&t.hovered.delete(o)}),t.capturedMap.forEach((s,o)=>{WR(t.capturedMap,e,s,o)})}function JR(r,e){let t={canvas:r,powerPreference:"high-performance",antialias:!0,alpha:!0};return typeof e=="function"?e(t):rg(e)?e:new Ia({...t,...e})}function ZR(r){if((r.hasInitialized==null?void 0:r.hasInitialized())===!1)return;let e=au(()=>{var t;return r.dispose?r.dispose():(t=r.renderLists)==null||t.dispose==null?void 0:t.dispose()});if(ig(e))return Promise.resolve(e).catch(t=>console.warn("[R3F] Error disposing renderer",t)).then(()=>au(()=>r.forceContextLoss==null?void 0:r.forceContextLoss()));au(()=>r.forceContextLoss==null?void 0:r.forceContextLoss())}function KR(r,e){if(r){if(e)return ZR(r);au(()=>{var t;return(t=r.renderLists)==null||t.dispose==null?void 0:t.dispose()}),au(()=>r.forceContextLoss==null?void 0:r.forceContextLoss())}}function au(r){try{return r()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}function og(){let r=gn.useContext(sg);if(!r)throw new Error("R3F: Hooks can only be used within the Canvas component!");return r}function ag(r=t=>t,e){return og()(r,e)}function lg(r,e=0){let t=og(),s=t.getState().internal.subscribe,o=kR(r);return eg(()=>s(o,e,t),[e,s,t]),null}function ax(r,e){return function(t,...s){let o;return eC(t)?(o=$_.get(t),o||(o=new t,$_.set(t,o))):o=t,r&&r(o),Promise.all(s.map(l=>new Promise((c,d)=>o.load(l,p=>{hi(p?.scene)&&Object.assign(p,rx(p.scene)),c(p)},e,p=>d(new Error(`Could not load ${l}: ${p?.message}`))))))}}function ug(r,e,t,s){let o=Array.isArray(e)?e:[e],l=C_(ax(t,s),[r,...o],{equal:Rn.equ});return Array.isArray(e)?l:l[0]}function rC(r,e){if(!e&&typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement&&r.parentElement){let{width:t,height:s,top:o,left:l}=r.parentElement.getBoundingClientRect();return{width:t,height:s,top:o,left:l}}else if(!e&&typeof OffscreenCanvas<"u"&&r instanceof OffscreenCanvas)return{width:r.width,height:r.height,top:0,left:0};return{width:0,height:0,top:0,left:0,...e}}function sC({store:r,configuration:e},t,s){let{gl:o,scene:l,camera:c,shadows:d=!1,linear:p=!1,flat:m=!1,legacy:g=!1,frameloop:b="always",dpr:y=[1,2],performance:S,onPointerMissed:M}=s,R=rC(t,s.size),x={...s,shadows:d,linear:p,flat:m,legacy:g,frameloop:b,size:R},v=r.getState(),T=v.gl,F=e.previous,I=L=>!F||!Rn.equ(x[L],F[L],iC);e.previous=void 0;let D=v.raycaster;if(D||v.set({raycaster:D=new Vl}),I("raycaster")){var C;let{params:L,...B}=(C=s.raycaster)!=null?C:{};qs(D,{...B,params:{...D.params,...L}})}if(!v.camera||v.camera===e.camera&&I("camera")){e.camera=c;let L=c?.isCamera,B=L?c:s.orthographic?new Ta(0,0,0,0,.1,1e3):new li(75,0,.1,1e3);L||(B.position.z=5,c&&(qs(B,c),B.manual||("aspect"in c||"left"in c||"right"in c||"bottom"in c||"top"in c)&&(B.manual=!0,B.updateProjectionMatrix())),!v.camera&&!(c!=null&&c.rotation)&&B.lookAt(0,0,0)),v.set({camera:B}),D.camera=B}if(!v.scene){let L;l!=null&&l.isScene?(L=l,hd(L,r,"",{})):(L=new wl,hd(L,r,"",{}),l&&qs(L,l)),v.set({scene:L})}if(s.events&&!v.events.handlers&&v.set({events:s.events(r)}),I("size")&&v.setSize(R.width,R.height,R.top,R.left),v.viewport.dpr!==ng(y)&&v.setDpr(y),I("frameloop")&&v.setFrameloop(b),I("onPointerMissed")&&v.set({onPointerMissed:M}),S&&I("performance")&&v.set(L=>({performance:{...L.performance,...S}})),!v.xr){var _;let L=(H,Z)=>{let K=r.getState();K.frameloop!=="never"&&hg(H,!0,K,Z)},B=()=>{let H=r.getState();H.gl.xr.enabled=H.gl.xr.isPresenting,H.gl.xr.setAnimationLoop(H.gl.xr.isPresenting?L:null),H.gl.xr.isPresenting||_d(H)},W={connect(){let H=r.getState().gl;H.xr.addEventListener("sessionstart",B),H.xr.addEventListener("sessionend",B)},disconnect(){let H=r.getState().gl;H.xr.removeEventListener("sessionstart",B),H.xr.removeEventListener("sessionend",B)}};typeof((_=T.xr)==null?void 0:_.addEventListener)=="function"&&W.connect(),v.set({xr:W})}if(T.shadowMap&&I("shadows")){let L=T.shadowMap.enabled,B=T.shadowMap.type;if(T.shadowMap.enabled=!!d,Rn.boo(d))T.shadowMap.type=Aa;else if(Rn.str(d)){var P;let W={basic:Ip,percentage:yo,soft:Aa,variance:Bs};T.shadowMap.type=(P=W[d])!=null?P:Aa}else Rn.obj(d)&&Object.assign(T.shadowMap,d);(L!==T.shadowMap.enabled||B!==T.shadowMap.type)&&(T.shadowMap.needsUpdate=!0)}let O=o&&!Rn.fun(o)&&!rg(o)?o:void 0;I("legacy")&&(Nt.enabled=!g,v.set({legacy:g})),I("linear")&&(O?.outputColorSpace===void 0&&(T.outputColorSpace=p?mo:Dn),v.set({linear:p})),I("flat")&&(O?.toneMapping===void 0&&(T.toneMapping=m?ji:Wl),v.set({flat:m})),O&&I("gl")&&qs(T,O),e.previous=x}function oC(r){let e=()=>{var o;return(o=r.store.getState().gl)==null?void 0:o.xr},t=()=>{var o,l,c,d;let p=r.store.getState();if((o=e())!=null&&o.isPresenting||(l=e())!=null&&l.getSession!=null&&l.getSession()){e().addEventListener("sessionend",t);return}(c=e())==null||c.removeEventListener==null||c.removeEventListener("sessionend",t);let m=r.configuration.previous;if(!m)return;let g=(d=m.dpr)!=null?d:[1,2];p.viewport.dpr!==ng(g)&&p.setDpr(g)},s=UR(t);return()=>{var o;s(),(o=e())==null||o.removeEventListener==null||o.removeEventListener("sessionend",t)}}function lC(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}function uC(){return Z_||(Z_=1,(function(r){r.exports=function(e){function t(n,i,a,u){return new Wx(n,i,a,u)}function s(){}function o(n){var i="https://react.dev/errors/"+n;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(n){for(var i=n,a=i;a&&!a.alternate;)i=a,(i.flags&4098)!==0&&(n=i.return),a=i.return;for(;i.return;)i=i.return;return i.tag===3?n:null}function c(n){if(l(n)!==n)throw Error(o(188))}function d(n){var i=n.alternate;if(!i){if(i=l(n),i===null)throw Error(o(188));return i!==n?null:n}for(var a=n,u=i;;){var f=a.return;if(f===null)break;var h=f.alternate;if(h===null){if(u=f.return,u!==null){a=u;continue}break}if(f.child===h.child){for(h=f.child;h;){if(h===a)return c(f),n;if(h===u)return c(f),i;h=h.sibling}throw Error(o(188))}if(a.return!==u.return)a=f,u=h;else{for(var E=!1,U=f.child;U;){if(U===a){E=!0,a=f,u=h;break}if(U===u){E=!0,u=f,a=h;break}U=U.sibling}if(!E){for(U=h.child;U;){if(U===a){E=!0,a=h,u=f;break}if(U===u){E=!0,u=h,a=f;break}U=U.sibling}if(!E)throw Error(o(189))}}if(a.alternate!==u)throw Error(o(190))}if(a.tag!==3)throw Error(o(188));return a.stateNode.current===a?n:i}function p(n){var i=n.tag;if(i===5||i===26||i===27||i===6)return n;for(n=n.child;n!==null;){if(i=p(n),i!==null)return i;n=n.sibling}return null}function m(n){var i=n.tag;if(i===5||i===26||i===27||i===6)return n;for(n=n.child;n!==null;){if(n.tag!==4&&(i=m(n),i!==null))return i;n=n.sibling}return null}function g(n){return n===null||typeof n!="object"?null:(n=fv&&n[fv]||n["@@iterator"],typeof n=="function"?n:null)}function b(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===Zx?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Uo:return"Fragment";case bh:return"Profiler";case uv:return"StrictMode";case xh:return"Suspense";case Sh:return"SuspenseList";case wh:return"Activity";case Th:return"ViewTransition"}if(typeof n=="object")switch(n.$$typeof){case Fo:return"Portal";case $r:return n.displayName||"Context";case cv:return(n._context.displayName||"Context")+".Consumer";case _h:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Mh:return i=n.displayName||null,i!==null?i:b(n.type)||"Memo";case vs:i=n._payload,n=n._init;try{return b(n(i))}catch{}}return null}function y(n){return{current:n}}function S(n){0>Bo||(n.current=Lh[Bo],Lh[Bo]=null,Bo--)}function M(n,i){Bo++,Lh[Bo]=n.current,n.current=i}function R(n){return n>>>=0,n===0?32:31-(O1(n)/z1|0)|0}function x(n){var i=n&42;if(i!==0)return i;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&-n;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function v(n,i,a){var u=n.pendingLanes;if(u===0)return 0;var f=0,h=n.suspendedLanes,E=n.pingedLanes;n=n.warmLanes;var U=u&134217727;return U!==0?(u=U&~h,u!==0?f=x(u):(E&=U,E!==0?f=x(E):a||(a=U&~n,a!==0&&(f=x(a))))):(U=u&~h,U!==0?f=x(U):E!==0?f=x(E):a||(a=u&~n,a!==0&&(f=x(a)))),f===0?0:i!==0&&i!==f&&(i&h)===0&&(h=f&-f,a=i&-i,h>=a||h===32&&(a&4194048)!==0)?i:f}function T(n,i){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&i)===0}function F(n,i){(i&8)!==0&&(i|=i&32);var a=n.entangledLanes;if(a!==0)for(n=n.entanglements,a&=i;0<a;){var u=31-Ai(a),f=1<<u;i|=n[u],a&=~f}return i}function I(n,i){switch(n){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function D(){var n=Uu;return Uu<<=1,(Uu&62914560)===0&&(Uu=4194304),n}function C(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function _(n,i){n.pendingLanes|=i,i!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function P(n,i,a,u,f,h){var E=n.pendingLanes;n.pendingLanes=a,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=a,n.entangledLanes&=a,n.errorRecoveryDisabledLanes&=a,n.shellSuspendCounter=0;var U=n.entanglements,oe=n.expirationTimes,ye=n.hiddenUpdates;for(a=E&~a;0<a;){var Te=31-Ai(a),ke=1<<Te;U[Te]=0,oe[Te]=-1;var We=ye[Te];if(We!==null)for(ye[Te]=null,Te=0;Te<We.length;Te++){var It=We[Te];It!==null&&(It.lane&=-536870913)}a&=~ke}u!==0&&O(n,u,0),h!==0&&f===0&&n.tag!==0&&(n.suspendedLanes|=h&~(E&~i))}function O(n,i,a){n.pendingLanes|=i,n.suspendedLanes&=~i;var u=31-Ai(i);n.entangledLanes|=i,n.entanglements[u]=n.entanglements[u]|1073741824|a&261930}function L(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var u=31-Ai(a),f=1<<u;f&i|n[u]&i&&(n[u]|=i),a&=~f}}function B(n,i){var a=i&-i;return a=(a&42)!==0?1:W(a),(a&(n.suspendedLanes|i))!==0?0:a}function W(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function H(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function Z(n){if(typeof W1=="function"&&X1(n),Ri&&typeof Ri.setStrictMode=="function")try{Ri.setStrictMode(el,n)}catch{}}function K(n,i){if(n.name!=null&&n.name!=="auto")return n.name;if(i.autoName!==null)return i.autoName;n=nr.identifierPrefix;var a=q1++;return n="_"+n+"t_"+a.toString(32)+"_",i.autoName=n}function se(n){var i;if(n==null||typeof n=="string")return n;var a=null,u=na;if(u!==null)for(var f=0;f<u.length;f++){var h=n[u[f]];if(h!=null){if(h==="none")return"none";a=a==null?h:a+(" "+h)}}return(i=a)!=null?i:n.default}function Q(n,i){return n=se(n),i=se(i),i==null?n==="auto"?null:n:i==="auto"?null:i}function he(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}function re(n){if(Fh===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);Fh=i&&i[1]||"",Bv=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Fh+n+Bv}function me(n,i){if(!n||Uh)return"";Uh=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var u={DetermineComponentFrameRoot:function(){try{if(i){var ke=function(){throw Error()};if(Object.defineProperty(ke.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ke,[])}catch(Wt){var We=Wt}Reflect.construct(n,[],ke)}else{try{ke.call()}catch(Wt){We=Wt}ke=!1;try{var It=Object.getOwnPropertyDescriptor(n.prototype,"props");Object.defineProperty(n.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ke=!0,new n}finally{ke&&(It!==void 0?Object.defineProperty(n.prototype,"props",It):delete n.prototype.props)}}}else{try{throw Error()}catch(Wt){We=Wt}(ke=n())&&typeof ke.catch=="function"&&ke.catch(function(){})}}catch(Wt){if(Wt&&We&&typeof Wt.stack=="string")return[Wt.stack,We.stack]}return[null,null]}};u.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(u.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(u.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=u.DetermineComponentFrameRoot(),E=h[0],U=h[1];if(E&&U){var oe=E.split(`
`),ye=U.split(`
`);for(f=u=0;u<oe.length&&!oe[u].includes("DetermineComponentFrameRoot");)u++;for(;f<ye.length&&!ye[f].includes("DetermineComponentFrameRoot");)f++;if(u===oe.length||f===ye.length)for(u=oe.length-1,f=ye.length-1;1<=u&&0<=f&&oe[u]!==ye[f];)f--;for(;1<=u&&0<=f;u--,f--)if(oe[u]!==ye[f]){if(u!==1||f!==1)do if(u--,f--,0>f||oe[u]!==ye[f]){var Te=`
`+oe[u].replace(" at new "," at ");return n.displayName&&Te.includes("<anonymous>")&&(Te=Te.replace("<anonymous>",n.displayName)),Te}while(1<=u&&0<=f);break}}}finally{Uh=!1,Error.prepareStackTrace=a}return(a=n?n.displayName||n.name:"")?re(a):""}function Ne(n,i){switch(n.tag){case 26:case 27:case 5:return re(n.type);case 16:return re("Lazy");case 13:return n.child!==i&&i!==null?re("Suspense Fallback"):re("Suspense");case 19:return re("SuspenseList");case 0:case 15:return me(n.type,!1);case 11:return me(n.type.render,!1);case 1:return me(n.type,!0);case 31:return re("Activity");case 30:return re("ViewTransition");default:return""}}function Le(n){try{var i="",a=null;do i+=Ne(n,a),a=n,n=n.return;while(n);return i}catch(u){return`
Error generating stack: `+u.message+`
`+u.stack}}function $e(n,i){if(typeof n=="object"&&n!==null){var a=Hv.get(n);return a!==void 0?a:(i={value:n,source:i,stack:Le(i)},Hv.set(n,i),i)}return{value:n,source:i,stack:Le(i)}}function le(n,i){Vo[Go++]=tl,Vo[Go++]=zu,zu=n,tl=i}function Pe(n,i,a){Gi[Wi++]=yr,Gi[Wi++]=br,Gi[Wi++]=ys,ys=n;var u=yr;n=br;var f=32-Ai(u)-1;u&=~(1<<f),a+=1;var h=32-Ai(i)+f;if(30<h){var E=f-f%5;h=(u&(1<<E)-1).toString(32),u>>=E,f-=E,yr=1<<32-Ai(i)+f|a<<f|u,br=h+n}else yr=1<<h|a<<f|u,br=n}function Oe(n){n.return!==null&&(le(n,1),Pe(n,1,0))}function Ye(n){for(;n===zu;)zu=Vo[--Go],Vo[Go]=null,tl=Vo[--Go],Vo[Go]=null;for(;n===ys;)ys=Gi[--Wi],Gi[Wi]=null,br=Gi[--Wi],Gi[Wi]=null,yr=Gi[--Wi],Gi[Wi]=null}function De(n,i){Gi[Wi++]=yr,Gi[Wi++]=br,Gi[Wi++]=ys,yr=i.id,br=i.overflow,ys=n}function Ke(n,i){M(bs,i),M(nl,n),M(Yn,null),n=eS(i),S(Yn),M(Yn,n)}function _t(){S(Yn),S(nl),S(bs)}function _e(n){var i=n.memoizedState;i!==null&&(i=i.memoizedState,gr?jr._currentValue=i:jr._currentValue2=i,M(Bu,n)),i=Yn.current;var a=tS(i,n.type);i!==a&&(M(nl,n),M(Yn,a))}function Xe(n){nl.current===n&&(S(Yn),S(nl)),Bu.current===n&&(S(Bu),gr?jr._currentValue=Oo:jr._currentValue2=Oo)}function qe(n){var i=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw dt($e(i,n)),Oh}function Ve(n,i){if(!$n)throw Error(o(175));m1(n.stateNode,n.type,n.memoizedProps,i,n)||qe(n,!0)}function Qe(n){for(Bn=n.return;Bn;)switch(Bn.tag){case 5:case 31:case 13:Xi=!1;return;case 27:case 3:Xi=!0;return;default:Bn=Bn.return}}function et(n){if(!$n||n!==Bn)return!1;if(!At)return Qe(n),At=!0,!1;var i=n.tag;if(bn?i!==3&&i!==27&&(i!==5||Rv(n.type)&&!Nu(n.type,n.memoizedProps))&&hn&&qe(n):i!==3&&(i!==5||Rv(n.type)&&!Nu(n.type,n.memoizedProps))&&hn&&qe(n),Qe(n),i===13){if(!$n)throw Error(o(316));if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(317));hn=_1(n)}else if(i===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(317));hn=b1(n)}else hn=bn&&i===27?s1(n.type,hn):Bn?Av(n.stateNode):null;return!0}function gt(){$n&&(hn=Bn=null,At=!1)}function at(){var n=_s;return n!==null&&(xi===null?xi=n:xi.push.apply(xi,n),_s=null),n}function dt(n){_s===null?_s=[n]:_s.push(n)}function tt(n,i,a){gr?(M(Hu,i._currentValue),i._currentValue=a):(M(Hu,i._currentValue2),i._currentValue2=a)}function Rt(n){var i=Hu.current;gr?n._currentValue=i:n._currentValue2=i,S(Hu)}function Xt(n,i,a){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===a)break;n=n.return}}function qt(n,i,a,u){var f=n.child;for(f!==null&&(f.return=n);f!==null;){var h=f.dependencies;if(h!==null){var E=f.child;h=h.firstContext;e:for(;h!==null;){var U=h;h=f;for(var oe=0;oe<i.length;oe++)if(U.context===i[oe]){h.lanes|=a,U=h.alternate,U!==null&&(U.lanes|=a),Xt(h.return,a,n),u||(E=null);break e}h=U.next}}else if(f.tag===18){if(E=f.return,E===null)throw Error(o(341));E.lanes|=a,h=E.alternate,h!==null&&(h.lanes|=a),Xt(E,a,n),E=null}else f.tag===13&&f.memoizedState!==null&&f.memoizedState.dehydrated===null?(f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),Xt(f.return,a,n),E=f.child,E=E!==null?E.sibling:null):E=f.child;if(E!==null)E.return=f;else for(E=f;E!==null;){if(E===n){E=null;break}if(f=E.sibling,f!==null){f.return=E.return,E=f;break}E=E.return}f=E}}function z(n,i,a,u){n=null;for(var f=i,h=!1;f!==null;){if(!h){if((f.flags&524288)!==0)h=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var E=f.alternate;if(E===null)throw Error(o(387));if(E=E.memoizedProps,E!==null){var U=f.type;Ci(f.pendingProps.value,E.value)||(n!==null?n.push(U):n=[U])}}else if(f===Bu.current){if(E=f.alternate,E===null)throw Error(o(387));E.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(n!==null?n.push(jr):n=[jr])}f=f.return}return n!==null&&qt(i,n,a,u),i.flags|=262144,n!==null}function Jt(n){for(n=n.firstContext;n!==null;){var i=n.context;if(!Ci(gr?i._currentValue:i._currentValue2,n.memoizedValue))return!0;n=n.next}return!1}function wt(n){Ks=n,Jr=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function lt(n){return $t(Ks,n)}function pe(n,i){return Ks===null&&wt(n),$t(n,i)}function $t(n,i){var a=gr?i._currentValue:i._currentValue2;if(i={context:i,memoizedValue:a,next:null},Jr===null){if(n===null)throw Error(o(308));Jr=i,n.dependencies={lanes:0,firstContext:i},n.flags|=524288}else Jr=Jr.next=i;return a}function nt(){return{controller:new Y1,data:new Map,refCount:0}}function rt(n){n.refCount--,n.refCount===0&&j1(J1,function(){n.controller.abort()})}function N(n,i){if((n.pendingLanes&4194048)!==0){var a=n.transitionTypes;for(a===null&&(a=n.transitionTypes=[]),n=0;n<i.length;n++){var u=i[n];a.indexOf(u)===-1&&a.push(u)}}}function w(n){var i=n.transitionTypes;return n.transitionTypes=null,i}function j(){}function ve(n){n!==Xo&&n.next===null&&(Xo===null?Wo=Xo=n:Xo=Xo.next=n),Vu=!0,zh||(zh=!0,Se())}function fe(n,i){if(!Bh&&Vu){Bh=!0;do for(var a=!1,u=Wo;u!==null;){if(!i)if(n!==0){var f=u.pendingLanes;if(f===0)var h=0;else{var E=u.suspendedLanes,U=u.pingedLanes;h=(1<<31-Ai(42|n)+1)-1,h&=f&~(E&~U),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(a=!0,ce(u,h))}else h=Ut,h=v(u,u===on?h:0,u.cancelPendingCommit!==null||u.timeoutHandle!==Zs),(h&3)===0||T(u,h)||(a=!0,ce(u,h));u=u.next}while(a);Bh=!1}}function Ee(){G()}function G(){Vu=zh=!1;var n=0;Qs!==0&&cS()&&(n=Qs);for(var i=yi(),a=null,u=Wo;u!==null;){var f=u.next,h=X(u,i);h===0?(u.next=null,a===null?Wo=f:a.next=f,f===null&&(Xo=a)):(a=u,(n!==0||(h&3)!==0)&&(Vu=!0)),u=f}xn!==0&&xn!==5||fe(n,!1),Qs!==0&&(Qs=0)}function X(n,i){for(var a=n.suspendedLanes,u=n.pingedLanes,f=n.expirationTimes,h=n.pendingLanes&-62914561;0<h;){var E=31-Ai(h),U=1<<E,oe=f[E];oe===-1?((U&a)===0||(U&u)!==0)&&(f[E]=I(U,i)):oe<=i&&(n.expiredLanes|=U),h&=~U}if(i=on,a=Ut,a=v(n,n===i?a:0,n.cancelPendingCommit!==null||n.timeoutHandle!==Zs),u=n.callbackNode,a===0||n===i&&(tn===2||tn===9)||n.cancelPendingCommit!==null)return u!==null&&u!==null&&Dh(u),n.callbackNode=null,n.callbackPriority=0;if((a&3)===0||T(n,a)){if(i=a&-a,i===n.callbackPriority)return i;switch(u!==null&&Dh(u),H(a)){case 2:case 8:a=V1;break;case 32:a=kh;break;case 268435456:a=G1;break;default:a=kh}return u=Y.bind(null,n),a=Ou(a,u),n.callbackPriority=i,n.callbackNode=a,i}return u!==null&&u!==null&&Dh(u),n.callbackPriority=2,n.callbackNode=null,2}function Y(n,i){if(xn!==0&&xn!==5)return n.callbackNode=null,n.callbackPriority=0,null;var a=n.callbackNode;if(Ja()&&n.callbackNode!==a)return null;var u=Ut;return u=v(n,n===on?u:0,n.cancelPendingCommit!==null||n.timeoutHandle!==Zs),u===0?null:(V0(n,u,i),X(n,yi()),n.callbackNode!=null&&n.callbackNode===a?Y.bind(null,n):null)}function ce(n,i){if(Ja())return null;V0(n,i,!0)}function Se(){yS?bS(function(){(Dt&6)!==0?Ou(Ov,Ee):G()}):Ou(Ov,Ee)}function k(){if(Qs===0){var n=eo;n===0&&(n=ku,ku<<=1,(ku&261888)===0&&(ku=256)),Qs=n}return Qs}function te(n,i){if(rl===null){var a=rl=[];Hh=0,eo=k(),qo={status:"pending",value:void 0,then:function(u){a.push(u)}}}return Hh++,i.then(ue,ue),i}function ue(){if(--Hh===0&&(il=null,rl!==null)){qo!==null&&(qo.status="fulfilled");var n=rl;rl=null,eo=0,qo=null;for(var i=0;i<n.length;i++)(0,n[i])()}}function be(n,i){var a=[],u={status:"pending",value:null,reason:null,then:function(f){a.push(f)}};return n.then(function(){u.status="fulfilled",u.value=i;for(var f=0;f<a.length;f++)(0,a[f])(i)},function(f){for(u.status="rejected",u.reason=f,f=0;f<a.length;f++)(0,a[f])(void 0)}),u}function ge(){var n=to.current;return n!==null?n:on.pooledCache}function Me(n,i){i===null?M(to,to.current):M(to,i.pool)}function Je(){var n=ge();return n===null?null:{parent:gr?_n._currentValue:_n._currentValue2,pool:n}}function de(n,i){if(Ci(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),u=Object.keys(i);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var f=a[u];if(!$1.call(i,f)||!Ci(n[f],i[f]))return!1}return!0}function Re(n){return n=n.status,n==="fulfilled"||n==="rejected"}function ze(n,i,a){switch(a=n[a],a===void 0?n.push(i):a!==i&&(i.then(j,j),i=a),i.status){case"fulfilled":return i.value;case"rejected":throw n=i.reason,st(n),n===void 0&&!("reason"in i)?Error(o(600)):n;default:if(typeof i.status=="string")i.then(j,j);else{if(n=on,n!==null&&100<n.shellSuspendCounter)throw Error(o(482));n=i,n.status="pending",n.then(function(u){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=u}},function(u){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=u}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw n=i.reason,st(n),n}throw no=i,$o}}function xe(n){try{var i=n._init;return i(n._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(no=a,$o):a}}function it(){if(no===null)throw Error(o(459));var n=no;return no=null,n}function st(n){if(n===$o||n===Gu)throw Error(o(483))}function Tt(n){var i=sl;return sl+=1,Yo===null&&(Yo=[]),ze(Yo,n,i)}function en(n,i){i=i.props.ref,n.ref=i!==void 0?i:null}function xt(n,i){throw i.$$typeof===$x?Error(o(525)):(n=Object.prototype.toString.call(i),Error(o(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n)))}function pi(n){function i(ie,$){if(n){var ae=ie.deletions;ae===null?(ie.deletions=[$],ie.flags|=16):ae.push($)}}function a(ie,$){if(!n)return null;for(;$!==null;)i(ie,$),$=$.sibling;return null}function u(ie){for(var $=new Map;ie!==null;)ie.key===null?$.set(ie.index,ie):$.set(ie.key,ie),ie=ie.sibling;return $}function f(ie,$){return ie=qr(ie,$),ie.index=0,ie.sibling=null,ie}function h(ie,$,ae){return ie.index=ae,n?(ae=ie.alternate,ae!==null?(ae=ae.index,ae<$?(ie.flags|=2,$):ae):(ie.flags|=134217730,$)):(ie.flags|=1048576,$)}function E(ie){return n&&ie.alternate===null&&(ie.flags|=134217730),ie}function U(ie,$,ae,Ae){return $===null||$.tag!==6?($=mh(ae,ie.mode,Ae),$.return=ie,$):($=f($,ae),$.return=ie,$)}function oe(ie,$,ae,Ae){var ft=ae.type;return ft===Uo?(ie=Te(ie,$,ae.props.children,Ae,ae.key),en(ie,ae),ie):$!==null&&($.elementType===ft||typeof ft=="object"&&ft!==null&&ft.$$typeof===vs&&xe(ft)===$.type)?($=f($,ae.props),en($,ae),$.return=ie,$):($=Cu(ae.type,ae.key,ae.props,null,ie.mode,Ae),en($,ae),$.return=ie,$)}function ye(ie,$,ae,Ae){return $===null||$.tag!==4||$.stateNode.containerInfo!==ae.containerInfo||$.stateNode.implementation!==ae.implementation?($=gh(ae,ie.mode,Ae),$.return=ie,$):($=f($,ae.children||[]),$.return=ie,$)}function Te(ie,$,ae,Ae,ft){return $===null||$.tag!==7?($=Js(ae,ie.mode,Ae,ft),$.return=ie,$):($=f($,ae),$.return=ie,$)}function ke(ie,$,ae){if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return $=mh(""+$,ie.mode,ae),$.return=ie,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case Pu:return ae=Cu($.type,$.key,$.props,null,ie.mode,ae),en(ae,$),ae.return=ie,ae;case Fo:return $=gh($,ie.mode,ae),$.return=ie,$;case vs:return $=xe($),ke(ie,$,ae)}if(Iu($)||g($))return $=Js($,ie.mode,ae,null),$.return=ie,$;if(typeof $.then=="function")return ke(ie,Tt($),ae);if($.$$typeof===$r)return ke(ie,pe(ie,$),ae);xt(ie,$)}return null}function We(ie,$,ae,Ae){var ft=$!==null?$.key:null;if(typeof ae=="string"&&ae!==""||typeof ae=="number"||typeof ae=="bigint")return ft!==null?null:U(ie,$,""+ae,Ae);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case Pu:return ae.key===ft?oe(ie,$,ae,Ae):null;case Fo:return ae.key===ft?ye(ie,$,ae,Ae):null;case vs:return ae=xe(ae),We(ie,$,ae,Ae)}if(Iu(ae)||g(ae))return ft!==null?null:Te(ie,$,ae,Ae,null);if(typeof ae.then=="function")return We(ie,$,Tt(ae),Ae);if(ae.$$typeof===$r)return We(ie,$,pe(ie,ae),Ae);xt(ie,ae)}return null}function It(ie,$,ae,Ae,ft){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number"||typeof Ae=="bigint")return ie=ie.get(ae)||null,U($,ie,""+Ae,ft);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case Pu:return ie=ie.get(Ae.key===null?ae:Ae.key)||null,oe($,ie,Ae,ft);case Fo:return ie=ie.get(Ae.key===null?ae:Ae.key)||null,ye($,ie,Ae,ft);case vs:return Ae=xe(Ae),It(ie,$,ae,Ae,ft)}if(Iu(Ae)||g(Ae))return ie=ie.get(ae)||null,Te($,ie,Ae,ft,null);if(typeof Ae.then=="function")return It(ie,$,ae,Tt(Ae),ft);if(Ae.$$typeof===$r)return It(ie,$,ae,pe($,Ae),ft);xt($,Ae)}return null}function Wt(ie,$,ae,Ae){for(var ft=null,Sn=null,mt=$,jt=$=0,Nn=null;mt!==null&&jt<ae.length;jt++){mt.index>jt?(Nn=mt,mt=null):Nn=mt.sibling;var Vt=We(ie,mt,ae[jt],Ae);if(Vt===null){mt===null&&(mt=Nn);break}n&&mt&&Vt.alternate===null&&i(ie,mt),$=h(Vt,$,jt),Sn===null?ft=Vt:Sn.sibling=Vt,Sn=Vt,mt=Nn}if(jt===ae.length)return a(ie,mt),At&&le(ie,jt),ft;if(mt===null){for(;jt<ae.length;jt++)mt=ke(ie,ae[jt],Ae),mt!==null&&($=h(mt,$,jt),Sn===null?ft=mt:Sn.sibling=mt,Sn=mt);return At&&le(ie,jt),ft}for(mt=u(mt);jt<ae.length;jt++)Nn=It(mt,ie,jt,ae[jt],Ae),Nn!==null&&(n&&(Vt=Nn.alternate,Vt!==null&&mt.delete(Vt.key===null?jt:Vt.key)),$=h(Nn,$,jt),Sn===null?ft=Nn:Sn.sibling=Nn,Sn=Nn);return n&&mt.forEach(function(As){return i(ie,As)}),At&&le(ie,jt),ft}function Es(ie,$,ae,Ae){if(ae==null)throw Error(o(151));for(var ft=null,Sn=null,mt=$,jt=$=0,Nn=null,Vt=ae.next();mt!==null&&!Vt.done;jt++,Vt=ae.next()){mt.index>jt?(Nn=mt,mt=null):Nn=mt.sibling;var As=We(ie,mt,Vt.value,Ae);if(As===null){mt===null&&(mt=Nn);break}n&&mt&&As.alternate===null&&i(ie,mt),$=h(As,$,jt),Sn===null?ft=As:Sn.sibling=As,Sn=As,mt=Nn}if(Vt.done)return a(ie,mt),At&&le(ie,jt),ft;if(mt===null){for(;!Vt.done;jt++,Vt=ae.next())Vt=ke(ie,Vt.value,Ae),Vt!==null&&($=h(Vt,$,jt),Sn===null?ft=Vt:Sn.sibling=Vt,Sn=Vt);return At&&le(ie,jt),ft}for(mt=u(mt);!Vt.done;jt++,Vt=ae.next())Vt=It(mt,ie,jt,Vt.value,Ae),Vt!==null&&(n&&(Nn=Vt.alternate,Nn!==null&&mt.delete(Nn.key===null?jt:Nn.key)),$=h(Vt,$,jt),Sn===null?ft=Vt:Sn.sibling=Vt,Sn=Vt);return n&&mt.forEach(function(tM){return i(ie,tM)}),At&&le(ie,jt),ft}function lo(ie,$,ae,Ae){if(typeof ae=="object"&&ae!==null&&ae.type===Uo&&ae.key===null&&ae.props.ref===void 0&&(ae=ae.props.children),typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case Pu:e:{for(var ft=ae.key;$!==null;){if($.key===ft){if(ft=ae.type,ft===Uo){if($.tag===7){a(ie,$.sibling),Ae=f($,ae.props.children),en(Ae,ae),Ae.return=ie,ie=Ae;break e}}else if($.elementType===ft||typeof ft=="object"&&ft!==null&&ft.$$typeof===vs&&xe(ft)===$.type){a(ie,$.sibling),Ae=f($,ae.props),en(Ae,ae),Ae.return=ie,ie=Ae;break e}a(ie,$);break}else i(ie,$);$=$.sibling}ae.type===Uo?(Ae=Js(ae.props.children,ie.mode,Ae,ae.key),en(Ae,ae),Ae.return=ie,ie=Ae):(Ae=Cu(ae.type,ae.key,ae.props,null,ie.mode,Ae),en(Ae,ae),Ae.return=ie,ie=Ae)}return E(ie);case Fo:e:{for(ft=ae.key;$!==null;){if($.key===ft)if($.tag===4&&$.stateNode.containerInfo===ae.containerInfo&&$.stateNode.implementation===ae.implementation){a(ie,$.sibling),Ae=f($,ae.children||[]),Ae.return=ie,ie=Ae;break e}else{a(ie,$);break}else i(ie,$);$=$.sibling}Ae=gh(ae,ie.mode,Ae),Ae.return=ie,ie=Ae}return E(ie);case vs:return ae=xe(ae),lo(ie,$,ae,Ae)}if(Iu(ae))return Wt(ie,$,ae,Ae);if(g(ae)){if(ft=g(ae),typeof ft!="function")throw Error(o(150));return ae=ft.call(ae),Es(ie,$,ae,Ae)}if(typeof ae.then=="function")return lo(ie,$,Tt(ae),Ae);if(ae.$$typeof===$r)return lo(ie,$,pe(ie,ae),Ae);xt(ie,ae)}return typeof ae=="string"&&ae!==""||typeof ae=="number"||typeof ae=="bigint"?(ae=""+ae,$!==null&&$.tag===6?(a(ie,$.sibling),Ae=f($,ae),Ae.return=ie,ie=Ae):(a(ie,$),Ae=mh(ae,ie.mode,Ae),Ae.return=ie,ie=Ae),E(ie)):a(ie,$)}return function(ie,$,ae,Ae){try{sl=0;var ft=lo(ie,$,ae,Ae);return Yo=null,ft}catch(mt){if(mt===$o||mt===Gu)throw mt;var Sn=t(29,mt,null,ie.mode);return Sn.lanes=Ae,Sn.return=ie,Sn}}}function Ht(){for(var n=jo,i=Gh=jo=0;i<n;){var a=qi[i];qi[i++]=null;var u=qi[i];qi[i++]=null;var f=qi[i];qi[i++]=null;var h=qi[i];if(qi[i++]=null,u!==null&&f!==null){var E=u.pending;E===null?f.next=f:(f.next=E.next,E.next=f),u.pending=f}h!==0&&vn(a,f,h)}}function pt(n,i,a,u){qi[jo++]=n,qi[jo++]=i,qi[jo++]=a,qi[jo++]=u,Gh|=u,n.lanes|=u,n=n.alternate,n!==null&&(n.lanes|=u)}function zt(n,i,a,u){return pt(n,i,a,u),Kn(n)}function dn(n,i){return pt(n,null,null,i),Kn(n)}function vn(n,i,a){n.lanes|=a;var u=n.alternate;u!==null&&(u.lanes|=a);for(var f=!1,h=n.return;h!==null;)h.childLanes|=a,u=h.alternate,u!==null&&(u.childLanes|=a),h.tag===22&&(n=h.stateNode,n===null||n._visibility&1||(f=!0)),n=h,h=h.return;return n.tag===3?(h=n.stateNode,f&&i!==null&&(f=31-Ai(a),n=h.hiddenUpdates,u=n[f],u===null?n[f]=[i]:u.push(i),i.lane=a|536870912),h):null}function Kn(n){if(50<fl)throw fl=0,rc=null,Error(o(185));for(var i=n.return;i!==null;)n=i,i=n.return;return n.tag===3?n.stateNode:null}function mi(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ki(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function si(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function On(n,i,a){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Dt&2)!==0){var f=u.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),u.pending=i,i=Kn(n),vn(n,null,a),i}return pt(n,u,i,a),Kn(n)}function Hr(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194048)!==0)){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,L(n,a)}}function fs(n,i){var a=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var f=null,h=null;if(a=a.firstBaseUpdate,a!==null){do{var E={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};h===null?f=h=E:h=h.next=E,a=a.next}while(a!==null);h===null?f=h=i:h=h.next=i}else f=h=i;a={baseState:u.baseState,firstBaseUpdate:f,lastBaseUpdate:h,shared:u.shared,callbacks:u.callbacks},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function dr(){if(Wh){var n=qo;if(n!==null)throw n}}function Vr(n,i,a,u){Wh=!1;var f=n.updateQueue;xs=!1;var h=f.firstBaseUpdate,E=f.lastBaseUpdate,U=f.shared.pending;if(U!==null){f.shared.pending=null;var oe=U,ye=oe.next;oe.next=null,E===null?h=ye:E.next=ye,E=oe;var Te=n.alternate;Te!==null&&(Te=Te.updateQueue,U=Te.lastBaseUpdate,U!==E&&(U===null?Te.firstBaseUpdate=ye:U.next=ye,Te.lastBaseUpdate=oe))}if(h!==null){var ke=f.baseState;E=0,Te=ye=oe=null,U=h;do{var We=U.lane&-536870913,It=We!==U.lane;if(It?(Ut&We)===We:(u&We)===We){We!==0&&We===eo&&(Wh=!0),Te!==null&&(Te=Te.next={lane:0,tag:U.tag,payload:U.payload,callback:null,next:null});e:{var Wt=n,Es=U;We=i;var lo=a;switch(Es.tag){case 1:if(Wt=Es.payload,typeof Wt=="function"){ke=Wt.call(lo,ke,We);break e}ke=Wt;break e;case 3:Wt.flags=Wt.flags&-65537|128;case 0:if(Wt=Es.payload,We=typeof Wt=="function"?Wt.call(lo,ke,We):Wt,We==null)break e;ke=yh({},ke,We);break e;case 2:xs=!0}}We=U.callback,We!==null&&(n.flags|=64,It&&(n.flags|=8192),It=f.callbacks,It===null?f.callbacks=[We]:It.push(We))}else It={lane:We,tag:U.tag,payload:U.payload,callback:U.callback,next:null},Te===null?(ye=Te=It,oe=ke):Te=Te.next=It,E|=We;if(U=U.next,U===null){if(U=f.shared.pending,U===null)break;It=U,U=It.next,It.next=null,f.lastBaseUpdate=It,f.shared.pending=null}}while(!0);Te===null&&(oe=ke),f.baseState=oe,f.firstBaseUpdate=ye,f.lastBaseUpdate=Te,h===null&&(f.shared.lanes=0),ws|=E,n.lanes=E,n.memoizedState=ke}}function Ao(n,i){if(typeof n!="function")throw Error(o(191,n));n.call(i)}function Gr(n,i){var a=n.callbacks;if(a!==null)for(n.callbacks=null,n=0;n<a.length;n++)Ao(a[n],i)}function ds(n,i){n=Kr,M(Xu,n),M(Ss,i),Kr=n|i.baseLanes}function A(){M(Xu,Kr),M(Ss,Ss.current)}function V(){Kr=Xu.current,S(Ss),S(Xu)}function ne(n){var i=n.alternate;M(Jn,Jn.current&1),M(jn,n),ai===null&&(i===null||Ss.current!==null||i.memoizedState!==null)&&(ai=n)}function J(n){M(Jn,Jn.current),M(jn,n),ai===null&&(ai=n)}function ee(n){n.tag===22?(M(Jn,Jn.current),M(jn,n),ai===null&&(ai=n)):we()}function we(){M(Jn,Jn.current),M(jn,jn.current)}function Fe(n){S(jn),ai===n&&(ai=null),S(Jn)}function Ce(n,i){M(jn,jn.current),M(Jn,i)}function Ue(n){S(Jn),S(jn),ai===n&&(ai=null)}function Ze(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Ch(a)||Ph(a)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!=="independent"){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function He(){throw Error(o(321))}function je(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!Ci(n[a],i[a]))return!1;return!0}function Ie(n,i,a,u,f,h){return Zr=h,St=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,ct.H=n===null||n.memoizedState===null?Wv:Xv,ro=!1,h=a(u,f),ro=!1,Jo&&(h=Zt(i,a,u,f)),bt(n),h}function bt(n){ct.H=Yu;var i=rn!==null&&rn.next!==null;if(Zr=0,Cn=rn=St=null,qu=!1,ol=0,Zo=null,i)throw Error(o(300));n===null||Pn||(n=n.dependencies,n!==null&&Jt(n)&&(Pn=!0))}function Zt(n,i,a,u){St=n;var f=0;do{if(Jo&&(Zo=null),ol=0,Jo=!1,25<=f)throw Error(o(301));if(f+=1,Cn=rn=null,n.updateQueue!=null){var h=n.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}ct.H=K1,h=i(a,u)}while(Jo);return h}function Ct(){var n=ct.H,i=n.useState()[0];return i=typeof i.then=="function"?wn(i):i,n=n.useState()[0],(rn!==null?rn.memoizedState:null)!==n&&(St.flags|=1024),i}function Bt(){var n=$u!==0;return $u=0,n}function sn(n,i,a){i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~a}function Ge(n){if(qu){for(n=n.memoizedState;n!==null;){var i=n.queue;i!==null&&(i.pending=null),n=n.next}qu=!1}Zr=0,Cn=rn=St=null,Jo=!1,ol=$u=0,Zo=null}function Gt(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Cn===null?St.memoizedState=Cn=n:Cn=Cn.next=n,Cn}function ot(){if(rn===null){var n=St.alternate;n=n!==null?n.memoizedState:null}else n=rn.next;var i=Cn===null?St.memoizedState:Cn.next;if(i!==null)Cn=i,rn=n;else{if(n===null)throw St.alternate===null?Error(o(467)):Error(o(310));rn=n,n={memoizedState:rn.memoizedState,baseState:rn.baseState,baseQueue:rn.baseQueue,queue:rn.queue,next:null},Cn===null?St.memoizedState=Cn=n:Cn=Cn.next=n}return Cn}function gi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function wn(n){var i=ol;return ol+=1,Zo===null&&(Zo=[]),n=ze(Zo,n,i),i=St,(Cn===null?i.memoizedState:Cn.next)===null&&(i=i.alternate,ct.H=i===null||i.memoizedState===null?Wv:Xv),n}function Wr(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return wn(n);if(n.$$typeof===Jx)return;if(n.$$typeof===$r)return lt(n)}throw Error(o(438,String(n)))}function Bi(n){var i=null,a=St.updateQueue;if(a!==null&&(i=a.memoCache),i==null){var u=St.alternate;u!==null&&(u=u.updateQueue,u!==null&&(u=u.memoCache,u!=null&&(i={data:u.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),a===null&&(a=gi(),St.updateQueue=a),a.memoCache=i,a=i.data[i.index],a===void 0)for(a=i.data[i.index]=Array(n),u=0;u<n;u++)a[u]=jx;return i.index++,a}function Wn(n,i){return typeof i=="function"?i(n):i}function Pt(n){var i=ot();return Tn(i,rn,n)}function Tn(n,i,a){var u=n.queue;if(u===null)throw Error(o(311));u.lastRenderedReducer=a;var f=n.baseQueue,h=u.pending;if(h!==null){if(f!==null){var E=f.next;f.next=h.next,h.next=E}i.baseQueue=f=h,u.pending=null}if(h=n.baseState,f===null)n.memoizedState=h;else{i=f.next;var U=E=null,oe=null,ye=i,Te=!1;do{var ke=ye.lane&-536870913;if(ke!==ye.lane?(Ut&ke)===ke:(Zr&ke)===ke){var We=ye.revertLane;if(We===0)oe!==null&&(oe=oe.next={lane:0,revertLane:0,gesture:null,action:ye.action,hasEagerState:ye.hasEagerState,eagerState:ye.eagerState,next:null}),ke===eo&&(Te=!0);else if((Zr&We)===We){ye=ye.next,We===eo&&(Te=!0);continue}else ke={lane:0,revertLane:ye.revertLane,gesture:null,action:ye.action,hasEagerState:ye.hasEagerState,eagerState:ye.eagerState,next:null},oe===null?(U=oe=ke,E=h):oe=oe.next=ke,St.lanes|=We,ws|=We;ke=ye.action,ro&&a(h,ke),h=ye.hasEagerState?ye.eagerState:a(h,ke)}else We={lane:ke,revertLane:ye.revertLane,gesture:ye.gesture,action:ye.action,hasEagerState:ye.hasEagerState,eagerState:ye.eagerState,next:null},oe===null?(U=oe=We,E=h):oe=oe.next=We,St.lanes|=ke,ws|=ke;ye=ye.next}while(ye!==null&&ye!==i);if(oe===null?E=h:oe.next=U,!Ci(h,n.memoizedState)&&(Pn=!0,Te&&(a=qo,a!==null)))throw a;n.memoizedState=h,n.baseState=E,n.baseQueue=oe,u.lastRenderedState=h}return f===null&&(u.lanes=0),[n.memoizedState,u.dispatch]}function oi(n){var i=ot(),a=i.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=n;var u=a.dispatch,f=a.pending,h=i.memoizedState;if(f!==null){a.pending=null;var E=f=f.next;do h=n(h,E.action),E=E.next;while(E!==f);Ci(h,i.memoizedState)||(Pn=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),a.lastRenderedState=h}return[h,u]}function nn(n,i,a){var u=St,f=ot(),h=At;if(h){if(a===void 0)throw Error(o(407));a=a()}else a=i();var E=!Ci((rn||f).memoizedState,a);if(E&&(f.memoizedState=a,Pn=!0),f=f.queue,Md(Ha.bind(null,u,f,n),[n]),n=f.getSnapshot!==i||E||Cn!==null&&(Cn.memoizedState.tag&1)!==0,Ro(n?9:8,{destroy:void 0},Mi.bind(null,u,f,a,i),null),n){if(u.flags|=2048,on===null)throw Error(o(349));h||(Zr&127)!==0||En(u,i,a)}return a}function En(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=St.updateQueue,i===null?(i=gi(),St.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Mi(n,i,a,u){i.value=a,i.getSnapshot=u,mg(i)&&gg(n)}function Ha(n,i,a){return a(function(){mg(i)&&gg(n)})}function mg(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!Ci(n,a)}catch{return!0}}function gg(n){var i=dn(n,2);i!==null&&vi(i,n,2)}function xd(n){var i=Gt();if(typeof n=="function"){var a=n;if(n=a(),ro){Z(!0);try{a()}finally{Z(!1)}}}return i.memoizedState=i.baseState=n,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wn,lastRenderedState:n},i}function vg(n,i,a,u){return n.baseState=a,Tn(n,rn,typeof u=="function"?u:Wn)}function _x(n,i,a,u,f){if(hu(n))throw Error(o(485));if(n=i.action,n!==null){var h={payload:f,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(E){h.listeners.push(E)}};ct.T!==null?a(!0):h.isTransition=!1,u(h),a=i.pending,a===null?(h.next=i.pending=h,yg(i,h)):(h.next=a.next,i.pending=a.next=h)}}function yg(n,i){var a=i.action,u=i.payload,f=n.state;if(i.isTransition){var h=ct.T,E={};E.types=h!==null?h.types:null,ct.T=E;try{var U=a(f,u),oe=ct.S;oe!==null&&oe(E,U),bg(n,i,U)}catch(ye){Sd(n,i,ye)}finally{h!==null&&E.types!==null&&(h.types=E.types),ct.T=h}}else try{h=a(f,u),bg(n,i,h)}catch(ye){Sd(n,i,ye)}}function bg(n,i,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(u){_g(n,i,u)},function(u){return Sd(n,i,u)}):_g(n,i,a)}function _g(n,i,a){i.status="fulfilled",i.value=a,xg(i),n.state=a,i=n.pending,i!==null&&(a=i.next,a===i?n.pending=null:(a=a.next,i.next=a,yg(n,a)))}function Sd(n,i,a){var u=n.pending;if(n.pending=null,u!==null){u=u.next;do i.status="rejected",i.reason=a,xg(i),i=i.next;while(i!==u)}n.action=null}function xg(n){n=n.listeners;for(var i=0;i<n.length;i++)(0,n[i])()}function Sg(n,i){return i}function Mg(n,i){if(At){var a=on.formState;if(a!==null){e:{var u=St;if(At){if(hn){var f=i1(hn,Xi);if(f){hn=Av(f),u=r1(f);break e}}qe(u)}u=!1}u&&(i=a[0])}}a=Gt(),a.memoizedState=a.baseState=i,u={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sg,lastRenderedState:i},a.queue=u,a=Hg.bind(null,St,u),u.dispatch=a,u=xd(!1);var h=Ad.bind(null,St,!1,u.queue);return u=Gt(),f={state:i,dispatch:null,action:n,pending:null},u.queue=f,a=_x.bind(null,St,f,h,a),f.dispatch=a,u.memoizedState=n,[i,a,!1]}function wg(n){var i=ot();return Tg(i,rn,n)}function Tg(n,i,a){if(i=Tn(n,i,Sg)[0],n=Pt(Wn)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var u=wn(i)}catch(E){throw E===$o?Gu:E}else u=i;i=ot();var f=i.queue,h=f.dispatch;return a!==i.memoizedState&&(St.flags|=2048,Ro(9,{destroy:void 0},xx.bind(null,f,a),null)),[u,h,n]}function xx(n,i){n.action=i}function Eg(n){var i=ot(),a=rn;if(a!==null)return Tg(i,a,n);ot(),i=i.memoizedState,a=ot();var u=a.queue.dispatch;return a.memoizedState=n,[i,u,!1]}function Ro(n,i,a,u){return n={tag:n,create:a,deps:u,inst:i,next:null},i=St.updateQueue,i===null&&(i=gi(),St.updateQueue=i),a=i.lastEffect,a===null?i.lastEffect=n.next=n:(u=a.next,a.next=n,n.next=u,i.lastEffect=n),n}function Ag(){return ot().memoizedState}function fu(n,i,a,u){var f=Gt();St.flags|=n,f.memoizedState=Ro(1|i,{destroy:void 0},a,u===void 0?null:u)}function du(n,i,a,u){var f=ot();u=u===void 0?null:u;var h=f.memoizedState.inst;rn!==null&&u!==null&&je(u,rn.memoizedState.deps)?f.memoizedState=Ro(i,h,a,u):(St.flags|=n,f.memoizedState=Ro(1|i,h,a,u))}function Rg(n,i){fu(8390656,8,n,i)}function Md(n,i){du(2048,8,n,i)}function Sx(n){St.flags|=4;var i=St.updateQueue;if(i===null)i=gi(),St.updateQueue=i,i.events=[n];else{var a=i.events;a===null?i.events=[n]:a.push(n)}}function Cg(n){var i=ot().memoizedState;return Sx({ref:i,nextImpl:n}),function(){if((Dt&2)!==0)throw Error(o(440));return i.impl.apply(void 0,arguments)}}function Pg(n,i){return du(4,2,n,i)}function Ig(n,i){return du(4,4,n,i)}function Ng(n,i){if(typeof i=="function"){n=n();var a=i(n);return function(){typeof a=="function"?a():i(null)}}if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Lg(n,i,a){a=a!=null?a.concat([n]):null,du(4,4,Ng.bind(null,i,n),a)}function wd(){}function Dg(n,i){var a=ot();i=i===void 0?null:i;var u=a.memoizedState;return i!==null&&je(i,u[1])?u[0]:(a.memoizedState=[n,i],n)}function kg(n,i){var a=ot();i=i===void 0?null:i;var u=a.memoizedState;if(i!==null&&je(i,u[1]))return u[0];if(u=n(),ro){Z(!0);try{n()}finally{Z(!1)}}return a.memoizedState=[u,i],u}function Td(n,i,a){return a===void 0||(Zr&1073741824)!==0&&(Ut&261930)===0?n.memoizedState=i:(n.memoizedState=a,n=H0(),St.lanes|=n,ws|=n,a)}function Fg(n,i,a,u){return Ci(a,i)?a:Ss.current!==null?(n=Td(n,a,u),Ci(n,i)||(Pn=!0),n):(Zr&106)===0||(Zr&1073741824)!==0&&(Ut&261930)===0?(Pn=!0,n.memoizedState=a):(n=H0(),St.lanes|=n,ws|=n,i)}function Ug(n,i,a,u,f){var h=Yr();zn(h!==0&&8>h?h:8);var E=ct.T,U={};U.types=E!==null?E.types:null,ct.T=U,Ad(n,!1,i,a);try{var oe=f(),ye=ct.S;if(ye!==null&&ye(U,oe),oe!==null&&typeof oe=="object"&&typeof oe.then=="function"){var Te=be(oe,u);Va(n,i,Te,Ti(n))}else Va(n,i,u,Ti(n))}catch(ke){Va(n,i,{then:function(){},status:"rejected",reason:ke},Ti())}finally{zn(h),E!==null&&U.types!==null&&(E.types=U.types),ct.T=E}}function Og(n){var i=n.memoizedState;if(i!==null)return i;i={memoizedState:Oo,baseState:Oo,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wn,lastRenderedState:Oo},next:null};var a={};return i.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wn,lastRenderedState:a},next:null},n.memoizedState=i,n=n.alternate,n!==null&&(n.memoizedState=i),i}function Ed(){return lt(jr)}function zg(){return ot().memoizedState}function Bg(){return ot().memoizedState}function Mx(n){for(var i=n.return;i!==null;){switch(i.tag){case 24:case 3:var a=Ti();n=si(a);var u=On(i,n,a);u!==null&&(vi(u,i,a),Hr(u,i,a)),i={cache:nt()},n.payload=i;return}i=i.return}}function wx(n,i,a){var u=Ti();a={lane:u,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},hu(n)?Vg(i,a):(a=zt(n,i,a,u),a!==null&&(vi(a,n,u),Gg(a,i,u)))}function Hg(n,i,a){var u=Ti();Va(n,i,a,u)}function Va(n,i,a,u){var f={lane:u,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(hu(n))Vg(i,f);else{var h=n.alternate;if(n.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var E=i.lastRenderedState,U=h(E,a);if(f.hasEagerState=!0,f.eagerState=U,Ci(U,E))return pt(n,i,f,0),on===null&&Ht(),!1}catch{}if(a=zt(n,i,f,u),a!==null)return vi(a,n,u),Gg(a,i,u),!0}return!1}function Ad(n,i,a,u){if(u={lane:2,revertLane:k(),gesture:null,action:u,hasEagerState:!1,eagerState:null,next:null},hu(n)){if(i)throw Error(o(479))}else i=zt(n,a,u,2),i!==null&&vi(i,n,2)}function hu(n){var i=n.alternate;return n===St||i!==null&&i===St}function Vg(n,i){Jo=qu=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Gg(n,i,a){if((a&4194048)!==0){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,L(n,a)}}function Rd(n,i,a,u){i=n.memoizedState,a=a(u,i),a=a==null?i:yh({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}function Wg(n,i,a,u,f,h,E){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,h,E):i.prototype&&i.prototype.isPureReactComponent?!de(a,u)||!de(f,h):!0}function Xg(n,i,a,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,u),i.state!==n&&Xh.enqueueReplaceState(i,i.state,null)}function js(n,i){var a=i;if("ref"in i){a={};for(var u in i)u!=="ref"&&(a[u]=i[u])}if(n=n.defaultProps){a===i&&(a=yh({},a));for(var f in n)a[f]===void 0&&(a[f]=n[f])}return a}function pu(n,i){try{var a=n.onUncaughtError;a(i.value,{componentStack:i.stack})}catch(u){setTimeout(function(){throw u})}}function qg(n,i,a){try{var u=n.onCaughtError;u(a.value,{componentStack:a.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function Cd(n,i,a){return a=si(a),a.tag=3,a.payload={element:null},a.callback=function(){pu(n,i)},a}function $g(n){return n=si(n),n.tag=3,n}function Yg(n,i,a,u){var f=a.type.getDerivedStateFromError;if(typeof f=="function"){var h=u.value;n.payload=function(){return f(h)},n.callback=function(){qg(i,a,u)}}var E=a.stateNode;E!==null&&typeof E.componentDidCatch=="function"&&(n.callback=function(){qg(i,a,u),typeof f!="function"&&(Ts===null?Ts=new Set([this]):Ts.add(this));var U=u.stack;this.componentDidCatch(u.value,{componentStack:U!==null?U:""})})}function Tx(n,i,a,u,f){if(a.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){if(i=a.alternate,i!==null&&z(i,a,f,!0),a=jn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ai===null?Au():a.alternate===null&&An===0&&(An=3),a.flags&=-257,a.flags|=65536,a.lanes=f,u===Wu?a.flags|=16384:(i=a.updateQueue,i===null?a.updateQueue=new Set([u]):i.add(u),hh(n,u,f)),!1;case 22:return a.flags|=65536,u===Wu?a.flags|=16384:(i=a.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([u])},a.updateQueue=i):(a=i.retryQueue,a===null?i.retryQueue=new Set([u]):a.add(u)),hh(n,u,f)),!1}throw Error(o(435,a.tag))}return hh(n,u,f),Au(),!1}if(At)return i=jn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,u!==Oh&&(n=Error(o(422),{cause:u}),dt($e(n,a)))):(u!==Oh&&(i=Error(o(423),{cause:u}),dt($e(i,a))),n=n.current.alternate,n.flags|=65536,f&=-f,n.lanes|=f,u=$e(u,a),f=Cd(n.stateNode,u,f),fs(n,f),An!==4&&(An=2)),!1;var h=Error(o(520),{cause:u});if(h=$e(h,a),ul===null?ul=[h]:ul.push(h),An!==4&&(An=2),i===null)return!0;u=$e(u,a),a=i;do{switch(a.tag){case 3:return a.flags|=65536,n=f&-f,a.lanes|=n,n=Cd(a.stateNode,u,n),fs(a,n),!1;case 1:if(i=a.type,h=a.stateNode,(a.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Ts===null||!Ts.has(h))))return a.flags|=65536,f&=-f,a.lanes|=f,f=$g(f),Yg(f,n,a,u),fs(a,f),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}function kn(n,i,a,u){i.child=n===null?Gv(i,null,a,u):io(i,n.child,a,u)}function jg(n,i,a,u,f){a=a.render;var h=i.ref;if("ref"in u){var E={};for(var U in u)U!=="ref"&&(E[U]=u[U])}else E=u;return wt(i),u=Ie(n,i,a,E,h,f),U=Bt(),n!==null&&!Pn?(sn(n,i,f),Xr(n,i,f)):(At&&U&&Oe(i),i.flags|=1,kn(n,i,u,f),i.child)}function Jg(n,i,a,u,f){if(n===null){var h=a.type;return typeof h=="function"&&!ph(h)&&h.defaultProps===void 0&&a.compare===null?(i.tag=15,i.type=h,Zg(n,i,h,u,f)):(n=Cu(a.type,null,u,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(h=n.child,!Fd(n,f)){var E=h.memoizedProps;if(a=a.compare,a=a!==null?a:de,a(E,u)&&n.ref===i.ref)return Xr(n,i,f)}return i.flags|=1,n=qr(h,u),n.ref=i.ref,n.return=i,i.child=n}function Zg(n,i,a,u,f){if(n!==null){var h=n.memoizedProps;if(de(h,u)&&n.ref===i.ref)if(Pn=!1,i.pendingProps=u=h,Fd(n,f))(n.flags&131072)!==0&&(Pn=!0);else return i.lanes=n.lanes,Xr(n,i,f)}return Pd(n,i,a,u,f)}function Kg(n,i,a,u){var f=u.children,h=n!==null?n.memoizedState:null;if(n===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),u.mode==="hidden"){if((i.flags&128)!==0){if(h=h!==null?h.baseLanes|a:a,n!==null){for(u=i.child=n.child,f=0;u!==null;)f=f|u.lanes|u.childLanes,u=u.sibling;u=f&~h}else u=0,i.child=null;return Qg(n,i,h,a,u)}if((a&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},n!==null&&Me(i,h!==null?h.cachePool:null),h!==null?ds(i,h):A(),ee(i);else return u=i.lanes=536870912,Qg(n,i,h!==null?h.baseLanes|a:a,a,u)}else h!==null?(Me(i,h.cachePool),ds(i,h),we(),i.memoizedState=null):(n!==null&&Me(i,null),A(),we());return kn(n,i,f,a),i.child}function Ga(n,i){return n!==null&&n.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function Qg(n,i,a,u,f){var h=ge();return h=h===null?null:{parent:gr?_n._currentValue:_n._currentValue2,pool:h},i.memoizedState={baseLanes:a,cachePool:h},n!==null&&Me(i,null),A(),ee(i),n!==null&&z(n,i,u,!0),i.childLanes=f,null}function mu(n,i){return i=gu({mode:i.mode,children:i.children},n.mode),i.ref=n.ref,n.child=i,i.return=n,i}function e0(n,i,a){return io(i,n.child,null,a),n=mu(i,i.pendingProps),n.flags|=2,Fe(i),i.memoizedState=null,n}function Ex(n,i,a){var u=i.pendingProps,f=(i.flags&128)!==0;if(i.flags&=-129,n===null){if(At){if(u.mode==="hidden")return n=mu(i,u),i.lanes=536870912,n.memoizedState={baseLanes:0,cachePool:null},Ga(null,n);if(J(i),(n=hn)?(n=h1(n,Xi),n!==null&&(i.memoizedState={dehydrated:n,treeContext:ys!==null?{id:yr,overflow:br}:null,retryLane:536870912,hydrationErrors:null},a=iv(n),a.return=i,i.child=a,Bn=i,hn=null)):n=null,n===null)throw qe(i);return i.lanes=536870912,null}return mu(i,u)}var h=n.memoizedState;if(h!==null){var E=h.dehydrated;if(J(i),f)if(i.flags&256)i.flags&=-257,i=e0(n,i,a);else if(i.memoizedState!==null)i.child=n.child,i.flags|=128,i=null;else throw Error(o(558));else if(Pn||z(n,i,a,!1),f=(a&n.childLanes)!==0,Pn||f){if(Ss.current===null){if(u=on,u!==null&&(E=B(u,a),E!==0&&E!==h.retryLane))throw h.retryLane=E,dn(n,E),vi(u,n,E),qh;Au()}i=e0(n,i,a)}else n=h.treeContext,$n&&(hn=l1(E),Bn=i,At=!0,_s=null,Xi=!1,n!==null&&De(i,n)),i=mu(i,u),i.flags|=134221824;return i}return n=qr(n.child,{mode:u.mode,children:u.children}),n.ref=i.ref,i.child=n,n.return=i,n}function Co(n,i){var a=i.ref;if(a===null)n!==null&&n.ref!==null&&(i.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(o(284));(n===null||n.ref!==a)&&(i.flags|=4194816)}}function Pd(n,i,a,u,f){return wt(i),a=Ie(n,i,a,u,void 0,f),u=Bt(),n!==null&&!Pn?(sn(n,i,f),Xr(n,i,f)):(At&&u&&Oe(i),i.flags|=1,kn(n,i,a,f),i.child)}function t0(n,i,a,u,f,h){return wt(i),i.updateQueue=null,a=Zt(i,u,a,f),bt(n),u=Bt(),n!==null&&!Pn?(sn(n,i,h),Xr(n,i,h)):(At&&u&&Oe(i),i.flags|=1,kn(n,i,a,h),i.child)}function n0(n,i,a,u,f){if(wt(i),i.stateNode===null){var h=Ho,E=a.contextType;typeof E=="object"&&E!==null&&(h=lt(E)),h=new a(u,h),i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=Xh,i.stateNode=h,h._reactInternals=i,h=i.stateNode,h.props=u,h.state=i.memoizedState,h.refs={},mi(i),E=a.contextType,h.context=typeof E=="object"&&E!==null?lt(E):Ho,h.state=i.memoizedState,E=a.getDerivedStateFromProps,typeof E=="function"&&(Rd(i,a,E,u),h.state=i.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(E=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),E!==h.state&&Xh.enqueueReplaceState(h,h.state,null),Vr(i,u,h,f),dr(),h.state=i.memoizedState),typeof h.componentDidMount=="function"&&(i.flags|=4194308),u=!0}else if(n===null){h=i.stateNode;var U=i.memoizedProps,oe=js(a,U);h.props=oe;var ye=h.context,Te=a.contextType;E=Ho,typeof Te=="object"&&Te!==null&&(E=lt(Te));var ke=a.getDerivedStateFromProps;Te=typeof ke=="function"||typeof h.getSnapshotBeforeUpdate=="function",U=i.pendingProps!==U,Te||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(U||ye!==E)&&Xg(i,h,u,E),xs=!1;var We=i.memoizedState;h.state=We,Vr(i,u,h,f),dr(),ye=i.memoizedState,U||We!==ye||xs?(typeof ke=="function"&&(Rd(i,a,ke,u),ye=i.memoizedState),(oe=xs||Wg(i,a,oe,u,We,ye,E))?(Te||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(i.flags|=4194308)):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=ye),h.props=u,h.state=ye,h.context=E,u=oe):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{h=i.stateNode,Ki(n,i),E=i.memoizedProps,Te=js(a,E),h.props=Te,ke=i.pendingProps,We=h.context,ye=a.contextType,oe=Ho,typeof ye=="object"&&ye!==null&&(oe=lt(ye)),U=a.getDerivedStateFromProps,(ye=typeof U=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(E!==ke||We!==oe)&&Xg(i,h,u,oe),xs=!1,We=i.memoizedState,h.state=We,Vr(i,u,h,f),dr();var It=i.memoizedState;E!==ke||We!==It||xs||n!==null&&n.dependencies!==null&&Jt(n.dependencies)?(typeof U=="function"&&(Rd(i,a,U,u),It=i.memoizedState),(Te=xs||Wg(i,a,Te,u,We,It,oe)||n!==null&&n.dependencies!==null&&Jt(n.dependencies))?(ye||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(u,It,oe),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(u,It,oe)),typeof h.componentDidUpdate=="function"&&(i.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof h.componentDidUpdate!="function"||E===n.memoizedProps&&We===n.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||E===n.memoizedProps&&We===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=It),h.props=u,h.state=It,h.context=oe,u=Te):(typeof h.componentDidUpdate!="function"||E===n.memoizedProps&&We===n.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||E===n.memoizedProps&&We===n.memoizedState||(i.flags|=1024),u=!1)}return h=u,Co(n,i),u=(i.flags&128)!==0,h||u?(h=i.stateNode,a=u&&typeof a.getDerivedStateFromError!="function"?null:h.render(),i.flags|=1,n!==null&&u?(i.child=io(i,n.child,null,f),i.child=io(i,null,a,f)):kn(n,i,a,f),i.memoizedState=h.state,n=i.child):n=Xr(n,i,f),n}function i0(n,i,a,u){return gt(),i.flags|=256,kn(n,i,a,u),i.child}function Id(n){return{baseLanes:n,cachePool:Je()}}function Nd(n,i,a){return n=n!==null?n.childLanes&~a:0,i&&(n|=Ni),n}function r0(n,i,a){var u=i.pendingProps,f=!1,h=(i.flags&128)!==0,E;if((E=h)||(E=n!==null&&n.memoizedState===null?!1:(Jn.current&2)!==0),E&&(f=!0,i.flags&=-129),E=(i.flags&32)!==0,i.flags&=-33,n===null){if(At){if(f?ne(i):we(),(n=hn)?(n=p1(n,Xi),n!==null&&(i.memoizedState={dehydrated:n,treeContext:ys!==null?{id:yr,overflow:br}:null,retryLane:536870912,hydrationErrors:null},a=iv(n),a.return=i,i.child=a,Bn=i,hn=null)):n=null,n===null)throw qe(i);return Ph(n)?i.lanes=32:i.lanes=536870912,null}return h=u.children,u=u.fallback,f?(we(),f=i.mode,h=gu({mode:"hidden",children:h},f),u=Js(u,f,a,null),h.return=i,u.return=i,h.sibling=u,i.child=h,u=i.child,u.memoizedState=Id(a),u.childLanes=Nd(n,E,a),i.memoizedState=$h,Ga(null,u)):(ne(i),Ld(i,h))}var U=n.memoizedState;if(U!==null){var oe=U.dehydrated;if(oe!==null)return Ax(n,i,h,E,u,oe,U,a)}return f?(we(),f=u.fallback,h=i.mode,U=n.child,oe=U.sibling,u=qr(U,{mode:"hidden",children:u.children}),u.subtreeFlags=U.subtreeFlags&1206910976,oe!==null?f=qr(oe,f):(f=Js(f,h,a,null),f.flags|=2),f.return=i,u.return=i,u.sibling=f,i.child=u,Ga(null,u),u=i.child,f=n.child.memoizedState,f===null?f=Id(a):(h=f.cachePool,h!==null?(U=gr?_n._currentValue:_n._currentValue2,h=h.parent!==U?{parent:U,pool:U}:h):h=Je(),f={baseLanes:f.baseLanes|a,cachePool:h}),u.memoizedState=f,u.childLanes=Nd(n,E,a),i.memoizedState=$h,Ga(n.child,u)):(ne(i),a=n.child,n=a.sibling,a=qr(a,{mode:"visible",children:u.children}),a.return=i,a.sibling=null,n!==null&&(E=i.deletions,E===null?(i.deletions=[n],i.flags|=16):E.push(n)),i.child=a,i.memoizedState=null,a)}function Ld(n,i){return i=gu({mode:"visible",children:i},n.mode),i.return=n,n.child=i}function gu(n,i){return n=t(22,n,null,i),n.lanes=0,n}function vu(n,i,a){return io(i,n.child,null,a),n=Ld(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Ax(n,i,a,u,f,h,E,U){if(a)return i.flags&256?(ne(i),i.flags&=-257,vu(n,i,U)):i.memoizedState!==null?(we(),i.child=n.child,i.flags|=128,null):(we(),h=f.fallback,E=i.mode,f=gu({mode:"visible",children:f.children},E),h=Js(h,E,U,null),h.flags|=2,f.return=i,h.return=i,f.sibling=h,i.child=f,io(i,n.child,null,U),f=i.child,f.memoizedState=Id(U),f.childLanes=Nd(n,u,U),i.memoizedState=$h,Ga(null,f));if(ne(i),Ph(h))return u=t1(h).digest,u!==""&&(f=Error(o(419)),f.stack="",f.digest=u,dt({value:f,source:null,stack:null})),vu(n,i,U);if(Pn||z(n,i,U,!1),u=(U&n.childLanes)!==0,Pn||u){if(Ss.current!==null)return vu(n,i,U);if(u=on,u!==null&&(f=B(u,U),f!==0&&f!==E.retryLane))throw E.retryLane=f,dn(n,f),vi(u,n,f),qh;return Ch(h)||Au(),vu(n,i,U)}return Ch(h)?(i.flags|=192,i.child=n.child,null):(n=E.treeContext,$n&&(hn=u1(h),Bn=i,At=!0,_s=null,Xi=!1,n!==null&&De(i,n)),i=Ld(i,f.children),i.flags|=134221824,i)}function s0(n,i,a){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),Xt(n.return,i,a)}function o0(n){for(var i=null;n!==null;){var a=n.alternate;a!==null&&Ze(a)===null&&(i=n),n=n.sibling}return i}function yu(n,i,a,u,f,h){var E=n.memoizedState;E===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:f,treeForkCount:h}:(E.isBackwards=i,E.rendering=null,E.renderingStartTime=0,E.last=u,E.tail=a,E.tailMode=f,E.treeForkCount=h)}function Dd(n){var i=n.child;for(n.child=null;i!==null;){var a=i.sibling;i.sibling=n.child,n.child=i,i=a}}function kd(n,i,a){var u=i.pendingProps,f=u.revealOrder,h=u.tail;u=u.children;var E=Jn.current;if(i.flags&128)return Ce(i,E),null;var U=(E&2)!==0;if(U?(E=E&1|2,i.flags|=128):E&=1,Ce(i,E),f==="backwards"&&n!==null?(Dd(n),kn(n,i,u,a),Dd(n)):kn(n,i,u,a),u=At?tl:0,!U&&n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&s0(n,a,i);else if(n.tag===19)s0(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(f){case"backwards":a=o0(i.child),a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null,Dd(i)),yu(i,!0,f,null,h,u);break;case"unstable_legacy-backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Ze(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}yu(i,!0,a,null,h,u);break;case"together":yu(i,!1,null,null,void 0,u);break;case"independent":i.memoizedState=null;break;default:a=o0(i.child),a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),yu(i,!1,f,a,h,u)}return i.child}function a0(n,i,a){var u=i.pendingProps;return tt(i,i.type,u.value),kn(n,i,u.children,a),i.child}function Xr(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),ws|=i.lanes,(a&i.childLanes)===0)if(n!==null){if(z(n,i,a,!1),(a&i.childLanes)===0)return null}else return null;if(n!==null&&i.child!==n.child)throw Error(o(153));if(i.child!==null){for(n=i.child,a=qr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=qr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function Fd(n,i){return(n.lanes&i)!==0?!0:(n=n.dependencies,!!(n!==null&&Jt(n)))}function Rx(n,i,a){switch(i.tag){case 3:Ke(i,i.stateNode.containerInfo),tt(i,_n,n.memoizedState.cache),gt();break;case 27:case 5:_e(i);break;case 4:Ke(i,i.stateNode.containerInfo);break;case 10:tt(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,J(i),null;break;case 13:var u=i.memoizedState;if(u!==null){if(u.dehydrated!==null)return ne(i),i.flags|=128,null;u=z(n,i,a,!1);var f=i.child.childLanes;return u||(a&f)!==0?r0(n,i,a):(ne(i),n=Xr(n,i,a),n!==null?n.sibling:null)}ne(i);break;case 19:if(i.flags&128)return kd(n,i,a);if(f=(n.flags&128)!==0,u=(a&i.childLanes)!==0,u||(z(n,i,a,!1),u=(a&i.childLanes)!==0),f){if(u)return kd(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Ce(i,Jn.current),u)break;return null;case 22:return i.lanes=0,Kg(n,i,a,i.pendingProps);case 24:tt(i,_n,n.memoizedState.cache)}return Xr(n,i,a)}function l0(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps)Pn=!0;else{if(!Fd(n,a)&&(i.flags&128)===0)return Pn=!1,Rx(n,i,a);Pn=(n.flags&131072)!==0}else Pn=!1,At&&(i.flags&1048576)!==0&&Pe(i,tl,i.index);switch(i.lanes=0,i.tag){case 16:e:{var u=i.pendingProps;if(n=xe(i.elementType),i.type=n,typeof n=="function")ph(n)?(u=js(n,u),i.tag=1,i=n0(null,i,n,u,a)):(i.tag=0,i=Pd(null,i,n,u,a));else{if(n!=null){var f=n.$$typeof;if(f===_h){i.tag=11,i=jg(null,i,n,u,a);break e}else if(f===Mh){i.tag=14,i=Jg(null,i,n,u,a);break e}else if(f===$r){i.tag=10,i.type=n,i=a0(null,i,a);break e}}throw i=b(n)||n,Error(o(306,i,""))}}return i;case 0:return Pd(n,i,i.type,i.pendingProps,a);case 1:return u=i.type,f=js(u,i.pendingProps),n0(n,i,u,f,a);case 3:e:{if(Ke(i,i.stateNode.containerInfo),n===null)throw Error(o(387));var h=i.pendingProps;f=i.memoizedState,u=f.element,Ki(n,i),Vr(i,h,null,a);var E=i.memoizedState;if(h=E.cache,tt(i,_n,h),h!==f.cache&&qt(i,[_n],a,!0),dr(),h=E.element,$n&&f.isDehydrated)if(f={element:h,isDehydrated:!1,cache:E.cache},i.updateQueue.baseState=f,i.memoizedState=f,i.flags&256){i=i0(n,i,h,a);break e}else if(h!==u){u=$e(Error(o(424)),i),dt(u),i=i0(n,i,h,a);break e}else for($n&&(hn=a1(i.stateNode.containerInfo),Bn=i,At=!0,_s=null,Xi=!0),a=Gv(i,null,h,a),i.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(gt(),h===u){i=Xr(n,i,a);break e}kn(n,i,h,a)}i=i.child}return i;case 26:if(Vi)return Co(n,i),n===null?(a=Pv(i.type,null,i.pendingProps,null))?i.memoizedState=a:At||(i.stateNode=Lv(i.type,i.pendingProps,bs.current,i)):i.memoizedState=Pv(i.type,n.memoizedProps,i.pendingProps,n.memoizedState),null;case 27:if(bn)return _e(i),n===null&&bn&&At&&(u=i.stateNode=kv(i.type,i.pendingProps,bs.current,Yn.current,!1),Bn=i,Xi=!0,hn=c1(i.type,u,hn)),kn(n,i,i.pendingProps.children,a),Co(n,i),n===null&&(i.flags|=4194304),i.child;case 5:return n===null&&At&&(I1(i.type,i.pendingProps,Yn.current),(f=u=hn)&&(u=f1(u,i.type,i.pendingProps,Xi),u!==null?(i.stateNode=u,Bn=i,hn=o1(u),Xi=!1,f=!0):f=!1),f||qe(i)),_e(i),f=i.type,h=i.pendingProps,E=n!==null?n.memoizedProps:null,u=h.children,Nu(f,h)?u=null:E!==null&&Nu(f,E)&&(i.flags|=32),i.memoizedState!==null&&(f=Ie(n,i,Ct,null,null,a),gr?jr._currentValue=f:jr._currentValue2=f),Co(n,i),kn(n,i,u,a),i.child;case 6:return n===null&&At&&(N1(i.pendingProps,Yn.current),(n=a=hn)&&(a=d1(a,i.pendingProps,Xi),a!==null?(i.stateNode=a,Bn=i,hn=null,n=!0):n=!1),n||qe(i)),null;case 13:return r0(n,i,a);case 4:return Ke(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=io(i,null,u,a):kn(n,i,u,a),i.child;case 11:return jg(n,i,i.type,i.pendingProps,a);case 7:return u=i.pendingProps,Co(n,i),kn(n,i,u,a),i.child;case 8:return kn(n,i,i.pendingProps.children,a),i.child;case 12:return kn(n,i,i.pendingProps.children,a),i.child;case 10:return a0(n,i,a);case 9:return f=i.type._context,u=i.pendingProps.children,wt(i),f=lt(f),u=u(f),i.flags|=1,kn(n,i,u,a),i.child;case 14:return Jg(n,i,i.type,i.pendingProps,a);case 15:return Zg(n,i,i.type,i.pendingProps,a);case 19:return kd(n,i,a);case 31:return Ex(n,i,a);case 22:return Kg(n,i,a,i.pendingProps);case 24:return wt(i),u=lt(_n),n===null?(f=ge(),f===null&&(f=on,h=nt(),f.pooledCache=h,h.refCount++,h!==null&&(f.pooledCacheLanes|=a),f=h),i.memoizedState={parent:u,cache:f},mi(i),tt(i,_n,f)):((n.lanes&a)!==0&&(Ki(n,i),Vr(i,null,null,a),dr()),f=n.memoizedState,h=i.memoizedState,f.parent!==u?(f={parent:u,cache:u},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),tt(i,_n,u)):(u=h.cache,tt(i,_n,u),u!==f.cache&&qt(i,[_n],a,!0))),kn(n,i,i.pendingProps.children,a),i.child;case 30:return i.stateNode===null&&(i.stateNode={autoName:null,paired:null,clones:null,ref:null}),u=i.pendingProps,u.name!=null&&u.name!=="auto"?i.flags|=n===null?18882560:18874368:At&&Oe(i),n!==null&&n.memoizedProps.name!==u.name?i.flags|=4194816:Co(n,i),kn(n,i,u.children,a),i.child;case 29:throw i.pendingProps}throw Error(o(156,i.tag))}function Qi(n){n.flags|=4}function bu(n){vr&&(n.flags|=8)}function u0(n,i){if(n!==null&&n.child===i.child)return!1;if((i.flags&16)!==0)return!0;for(n=i.child;n!==null;){if((n.flags&8218)!==0||(n.subtreeFlags&8218)!==0)return!0;n=n.sibling}return!1}function Ud(n,i,a,u){if(yn)for(a=i.child;a!==null;){if(a.tag===5||a.tag===6)Eh(n,a.stateNode);else if(!(a.tag===4||bn&&a.tag===27)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}else if(vr)for(var f=i.child;f!==null;){if(f.tag===5){var h=f.stateNode;a&&u&&(h=Tv(h,f.type,f.memoizedProps)),Eh(n,h)}else if(f.tag===6)h=f.stateNode,a&&u&&(h=Ev(h,f.memoizedProps)),Eh(n,h);else if(f.tag!==4){if(f.tag===22&&f.memoizedState!==null)h=f.child,h!==null&&(h.return=f),Ud(n,f,!0,!0);else if(f.child!==null){f.child.return=f,f=f.child;continue}}if(f===i)break;for(;f.sibling===null;){if(f.return===null||f.return===i)return;f=f.return}f.sibling.return=f.return,f=f.sibling}}function c0(n,i,a,u){var f=!1;if(vr)for(var h=i.child;h!==null;){if(h.tag===5){var E=h.stateNode;a&&u&&(E=Tv(E,h.type,h.memoizedProps)),Mv(n,E)}else if(h.tag===6)E=h.stateNode,a&&u&&(E=Ev(E,h.memoizedProps)),Mv(n,E);else if(h.tag!==4){if(h.tag===22&&h.memoizedState!==null)f=h.child,f!==null&&(f.return=h),c0(n,h,!0,!0),f=!0;else if(h.child!==null){h.child.return=h,h=h.child;continue}}if(h===i)break;for(;h.sibling===null;){if(h.return===null||h.return===i)return f;h=h.return}h.sibling.return=h.return,h=h.sibling}return f}function f0(n,i){if(vr&&u0(n,i)){n=i.stateNode;var a=n.containerInfo,u=Sv();c0(u,i,!1,!1),n.pendingChildren=u,Qi(i),e1(a,u)}}function Od(n,i,a,u){if(yn)n.memoizedProps!==u&&Qi(i);else if(vr){var f=n.stateNode,h=n.memoizedProps;if((n=u0(n,i))||h!==u){var E=Yn.current;h=QS(f,a,h,u,!n,null),h===f?i.stateNode=f:(bu(i),pv(h,a,u,E)&&Qi(i),i.stateNode=h,n&&Ud(h,i,!1,!1))}else i.stateNode=f}}function zd(n,i,a,u,f){if((n.mode&32)!==0&&(a===null?dS(i,u):hS(i,a,u))){if(n.flags|=16777216,(f&335544128)===f||Ah(i,u))if(gv(n.stateNode,i,u))n.flags|=8192;else if(q0())n.flags|=8192;else throw no=Wu,Vh}else n.flags&=-16777217}function d0(n,i){if(k1(i)){if(n.flags|=16777216,!Dv(i))if(q0())n.flags|=8192;else throw no=Wu,Vh}else n.flags&=-16777217}function _u(n,i){i!==null&&(n.flags|=4),n.flags&16384&&(i=n.tag!==22?D():536870912,n.lanes|=i,Qo|=i)}function Wa(n,i){if(!At)switch(n.tailMode){case"visible":break;case"collapsed":for(var a=n.tail,u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null;break;default:for(i=n.tail,a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null}}function an(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,u=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,u|=f.subtreeFlags&1206910976,u|=f.flags&1206910976,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,u|=f.subtreeFlags,u|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=u,n.childLanes=a,i}function Cx(n,i,a){var u=i.pendingProps;switch(Ye(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(i),null;case 1:return an(i),null;case 3:return a=i.stateNode,u=null,n!==null&&(u=n.memoizedState.cache),i.memoizedState.cache!==u&&(i.flags|=2048),Rt(_n),_t(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(n===null||n.child===null)&&(et(i)?Qi(i):n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,at())),f0(n,i),an(i),null;case 26:if(Vi){var f=i.type,h=i.memoizedState;return n===null?(Qi(i),h!==null?(an(i),d0(i,h)):(an(i),zd(i,f,null,u,a))):h?h!==n.memoizedState?(Qi(i),an(i),d0(i,h)):(an(i),i.flags&=-16777217):(h=n.memoizedProps,yn?h!==u&&Qi(i):Od(n,i,f,u),an(i),zd(i,f,h,u,a)),null}case 27:if(bn){if(Xe(i),a=bs.current,f=i.type,n!==null&&i.stateNode!=null)yn?n.memoizedProps!==u&&Qi(i):Od(n,i,f,u);else{if(!u){if(i.stateNode===null)throw Error(o(166));return an(i),i.subtreeFlags&=-33554433,null}n=Yn.current,et(i)?Ve(i,n):(n=kv(f,u,a,n,!0),i.stateNode=n,Qi(i))}return an(i),i.subtreeFlags&=-33554433,null}case 5:if(Xe(i),f=i.type,n!==null&&i.stateNode!=null)Od(n,i,f,u);else{if(!u){if(i.stateNode===null)throw Error(o(166));return an(i),i.subtreeFlags&=-33554433,null}if(h=Yn.current,et(i))Ve(i,h),T1(i.stateNode,f,u,h)&&(i.flags|=64);else{var E=rS(f,u,bs.current,h,i);bu(i),Ud(E,i,!1,!1),i.stateNode=E,pv(E,f,u,h)&&Qi(i)}}return an(i),i.subtreeFlags&=-33554433,zd(i,i.type,n===null?null:n.memoizedProps,i.pendingProps,a),null;case 6:if(n&&i.stateNode!=null)a=n.memoizedProps,yn?a!==u&&Qi(i):vr&&(a!==u?(n=bs.current,a=Yn.current,bu(i),i.stateNode=mv(u,n,a,i)):i.stateNode=n.stateNode);else{if(typeof u!="string"&&i.stateNode===null)throw Error(o(166));if(n=bs.current,a=Yn.current,et(i)){if(!$n)throw Error(o(176));if(n=i.stateNode,a=i.memoizedProps,u=null,f=Bn,f!==null)switch(f.tag){case 27:case 5:u=f.memoizedProps}g1(n,a,i,u)||qe(i,!0)}else bu(i),i.stateNode=mv(u,n,a,i)}return an(i),null;case 31:if(a=i.memoizedState,n===null||n.memoizedState!==null){if(u=et(i),a!==null){if(n===null){if(!u)throw Error(o(318));if(!$n)throw Error(o(556));if(n=i.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(557));v1(n,i)}else gt(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;an(i),n=!1}else a=at(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=a),n=!0;if(!n)return i.flags&256?(Fe(i),i):(Fe(i),null);if((i.flags&128)!==0)throw Error(o(558))}return an(i),null;case 13:if(u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(f=et(i),u!==null&&u.dehydrated!==null){if(n===null){if(!f)throw Error(o(318));if(!$n)throw Error(o(344));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(o(317));y1(f,i)}else gt(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;an(i),f=!1}else f=at(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(Fe(i),i):(Fe(i),null)}return Fe(i),(i.flags&128)!==0?(i.lanes=a,i):(a=u!==null,n=n!==null&&n.memoizedState!==null,a&&(u=i.child,f=null,u.alternate!==null&&u.alternate.memoizedState!==null&&u.alternate.memoizedState.cachePool!==null&&(f=u.alternate.memoizedState.cachePool.pool),h=null,u.memoizedState!==null&&u.memoizedState.cachePool!==null&&(h=u.memoizedState.cachePool.pool),h!==f&&(u.flags|=2048)),a!==n&&a&&(i.child.flags|=8192),_u(i,i.updateQueue),an(i),null);case 4:return _t(),f0(n,i),n===null&&lS(i.stateNode.containerInfo),i.flags|=67108864,an(i),null;case 10:return Rt(i.type),an(i),null;case 19:if(Ue(i),u=i.memoizedState,u===null)return an(i),null;if(f=(i.flags&128)!==0,h=u.rendering,h===null)if(f)Wa(u,!1);else{if(An!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(h=Ze(n),h!==null){for(i.flags|=128,Wa(u,!1),n=h.updateQueue,i.updateQueue=n,_u(i,n),i.subtreeFlags=0,n=a,a=i.child;a!==null;)nv(a,n),a=a.sibling;return Ce(i,Jn.current&1|2),At&&le(i,u.treeForkCount),i.child}n=n.sibling}u.tail!==null&&yi()>cl&&(i.flags|=128,f=!0,Wa(u,!1),i.lanes=4194304)}else{if(!f)if(n=Ze(h),n!==null){if(i.flags|=128,f=!0,n=n.updateQueue,i.updateQueue=n,_u(i,n),Wa(u,!0),u.tail===null&&u.tailMode!=="collapsed"&&u.tailMode!=="visible"&&!h.alternate&&!At)return an(i),null}else 2*yi()-u.renderingStartTime>cl&&a!==536870912&&(i.flags|=128,f=!0,Wa(u,!1),i.lanes=4194304);u.isBackwards?(h.sibling=i.child,i.child=h):(n=u.last,n!==null?n.sibling=h:i.child=h,u.last=h)}if(u.tail!==null){n=u.tail;e:{for(a=n;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return u.rendering=n,u.tail=n.sibling,u.renderingStartTime=yi(),n.sibling=null,h=Jn.current,h=f?h&1|2:h&1,u.tailMode==="visible"||u.tailMode==="collapsed"||!a||At?Ce(i,h):(a=h,M(jn,i),M(Jn,a),ai===null&&(ai=i)),At&&le(i,u.treeForkCount),n}return an(i),null;case 22:case 23:return Fe(i),V(),u=i.memoizedState!==null,n!==null?n.memoizedState!==null!==u&&(i.flags|=8192):u&&(i.flags|=8192),u?(a&536870912)!==0&&(i.flags&128)===0&&(an(i),i.subtreeFlags&6&&(i.flags|=8192)):an(i),a=i.updateQueue,a!==null&&_u(i,a.retryQueue),a=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),u=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(u=i.memoizedState.cachePool.pool),u!==a&&(i.flags|=2048),n!==null&&S(to),null;case 24:return a=null,n!==null&&(a=n.memoizedState.cache),i.memoizedState.cache!==a&&(i.flags|=2048),Rt(_n),an(i),null;case 25:return null;case 30:return i.flags|=33554432,an(i),null}throw Error(o(156,i.tag))}function Px(n,i){switch(Ye(i),i.tag){case 1:return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Rt(_n),_t(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 26:case 27:case 5:return Xe(i),null;case 31:if(i.memoizedState!==null){if(Fe(i),i.alternate===null)throw Error(o(340));gt()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 13:if(Fe(i),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(o(340));gt()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ue(i),n=i.flags,n&65536?(i.flags=n&-65537|128,n=i.memoizedState,n!==null&&(n.rendering=null,n.tail=null),i.flags|=4,i):null;case 4:return _t(),null;case 10:return Rt(i.type),null;case 22:case 23:return Fe(i),V(),n!==null&&S(to),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 24:return Rt(_n),null;case 25:return null;default:return null}}function h0(n,i){switch(Ye(i),i.tag){case 3:Rt(_n),_t();break;case 26:case 27:case 5:Xe(i);break;case 4:_t();break;case 31:i.memoizedState!==null&&Fe(i);break;case 13:Fe(i);break;case 19:Ue(i);break;case 10:Rt(i.type);break;case 22:case 23:Fe(i),V(),n!==null&&S(to);break;case 24:Rt(_n)}}function Xa(n,i){try{var a=i.updateQueue,u=a!==null?a.lastEffect:null;if(u!==null){var f=u.next;a=f;do{if((a.tag&n)===n){u=void 0;var h=a.create,E=a.inst;u=h(),E.destroy=u}a=a.next}while(a!==f)}}catch(U){Yt(i,i.return,U)}}function hs(n,i,a){try{var u=i.updateQueue,f=u!==null?u.lastEffect:null;if(f!==null){var h=f.next;u=h;do{if((u.tag&n)===n){var E=u.inst,U=E.destroy;if(U!==void 0){E.destroy=void 0,f=i;var oe=a,ye=U;try{ye()}catch(Te){Yt(f,oe,Te)}}}u=u.next}while(u!==h)}}catch(Te){Yt(i,i.return,Te)}}function p0(n){var i=n.updateQueue;if(i!==null){var a=n.stateNode;try{Gr(i,a)}catch(u){Yt(n,n.return,u)}}}function m0(n,i,a){a.props=js(n.type,n.memoizedProps),a.state=n.memoizedState;try{a.componentWillUnmount()}catch(u){Yt(n,i,u)}}function hr(n,i){try{var a=n.ref;if(a!==null){switch(n.tag){case 26:case 27:case 5:var u=Za(n.stateNode);break;case 30:var f=n.stateNode,h=K(n.memoizedProps,f);(f.ref===null||f.ref.name!==h)&&(f.ref=_v(h)),u=f.ref;break;case 7:n.stateNode===null&&(n.stateNode=JS(n)),u=n.stateNode;break;default:u=n.stateNode}typeof a=="function"?n.refCleanup=a(u):a.current=u}}catch(E){Yt(n,i,E)}}function Xn(n,i){var a=n.ref,u=n.refCleanup;if(a!==null)if(typeof u=="function")try{u()}catch(f){Yt(n,i,f)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(f){Yt(n,i,f)}else a.current=null}function g0(){var n=ei;return ei=!1,n}function qa(n,i){if((n.tag===5||n.tag===27||n.tag===6)&&n.alternate===null&&i!==null)for(var a=0;a<i.length;a++)xv(n.stateNode,i[a])}function v0(n){for(var i=n.return;i!==null&&(Hd(i)&&xv(n.stateNode,i.stateNode),!Bd(i));)i=i.return}function $a(n){for(var i=n.return;i!==null&&(Hd(i)&&KS(n.stateNode,i.stateNode),!Bd(i));)i=i.return}function Bd(n){return n.tag===5||n.tag===3||(bn?n.tag===27:!1)}function Hd(n){return n&&n.tag===7&&n.stateNode!==null}function Vd(n){var i=n.type,a=n.memoizedProps,u=n.stateNode;try{CS(u,i,a,n)}catch(f){Yt(n,n.return,f)}}function Gd(n,i,a){try{PS(n.stateNode,n.type,a,i,n)}catch(u){Yt(n,n.return,u)}}function y0(n){return n.tag===5||n.tag===3||(Vi?n.tag===26:!1)||(bn?n.tag===27&&zo(n.type):!1)||n.tag===4}function Wd(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||y0(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(bn&&n.tag===27&&zo(n.type)||n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Xd(n,i,a,u){var f=n.tag;if(f===5||f===6)f=n.stateNode,i?NS(a,f,i):AS(a,f),qa(n,u),ei=!0;else if(f!==4&&(bn&&f===27&&(qa(n,u),u=null,zo(n.type)&&(a=n.stateNode,i=null)),n=n.child,n!==null))for(Xd(n,i,a,u),n=n.sibling;n!==null;)Xd(n,i,a,u),n=n.sibling}function xu(n,i,a,u){var f=n.tag;if(f===5||f===6)f=n.stateNode,i?IS(a,f,i):ES(a,f),qa(n,u),ei=!0;else if(f!==4&&(bn&&f===27&&(qa(n,u),u=null,zo(n.type)&&(a=n.stateNode)),n=n.child,n!==null))for(xu(n,i,a,u),n=n.sibling;n!==null;)xu(n,i,a,u),n=n.sibling}function qd(n,i){if(n.tag===5||bn&&n.tag===27)qa(n,i);else if(n.tag!==4&&(n=n.child,n!==null))for(qd(n,i),n=n.sibling;n!==null;)qd(n,i),n=n.sibling}function b0(n,i,a){n=n.containerInfo;try{wv(n,a)}catch(u){Yt(i,i.return,u)}}function _0(n){var i=n.stateNode,a=n.memoizedProps;try{U1(n.type,a,i,n)}catch(u){Yt(n,n.return,u)}}function x0(n){(n.tag===30||(n.subtreeFlags&33554432)!==0)&&(ju=!0)}function S0(){var n=_r;return _r=null,n}function Po(n,i,a,u,f){return bi=0,M0(n.child,i,a,u,f)}function M0(n,i,a,u,f){if(!yn)return!1;for(var h=!1;n!==null;){if(n.tag===5){var E=n.stateNode;if(u!==null){var U=Rh(E);u.push(U),Lu(U)&&(h=!0)}else h||Lu(Rh(E))&&(h=!0);ju=!0,bv(E,bi===0?i:i+"_"+bi,a),bi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&f||M0(n.child,i,a,u,f)&&(h=!0));n=n.sibling}return h}function pr(n,i){if(yn)for(;n!==null;)n.tag===5?zS(n.stateNode,n.memoizedProps):(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&i||pr(n.child,i)),n=n.sibling}function Su(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if((n.tag!==22||n.memoizedState===null)&&(Su(n),n.tag===30&&(n.flags&18874368)!==0&&n.stateNode.paired)){var i=n.memoizedProps;if(i.name==null||i.name==="auto")throw Error(o(544));var a=i.name;i=Q(i.default,i.share),i!=="none"&&(Po(n,a,i,null,!1)||pr(n.child,!1))}n=n.sibling}}function $d(n,i){if(n.tag===30){var a=n.stateNode,u=n.memoizedProps,f=K(u,a),h=Q(u.default,a.paired?u.share:u.enter);h!=="none"?Po(n,f,h,null,!1)?(Su(n),a.paired||i||Lo(n,u.onEnter)):pr(n.child,!1):Su(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)$d(n,i),n=n.sibling;else Su(n)}function Yd(n){if(Pi!==null&&Pi.size!==0){var i=Pi;if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var a=n.memoizedProps,u=a.name;if(u!=null&&u!=="auto"){var f=i.get(u);if(f!==void 0){var h=Q(a.default,a.share);if(h!=="none"&&(Po(n,u,h,null,!1)?(h=n.stateNode,f.paired=h,h.paired=f,Lo(n,a.onShare)):pr(n.child,!1)),i.delete(u),i.size===0)break}}}Yd(n)}n=n.sibling}}}function jd(n){if(n.tag===30){var i=n.memoizedProps,a=K(i,n.stateNode),u=Pi!==null?Pi.get(a):void 0,f=Q(i.default,u!==void 0?i.share:i.exit);f!=="none"&&(Po(n,a,f,null,!1)?u!==void 0?(f=n.stateNode,u.paired=f,f.paired=u,Pi.delete(a),Lo(n,i.onShare)):Lo(n,i.onExit):pr(n.child,!1)),Pi!==null&&Yd(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)jd(n),n=n.sibling;else Pi!==null&&Yd(n)}function w0(n){for(n=n.child;n!==null;){if(n.tag===30){var i=n.memoizedProps,a=K(i,n.stateNode);i=Q(i.default,i.update),n.flags&=-5,i!=="none"&&Po(n,a,i,n.memoizedState=[],!1)}else(n.subtreeFlags&33554432)!==0&&w0(n);n=n.sibling}}function Jd(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var i=n.stateNode;i.paired!==null&&(i.paired=null,pr(n.child,!1))}Jd(n)}n=n.sibling}}function Mu(n){if(n.tag===30)n.stateNode.paired=null,pr(n.child,!1),Jd(n);else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)Mu(n),n=n.sibling;else Jd(n)}function T0(n){for(n=n.child;n!==null;)n.tag===30?pr(n.child,!1):(n.subtreeFlags&33554432)!==0&&T0(n),n=n.sibling}function Zd(n,i,a,u,f,h,E){if(!yn)return!1;for(var U=!1;i!==null;){if(i.tag===5){var oe=i.stateNode;if(h!==null&&bi<h.length){var ye=h[bi],Te=Rh(oe);(Lu(ye)||Lu(Te))&&(U=!0),(n.flags&4)===0&&WS(ye,Te)&&(n.flags|=4),XS(ye,Te)&&(n.flags|=32)}else n.flags|=32;(n.flags&4)!==0&&bv(oe,bi===0?a:a+"_"+bi,f),U&&(n.flags&4)!==0||(_r===null&&(_r=[]),_r.push(oe,bi===0?u:u+"_"+bi,i.memoizedProps)),bi++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&E?n.flags|=i.flags&32:Zd(n,i.child,a,u,f,h,E)&&(U=!0));i=i.sibling}return U}function E0(n,i){for(n=n.child;n!==null;){if(n.tag===30){var a=n.memoizedProps,u=n.stateNode,f=K(a,u),h=Q(a.default,a.update);if(i){u=u.clones;var E=u===null?null:u.map(GS)}else E=n.memoizedState,n.memoizedState=null;u=n;var U=n.child;bi=0,f=Zd(u,U,f,f,h,E,!1),(n.flags&4)!==0&&f&&(i||Lo(n,a.onUpdate))}else(n.subtreeFlags&33554432)!==0&&E0(n,i);n=n.sibling}}function Ix(n,i,a){for(nS(n.containerInfo),n=(a&335544064)===a,Vn=i,i=n?9270:1024;Vn!==null;){if(a=Vn,n){var u=a.deletions;if(u!==null)for(var f=0;f<u.length;f++)n&&jd(u[f])}if(a.alternate===null&&(a.flags&2)!==0)n&&x0(a),wu(n);else{if(a.tag===22){if(u=a.alternate,a.memoizedState!==null){u!==null&&u.memoizedState===null&&n&&jd(u),wu(n);continue}else if(u!==null&&u.memoizedState!==null){n&&x0(a),wu(n);continue}}u=a.child,(a.subtreeFlags&i)!==0&&u!==null?(u.return=a,Vn=u):(n&&w0(a),wu(n))}}Pi=null}function wu(n){for(;Vn!==null;){var i=Vn,a=n,u=i.alternate,f=i.flags;switch(i.tag){case 0:case 11:case 15:break;case 1:if((f&1024)!==0&&u!==null){a=void 0,f=u.memoizedProps,u=u.memoizedState;var h=i.stateNode;try{var E=js(i.type,f);a=h.getSnapshotBeforeUpdate(E,u),h.__reactInternalSnapshotBeforeUpdate=a}catch(U){Yt(i,i.return,U)}}break;case 3:(f&1024)!==0&&yn&&jS(i.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&u!==null&&(a=K(u.memoizedProps,u.stateNode),f=i.memoizedProps,f=Q(f.default,f.update),f!=="none"&&Po(u,a,f,u.memoizedState=[],!0));break;default:if((f&1024)!==0)throw Error(o(163))}if(u=i.sibling,u!==null){u.return=i.return,Vn=u;break}Vn=i.return}}function A0(n,i,a){var u=a.flags;switch(a.tag){case 0:case 11:case 15:mr(n,a),u&4&&Xa(5,a);break;case 1:if(mr(n,a),u&4)if(n=a.stateNode,i===null)try{n.componentDidMount()}catch(E){Yt(a,a.return,E)}else{var f=js(a.type,i.memoizedProps);i=i.memoizedState;try{n.componentDidUpdate(f,i,n.__reactInternalSnapshotBeforeUpdate)}catch(E){Yt(a,a.return,E)}}u&64&&p0(a),u&512&&hr(a,a.return);break;case 3:if(mr(n,a),u&64&&(u=a.updateQueue,u!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=Za(a.child.stateNode);break;case 1:n=a.child.stateNode}try{Gr(u,n)}catch(E){Yt(a,a.return,E)}}break;case 27:bn&&i===null&&u&4&&_0(a);case 26:case 5:if(mr(n,a),i===null){if(u&4)Vd(a);else if(u&64){n=a.type,i=a.memoizedProps,f=a.stateNode;try{x1(f,n,i,a)}catch(E){Yt(a,a.return,E)}}}u&512&&hr(a,a.return);break;case 12:mr(n,a);break;case 31:mr(n,a),u&4&&P0(n,a);break;case 13:mr(n,a),u&4&&I0(n,a),u&64&&(u=a.memoizedState,u!==null&&(u=u.dehydrated,u!==null&&(a=Hx.bind(null,a),n1(u,a))));break;case 22:if(u=a.memoizedState!==null||Hn,!u){var h=i!==null&&i.memoizedState!==null||Kt;i=Hn,f=Kt,Hn=u,(Kt=h)&&!f?(u=bn?2:0,(a.subtreeFlags&8772)!==0&&(u|=1),er(n,a,u)):mr(n,a),Hn=i,Kt=f}break;case 30:mr(n,a),u&512&&hr(a,a.return);break;case 7:u&512&&hr(a,a.return);default:mr(n,a)}}function Kd(n,i){if(yn)for(n=n.child;n!==null;)R0(n,i),n=n.sibling}function R0(n,i){if(yn)switch(n.tag){case 5:case 26:try{var a=n.stateNode;i?kS(a):US(n.stateNode,n.memoizedProps)}catch(h){Yt(n,n.return,h)}Qd(n,i);break;case 6:try{var u=n.stateNode;i?FS(u):OS(u,n.memoizedProps),ei=!0}catch(h){Yt(n,n.return,h)}break;case 18:try{var f=n.stateNode;i?C1(f):P1(n.stateNode)}catch(h){Yt(n,n.return,h)}break;case 22:case 23:n.memoizedState===null&&Kd(n,i);break;default:Kd(n,i)}}function Qd(n,i){if(yn&&n.subtreeFlags&67108864)for(n=n.child;n!==null;){var a=n,u=i;if(yn)switch(a.tag){case 4:R0(a,u);break;case 22:a.memoizedState===null&&Qd(a,u);break;default:Qd(a,u)}n=n.sibling}}function C0(n){var i=n.alternate;i!==null&&(n.alternate=null,C0(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&fS(i)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function wi(n,i,a){for(a=a.child;a!==null;)eh(n,i,a),a=a.sibling}function eh(n,i,a){if(Ri&&typeof Ri.onCommitFiberUnmount=="function")try{Ri.onCommitFiberUnmount(el,a)}catch{}switch(a.tag){case 26:if(Vi){Kt||Xn(a,i),wi(n,i,a),a.memoizedState?Nv(a.memoizedState):a.stateNode&&(Kt||Nh(a.stateNode));break}case 27:if(bn){Kt||Xn(a,i),$a(a);var u=In,f=_i;zo(a.type)&&(In=a.stateNode,_i=!1),wi(n,i,a),Fv(a.stateNode,a.type,a.memoizedProps),In=u,_i=f;break}case 5:Kt||Xn(a,i),$a(a);case 6:if(a.tag===6&&$a(a),yn){if(u=In,f=_i,In=null,wi(n,i,a),In=u,_i=f,In!==null)if(_i)try{DS(In,a.stateNode),ei=!0}catch(h){Yt(a,i,h)}else try{LS(In,a.stateNode),ei=!0}catch(h){Yt(a,i,h)}}else wi(n,i,a);break;case 18:yn&&In!==null&&(_i?R1(In,a.stateNode):A1(In,a.stateNode));break;case 4:yn?(u=In,f=_i,In=a.stateNode.containerInfo,_i=!0,wi(n,i,a),In=u,_i=f):(vr&&b0(a.stateNode,a,Sv()),wi(n,i,a));break;case 0:case 11:case 14:case 15:hs(2,a,i),Kt||hs(4,a,i),wi(n,i,a);break;case 1:Kt||(Xn(a,i),u=a.stateNode,typeof u.componentWillUnmount=="function"&&m0(a,i,u)),wi(n,i,a);break;case 21:wi(n,i,a);break;case 22:Kt=(u=Kt)||a.memoizedState!==null,wi(n,i,a),Kt=u;break;case 30:Xn(a,i),wi(n,i,a);break;case 7:Kt||Xn(a,i),wi(n,i,a);break;default:wi(n,i,a)}}function P0(n,i){if($n&&i.memoizedState===null&&(n=i.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{M1(n)}catch(a){Yt(i,i.return,a)}}}function I0(n,i){if($n&&i.memoizedState===null&&(n=i.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{w1(n)}catch(a){Yt(i,i.return,a)}}function Nx(n){switch(n.tag){case 31:case 13:case 19:var i=n.stateNode;return i===null&&(i=n.stateNode=new qv),i;case 22:return n=n.stateNode,i=n._retryCache,i===null&&(i=n._retryCache=new qv),i;default:throw Error(o(435,n.tag))}}function Tu(n,i){var a=Nx(n);i.forEach(function(u){if(!a.has(u)){a.add(u);var f=Vx.bind(null,n,u);u.then(f,f)}})}function qn(n,i,a){var u=i.deletions;if(u!==null)for(var f=0;f<u.length;f++){var h=u[f],E=n,U=i;if(yn){var oe=U;e:for(;oe!==null;){switch(oe.tag){case 27:if(bn){if(zo(oe.type)){In=oe.stateNode,_i=!1;break e}break}case 5:In=oe.stateNode,_i=!1;break e;case 3:case 4:In=oe.stateNode.containerInfo,_i=!0;break e}oe=oe.return}if(In===null)throw Error(o(160));eh(E,U,h),In=null,_i=!1}else eh(E,U,h);E=h.alternate,E!==null&&(E.return=null),h.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)N0(i,n,a),i=i.sibling}function N0(n,i,a){var u=n.alternate,f=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(f&4&&(u=n.updateQueue,u=u!==null?u.events:null,u!==null))for(var h=0;h<u.length;h++){var E=u[h];E.ref.impl=E.nextImpl}qn(i,n,a),Qn(n),f&4&&(hs(3,n,n.return),Xa(3,n),hs(5,n,n.return));break;case 1:qn(i,n,a),Qn(n),f&512&&(Kt||u===null||Xn(u,u.return)),f&64&&Hn&&(n=n.updateQueue,n!==null&&(i=n.callbacks,i!==null&&(f=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=f===null?i:f.concat(i))));break;case 26:if(Vi){h=tr,qn(i,n,a),Qn(n),f&512&&(Kt||u===null||Xn(u,u.return)),f&4&&(a=u!==null?u.memoizedState:null,f=n.memoizedState,u===null?f===null?n.stateNode===null?n.stateNode=Hn?Lv(n.type,n.memoizedProps,i.containerInfo,n):L1(h,n.type,n.memoizedProps,n):Hn||Ih(h,n.type,n.stateNode):n.stateNode=Iv(h,f,n.memoizedProps):a!==f?(a===null?(i=u.stateNode,i===null||Kt||Nh(i)):Nv(a),f===null?Hn||Ih(h,n.type,n.stateNode):Iv(h,f,n.memoizedProps)):f===null&&n.stateNode!==null&&Gd(n,n.memoizedProps,u.memoizedProps));break}case 27:if(bn){qn(i,n,a),Qn(n),f&512&&(Kt||u===null||Xn(u,u.return)),u!==null&&f&4&&Gd(n,n.memoizedProps,u.memoizedProps);break}case 5:if(h=xr,xr=!1,qn(i,n,a),xr=h,Qn(n),f&512&&(Kt||u===null||Xn(u,u.return)),yn){if(n.flags&32){i=n.stateNode;try{yv(i),ei=!0}catch(Te){Yt(n,n.return,Te)}}f&4&&n.stateNode!=null&&(i=n.memoizedProps,Gd(n,i,u!==null?u.memoizedProps:i)),f&1024&&(Yh=!0)}else vr&&n.alternate!==null&&(n.alternate.stateNode=n.stateNode);break;case 6:if(qn(i,n,a),Qn(n),f&4&&yn){if(n.stateNode===null)throw Error(o(162));i=n.memoizedProps,f=u!==null?u.memoizedProps:i,a=n.stateNode;try{RS(a,f,i),ei=!0}catch(Te){Yt(n,n.return,Te)}}break;case 3:if(ei=!1,Vi?(D1(),h=tr,tr=Du(i.containerInfo),qn(i,n,a),tr=h):qn(i,n,a),Qn(n),f&4){if(yn&&$n&&u!==null&&u.memoizedState.isDehydrated)try{S1(i.containerInfo)}catch(Te){Yt(n,n.return,Te)}if(vr){f=i.containerInfo,i=i.pendingChildren;try{wv(f,i),ei=!0}catch(Te){Yt(n,n.return,Te)}}}Yh&&(Yh=!1,L0(n)),ei=!1;break;case 4:u=xr,xr=Hn,h=g0(),Vi?(E=tr,tr=Du(n.stateNode.containerInfo),qn(i,n,a),Qn(n),tr=E):(qn(i,n,a),Qn(n)),ei&&al&&(Ju=!0),ei=h,xr=u,f&4&&vr&&b0(n.stateNode,n,n.stateNode.pendingChildren);break;case 12:qn(i,n,a),Qn(n);break;case 31:qn(i,n,a),Qn(n),f&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,Tu(n,i)));break;case 13:qn(i,n,a),Qn(n),n.child.flags&8192&&n.memoizedState!==null!=(u!==null&&u.memoizedState!==null)&&(nc=yi()),f&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,Tu(n,i)));break;case 22:h=n.memoizedState!==null,E=u!==null&&u.memoizedState!==null;var U=Hn,oe=Kt,ye=xr;Hn=U||h,xr=ye||h,Kt=oe||E,qn(i,n,a),Kt=oe,xr=ye,Hn=U,Qn(n),f&8192&&(i=n.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,!h||u===null||E||Hn||Kt||(i=bn?2:0,a=E||Kt,u=Hn,E=Kt,Hn=h||Hn,Kt=a,ps(n,i),Hn=u,Kt=E),yn&&(h||!xr)&&Kd(n,h)),f&4&&(i=n.updateQueue,i!==null&&(f=i.retryQueue,f!==null&&(i.retryQueue=null,Tu(n,f))));break;case 19:qn(i,n,a),Qn(n),f&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,Tu(n,i)));break;case 30:f&512&&(Kt||u===null||Xn(u,u.return)),f=g0(),h=al,E=(a&335544064)===a,U=n.memoizedProps,al=E&&Q(U.default,U.update)!=="none",qn(i,n,a),Qn(n),E&&u!==null&&ei&&(n.flags|=4),al=h,ei=f;break;case 21:break;case 7:f&512&&(Kt||u===null||Xn(u,u.return)),u&&u.stateNode!==null&&ZS(n,u.stateNode);default:qn(i,n,a),Qn(n)}}function Qn(n){var i=n.flags;if(i&2){try{for(var a,u=n.return;u!==null;){if(y0(u)){a=u;break}u=u.return}u=null;for(var f=n.return;f!==null;){if(Hd(f)){var h=f.stateNode;u===null?u=[h]:u.push(h)}if(Bd(f))break;f=f.return}var E=u;if(yn){if(a==null)throw Error(o(160));switch(a.tag){case 27:if(bn){var U=a.stateNode,oe=Wd(n);xu(n,oe,U,E);break}case 5:var ye=a.stateNode;a.flags&32&&(yv(ye),a.flags&=-33);var Te=Wd(n);xu(n,Te,ye,E);break;case 3:case 4:var ke=a.stateNode.containerInfo,We=Wd(n);Xd(n,We,ke,E);break;default:throw Error(o(161))}}else qd(n,E)}catch(It){Yt(n,n.return,It)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function L0(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var i=n;L0(i),i.tag===5&&i.flags&1024&&vS(i.stateNode),n=n.sibling}}function Io(n,i){if(i.subtreeFlags&9270)for(i=i.child;i!==null;)D0(i,n),i=i.sibling;else E0(i,!1)}function D0(n,i){var a=n.alternate;if(a===null)$d(n,!1);else switch(n.tag){case 3:if(jh=Sr=!1,S0(),Io(i,n),!Sr&&!Ju){if(n=_r,n!==null)for(var u=0;u<n.length;u+=3)BS(n[u],n[u+1],n[u+2]);HS(i.containerInfo),jh=!0}_r=null;break;case 5:Io(i,n);break;case 4:u=Sr,Sr=!1,Io(i,n),Sr&&(Ju=!0),Sr=u;break;case 22:n.memoizedState===null&&(a.memoizedState!==null?$d(n,!1):Io(i,n));break;case 30:u=Sr;var f=S0();Sr=!1,Io(i,n),Sr&&(n.flags|=4);var h=n.memoizedProps,E=n.stateNode;i=K(h,E),E=K(a.memoizedProps,E);var U=Q(h.default,h.update);U==="none"?a=!1:(h=a.memoizedState,a.memoizedState=null,a=n.child,bi=0,a=Zd(n,a,i,E,U,h,!0),bi!==(h===null?0:h.length)&&(n.flags|=32)),(n.flags&4)!==0&&a?(Lo(n,n.memoizedProps.onUpdate),_r=f):f!==null&&(f.push.apply(f,_r),_r=f),Sr=(n.flags&32)!==0?!0:u;break;default:Io(i,n)}}function mr(n,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)A0(n,i.alternate,i),i=i.sibling}function ps(n,i){for(n=n.child;n!==null;){var a=n,u=i;switch(a.tag){case 0:case 11:case 14:case 15:hs(4,a,a.return),ps(a,u);break;case 1:Xn(a,a.return);var f=a.stateNode;typeof f.componentWillUnmount=="function"&&m0(a,a.return,f),ps(a,u);break;case 27:bn&&(u&2)!==0&&Fv(a.stateNode,a.type,a.memoizedProps);case 5:Xn(a,a.return),a.tag!==5&&a.tag!==27||$a(a),ps(a,u);break;case 6:$a(a);break;case 26:Xn(a,a.return),Vi&&(f=a.stateNode,a.memoizedState!==null||f===null||Kt||Nh(f)),ps(a,u);break;case 22:a.memoizedState===null&&ps(a,u);break;case 30:Xn(a,a.return),ps(a,u);break;case 7:Xn(a,a.return);default:ps(a,u)}n=n.sibling}}function er(n,i,a){for(a=(i.subtreeFlags&8772)!==0?a:a&-2,i=i.child;i!==null;){var u=i.alternate,f=n,h=i,E=h.flags,U=(a&1)!==0;switch(h.tag){case 0:case 11:case 15:er(f,h,a),Xa(4,h);break;case 1:if(er(f,h,a),u=h,f=u.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(Te){Yt(u,u.return,Te)}if(u=h,f=u.updateQueue,f!==null){var oe=u.stateNode;try{var ye=f.shared.hiddenCallbacks;if(ye!==null)for(f.shared.hiddenCallbacks=null,f=0;f<ye.length;f++)Ao(ye[f],oe)}catch(Te){Yt(u,u.return,Te)}}U&&E&64&&p0(h),hr(h,h.return);break;case 27:bn&&(a&2)!==0&&_0(h);case 5:h.tag!==5&&h.tag!==27||v0(h),er(f,h,a),U&&u===null&&E&4&&Vd(h),hr(h,h.return);break;case 6:v0(h);break;case 26:Vi&&(oe=h.stateNode,h.memoizedState!==null||oe===null||Hn||Ih(Du(oe.ownerDocument),h.type,oe)),er(f,h,a),U&&u===null&&E&4&&Vd(h),hr(h,h.return);break;case 12:er(f,h,a);break;case 31:er(f,h,a),U&&E&4&&P0(f,h);break;case 13:er(f,h,a),U&&E&4&&I0(f,h);break;case 22:h.memoizedState===null&&er(f,h,a),hr(h,h.return);break;case 30:er(f,h,a),hr(h,h.return);break;case 7:hr(h,h.return);default:er(f,h,a)}i=i.sibling}}function th(n,i){var a=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),n=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(n=i.memoizedState.cachePool.pool),n!==a&&(n!=null&&n.refCount++,a!=null&&rt(a))}function nh(n,i){n=null,i.alternate!==null&&(n=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==n&&(i.refCount++,n!=null&&rt(n))}function Hi(n,i,a,u){var f=(a&335544064)===a;if(i.subtreeFlags&(f?10262:10256))for(i=i.child;i!==null;)k0(n,i,a,u),i=i.sibling;else f&&T0(i)}function k0(n,i,a,u){var f=(a&335544064)===a;f&&i.alternate===null&&i.return!==null&&i.return.alternate!==null&&Mu(i);var h=i.flags;switch(i.tag){case 0:case 11:case 15:Hi(n,i,a,u),h&2048&&Xa(9,i);break;case 1:Hi(n,i,a,u);break;case 3:Hi(n,i,a,u),f&&yn&&jh&&VS(n.containerInfo),h&2048&&(n=null,i.alternate!==null&&(n=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==n&&(i.refCount++,n!=null&&rt(n)));break;case 12:if(h&2048){Hi(n,i,a,u),n=i.stateNode;try{var E=i.memoizedProps,U=E.id,oe=E.onPostCommit;typeof oe=="function"&&oe(U,i.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(ye){Yt(i,i.return,ye)}}else Hi(n,i,a,u);break;case 31:Hi(n,i,a,u);break;case 13:Hi(n,i,a,u);break;case 23:break;case 22:E=i.stateNode,U=i.alternate,i.memoizedState!==null?(f&&U!==null&&U.memoizedState===null&&Mu(U),E._visibility&2?Hi(n,i,a,u):Ya(n,i)):(f&&U!==null&&U.memoizedState!==null&&Mu(i),E._visibility&2?Hi(n,i,a,u):(E._visibility|=2,No(n,i,a,u,(i.subtreeFlags&10256)!==0||!1))),h&2048&&th(U,i);break;case 24:Hi(n,i,a,u),h&2048&&nh(i.alternate,i);break;case 30:f&&(f=i.alternate,f!==null&&(pr(f.child,!0),pr(i.child,!0))),Hi(n,i,a,u);break;default:Hi(n,i,a,u)}}function No(n,i,a,u,f){for(f=f&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var h=n,E=i,U=a,oe=u,ye=E.flags;switch(E.tag){case 0:case 11:case 15:No(h,E,U,oe,f),Xa(8,E);break;case 23:break;case 22:var Te=E.stateNode;E.memoizedState!==null?Te._visibility&2?No(h,E,U,oe,f):Ya(h,E):(Te._visibility|=2,No(h,E,U,oe,f)),f&&ye&2048&&th(E.alternate,E);break;case 24:No(h,E,U,oe,f),f&&ye&2048&&nh(E.alternate,E);break;default:No(h,E,U,oe,f)}i=i.sibling}}function Ya(n,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var a=n,u=i,f=u.flags;switch(u.tag){case 22:Ya(a,u),f&2048&&th(u.alternate,u);break;case 24:Ya(a,u),f&2048&&nh(u.alternate,u);break;default:Ya(a,u)}i=i.sibling}}function ms(n,i,a){if(n.subtreeFlags&so)for(n=n.child;n!==null;)F0(n,i,a),n=n.sibling}function F0(n,i,a){switch(n.tag){case 26:if(ms(n,i,a),n.flags&so)if(n.memoizedState!==null)F1(a,tr,n.memoizedState,n.memoizedProps);else{var u=n.stateNode,f=n.type;n=n.memoizedProps,((i&335544128)===i||Ah(f,n))&&vv(a,u,f,n)}break;case 5:ms(n,i,a),n.flags&so&&(u=n.stateNode,f=n.type,n=n.memoizedProps,((i&335544128)===i||Ah(f,n))&&vv(a,u,f,n));break;case 3:case 4:Vi?(u=tr,tr=Du(n.stateNode.containerInfo),ms(n,i,a),tr=u):ms(n,i,a);break;case 22:n.memoizedState===null&&(u=n.alternate,u!==null&&u.memoizedState!==null?(u=so,so=16777216,ms(n,i,a),so=u):ms(n,i,a));break;case 30:(n.flags&so)!==0&&(u=n.memoizedProps.name,u!=null&&u!=="auto"&&(f=n.stateNode,f.paired=null,Pi===null&&(Pi=new Map),Pi.set(u,f))),ms(n,i,a);break;default:ms(n,i,a)}}function U0(n){var i=n.alternate;if(i!==null&&(n=i.child,n!==null)){i.child=null;do i=n.sibling,n.sibling=null,n=i;while(n!==null)}}function ja(n){var i=n.deletions;if((n.flags&16)!==0){if(i!==null)for(var a=0;a<i.length;a++){var u=i[a];Vn=u,z0(u,n)}U0(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)O0(n),n=n.sibling}function O0(n){switch(n.tag){case 0:case 11:case 15:ja(n),n.flags&2048&&hs(9,n,n.return);break;case 3:ja(n);break;case 12:ja(n);break;case 22:var i=n.stateNode;n.memoizedState!==null&&i._visibility&2&&(n.return===null||n.return.tag!==13)?(i._visibility&=-3,Eu(n)):ja(n);break;default:ja(n)}}function Eu(n){var i=n.deletions;if((n.flags&16)!==0){if(i!==null)for(var a=0;a<i.length;a++){var u=i[a];Vn=u,z0(u,n)}U0(n)}for(n=n.child;n!==null;){switch(i=n,i.tag){case 0:case 11:case 15:hs(8,i,i.return),Eu(i);break;case 22:a=i.stateNode,a._visibility&2&&(a._visibility&=-3,Eu(i));break;default:Eu(i)}n=n.sibling}}function z0(n,i){for(;Vn!==null;){var a=Vn;switch(a.tag){case 0:case 11:case 15:hs(8,a,i);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var u=a.memoizedState.cachePool.pool;u!=null&&u.refCount++}break;case 24:rt(a.memoizedState.cache)}if(u=a.child,u!==null)u.return=a,Vn=u;else e:for(a=n;Vn!==null;){u=Vn;var f=u.sibling,h=u.return;if(C0(u),u===a){Vn=null;break e}if(f!==null){f.return=h,Vn=f;break e}Vn=h}}}function ih(n){var i=aS(n);if(i!=null){if(typeof i.memoizedProps["data-testname"]!="string")throw Error(o(364));return i}if(n=_S(n),n===null)throw Error(o(362));return n.stateNode.current}function rh(n,i){var a=n.tag;switch(i.$$typeof){case Zu:if(n.type===i.value)return!0;break;case Ku:e:{for(i=i.value,n=[n,0],a=0;a<n.length;){var u=n[a++],f=u.tag,h=n[a++],E=i[h];if(f!==5&&f!==26&&f!==27||!Qa(u)){for(;E!=null&&rh(u,E);)h++,E=i[h];if(h===i.length){i=!0;break e}else for(u=u.child;u!==null;)n.push(u,h),u=u.sibling}}i=!1}return i;case Qu:if((a===5||a===26||a===27)&&MS(n.stateNode,i.value))return!0;break;case tc:if((a===5||a===6||a===26||a===27)&&(n=SS(n),n!==null&&0<=n.indexOf(i.value)))return!0;break;case ec:if((a===5||a===26||a===27)&&(n=n.memoizedProps["data-testname"],typeof n=="string"&&n.toLowerCase()===i.value.toLowerCase()))return!0;break;default:throw Error(o(365))}return!1}function sh(n){switch(n.$$typeof){case Zu:return"<"+(b(n.value)||"Unknown")+">";case Ku:return":has("+(sh(n)||"")+")";case Qu:return'[role="'+n.value+'"]';case tc:return'"'+n.value+'"';case ec:return'[data-testname="'+n.value+'"]';default:throw Error(o(365))}}function B0(n,i){var a=[];n=[n,0];for(var u=0;u<n.length;){var f=n[u++],h=f.tag,E=n[u++],U=i[E];if(h!==5&&h!==26&&h!==27||!Qa(f)){for(;U!=null&&rh(f,U);)E++,U=i[E];if(E===i.length)a.push(f);else for(f=f.child;f!==null;)n.push(f,E),f=f.sibling}}return a}function oh(n,i){if(!Ka)throw Error(o(363));n=ih(n),n=B0(n,i),i=[],n=Array.from(n);for(var a=0;a<n.length;){var u=n[a++],f=u.tag;if(f===5||f===26||f===27)Qa(u)||i.push(u.stateNode);else for(u=u.child;u!==null;)n.push(u),u=u.sibling}return i}function Ti(){return(Dt&2)!==0&&Ut!==0?Ut&-Ut:ct.T!==null?k():uS()}function H0(){if(Ni===0)if((Ut&536870912)===0||At){var n=Fu;Fu<<=1,(Fu&3932160)===0&&(Fu=262144),Ni=n}else Ni=536870912;return n=jn.current,n!==null&&(n.flags|=32),Ni}function Lo(n,i){if(i!=null){var a=n.stateNode,u=a.ref;u===null&&(u=a.ref=_v(K(n.memoizedProps,a))),ta===null&&(ta=[]),ta.push(i.bind(null,u))}}function vi(n,i,a){(n===on&&(tn===2||tn===9)||n.cancelPendingCommit!==null)&&(Do(n,0),gs(n,Ut,Ni,!1)),_(n,a),((Dt&2)===0||n!==on)&&(n===on&&((Dt&2)===0&&(oo|=a),An===4&&gs(n,Ut,Ni,!1)),ve(n))}function V0(n,i,a){if((Dt&6)!==0)throw Error(o(327));var u=!a&&(i&127)===0&&(i&n.expiredLanes)===0||T(n,i),f=u?kx(n,i):lh(n,i,!0),h=u;do{if(f===0){Ko&&!u&&gs(n,i,0,!1);break}else{if(a=n.current.alternate,h&&!Lx(a)){f=lh(n,i,!1),h=!1;continue}if(f===2){if(h=i,n.errorRecoveryDisabledLanes&h)var E=0;else E=n.pendingLanes&-536870913,E=E!==0?E:E&536870912?536870912:0;if(E!==0){i=E;e:{var U=n;f=ul;var oe=$n&&U.current.memoizedState.isDehydrated;if(oe&&(Do(U,E).flags|=256),E=lh(U,E,!1),E!==2&&E!==6){if(Jh&&!oe){U.errorRecoveryDisabledLanes|=h,oo|=h,f=4;break e}h=xi,xi=f,h!==null&&(xi===null?xi=h:xi.push.apply(xi,h))}f=E}if(h=!1,f!==2)continue}}if(f===1){Do(n,0),gs(n,i,0,!0);break}e:{switch(u=n,h=f,h){case 0:case 1:throw Error(o(345));case 4:if((i&4194048)!==i&&(i&62914560)!==i)break;case 6:gs(u,i,Ni,!Ms);break e;case 2:xi=null;break;case 3:case 5:break;default:throw Error(o(329))}if((i&62914560)===i&&(f=nc+300-yi(),10<f)){if(gs(u,i,Ni,!Ms),v(u,0,!0)!==0)break e;Mr=i,u.timeoutHandle=sS(G0.bind(null,u,a,xi,ic,Kh,i,Ni,oo,Qo,Ms,h,"Throttled",-0,0),f);break e}G0(u,a,xi,ic,Kh,i,Ni,oo,Qo,Ms,h,null,-0,0)}}break}while(!0);ve(n)}function G0(n,i,a,u,f,h,E,U,oe,ye,Te,ke,We,It){n.timeoutHandle=Zs;var Wt=i.subtreeFlags,Es=(h&335544064)===h;if(ke=null,(Es||Wt&8192||(Wt&16785408)===16785408)&&(ke=pS(),Pi=null,F0(i,h,ke),Es&&mS(ke,n.containerInfo),Wt=(h&62914560)===h?nc-yi():(h&4194048)===h?$v-yi():0,Wt=gS(ke,Wt),Wt!==null)){Mr=h,n.cancelPendingCommit=Wt(K0.bind(null,n,i,h,a,u,f,E,U,oe,ye,Te,ke,null,We,It)),gs(n,h,E,!ye);return}K0(n,i,h,a,u,f,E,U,oe,ye,Te,ke)}function Lx(n){for(var i=n;;){var a=i.tag;if((a===0||a===11||a===15)&&i.flags&16384&&(a=i.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var u=0;u<a.length;u++){var f=a[u],h=f.getSnapshot;f=f.value;try{if(!Ci(h(),f))return!1}catch{return!1}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function gs(n,i,a,u){i=F(n,i),i&=~Zh,i&=~oo,n.suspendedLanes|=i,n.pingedLanes&=~i,u&&(n.warmLanes|=i),u=n.expirationTimes;for(var f=i;0<f;){var h=31-Ai(f),E=1<<h;u[h]=-1,f&=~E}a!==0&&O(n,a,i)}function W0(){return(Dt&6)===0?(fe(0,!1),!1):!0}function ah(){if(kt!==null){if(tn===0)var n=kt.return;else n=kt,Jr=Ks=null,Ge(n),Yo=null,sl=0,n=kt;for(;n!==null;)h0(n.alternate,n),n=n.return;kt=null}}function Do(n,i){var a=n.timeoutHandle;return a!==Zs&&(n.timeoutHandle=Zs,oS(a)),a=n.cancelPendingCommit,a!==null&&(n.cancelPendingCommit=null,a()),Mr=0,ah(),on=n,kt=a=qr(n.current,null),Ut=i,tn=0,Ii=null,Ms=!1,Ko=T(n,i),Jh=!1,Qo=Ni=Zh=oo=ws=An=0,xi=ul=null,Kh=!1,Kr=F(n,i),Ht(),a}function X0(n,i){St=null,ct.H=Yu,i===$o||i===Gu?(i=it(),tn=3):i===Vh?(i=it(),tn=4):tn=i===qh?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,Ii=i,kt===null&&(An=1,pu(n,$e(i,n.current)))}function q0(){var n=jn.current;return n===null?!0:(Ut&4194048)===Ut?ai===null:(Ut&62914560)===Ut||(Ut&536870912)!==0?n===ai:!1}function $0(){var n=ct.H;return ct.H=Yu,n===null?Yu:n}function Y0(){var n=ct.A;return ct.A=Q1,n}function Au(){An=4,Ms||(Ut&4194048)!==Ut&&jn.current!==null||(Ko=!0),(ws&134217727)===0&&(oo&134217727)===0||on===null||gs(on,Ut,Ni,!1)}function lh(n,i,a){var u=Dt;Dt|=2;var f=$0(),h=Y0();(on!==n||Ut!==i)&&(ic=null,Do(n,i)),i=!1;var E=An;e:do try{if(tn!==0&&kt!==null){var U=kt,oe=Ii;switch(tn){case 8:ah(),E=6;break e;case 3:case 2:case 9:case 6:jn.current===null&&(i=!0);var ye=tn;if(tn=0,Ii=null,ko(n,U,oe,ye),a&&Ko){E=0;break e}break;default:ye=tn,tn=0,Ii=null,ko(n,U,oe,ye)}}Dx(),E=An;break}catch(Te){X0(n,Te)}while(!0);return i&&n.shellSuspendCounter++,Jr=Ks=null,Dt=u,ct.H=f,ct.A=h,kt===null&&(on=null,Ut=0,Ht()),E}function Dx(){for(;kt!==null;)j0(kt)}function kx(n,i){var a=Dt;Dt|=2;var u=$0(),f=Y0();on!==n||Ut!==i?(ic=null,cl=yi()+500,Do(n,i)):Ko=T(n,i);e:do try{if(tn!==0&&kt!==null){i=kt;var h=Ii;t:switch(tn){case 1:tn=0,Ii=null,ko(n,i,h,1);break;case 2:case 9:if(Re(h)){tn=0,Ii=null,J0(i);break}i=function(){tn!==2&&tn!==9||on!==n||(tn=7),ve(n)},h.then(i,i);break e;case 3:tn=7;break e;case 4:tn=5;break e;case 7:Re(h)?(tn=0,Ii=null,J0(i)):(tn=0,Ii=null,ko(n,i,h,7));break;case 5:var E=null;switch(kt.tag){case 26:E=kt.memoizedState;case 5:case 27:var U=kt,oe=U.type,ye=U.pendingProps;if(E?Dv(E):gv(U.stateNode,oe,ye)){tn=0,Ii=null;var Te=U.sibling;if(Te!==null)kt=Te;else{var ke=U.return;ke!==null?(kt=ke,Ru(ke)):kt=null}break t}}tn=0,Ii=null,ko(n,i,h,5);break;case 6:tn=0,Ii=null,ko(n,i,h,6);break;case 8:ah(),An=6;break e;default:throw Error(o(462))}}Fx();break}catch(We){X0(n,We)}while(!0);return Jr=Ks=null,ct.H=u,ct.A=f,Dt=a,kt!==null?0:(on=null,Ut=0,Ht(),An)}function Fx(){for(;kt!==null&&!B1();)j0(kt)}function j0(n){var i=l0(n.alternate,n,Kr);n.memoizedProps=n.pendingProps,i===null?Ru(n):kt=i}function J0(n){var i=n,a=i.alternate;switch(i.tag){case 15:case 0:i=t0(a,i,i.pendingProps,i.type,void 0,Ut);break;case 11:i=t0(a,i,i.pendingProps,i.type.render,i.ref,Ut);break;case 5:Ge(i);var u=i;$n&&u===Bn&&(At?(Qe(u),u.tag===5&&u.stateNode!=null&&(hn=u.stateNode)):(Qe(u),At=!0));default:h0(a,i),i=kt=nv(i,Kr),i=l0(a,i,Kr)}n.memoizedProps=n.pendingProps,i===null?Ru(n):kt=i}function ko(n,i,a,u){Jr=Ks=null,Ge(i),Yo=null,sl=0;var f=i.return;try{if(Tx(n,f,i,a,Ut)){An=1,pu(n,$e(a,n.current)),kt=null;return}}catch(h){if(f!==null)throw kt=f,h;An=1,pu(n,$e(a,n.current)),kt=null;return}i.flags&32768?(At||u===1?n=!0:Ko||(Ut&536870912)!==0?n=!1:(Ms=n=!0,(u===2||u===9||u===3||u===6)&&(u=jn.current,u!==null&&u.tag===13&&(u.flags|=16384))),Z0(i,n)):Ru(i)}function Ru(n){var i=n;do{if((i.flags&32768)!==0){Z0(i,Ms);return}n=i.return;var a=Cx(i.alternate,i,Kr);if(a!==null){kt=a;return}if(i=i.sibling,i!==null){kt=i;return}kt=i=n}while(i!==null);An===0&&(An=5)}function Z0(n,i){do{var a=Px(n.alternate,n);if(a!==null){a.flags&=32767,kt=a;return}if(a=n.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!i&&(n=n.sibling,n!==null)){kt=n;return}kt=n=a}while(n!==null);An=6,kt=null}function K0(n,i,a,u,f,h,E,U,oe,ye,Te,ke){n.cancelPendingCommit=null;do Ja();while(xn!==0);if((Dt&6)!==0)throw Error(o(327));if(i!==null){if(i===n.current)throw Error(o(177));n===on&&(kt=on=null,Ut=0),ao=i,nr=n,Mr=a,ep=f,Yv=u,Ux(n,i,a,E,U,oe,ke)}}function Ux(n,i,a,u,f,h,E){var U=i.lanes|i.childLanes;if(Qh=U,U|=Gh,P(n,a,U,u,f,h),ta=null,(a&335544064)===a?(na=w(n),u=10262):(na=null,u=10256),(i.subtreeFlags&u)!==0||(i.flags&u)!==0?(n.callbackNode=null,n.callbackPriority=0,Gx(kh,function(){return dh(),null})):(n.callbackNode=null,n.callbackPriority=0),ju=!1,u=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||u){u=ct.T,ct.T=null,f=Yr(),zn(2),h=Dt,Dt|=4;try{Ix(n,i,a)}finally{Dt=h,zn(f),ct.T=u}}xn=1,ju?ea=qS(E,n.containerInfo,na,uh,ch,zx,fh,dh,Ox,null,null):(uh(),ch(),fh())}function Ox(n){if(xn!==0){var i=nr.onRecoverableError;i(n,{componentStack:null})}}function zx(){xn===3&&(xn=0,D0(ao,nr),xn=4)}function uh(){if(xn===1){xn=0;var n=nr,i=ao,a=Mr,u=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||u){u=ct.T,ct.T=null;var f=Yr();zn(2);var h=Dt;Dt|=4;try{al=Ju=!1,N0(i,n,a),iS(n.containerInfo)}finally{Dt=h,zn(f),ct.T=u}}n.current=i,xn=2}}function ch(){if(xn===2){xn=0;var n=nr,i=ao,a=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||a){a=ct.T,ct.T=null;var u=Yr();zn(2);var f=Dt;Dt|=4;try{A0(n,i.alternate,i)}finally{Dt=f,zn(u),ct.T=a}}xn=3}}function fh(){if(xn===4||xn===3){xn=0;var n=ea;ea=null,H1();var i=nr,a=ao,u=Mr,f=Yv,h=(u&335544064)===u?10262:10256;if((a.subtreeFlags&h)!==0||(a.flags&h)!==0?xn=5:(xn=0,ao=nr=null,Q0(i,i.pendingLanes)),h=i.pendingLanes,h===0&&(Ts=null),H(u),a=a.stateNode,Ri&&typeof Ri.onCommitFiberRoot=="function")try{Ri.onCommitFiberRoot(el,a,void 0,(a.current.flags&128)===128)}catch{}if(f!==null){a=ct.T,h=Yr(),zn(2),ct.T=null;try{for(var E=i.onRecoverableError,U=0;U<f.length;U++){var oe=f[U];E(oe.value,{componentStack:oe.stack})}}finally{ct.T=a,zn(h)}}if(f=ta,E=na,na=null,f!==null&&(ta=null,E===null&&(E=[]),n!==null))for(oe=0;oe<f.length;oe++)a=(0,f[oe])(E),a!==void 0&&YS(n,a);(Mr&3)!==0&&Ja(),ve(i),h=i.pendingLanes,(u&261930)!==0&&(h&42)!==0?i===rc?fl++:(fl=0,rc=i):(fl=0,rc=null),$n&&E1(),fe(0,!1)}}function Q0(n,i){(n.pooledCacheLanes&=i)===0&&(i=n.pooledCache,i!=null&&(n.pooledCache=null,rt(i)))}function Ja(){return ea!==null&&($S(ea),ea=null),uh(),ch(),fh(),dh()}function dh(){if(xn!==5)return!1;var n=nr,i=Qh;Qh=0;var a=H(Mr),u=32>a?32:a;a=ct.T;var f=Yr();try{zn(u),ct.T=null,u=ep,ep=null;var h=nr,E=Mr;if(xn=0,ao=nr=null,Mr=0,(Dt&6)!==0)throw Error(o(331));var U=Dt;if(Dt|=4,O0(h.current),k0(h,h.current,E,u),Dt=U,fe(0,!1),Ri&&typeof Ri.onPostCommitFiberRoot=="function")try{Ri.onPostCommitFiberRoot(el,h)}catch{}return!0}finally{zn(f),ct.T=a,Q0(n,i)}}function ev(n,i,a){i=$e(a,i),i=Cd(n.stateNode,i,2),n=On(n,i,2),n!==null&&(_(n,2),ve(n))}function Yt(n,i,a){if(n.tag===3)ev(n,n,a);else for(;i!==null;){if(i.tag===3){ev(i,n,a);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(Ts===null||!Ts.has(u))){n=$e(a,n),a=$g(2),u=On(i,a,2),u!==null&&(Yg(a,u,i,n),_(u,2),ve(u));break}}i=i.return}}function hh(n,i,a){var u=n.pingCache;if(u===null){u=n.pingCache=new eM;var f=new Set;u.set(i,f)}else f=u.get(i),f===void 0&&(f=new Set,u.set(i,f));f.has(a)||(Jh=!0,f.add(a),n=Bx.bind(null,n,i,a),i.then(n,n))}function Bx(n,i,a){var u=n.pingCache;u!==null&&u.delete(i),n.pingedLanes|=n.suspendedLanes&a,n.warmLanes&=~a,on===n&&(Ut&a)===a&&((An===4||An===3&&(Ut&62914560)===Ut&&300>yi()-nc)&&(Dt&2)===0?Do(n,0):Zh|=a,Qo===Ut&&(Qo=0)),ve(n)}function tv(n,i){i===0&&(i=D()),n=dn(n,i),n!==null&&(_(n,i),ve(n))}function Hx(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),tv(n,a)}function Vx(n,i){var a=0;switch(n.tag){case 31:case 13:var u=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:u=n.stateNode;break;case 22:u=n.stateNode._retryCache;break;default:throw Error(o(314))}u!==null&&u.delete(i),tv(n,a)}function Gx(n,i){return Ou(n,i)}function Wx(n,i,a,u){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ph(n){return n=n.prototype,!(!n||!n.isReactComponent)}function qr(n,i){var a=n.alternate;return a===null?(a=t(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&1206910976,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a.refCleanup=n.refCleanup,a}function nv(n,i){n.flags&=1206910978;var a=n.alternate;return a===null?(n.childLanes=0,n.lanes=i,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=a.childLanes,n.lanes=a.lanes,n.child=a.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=a.memoizedProps,n.memoizedState=a.memoizedState,n.updateQueue=a.updateQueue,n.type=a.type,i=a.dependencies,n.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),n}function Cu(n,i,a,u,f,h){var E=0;if(u=n,typeof u=="function")ph(u)&&(E=1);else if(typeof u=="string")E=Vi&&bn?Cv(n,a,Yn.current)?26:Uv(n)?27:5:Vi?Cv(n,a,Yn.current)?26:5:bn&&Uv(n)?27:5;else e:switch(u){case wh:return n=t(31,a,i,f),n.elementType=wh,n.lanes=h,n;case Uo:return Js(a.children,f,h,i);case uv:E=8,f|=24;break;case bh:return n=t(12,a,i,f|2),n.elementType=bh,n.lanes=h,n;case xh:return n=t(13,a,i,f),n.elementType=xh,n.lanes=h,n;case Sh:return n=t(19,a,i,f),n.elementType=Sh,n.lanes=h,n;case Yx:case Th:return n=f|32,n=t(30,a,i,n),n.elementType=Th,n.lanes=h,n.stateNode={autoName:null,paired:null,clones:null,ref:null},n;default:if(typeof u=="object"&&u!==null)switch(u.$$typeof){case $r:E=10;break e;case cv:E=9;break e;case _h:E=11;break e;case Mh:E=14;break e;case vs:E=16,u=null;break e}E=29,a=Error(o(130,n===null?"null":typeof n,"")),u=null}return i=t(E,a,i,f),i.elementType=n,i.type=u,i.lanes=h,i}function Js(n,i,a,u){return n=t(7,n,u,i),n.lanes=a,n}function mh(n,i,a){return n=t(6,n,null,i),n.lanes=a,n}function iv(n){var i=t(18,null,null,0);return i.stateNode=n,i}function gh(n,i,a){return i=t(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Xx(n,i,a,u,f,h,E,U,oe){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=Zs,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=C(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=C(0),this.hiddenUpdates=C(null),this.identifierPrefix=u,this.onUncaughtError=f,this.onCaughtError=h,this.onRecoverableError=E,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=oe,this.transitionTypes=null,this.incompleteTransitions=new Map}function rv(n,i,a,u,f,h,E,U,oe,ye,Te,ke){return n=new Xx(n,i,a,E,oe,ye,Te,ke,U),i=1,h===!0&&(i|=24),h=t(3,null,null,i),n.current=h,h.stateNode=n,i=nt(),i.refCount++,n.pooledCache=i,i.refCount++,h.memoizedState={element:u,isDehydrated:a,cache:i},mi(h),n}function sv(n){return n?(n=Ho,n):Ho}function ov(n){var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(o(188)):(n=Object.keys(n).join(","),Error(o(268,n)));return n=d(i),n=n!==null?p(n):null,n===null?null:Za(n.stateNode)}function av(n,i,a,u,f,h){f=sv(f),u.context===null?u.context=f:u.pendingContext=f,u=si(i),u.payload={element:a},h=h===void 0?null:h,h!==null&&(u.callback=h),a=On(n,u,i),a!==null&&(vi(a,n,i),Hr(a,n,i))}function lv(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function vh(n,i){lv(n,i),(n=n.alternate)&&lv(n,i)}var Lt={},qx=nx.default,Ei=Zn.default,yh=Object.assign,$x=Symbol.for("react.element"),Pu=Symbol.for("react.transitional.element"),Fo=Symbol.for("react.portal"),Uo=Symbol.for("react.fragment"),uv=Symbol.for("react.strict_mode"),bh=Symbol.for("react.profiler"),cv=Symbol.for("react.consumer"),$r=Symbol.for("react.context"),_h=Symbol.for("react.forward_ref"),xh=Symbol.for("react.suspense"),Sh=Symbol.for("react.suspense_list"),Mh=Symbol.for("react.memo"),vs=Symbol.for("react.lazy"),wh=Symbol.for("react.activity"),Yx=Symbol.for("react.legacy_hidden"),jx=Symbol.for("react.memo_cache_sentinel"),Th=Symbol.for("react.view_transition"),Jx=Symbol.for("react.recoverable"),fv=Symbol.iterator,dv=Symbol.for("react.optimistic_key"),Zx=Symbol.for("react.client.reference"),Iu=Array.isArray,ct=qx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Kx=e.rendererVersion,Qx=e.rendererPackageName,hv=e.extraDevToolsConfig,Za=e.getPublicInstance,eS=e.getRootHostContext,tS=e.getChildHostContext,nS=e.prepareForCommit,iS=e.resetAfterCommit,rS=e.createInstance;e.cloneMutableInstance;var Eh=e.appendInitialChild,pv=e.finalizeInitialChildren,Nu=e.shouldSetTextContent,mv=e.createTextInstance;e.cloneMutableTextInstance;var sS=e.scheduleTimeout,oS=e.cancelTimeout,Zs=e.noTimeout,gr=e.isPrimaryRenderer;e.warnsIfNotActing;var yn=e.supportsMutation,vr=e.supportsPersistence,$n=e.supportsHydration,aS=e.getInstanceFromNode;e.beforeActiveInstanceBlur;var lS=e.preparePortalMount;e.prepareScopeUpdate,e.getInstanceFromScope;var zn=e.setCurrentUpdatePriority,Yr=e.getCurrentUpdatePriority,uS=e.resolveUpdatePriority;e.trackSchedulerEvent,e.resolveEventType,e.resolveEventTimeStamp;var cS=e.shouldAttemptEagerTransition,fS=e.detachDeletedInstance;e.requestPostPaintCallback;var dS=e.maySuspendCommit,hS=e.maySuspendCommitOnUpdate,Ah=e.maySuspendCommitInSyncRender,gv=e.preloadInstance,pS=e.startSuspendingCommit,vv=e.suspendInstance,mS=e.suspendOnActiveViewTransition,gS=e.waitForCommitToBeReady;e.getSuspendedCommitReason;var Oo=e.NotPendingTransition,jr=e.HostTransitionContext,vS=e.resetFormInstance;e.bindToConsole;var yS=e.supportsMicrotasks,bS=e.scheduleMicrotask,Ka=e.supportsTestSelectors,_S=e.findFiberRoot,xS=e.getBoundingRect,SS=e.getTextContent,Qa=e.isHiddenSubtree,MS=e.matchAccessibilityRole,wS=e.setFocusIfFocusable,TS=e.setupIntersectionObserver,ES=e.appendChild,AS=e.appendChildToContainer,RS=e.commitTextUpdate,CS=e.commitMount,PS=e.commitUpdate,IS=e.insertBefore,NS=e.insertInContainerBefore,LS=e.removeChild,DS=e.removeChildFromContainer,yv=e.resetTextContent,kS=e.hideInstance,FS=e.hideTextInstance,US=e.unhideInstance,OS=e.unhideTextInstance,bv=e.applyViewTransitionName,zS=e.restoreViewTransitionName,BS=e.cancelViewTransitionName,HS=e.cancelRootViewTransitionName,VS=e.restoreRootViewTransitionName;e.cloneRootViewTransitionContainer,e.removeRootViewTransitionClone;var Rh=e.measureInstance,GS=e.measureClonedInstance,Lu=e.wasInstanceInViewport,WS=e.hasInstanceChanged,XS=e.hasInstanceAffectedParent,qS=e.startViewTransition;e.startGestureTransition;var $S=e.stopViewTransition,YS=e.addViewTransitionFinishedListener;e.getCurrentGestureOffset;var _v=e.createViewTransitionInstance,jS=e.clearContainer,JS=e.createFragmentInstance,ZS=e.updateFragmentInstanceFiber,xv=e.commitNewChildToFragmentInstance,KS=e.deleteChildFromFragmentInstance,QS=e.cloneInstance,Sv=e.createContainerChildSet,Mv=e.appendChildToContainerChildSet,e1=e.finalizeContainerChildren,wv=e.replaceContainerChildren,Tv=e.cloneHiddenInstance,Ev=e.cloneHiddenTextInstance,Ch=e.isSuspenseInstancePending,Ph=e.isSuspenseInstanceFallback,t1=e.getSuspenseInstanceFallbackErrorDetails,n1=e.registerSuspenseInstanceRetry,i1=e.canHydrateFormStateMarker,r1=e.isFormStateMarkerMatching,Av=e.getNextHydratableSibling,s1=e.getNextHydratableSiblingAfterSingleton,o1=e.getFirstHydratableChild,a1=e.getFirstHydratableChildWithinContainer,l1=e.getFirstHydratableChildWithinActivityInstance,u1=e.getFirstHydratableChildWithinSuspenseInstance,c1=e.getFirstHydratableChildWithinSingleton,f1=e.canHydrateInstance,d1=e.canHydrateTextInstance,h1=e.canHydrateActivityInstance,p1=e.canHydrateSuspenseInstance,m1=e.hydrateInstance,g1=e.hydrateTextInstance,v1=e.hydrateActivityInstance,y1=e.hydrateSuspenseInstance,b1=e.getNextHydratableInstanceAfterActivityInstance,_1=e.getNextHydratableInstanceAfterSuspenseInstance,x1=e.commitHydratedInstance,S1=e.commitHydratedContainer,M1=e.commitHydratedActivityInstance,w1=e.commitHydratedSuspenseInstance,T1=e.finalizeHydratedChildren,E1=e.flushHydrationEvents;e.clearActivityBoundary;var A1=e.clearSuspenseBoundary;e.clearActivityBoundaryFromContainer;var R1=e.clearSuspenseBoundaryFromContainer,C1=e.hideDehydratedBoundary,P1=e.unhideDehydratedBoundary,Rv=e.shouldDeleteUnhydratedTailInstances;e.diffHydratedPropsForDevWarnings,e.diffHydratedTextForDevWarnings,e.describeHydratableInstanceForDevWarnings;var I1=e.validateHydratableInstance,N1=e.validateHydratableTextInstance,Vi=e.supportsResources,Cv=e.isHostHoistableType,Du=e.getHoistableRoot,Pv=e.getResource,Iv=e.acquireResource,Nv=e.releaseResource,L1=e.hydrateHoistable,Ih=e.mountHoistable,Nh=e.unmountHoistable,Lv=e.createHoistableInstance,D1=e.prepareToCommitHoistables,k1=e.mayResourceSuspendCommit,Dv=e.preloadResource,F1=e.suspendResource,bn=e.supportsSingletons,kv=e.resolveSingletonInstance,U1=e.acquireSingletonInstance,Fv=e.releaseSingletonInstance,Uv=e.isHostSingletonType,zo=e.isSingletonScope,Lh=[],Bo=-1,Ho={},Ai=Math.clz32?Math.clz32:R,O1=Math.log,z1=Math.LN2,ku=256,Fu=262144,Uu=4194304,Ou=Ei.unstable_scheduleCallback,Dh=Ei.unstable_cancelCallback,B1=Ei.unstable_shouldYield,H1=Ei.unstable_requestPaint,yi=Ei.unstable_now,Ov=Ei.unstable_ImmediatePriority,V1=Ei.unstable_UserBlockingPriority,kh=Ei.unstable_NormalPriority,G1=Ei.unstable_IdlePriority,W1=Ei.log,X1=Ei.unstable_setDisableYieldValue,el=null,Ri=null,q1=0,Ci=typeof Object.is=="function"?Object.is:he,zv=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},$1=Object.prototype.hasOwnProperty,Fh,Bv,Uh=!1,Hv=new WeakMap,Vo=[],Go=0,zu=null,tl=0,Gi=[],Wi=0,ys=null,yr=1,br="",Yn=y(null),nl=y(null),bs=y(null),Bu=y(null),Bn=null,hn=null,At=!1,_s=null,Xi=!1,Oh=Error(o(519)),Hu=y(null),Ks=null,Jr=null,Y1=typeof AbortController<"u"?AbortController:function(){var n=[],i=this.signal={aborted:!1,addEventListener:function(a,u){n.push(u)}};this.abort=function(){i.aborted=!0,n.forEach(function(a){return a()})}},j1=Ei.unstable_scheduleCallback,J1=Ei.unstable_NormalPriority,_n={$$typeof:$r,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0},il=null,Wo=null,Xo=null,zh=!1,Vu=!1,Bh=!1,Qs=0,rl=null,Hh=0,eo=0,qo=null,Vv=ct.S;ct.S=function(n,i){if($v=yi(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&te(n,i),il!==null)for(var a=Wo;a!==null;)N(a,il),a=a.next;if(a=n.types,a!=null){for(var u=Wo;u!==null;)N(u,a),u=u.next;if(eo!==0){u=il,u===null&&(u=il=[]);for(var f=0;f<a.length;f++){var h=a[f];u.indexOf(h)===-1&&u.push(h)}}}Vv!==null&&Vv(n,i)};var to=y(null),$o=Error(o(460)),Vh=Error(o(474)),Gu=Error(o(542)),Wu={then:function(){}},no=null,Yo=null,sl=0,io=pi(!0),Gv=pi(!1),qi=[],jo=0,Gh=0,xs=!1,Wh=!1,Ss=y(null),Xu=y(0),jn=y(null),ai=null,Jn=y(0),Zr=0,St=null,rn=null,Cn=null,qu=!1,Jo=!1,ro=!1,$u=0,ol=0,Zo=null,Z1=0,Yu={readContext:lt,use:Wr,useCallback:He,useContext:He,useEffect:He,useImperativeHandle:He,useLayoutEffect:He,useInsertionEffect:He,useMemo:He,useReducer:He,useRef:He,useState:He,useDebugValue:He,useDeferredValue:He,useTransition:He,useSyncExternalStore:He,useId:He,useHostTransitionStatus:He,useFormState:He,useActionState:He,useOptimistic:He,useMemoCache:He,useCacheRefresh:He,useEffectEvent:He},Wv={readContext:lt,use:Wr,useCallback:function(n,i){return Gt().memoizedState=[n,i===void 0?null:i],n},useContext:lt,useEffect:Rg,useImperativeHandle:function(n,i,a){a=a!=null?a.concat([n]):null,fu(4194308,4,Ng.bind(null,i,n),a)},useLayoutEffect:function(n,i){return fu(4194308,4,n,i)},useInsertionEffect:function(n,i){fu(4,2,n,i)},useMemo:function(n,i){var a=Gt();i=i===void 0?null:i;var u=n();if(ro){Z(!0);try{n()}finally{Z(!1)}}return a.memoizedState=[u,i],u},useReducer:function(n,i,a){var u=Gt();if(a!==void 0){var f=a(i);if(ro){Z(!0);try{a(i)}finally{Z(!1)}}}else f=i;return u.memoizedState=u.baseState=f,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:f},u.queue=n,n=n.dispatch=wx.bind(null,St,n),[u.memoizedState,n]},useRef:function(n){var i=Gt();return n={current:n},i.memoizedState=n},useState:function(n){n=xd(n);var i=n.queue,a=Hg.bind(null,St,i);return i.dispatch=a,[n.memoizedState,a]},useDebugValue:wd,useDeferredValue:function(n,i){var a=Gt();return Td(a,n,i)},useTransition:function(){var n=xd(!1);return n=Ug.bind(null,St,n.queue,!0,!1),Gt().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,i,a){var u=St,f=Gt();if(At){if(a===void 0)throw Error(o(407));a=a()}else{if(a=i(),on===null)throw Error(o(349));(Ut&127)!==0||En(u,i,a)}f.memoizedState=a;var h={value:a,getSnapshot:i};return f.queue=h,Rg(Ha.bind(null,u,h,n),[n]),u.flags|=2048,Ro(9,{destroy:void 0},Mi.bind(null,u,h,a,i),null),a},useId:function(){var n=Gt(),i=on.identifierPrefix;if(At){var a=br,u=yr;a=(u&~(1<<32-Ai(u)-1)).toString(32)+a,i="_"+i+"R_"+a,a=$u++,0<a&&(i+="H"+a.toString(32)),i+="_"}else a=Z1++,i="_"+i+"r_"+a.toString(32)+"_";return n.memoizedState=i},useHostTransitionStatus:Ed,useFormState:Mg,useActionState:Mg,useOptimistic:function(n){var i=Gt();i.memoizedState=i.baseState=n;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=a,i=Ad.bind(null,St,!0,a),a.dispatch=i,[n,i]},useMemoCache:Bi,useCacheRefresh:function(){return Gt().memoizedState=Mx.bind(null,St)},useEffectEvent:function(n){var i=Gt(),a={impl:n};return i.memoizedState=a,function(){if((Dt&2)!==0)throw Error(o(440));return a.impl.apply(void 0,arguments)}}},Xv={readContext:lt,use:Wr,useCallback:Dg,useContext:lt,useEffect:Md,useImperativeHandle:Lg,useInsertionEffect:Pg,useLayoutEffect:Ig,useMemo:kg,useReducer:Pt,useRef:Ag,useState:function(){return Pt(Wn)},useDebugValue:wd,useDeferredValue:function(n,i){var a=ot();return Fg(a,rn.memoizedState,n,i)},useTransition:function(){var n=Pt(Wn)[0],i=ot().memoizedState;return[typeof n=="boolean"?n:wn(n),i]},useSyncExternalStore:nn,useId:zg,useHostTransitionStatus:Ed,useFormState:wg,useActionState:wg,useOptimistic:function(n,i){var a=ot();return vg(a,rn,n,i)},useMemoCache:Bi,useCacheRefresh:Bg,useEffectEvent:Cg},K1={readContext:lt,use:Wr,useCallback:Dg,useContext:lt,useEffect:Md,useImperativeHandle:Lg,useInsertionEffect:Pg,useLayoutEffect:Ig,useMemo:kg,useReducer:oi,useRef:Ag,useState:function(){return oi(Wn)},useDebugValue:wd,useDeferredValue:function(n,i){var a=ot();return rn===null?Td(a,n,i):Fg(a,rn.memoizedState,n,i)},useTransition:function(){var n=oi(Wn)[0],i=ot().memoizedState;return[typeof n=="boolean"?n:wn(n),i]},useSyncExternalStore:nn,useId:zg,useHostTransitionStatus:Ed,useFormState:Eg,useActionState:Eg,useOptimistic:function(n,i){var a=ot();return rn!==null?vg(a,rn,n,i):(a.baseState=n,[n,a.queue.dispatch])},useMemoCache:Bi,useCacheRefresh:Bg,useEffectEvent:Cg},Xh={enqueueSetState:function(n,i,a){n=n._reactInternals;var u=Ti(),f=si(u);f.payload=i,a!=null&&(f.callback=a),i=On(n,f,u),i!==null&&(vi(i,n,u),Hr(i,n,u))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var u=Ti(),f=si(u);f.tag=1,f.payload=i,a!=null&&(f.callback=a),i=On(n,f,u),i!==null&&(vi(i,n,u),Hr(i,n,u))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Ti(),u=si(a);u.tag=2,i!=null&&(u.callback=i),i=On(n,u,a),i!==null&&(vi(i,n,a),Hr(i,n,a))}},qh=Error(o(461)),Pn=!1,$h={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},ei=!1,ju=!1,Pi=null,_r=null,bi=0,Hn=!1,Kt=!1,xr=!1,Yh=!1,qv=typeof WeakSet=="function"?WeakSet:Set,Vn=null,Sr=!1,al=!1,Ju=!1,jh=!1,In=null,_i=!1,tr=null,so=8192,Q1={getCacheForType:function(n){var i=lt(_n),a=i.data.get(n);return a===void 0&&(a=n(),i.data.set(n,a)),a},cacheSignal:function(){return lt(_n).controller.signal}},Zu=0,Ku=1,Qu=2,ec=3,tc=4;if(typeof Symbol=="function"&&Symbol.for){var ll=Symbol.for;Zu=ll("selector.component"),Ku=ll("selector.has_pseudo_class"),Qu=ll("selector.role"),ec=ll("selector.test_id"),tc=ll("selector.text")}var eM=typeof WeakMap=="function"?WeakMap:Map,Dt=0,on=null,kt=null,Ut=0,tn=0,Ii=null,Ms=!1,Ko=!1,Jh=!1,Kr=0,An=0,ws=0,oo=0,Zh=0,Ni=0,Qo=0,ul=null,xi=null,Kh=!1,nc=0,$v=0,cl=1/0,ic=null,Ts=null,xn=0,nr=null,ao=null,Mr=0,Qh=0,ep=null,Yv=null,ea=null,ta=null,na=null,fl=0,rc=null;return Lt.attemptContinuousHydration=function(n){if(n.tag===13||n.tag===31){var i=dn(n,67108864);i!==null&&vi(i,n,67108864),vh(n,67108864)}},Lt.attemptHydrationAtCurrentPriority=function(n){if(n.tag===13||n.tag===31){var i=Ti();i=W(i);var a=dn(n,i);a!==null&&vi(a,n,i),vh(n,i)}},Lt.attemptSynchronousHydration=function(n){switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var i=x(n.pendingLanes);if(i!==0){for(n.pendingLanes|=2,n.entangledLanes|=2;i;){var a=1<<31-Ai(i);n.entanglements[1]|=a,i&=~a}ve(n),(Dt&6)===0&&(cl=yi()+500,fe(0,!1))}}break;case 31:case 13:i=dn(n,2),i!==null&&vi(i,n,2),W0(),vh(n,2)}},Lt.batchedUpdates=function(n,i){return n(i)},Lt.createComponentSelector=function(n){return{$$typeof:Zu,value:n}},Lt.createContainer=function(n,i,a,u,f,h,E,U,oe,ye){return rv(n,i,!1,null,a,u,h,null,E,U,oe,ye)},Lt.createHasPseudoClassSelector=function(n){return{$$typeof:Ku,value:n}},Lt.createHydrationContainer=function(n,i,a,u,f,h,E,U,oe,ye,Te,ke,We,It){var Wt;return n=rv(a,u,!0,n,f,h,U,It,oe,ye,Te,ke),n.context=sv(null),a=n.current,u=Ti(),u=W(u),f=si(u),f.callback=(Wt=i)!=null?Wt:null,On(a,f,u),i=u,n.current.lanes=i,_(n,i),ve(n),n},Lt.createPortal=function(n,i,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Fo,key:u==null?null:u===dv?dv:""+u,children:n,containerInfo:i,implementation:a}},Lt.createRoleSelector=function(n){return{$$typeof:Qu,value:n}},Lt.createTestNameSelector=function(n){return{$$typeof:ec,value:n}},Lt.createTextSelector=function(n){return{$$typeof:tc,value:n}},Lt.defaultOnCaughtError=function(n){console.error(n)},Lt.defaultOnRecoverableError=function(n){zv(n)},Lt.defaultOnUncaughtError=function(n){zv(n)},Lt.deferredUpdates=function(n){var i=ct.T,a=Yr();try{return zn(32),ct.T=null,n()}finally{zn(a),ct.T=i}},Lt.discreteUpdates=function(n,i,a,u,f){var h=ct.T,E=Yr();try{return zn(2),ct.T=null,n(i,a,u,f)}finally{zn(E),ct.T=h,Dt===0&&(cl=yi()+500)}},Lt.findAllNodes=oh,Lt.findBoundingRects=function(n,i){if(!Ka)throw Error(o(363));i=oh(n,i),n=[];for(var a=0;a<i.length;a++)n.push(xS(i[a]));for(i=n.length-1;0<i;i--){a=n[i];for(var u=a.x,f=u+a.width,h=a.y,E=h+a.height,U=i-1;0<=U;U--)if(i!==U){var oe=n[U],ye=oe.x,Te=ye+oe.width,ke=oe.y,We=ke+oe.height;if(u>=ye&&h>=ke&&f<=Te&&E<=We){n.splice(i,1);break}else if(u!==ye||a.width!==oe.width||We<h||ke>E){if(!(h!==ke||a.height!==oe.height||Te<u||ye>f)){ye>u&&(oe.width+=ye-u,oe.x=u),Te<f&&(oe.width=f-ye),n.splice(i,1);break}}else{ke>h&&(oe.height+=ke-h,oe.y=h),We<E&&(oe.height=E-ke),n.splice(i,1);break}}}return n},Lt.findHostInstance=ov,Lt.findHostInstanceWithNoPortals=function(n){return n=d(n),n=n!==null?m(n):null,n===null?null:Za(n.stateNode)},Lt.findHostInstanceWithWarning=function(n){return ov(n)},Lt.flushPassiveEffects=Ja,Lt.flushSyncFromReconciler=function(n){var i=Dt;Dt|=1;var a=ct.T,u=Yr();try{if(zn(2),ct.T=null,n)return n()}finally{zn(u),ct.T=a,Dt=i,(Dt&6)===0&&fe(0,!1)}},Lt.flushSyncWork=W0,Lt.focusWithin=function(n,i){if(!Ka)throw Error(o(363));for(n=ih(n),i=B0(n,i),i=Array.from(i),n=0;n<i.length;){var a=i[n++],u=a.tag;if(!Qa(a)){if((u===5||u===26||u===27)&&wS(a.stateNode))return!0;for(a=a.child;a!==null;)i.push(a),a=a.sibling}}return!1},Lt.getFindAllNodesFailureDescription=function(n,i){if(!Ka)throw Error(o(363));var a=0,u=[];n=[ih(n),0];for(var f=0;f<n.length;){var h=n[f++],E=h.tag,U=n[f++],oe=i[U];if((E!==5&&E!==26&&E!==27||!Qa(h))&&(rh(h,oe)&&(u.push(sh(oe)),U++,U>a&&(a=U)),U<i.length))for(h=h.child;h!==null;)n.push(h,U),h=h.sibling}if(a<i.length){for(n=[];a<i.length;a++)n.push(sh(i[a]));return`findAllNodes was able to match part of the selector:
  `+(u.join(" > ")+`

No matching component was found for:
  `)+n.join(" > ")}return null},Lt.getPublicRootInstance=function(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 27:case 5:return Za(n.child.stateNode);default:return n.child.stateNode}},Lt.injectIntoDevTools=function(){var n={bundleType:0,version:Kx,rendererPackageName:Qx,currentDispatcherRef:ct,reconcilerVersion:"19.3.0"};if(hv!==null&&(n.rendererConfig=hv),typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u")n=!1;else{var i=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(i.isDisabled||!i.supportsFiber)n=!0;else{try{el=i.inject(n),Ri=i}catch{}n=!!i.checkDCE}}return n},Lt.isAlreadyRendering=function(){return(Dt&6)!==0},Lt.observeVisibleRects=function(n,i,a,u){if(!Ka)throw Error(o(363));n=oh(n,i);var f=TS(n,a,u).disconnect;return{disconnect:function(){f()}}},Lt.shouldError=function(){return null},Lt.shouldSuspend=function(){return!1},Lt.startHostTransition=function(n,i,a,u){if(n.tag!==5)throw Error(o(476));var f=Og(n).queue;Ug(n,f,i,Oo,a===null?s:function(){var h=Og(n);return h.next===null&&(h=n.alternate.memoizedState),Va(n,h.next.queue,{},Ti()),a(u)})},Lt.updateContainer=function(n,i,a,u){var f=i.current,h=Ti();return av(f,h,n,i,a,u),h},Lt.updateContainerSync=function(n,i,a,u){return av(i.current,2,n,i,a,u),2},Lt},r.exports.default=r.exports,Object.defineProperty(r.exports,"__esModule",{value:!0})})(Jm)),Jm.exports}function fC(){return K_||(K_=1,J_.exports=uC()),J_.exports}function pC(r){return r in lx}function cg(r){return lx[r]}function mC(r){let e=hC(r);return e.injectIntoDevTools(),e}function cx(r,e){let t=bd(r),s=cg(t);if(r!=="primitive"&&!s)throw new Error(`R3F: ${t} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);if(r==="primitive"&&!e.object)throw new Error("R3F: Primitives without 'object' are invalid!");if(e.args!==void 0&&!Array.isArray(e.args))throw new Error("R3F: The args prop must be an array!")}function vC(r,e,t){var s;return r=pC(bd(r))?r:r.replace(gC,""),cx(r,e),r==="primitive"&&(s=e.object)!=null&&s.__r3f&&delete e.object.__r3f,hd(e.object,t,r,e)}function yC(r){if(!r.isHidden){var e;r.props.attach&&(e=r.parent)!=null&&e.object?md(r.parent,r):hi(r.object)&&(r.previousVisible=r.object.visible,r.object.visible=!1),r.isHidden=!0,cu(r)}}function fx(r){if(r.isHidden){var e;if(r.props.attach&&(e=r.parent)!=null&&e.object)pd(r.parent,r);else if(hi(r.object)){var t;r.object.visible=(t=r.previousVisible)!=null?t:!0}r.previousVisible=void 0,r.isHidden=!1,cu(r)}}function fg(r,e,t){let s=e.root.getState();if(!(!r.parent&&r.object!==s.scene)){if(!e.object){var o,l;let c=cg(bd(e.type));e.object=(o=e.props.object)!=null?o:new c(...(l=e.props.args)!=null?l:[]),e.object.__r3f=e}if(qs(e.object,e.props),e.props.attach)pd(r,e);else if(hi(e.object)&&hi(r.object)){let c=r.object.children.indexOf(t?.object);if(t&&c!==-1){let d=r.object.children.indexOf(e.object);if(d!==-1){r.object.children.splice(d,1);let p=d<c?c-1:c;r.object.children.splice(p,0,e.object)}else e.object.parent=r.object,r.object.children.splice(c,0,e.object),e.object.dispatchEvent({type:"added"}),r.object.dispatchEvent({type:"childadded",child:e.object})}else r.object.add(e.object)}for(let c of e.children)fg(e,c);cu(e)}}function Vm(r,e){if(e){if(e.parent===r){let t=r.children.indexOf(e);t!==-1&&r.children.splice(t,1)}e.parent=r,r.children.push(e),fg(r,e)}}function Q_(r,e,t){if(!e||!t)return;if(e.parent===r){let o=r.children.indexOf(e);o!==-1&&r.children.splice(o,1)}e.parent=r;let s=r.children.indexOf(t);s!==-1?r.children.splice(s,0,e):r.children.push(e),fg(r,e,t)}function dx(r){if(typeof r.dispose=="function"){let e=()=>{try{r.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT<"u"?e():(0,Zn.unstable_scheduleCallback)(Zn.unstable_IdlePriority,e)}}function Zm(r,e,t){if(!e)return;let s=!!e.parent;e.parent=null;let o=r.children.indexOf(e);o!==-1&&r.children.splice(o,1),e.props.attach?md(r,e):hi(e.object)&&hi(r.object)&&(r.object.remove(e.object),qR(tg(e),e.object));let l=e.props.dispose!==null&&t!==!1;for(let d=e.children.length-1;d>=0;d--){let p=e.children[d];Zm(e,p,l)}if(e.children.length=0,delete e.object.__r3f,l&&e.type!=="primitive"&&e.object.type!=="Scene"&&dx(e.object),t===void 0&&s){var c;let d=(c=e.root)==null||c.getState==null?void 0:c.getState();d&&d.internal.frames===0&&d.invalidate()}}function bC(r,e){for(let t of[r,r.alternate])if(t!==null)if(typeof t.ref=="function"){t.refCleanup==null||t.refCleanup();let s=t.ref(e);typeof s=="function"&&(t.refCleanup=s)}else t.ref&&(t.ref.current=e)}function _C(){if(uu.length!==0)try{xC()}finally{uu.length=0}}function xC(){for(let[t]of uu){let s=t.parent;if(s){t.props.attach?md(s,t):hi(t.object)&&hi(s.object)&&s.object.remove(t.object);for(let o of t.children)o.props.attach?md(t,o):hi(o.object)&&hi(t.object)&&t.object.remove(o.object)}t.isHidden&&fx(t),t.object.__r3f&&delete t.object.__r3f,t.type!=="primitive"&&dx(t.object)}for(let[t,s,o]of uu){t.props=s;let l=t.parent;if(l){var r,e;let c=cg(bd(t.type)),d=t.object;t.object=(r=t.props.object)!=null?r:new c(...(e=t.props.args)!=null?e:[]),t.object.__r3f=t,bC(o,t.object),XR(tg(t),d,t.object),qs(t.object,t.props),t.props.attach?pd(l,t):hi(t.object)&&hi(l.object)&&l.object.add(t.object);for(let p of t.children)p.props.attach?pd(t,p):hi(p.object)&&hi(t.object)&&t.object.add(p.object);cu(t)}}}function SC(r){switch(r){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return j_;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return Y_;case"message":switch((0,Zn.unstable_getCurrentPriorityLevel)()){case Zn.unstable_ImmediatePriority:return j_;case Zn.unstable_UserBlockingPriority:return Y_;case Zn.unstable_NormalPriority:case Zn.unstable_LowPriority:return dd;case Zn.unstable_IdlePriority:return nC;default:return dd}default:return dd}}function MC(r){typeof queueMicrotask=="function"?queueMicrotask(r):typeof Promise<"u"?Promise.resolve().then(r).catch(e=>{setTimeout(()=>{throw e})}):setTimeout(r)}function gd(r,e){let t=r.state;switch(e.type){case"use":return t.status==="disposed"?!1:(r.state={status:"open"},!0);case"unmount":return t.status==="disposed"?!1:(r.state={status:"closing",token:e.token},!0);case"dispose":return t.status!=="closing"||t.token!==e.token?!1:(r.state={status:"disposed"},!0)}}function dg(r){let e=cs.get(r),t=e?.fiber,s=e?.store;e&&console.warn("R3F.createRoot should only be called once!");let o=typeof reportError=="function"?reportError:console.error,l=s||QR(_d,hg),c=t||Eo.createContainer(l,tC,null,!1,null,"",o,o,o,null),d=e||{fiber:c,store:l,state:{status:"open"},ready:$R(void 0),configuration:{},ownsRenderer:!1};e||cs.set(r,d);let p=!1;return{get ready(){return d.ready},configure(m={}){if(!gd(d,{type:"use"}))return YR(new Error("R3F: Cannot configure a root after disposal has started."));let g=d.ready,{promise:b,resolve:y,reject:S}=jR();d.ready=b;let M=x=>{let v=l.getState();v.gl||(d.ownsRenderer=!rg(m.gl),v.set({gl:x})),sC(d,r,m),!d.unwatchDpr&&(m.dpr===void 0||Array.isArray(m.dpr))&&(d.unwatchDpr=oC(d)),y(this)},R=()=>{try{var x;let v=(x=l.getState().gl)!=null?x:JR(r,m.gl);ig(v)?Promise.resolve(v).then(M).catch(S):M(v)}catch(v){S(v)}};return g.status==="pending"?g.then(R,S):R(),b},render(m){if(!gd(d,{type:"use"}))return l;if(!l.getState().gl&&d.ready.status==="fulfilled"&&this.configure(),d.ready.status==="rejected")throw d.ready.reason;let g=()=>{var b;if(d.state.status!=="open"||d.ready.status==="rejected")return;if(d.ready.status==="pending"){d.ready.then(g,o);return}let y=(b=d.configuration.previous)==null?void 0:b.onCreated,S=(0,yd.jsx)(wC,{store:l,children:m,onCreated:y,rootElement:r});if(p){Eo.updateContainer(S,c,null,W_);return}p=!0,Eo.updateContainerSync(S,c,null,W_),Eo.flushSyncWork()};return g(),l},unmount(){cs.get(r)===d&&hx(r)}}}function wC({store:r,children:e,onCreated:t,rootElement:s}){return eg(()=>{let o=r.getState();o.set(l=>({internal:{...l.internal,active:!0}})),t&&t(o),r.getState().events.connected||o.events.connect==null||o.events.connect(s)},[]),(0,yd.jsx)(sg.Provider,{value:r,children:e})}function ou(r){try{return r()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}function hx(r,e){let t=cs.get(r),s=Symbol("unmount");if(!t||!gd(t,{type:"unmount",token:s}))return;let o=()=>{var l;if(t.ready.status==="pending"){t.ready.then(o,o);return}if(!gd(t,{type:"dispose",token:s}))return;cs.delete(r);let c=t.store.getState();c.internal.active=!1,ou(()=>t.unwatchDpr==null?void 0:t.unwatchDpr()),ou(()=>c.events.disconnect==null?void 0:c.events.disconnect()),(l=c.gl)!=null&&l.xr&&ou(()=>c.xr.disconnect()),c.scene&&ou(()=>sx(c.scene));let d=ou(()=>KR(c.gl,t.ownsRenderer));ig(d)?d.then(()=>e?.(r)):e?.(r)};Eo.updateContainer(null,t.fiber,null,()=>{t.state.status!=="closing"||t.state.token!==s||Eo.updateContainer(null,t.fiber,null,o)})}function Wm(r,e){if(r.size)for(let{callback:t}of r.values())t(e)}function Ba(r,e){switch(r){case"before":return Wm(TC,e);case"after":return Wm(EC,e);case"tail":return Wm(AC,e)}}function Km(r,e,t){let s=e.clock.getDelta();e.frameloop==="never"&&typeof r=="number"&&(s=r-e.clock.elapsedTime,e.clock.oldTime=e.clock.elapsedTime,e.clock.elapsedTime=r),Xm=e.internal.subscribers;for(let o=0;o<Xm.length;o++)qm=Xm[o],qm.ref.current(qm.store.getState(),s,t);return!e.internal.priority&&e.gl.render&&e.gl.render(e.scene,e.camera),e.internal.frames=Math.max(0,e.internal.frames-1),e.frameloop==="always"?1:e.internal.frames}function px(r){tx=requestAnimationFrame(px),vd=!0,$m=0,Ba("before",r),Qm=!0;for(let t of cs.values()){var e;za=t.store.getState(),za.internal.active&&(za.frameloop==="always"||za.internal.frames>0)&&!((e=za.gl.xr)!=null&&e.isPresenting)&&($m+=Km(r,za))}if(Qm=!1,Ba("after",r),$m===0)return Ba("tail",r),vd=!1,cancelAnimationFrame(tx)}function _d(r,e=1){var t;if(!r)return cs.forEach(s=>_d(s.store.getState(),e));(t=r.gl.xr)!=null&&t.isPresenting||!r.internal.active||r.frameloop==="never"||(e>1?r.internal.frames=Math.min(60,r.internal.frames+e):Qm?r.internal.frames=2:r.internal.frames=1,vd||(vd=!0,requestAnimationFrame(px)))}function hg(r,e=!0,t,s){if(e&&Ba("before",r),t)Km(r,t,s);else for(let o of cs.values())Km(r,o.store.getState());e&&Ba("after",r)}var gn,nx,yd,Zn,eg,ix,FR,W_,Rn,ox,X_,jm,q_,BR,HR,hi,ig,$R,YR,jR,rg,sg,QR,$_,eC,tC,Y_,dd,j_,nC,iC,aC,J_,Jm,Z_,cC,K_,dC,hC,lx,bd,ux,gC,uu,Gm,ex,fd,Eo,cs,TC,EC,AC,Xm,qm,vd,Qm,$m,tx,za,mx=Rs(()=>{gn=wr(Ws()),nx=wr(Ws());Mm();yd=wr(Im());E_();N_();Zn=wr(Hm()),eg=((r,e)=>typeof window<"u"&&(((r=window.document)==null?void 0:r.createElement)||((e=window.navigator)==null?void 0:e.product)==="ReactNative"))()?gn.useLayoutEffect:gn.useEffect;ix=r=>r&&r.isOrthographicCamera,FR=r=>r!=null&&(typeof r=="string"||typeof r=="number"||r.isColor),W_=()=>{};Rn={obj:r=>r===Object(r)&&!Rn.arr(r)&&typeof r!="function",fun:r=>typeof r=="function",str:r=>typeof r=="string",num:r=>typeof r=="number",boo:r=>typeof r=="boolean",und:r=>r===void 0,nul:r=>r===null,arr:r=>Array.isArray(r),equ(r,e,{arrays:t="shallow",objects:s="reference",strict:o=!0}={}){if(typeof r!=typeof e||!!r!=!!e)return!1;if(Rn.str(r)||Rn.num(r)||Rn.boo(r))return r===e;let l=Rn.obj(r);if(l&&s==="reference")return r===e;let c=Rn.arr(r);if(c&&t==="reference")return r===e;if((c||l)&&r===e)return!0;let d;for(d in r)if(!(d in e))return!1;if(l&&t==="shallow"&&s==="shallow"){for(d in o?e:r)if(!Rn.equ(r[d],e[d],{strict:o,objects:"reference"}))return!1}else for(d in o?e:r)if(r[d]!==e[d])return!1;if(Rn.und(d)){if(c&&r.length===0&&e.length===0||l&&Object.keys(r).length===0&&Object.keys(e).length===0)return!0;if(r!==e)return!1}return!0}};ox=["children","key","ref"];X_=/-\d+$/;jm=[...ox,"args","dispose","attach","object","onUpdate","dispose"],q_=new Map;BR=["map","emissiveMap","sheenColorMap","specularColorMap","envMap"],HR=/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;hi=r=>r?.isObject3D;ig=r=>typeof r?.then=="function",$R=r=>Object.assign(Promise.resolve(r),{status:"fulfilled",value:r}),YR=r=>{let e=Promise.reject(r);return e.catch(()=>{}),Object.assign(e,{status:"rejected",reason:r})},jR=()=>{let r,e,t=new Promise((s,o)=>{r=l=>{Object.assign(t,{status:"fulfilled",value:l}),s(l)},e=l=>{Object.assign(t,{status:"rejected",reason:l}),o(l)}});return t.status="pending",t.catch(()=>{}),{promise:t,resolve:r,reject:e}},rg=r=>!!(r!=null&&r.render);sg=gn.createContext(null),QR=(r,e)=>{let t=T_((d,p)=>{let m=new q,g=new q,b=new q;function y(v=p().camera,T=g,F=p().size){let{width:I,height:D,top:C,left:_}=F,P=I/D;T.isVector3?b.copy(T):b.set(...T);let O=v.getWorldPosition(m).distanceTo(b);if(ix(v))return{width:I/v.zoom,height:D/v.zoom,top:C,left:_,factor:1,distance:O,aspect:P};{let L=v.fov*Math.PI/180,B=2*Math.tan(L/2)*O,W=B*(I/D);return{width:W,height:B,top:C,left:_,factor:I/W,distance:O,aspect:P}}}let S,M=v=>d(T=>({performance:{...T.performance,current:v}})),R=new Mt;return{set:d,get:p,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},scene:null,xr:null,invalidate:(v=1)=>r(p(),v),advance:(v,T)=>e(v,T,p()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new Gl,pointer:R,mouse:R,frameloop:"always",onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{let v=p();S&&clearTimeout(S),v.performance.current!==v.performance.min&&M(v.performance.min),S=setTimeout(()=>M(p().performance.max),v.performance.debounce)}},size:{width:0,height:0,top:0,left:0},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:y},setEvents:v=>d(T=>({...T,events:{...T.events,...v}})),setSize:(v,T,F=0,I=0)=>{let D=p().camera,C={width:v,height:T,top:F,left:I};d(_=>({size:C,viewport:{..._.viewport,...y(D,g,C)}}))},setDpr:v=>d(T=>{let F=ng(v);return{viewport:{...T.viewport,dpr:F,initialDpr:T.viewport.initialDpr||F}}}),setFrameloop:(v="always")=>{let T=p().clock;T.stop(),T.elapsedTime=0,v!=="never"&&(T.start(),T.elapsedTime=0),d(()=>({frameloop:v}))},previousRoot:void 0,internal:{interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,lastEvent:gn.createRef(),active:!1,frames:0,priority:0,subscribe:(v,T,F)=>{let I=p().internal;return I.priority=I.priority+(T>0?1:0),I.subscribers.push({ref:v,priority:T,store:F}),I.subscribers=I.subscribers.sort((D,C)=>D.priority-C.priority),()=>{let D=p().internal;D!=null&&D.subscribers&&(D.priority=D.priority-(T>0?1:0),D.subscribers=D.subscribers.filter(C=>C.ref!==v))}}}}}),s=t.getState(),o=s.size,l=s.viewport.dpr,c=s.camera;return t.subscribe(()=>{let{camera:d,size:p,viewport:m,gl:g,set:b}=t.getState();if(p.width!==o.width||p.height!==o.height||m.dpr!==l){o=p,l=m.dpr,VR(d,p),m.dpr>0&&g.setPixelRatio(m.dpr);let y=typeof HTMLCanvasElement<"u"&&g.domElement instanceof HTMLCanvasElement;g.setSize(p.width,p.height,y)}d!==c&&(c=d,b(y=>({viewport:{...y.viewport,...y.viewport.getCurrentViewport(d)}})))}),t.subscribe(d=>r(d)),t};$_=new WeakMap,eC=r=>{var e;return typeof r=="function"&&(r==null||(e=r.prototype)==null?void 0:e.constructor)===r};ug.preload=function(r,e,t){let s=Array.isArray(e)?e:[e];return P_(ax(t),[r,...s])};ug.clear=function(r,e){let t=Array.isArray(e)?e:[e];return I_([r,...t])};tC=1,Y_=8,dd=32,j_=2,nC=268435456,iC={objects:"shallow"};aC={name:"@react-three/fiber",version:"9.8.2",description:"A React renderer for Threejs",keywords:["react","renderer","fiber","three","threejs"],author:"Paul Henschel (https://github.com/drcmda)",license:"MIT",maintainers:["Josh Ellis (https://github.com/joshuaellis)","Cody Bennett (https://github.com/codyjasonbennett)","Kris Baumgarter (https://github.com/krispya)"],bugs:{url:"https://github.com/pmndrs/react-three-fiber/issues"},homepage:"https://github.com/pmndrs/react-three-fiber#readme",repository:{type:"git",url:"git+https://github.com/pmndrs/react-three-fiber.git"},collective:{type:"opencollective",url:"https://opencollective.com/react-three-fiber"},main:"dist/react-three-fiber.cjs.js",module:"dist/react-three-fiber.esm.js",types:"dist/react-three-fiber.cjs.d.ts","react-native":"native/dist/react-three-fiber-native.cjs.js",files:["dist","native","react-reconciler","CHANGELOG.md"],sideEffects:!1,preconstruct:{entrypoints:["index.tsx","native.tsx"]},scripts:{prebuild:"cp ../../readme.md readme.md"},devDependencies:{"@types/react-reconciler":"^0.33.0","react-reconciler":"^0.34.0"},dependencies:{"@babel/runtime":"^7.17.8","@types/webxr":"*","base64-js":"^1.5.1",buffer:"^6.0.3","its-fine":"^2.1.1","react-use-measure":"^2.1.7",scheduler:"^0.28.0","suspend-react":"^0.1.3","use-sync-external-store":"^1.4.0",zustand:"^5.0.3"},peerDependencies:{expo:">=43.0","expo-asset":">=8.4","expo-file-system":">=11.0","expo-gl":">=11.0",react:">=19 <19.4","react-dom":">=19 <19.4","react-native":">=0.78",three:">=0.156"},peerDependenciesMeta:{"react-dom":{optional:!0},"react-native":{optional:!0},expo:{optional:!0},"expo-asset":{optional:!0},"expo-file-system":{optional:!0},"expo-gl":{optional:!0}}};J_={exports:{}},Jm={exports:{}};Jm.exports;cC={exports:{}};cC.exports;dC=fC(),hC=lC(dC),lx={},bd=r=>`${r[0].toUpperCase()}${r.slice(1)}`;ux=0,gC=/^three(?=[A-Z])/;uu=[];Gm=()=>{},ex={},fd=ux;Eo=mC({isPrimaryRenderer:!1,warnsIfNotActing:!1,supportsMutation:!0,supportsPersistence:!1,supportsHydration:!1,createInstance:vC,removeChild:Zm,appendChild:Vm,appendInitialChild:Vm,insertBefore:Q_,appendChildToContainer(r,e){let t=r.getState().scene.__r3f;!e||!t||Vm(t,e)},removeChildFromContainer(r,e){let t=r.getState().scene.__r3f;!e||!t||Zm(t,e)},insertInContainerBefore(r,e,t){let s=r.getState().scene.__r3f;!e||!t||!s||Q_(s,e,t)},getRootHostContext:()=>ex,getChildHostContext:()=>ex,commitUpdate(r,e,t,s,o){var l,c,d;cx(e,s);let p=!1;if((r.type==="primitive"&&t.object!==s.object||((l=s.args)==null?void 0:l.length)!==((c=t.args)==null?void 0:c.length)||(d=s.args)!=null&&d.some((m,g)=>{var b;return m!==((b=t.args)==null?void 0:b[g])}))&&(p=!0),p)uu.push([r,Ym(s),o]);else{let m=zR(r,s),g=r.props.attach;r.props=Ym(s),g!==void 0?r.props.attach=g:delete r.props.attach,Object.keys(m).length&&qs(r.object,m)}},finalizeInitialChildren:()=>!1,commitMount(){},getPublicInstance:r=>r?.object,prepareForCommit:()=>null,preparePortalMount:r=>hd(r.getState().scene,r,"",{}),resetAfterCommit:_C,shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance:yC,unhideInstance:fx,createTextInstance:Gm,hideTextInstance:Gm,unhideTextInstance:Gm,supportsMicrotasks:!0,scheduleMicrotask:MC,scheduleTimeout:typeof setTimeout=="function"?setTimeout:void 0,cancelTimeout:typeof clearTimeout=="function"?clearTimeout:void 0,noTimeout:-1,getInstanceFromNode:()=>null,beforeActiveInstanceBlur(){},afterActiveInstanceBlur(){},detachDeletedInstance(){},prepareScopeUpdate(){},getInstanceFromScope:()=>null,shouldAttemptEagerTransition:()=>!1,trackSchedulerEvent:()=>{},resolveEventType:()=>null,resolveEventTimeStamp:()=>-1.1,requestPostPaintCallback(){},maySuspendCommit:()=>!1,preloadInstance:()=>!0,suspendInstance(){},waitForCommitToBeReady:()=>null,NotPendingTransition:null,HostTransitionContext:gn.createContext(null),setCurrentUpdatePriority(r){fd=r},getCurrentUpdatePriority(){return fd},resolveUpdatePriority(){var r;if(fd!==ux)return fd;let e=typeof window<"u"?(r=window.event)==null?void 0:r.type:void 0;return e===void 0?dd:SC(e)},resetFormInstance(){},rendererPackageName:"@react-three/fiber",rendererVersion:aC.version,applyViewTransitionName(r,e,t){},restoreViewTransitionName(r,e){},cancelViewTransitionName(r,e,t){},cancelRootViewTransitionName(r){},restoreRootViewTransitionName(r){},InstanceMeasurement:null,measureInstance:r=>null,wasInstanceInViewport:r=>!0,hasInstanceChanged:(r,e)=>!1,hasInstanceAffectedParent:(r,e)=>!1,suspendOnActiveViewTransition(r,e){},startViewTransition(r,e,t,s,o,l,c,d,p,m,g){return s(),o(),g?.(),c(),null},startGestureTransition(r,e,t,s,o,l,c,d,p,m){return c(),d(),m?.(),null},stopViewTransition(r){},addViewTransitionFinishedListener(r,e){e()},createViewTransitionInstance:r=>null,getCurrentGestureOffset(r){throw new Error("startGestureTransition is not yet supported in react-three-fiber.")},cloneMutableInstance(r,e){return r},cloneMutableTextInstance(r){return r},cloneRootViewTransitionContainer(r){throw new Error("Not implemented.")},removeRootViewTransitionClone(r,e){throw new Error("Not implemented.")},createFragmentInstance:r=>null,updateFragmentInstanceFiber(r,e){},commitNewChildToFragmentInstance(r,e){},deleteChildFromFragmentInstance(r,e){},measureClonedInstance:r=>null,maySuspendCommitOnUpdate:(r,e,t)=>!1,maySuspendCommitInSyncRender:(r,e)=>!1,startSuspendingCommit:()=>null,getSuspendedCommitReason:(r,e)=>null}),cs=new Map;TC=new Set,EC=new Set,AC=new Set;vd=!1,Qm=!1});var $s,gx,zN,vx=Rs(()=>{mx();$s=wr(Ws()),gx=wr(Im()),zN=wr(Hm())});function yx(r,e){if(!r||r.querySelector("#hero-canvas-2d"))return;let t=document.createElement("canvas");t.id="hero-canvas-2d",t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none"});let s=t.getContext("2d");if(!s)return;r.append(t),r.classList.add("canvas2d-ready"),e&&(e.style.display="none");let o=r.querySelector(".hero-fallback");o&&(o.hidden=!0,o.style.display="none");let l=0,c=0,d=1,p=0,m=0,g=0,b=.15,y=-.22,S=0,M=0,R=!0,x=matchMedia("(prefers-reduced-motion: reduce)"),v=document.createElement("canvas"),T=v.getContext("2d"),F=document.createElement("canvas"),I=F.getContext("2d"),D=!1,C=0,_=0,P=0,O=0;r.dataset.sparkAmbientTotal="0",r.dataset.sparkActive="0";let L=Math.PI*2,B=(_e,Xe,qe)=>Math.max(Xe,Math.min(qe,_e)),W=(_e,Xe,qe)=>_e+(Xe-_e)*qe,H=_e=>_e*_e*(3-2*_e),Z=(_e,Xe)=>Math.sign(_e)*Math.pow(Math.abs(_e),Xe),K=[],se,Q=0,he=0,re=0;function me(_e,Xe,qe,Ve,Qe){for(let et=0;et<_e&&K.length<58;et++){let gt=.36+Math.random()*.51;K.push({a:Math.random()*L,v:44+Math.random()*88,life:1,duration:gt,r:1+Math.random()*2.1,cx:qe,cy:Ve,R:Qe,ambient:Xe}),Xe&&_++}}let Ne=()=>window.DAVID_CAPSULE_MOTION;function Le(_e=0){if(re=Math.max(re,performance.now()+_e),document.hidden||document.querySelector("#photo-dialog[open]")){p&&cancelAnimationFrame(p),p=0,m=0,C=0,K.length=0,O=0,r.dataset.sparkActive="0";return}p||(p=requestAnimationFrame(_t))}let $e=[[1,1,.68,.82],[1,1,.97,.43],[1,1,1,1],[1.36,.64,.65,.75],[1,1,1,1]],le=[];for(let _e=0;_e<=14;_e++){let Xe=-Math.PI/2+_e*Math.PI/14;for(let qe=0;qe<48;qe++){let Ve=qe*L/48;le.push([Math.cos(Xe),Math.sin(Xe),Math.cos(Ve),Math.sin(Ve)])}}function Pe(_e){_e.sort((Qe,et)=>Qe[0]-et[0]||Qe[1]-et[1]);let Xe=(Qe,et,gt)=>(et[0]-Qe[0])*(gt[1]-Qe[1])-(et[1]-Qe[1])*(gt[0]-Qe[0]),qe=[],Ve=[];for(let Qe of _e){for(;qe.length>1&&Xe(qe.at(-2),qe.at(-1),Qe)<=0;)qe.pop();qe.push(Qe)}for(let Qe=_e.length-1;Qe>=0;Qe--){let et=_e[Qe];for(;Ve.length>1&&Xe(Ve.at(-2),Ve.at(-1),et)<=0;)Ve.pop();Ve.push(et)}return qe.pop(),Ve.pop(),qe.concat(Ve)}function Oe(_e){let Xe=new Path2D;if(!_e.length)return Xe;Xe.moveTo(..._e[0]);for(let qe of _e.slice(1))Xe.lineTo(...qe);return Xe.closePath(),Xe}function Ye(){let _e=r.getBoundingClientRect();l=Math.max(1,_e.width),c=Math.max(1,_e.height),se=_e,d=Math.min(devicePixelRatio||1,1.8,Math.sqrt(18e5/(l*c))),t.width=Math.round(l*d),t.height=Math.round(c*d),F.width=t.width,F.height=t.height,D=!1,v.width=Math.round(l),v.height=Math.round(c),R=!0,Le()}new ResizeObserver(Ye).observe(r),Ye();function De(_e,Xe){if(_e-Q<67||!R&&_e>=re)return;R=!1,Q=_e,se=r.getBoundingClientRect();let qe=document.querySelectorAll("[data-index] h1,[data-index] h2");T.clearRect(0,0,l,c);for(let Ve of qe){let Qe=Ve.getBoundingClientRect();if(Qe.bottom<se.top||Qe.top>se.bottom)continue;let et=document.createTreeWalker(Ve,NodeFilter.SHOW_TEXT);for(;et.nextNode();){let gt=et.currentNode;if(!gt.textContent.trim())continue;let at=document.createRange();at.selectNodeContents(gt);let dt=at.getBoundingClientRect(),tt=getComputedStyle(gt.parentElement);if(dt.bottom<se.top||dt.top>se.bottom||!dt.width)continue;T.font=`${tt.fontWeight} ${tt.fontSize} ${tt.fontFamily}`,T.textBaseline="middle",T.fillStyle=tt.color,"letterSpacing"in T&&(T.letterSpacing=tt.letterSpacing);let Rt=gt.textContent;tt.textTransform==="uppercase"&&(Rt=Rt.toUpperCase()),T.fillText(Rt,dt.left-se.left,dt.top-se.top+dt.height*.5,dt.width)}}if(Xe?.mix>.015){let{cx:Ve,cy:Qe,R:et}=Xe,gt=at=>at.right-se.left>Ve-et*1.9&&at.left-se.left<Ve+et*1.9&&at.bottom-se.top>Qe-et*1.9&&at.top-se.top<Qe+et*1.9;for(let at of document.querySelectorAll("main button img.portrait-source,main button .portrait-source img")){if(!at.complete||!at.naturalWidth)continue;let dt=at.getBoundingClientRect();if(!dt.width||!dt.height||!gt(dt))continue;let tt=getComputedStyle(at),Rt=at.parentElement.querySelector("canvas.portrait-fragments");if(T.save(),tt.visibility==="hidden"&&Rt){let Xt=Rt.getBoundingClientRect();T.drawImage(Rt,Xt.left-se.left,Xt.top-se.top,Xt.width,Xt.height)}else if(tt.visibility!=="hidden"){let Xt=(tt.objectFit==="cover"?Math.max:Math.min)(dt.width/at.naturalWidth,dt.height/at.naturalHeight),qt=Xt*at.naturalWidth,z=Xt*at.naturalHeight,[Jt,wt]=tt.objectPosition.split(" "),lt=(pe,$t)=>pe?.endsWith("%")?parseFloat(pe)*$t/100:pe==="left"||pe==="top"?0:pe==="right"||pe==="bottom"?$t:pe?.endsWith("px")?parseFloat(pe):$t*.5;T.beginPath(),T.rect(dt.left-se.left,dt.top-se.top,dt.width,dt.height),T.clip(),"filter"in T&&(T.filter=tt.filter),T.globalAlpha=Number.isFinite(Number(tt.opacity))?B(Number(tt.opacity),0,1):1,T.drawImage(at,dt.left-se.left+lt(Jt,dt.width-qt),dt.top-se.top+lt(wt,dt.height-z),qt,z)}T.restore()}}}addEventListener("scroll",()=>{R=!0,Le(750)},{passive:!0}),document.addEventListener("david:scrollprogress",()=>{R=!0,Le(750)}),document.addEventListener("david:viewchange",()=>{R=!0,Le(950)}),document.addEventListener("david:capsuleprogress",()=>{R=!0,Le(200)}),document.querySelector("#photo-dialog")?.addEventListener("close",()=>{R=!0,Le(300)}),addEventListener("pointermove",_e=>{if(x.matches||document.querySelector("#photo-dialog[open]"))return;S=B((_e.clientY-innerHeight/2)/innerHeight,-.6,.6),M=B((_e.clientX-innerWidth/2)/innerWidth,-.6,.6);let Xe=performance.now();Xe-he>36&&K.length<58&&(O=Math.min(8,O+2),he=Xe),Le(400)},{passive:!0}),document.addEventListener("pointerleave",()=>{S=M=0,Le(300)});function Ke(_e,Xe,qe,Ve,Qe){let et=s.createLinearGradient(_e,Xe,qe,Ve);for(let[gt,at]of Qe)et.addColorStop(gt,at);return et}function _t(_e){if(p=0,document.hidden||document.querySelector("#photo-dialog[open]")){m=0,C=0,K.length=0,O=0,r.dataset.sparkActive="0";return}let Xe=Math.min(.055,(_e-(m||_e))/1e3);m=_e;let qe=B(Number(window.DAVID_MOTION?.indexFloat??0)||0,0,4),Ve=x.matches?1:1-Math.exp(-Xe*8);g=W(g,qe,Ve),b=W(b,x.matches?.12:S*.9+.15,Ve),y=W(y,x.matches?-.18:M*1.5-.23,Ve);let Qe=Math.min(3,Math.floor(g)),et=H(g-Qe),gt=$e[Qe].map((de,Re)=>W(de,$e[Qe+1][Re],et)),at=[[.5,.49,1],[.49,.23,.49],[.55,.24,.54],[.49,.24,.49],[.32,.28,.91]],dt=at[Qe].map((de,Re)=>W(de,at[Qe+1][Re],et)),tt=Ne(),Rt=x.matches?0:B(Number(tt?.mix)||0,0,1),Xt=tt?.mode||"idle",qt=Xt==="scan"?Rt:0,z=Xt==="orbit"?Rt:0,Jt=Xt==="burst"?Rt:0,wt=Jt>0?B(Number(tt?.burst)||0,0,1):0,lt=z+Jt,pe=qt+lt,$t=Math.sin(g*.8)*.42+y*.22,nt=Number(tt?.angle)||0,rt=Math.atan2(Math.sin(nt-$t),Math.cos(nt-$t)),N=l*W(dt[0],B(Number.isFinite(tt?.x)?tt.x:.5,0,1),pe),w=c*W(dt[1],B(Number.isFinite(tt?.y)?tt.y:.5,0,1),pe),j=Math.min(l*.31,c*.24,220)*dt[2],ve=Math.min(l*.082,c*.12,112),fe=Math.min(l*.083,c*.1,100),Ee=Math.min(l*.105,c*.145,146),G=j*(1-pe)+ve*qt+fe*z+Ee*Jt,X=$t+rt*pe;x.matches||(_e>=C&&(me(l<650?3:4,!0,N,w,G),C=_e+125+Math.random()*40),O&&(me(O,!1,N,w,G),O=0));let Y=W(g<1?W(1,.61,H(g)):.61,.86,pe),ce=Math.cos(b),Se=Math.sin(b),k=Math.cos(y),te=Math.sin(y),ue=Math.cos(X),be=Math.sin(X);function ge(de,Re,ze){let xe=de*k+ze*te,it=ze*k-de*te,st=Re*ce-it*Se,en=1/(1-(Re*Se+it*ce)*.15);return[N+(xe*ue-st*be)*G*en,w+(xe*be+st*ue)*G*en]}let Je=!(Math.abs(g-qe)+Math.abs(b-(x.matches?.12:S*.9+.15))+Math.abs(y-(x.matches?-.18:M*1.5-.23))>.001)&&!R&&_e>=re&&!tt?.active;if(D&&Je)s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,t.width,t.height),s.drawImage(F,0,0),s.setTransform(d,0,0,d,0,0);else{D=!1,s.setTransform(d,0,0,d,0,0),s.clearRect(0,0,l,c),De(_e,{cx:N,cy:w,R:G,mix:pe});let de=H(B(g-3,0,1)),Re=B(de*(1-pe)+wt*Jt,0,1);if(Re<.98){let ze=le.map(([Ht,pt,zt,dn])=>{let vn=Ht*zt,Kn=pt,mi=Ht*dn,Ki=gt[0]*Z(Ht,gt[3])*Z(zt,gt[3]),si=gt[1]*Z(pt,gt[3]),On=gt[2]*Z(Ht,gt[3])*Z(dn,gt[3]);return ge(Ki*(1-pe)+(vn*.53+Math.sign(vn)*.72)*qt+vn*lt,si*(1-pe)+Kn*.53*qt+Kn*lt,On*(1-pe)+mi*.53*qt+mi*(z*.62+Jt))}),xe=Oe(Pe(ze));s.save(),s.globalAlpha=(1-Re)*Y,s.clip(xe);let it=Math.max(0,1-Math.abs(g-2))*(1-pe);s.fillStyle=Ke(N-G,w-G,N+G,w+G,[[0,`rgba(228,240,238,${W(.68,.28,pe)})`],[.4,`rgba(250,251,246,${W(.24,.1,pe)})`],[1,`rgba(132,153,151,${W(.39,.21,pe)})`]]),s.fillRect(N-G*2,w-G*2,G*4,G*4);let st=l<650?6:5,Tt=B(N-G*1.6,0,l),en=Math.max(1,Math.min(l-Tt,G*3.2));for(let Ht=Math.max(0,w-G*1.35);Ht<Math.min(c,w+G*1.35);Ht+=st){let pt=B((Ht-w)/G,-1.25,1.25),zt=.86+Math.cos(pt*Math.PI*.65)*.38,dn=B(w+(Ht-w)/zt+b*G*.14,0,Math.max(0,c-st)),vn=Math.abs(pt)>.66&&g<2.8&&pe<.5;s.save(),vn&&(s.translate(N*2,0),s.scale(-1,1)),s.globalAlpha=(1-Re)*Y*W(.77,.92,pe),s.drawImage(v,Tt,dn,en,Math.min(st+1,c-dn),N+(Tt-N)*zt+y*G*.12,Ht,en*zt,st+.6),s.restore()}it>.02&&(s.globalAlpha=(1-Re)*Y*it,s.fillStyle=Ke(N,w-G*.18,N,w+G*.18,[[0,"rgba(26,31,32,0)"],[.23,"rgba(26,31,32,.62)"],[.75,"rgba(26,31,32,.56)"],[1,"rgba(26,31,32,0)"]]),s.fillRect(N-G*2,w-G*.18,G*4,G*.36)),s.globalAlpha=(1-Re)*Y;let xt=s.createRadialGradient(N-G*.26,w-G*.36,G*.03,N,w,G*1.17);xt.addColorStop(0,"rgba(255,255,255,.26)"),xt.addColorStop(.44,"rgba(255,255,255,.03)"),xt.addColorStop(.72,"rgba(120,149,146,.09)"),xt.addColorStop(.93,"rgba(13,31,31,.48)"),xt.addColorStop(1,"rgba(247,255,252,.88)"),s.fillStyle=xt,s.fillRect(N-G*2,w-G*2,G*4,G*4);let pi=Ke(N-G,w-G*.9,N+G,w+G,[[0,"rgba(250,255,254,0)"],[.17,"rgba(255,255,255,.95)"],[.205,"rgba(228,243,246,.05)"],[.6,"rgba(255,255,255,0)"],[.69,"rgba(255,255,255,.72)"],[.72,"rgba(255,255,255,0)"],[1,"rgba(255,255,255,0)"]]);if(s.fillStyle=pi,s.fillRect(N-G*2,w-G*2,G*4,G*4),g<.95&&pe<.99||z>.01){s.globalAlpha=Math.max((1-g)*.9*(1-pe),z*.82)*(1-Re);let Ht=Oe(Array.from({length:64},(pt,zt)=>ge(.63*Math.cos(zt*L/64),.63*Math.sin(zt*L/64),.45)));if(s.lineWidth=G*W(.145,.105,z),s.strokeStyle=Ke(N-G,w-G,N+G,w+G,[[0,"#faffff"],[.26,"#243139"],[.36,"#d4fbfb"],[.65,"#fbffff"],[.82,"#0c151d"],[1,"#ffefdc"]]),s.stroke(Ht),s.lineWidth=Math.max(1,G*.014),s.strokeStyle="rgba(240,255,255,.96)",s.stroke(Ht),z>.01){s.globalAlpha=z*.8;let pt=Oe(Array.from({length:64},(vn,Kn)=>ge(.88*Math.cos(Kn*L/64),.88*Math.sin(Kn*L/64),.22)));s.lineWidth=Math.max(1,G*.025);let zt=ge(-.85*Math.cos(X),-.85*Math.sin(X),.35),dn=ge(.85*Math.cos(X),.85*Math.sin(X),.35);s.strokeStyle=Ke(zt[0],zt[1],dn[0],dn[1],[[0,"rgba(250,255,255,0)"],[.3,"rgba(251,255,254,.96)"],[.5,"rgba(165,201,211,.65)"],[.78,"rgba(224,170,129,.8)"],[1,"rgba(255,255,255,0)"]]),s.stroke(pt)}}if(qt>.01){s.globalAlpha=.75*qt;let Ht=ge(-.67,-.36,.34),pt=ge(.67,-.36,.34);s.lineWidth=Math.max(1,G*.022),s.lineCap="round",s.strokeStyle=Ke(Ht[0],Ht[1],pt[0],pt[1],[[0,"rgba(255,255,255,0)"],[.2,"rgba(255,255,255,.96)"],[.76,"rgba(255,255,255,.8)"],[1,"rgba(255,255,255,0)"]]),s.beginPath(),s.moveTo(...Ht),s.lineTo(...pt),s.stroke()}s.restore(),s.save(),s.globalAlpha=(1-Re)*Y,s.lineWidth=1.35,s.strokeStyle=Ke(N-G,w-G,N+G,w+G,[[0,"#ffffff"],[.26,"#95a9af"],[.48,"#2a3c48"],[.6,"#dcf5f4"],[.84,"#bc9c7e"],[1,"#ffffff"]]),s.stroke(xe),s.restore()}if(Re>.01){s.save(),s.globalAlpha=Re*.62;let ze=l<650?17:27;for(let xe=0;xe<ze;xe++){let it=xe*2.39996,st=Math.sqrt((xe+.5)/ze),Tt=y+xe*.47,en=W(.72+Re*1.12,.16+wt*2.2,Jt),xt=W(.7+Re*.55,.15+wt*1.75,Jt),pi=N+Math.cos(it)*G*st*en,Ht=w+Math.sin(it)*G*st*xt,pt=(.055+.082*(xe*7%13)/13)*G;s.save(),s.translate(pi,Ht),s.rotate(Tt+Re*xe*.2+Jt*wt*(xe%2===0?1:-1)*Math.PI*1.4);let zt=new Path2D;zt.moveTo(-pt*.8,-pt*.48),zt.lineTo(pt*.5,-pt*.72),zt.lineTo(pt,pt*.18),zt.lineTo(pt*.1,pt*.8),zt.closePath(),s.fillStyle=Ke(-pt,-pt,pt,pt,[[0,"#fdfefd"],[.32,"#dae0df"],[.43,"#5e6e75"],[.64,"#fefefb"],[1,"#b6c9c7"]]),s.fill(zt),s.strokeStyle="rgba(119,136,139,.75)",s.lineWidth=.7,s.stroke(zt),s.restore()}s.restore()}Je&&I&&(I.setTransform(1,0,0,1,0,0),I.clearRect(0,0,F.width,F.height),I.drawImage(t,0,0),D=!0)}if(!x.matches){for(let de=K.length-1;de>=0;de--){let Re=K[de];if(Re.life-=Xe/Re.duration,Re.life<=0){K.splice(de,1);continue}let ze=Re.R*.92+(1-Re.life)*Re.v,xe=Re.cx+Math.cos(Re.a)*ze,it=Re.cy+Math.sin(Re.a)*ze;s.globalAlpha=Math.sqrt(Re.life)*.95,s.strokeStyle=de%7===0?"#6b859f":"#98704c",s.lineWidth=1.15,s.lineCap="round";let st=xe+Math.cos(Re.a)*Re.r*2.3,Tt=it+Math.sin(Re.a)*Re.r*2.3;s.beginPath(),s.moveTo(xe,it),s.lineTo(st,Tt),s.stroke(),s.globalAlpha=Re.life*.9,s.fillStyle="#fff4d9",s.beginPath(),s.arc(st,Tt,.95,0,L),s.fill()}s.globalAlpha=1}if(_e-P>120){P=_e;let de=String(_),Re=String(K.length);r.dataset.sparkAmbientTotal!==de&&(r.dataset.sparkAmbientTotal=de),r.dataset.sparkActive!==Re&&(r.dataset.sparkActive=Re)}!x.matches||R?p=requestAnimationFrame(_t):m=0}document.addEventListener("visibilitychange",()=>{R=!0,Le(300)}),x.addEventListener("change",()=>{K.length=0,C=0,O=0,r.dataset.sparkActive="0",R=!0,Le()}),Le(350)}var bx=Rs(()=>{});var LC=ir(()=>{Mm();var Br=wr(Ws());vx();bx();var RC=`
 varying vec3 n,v,p;
 void main(){
   p=position;
   vec4 mv=modelViewMatrix*vec4(position,1.);
   n=normalize(normalMatrix*normal);v=-mv.xyz;
   gl_Position=projectionMatrix*mv;
 }`,CC=`
 uniform sampler2D backdrop;
 uniform vec2 viewport;
 uniform float opacity;
 uniform float band;
 uniform float bend;
 varying vec3 n,v,p;
 float softbox(vec3 r,vec3 d,float sharp){return pow(max(0.,dot(r,normalize(d))),sharp);}
 void main(){
   vec3 N=normalize(n),V=normalize(v),R=reflect(-V,N);
   float ndv=clamp(dot(N,V),0.,1.),fresnel=pow(1.-ndv,2.65);
   vec2 uv=gl_FragCoord.xy/viewport;
   // Stronger deflection towards curved edges, with small spectral dispersion.
   vec2 delta=N.xy*(.024+.069*fresnel)*bend;
   vec2 dispersion=N.xy*(.0006+.0085*pow(fresnel,.71))*bend;
   vec3 transmitted;
   transmitted.r=texture2D(backdrop,clamp(uv-delta-dispersion,.001,.999)).r;
   transmitted.g=texture2D(backdrop,clamp(uv-delta,.001,.999)).g;
   transmitted.b=texture2D(backdrop,clamp(uv-delta+dispersion,.001,.999)).b;
   vec3 studio=mix(vec3(.065,.074,.083),vec3(.84,.86,.87),smoothstep(-.28,.2,R.y));
   float a=softbox(R,vec3(-.8,.57,.48),27.);
   float b=softbox(R,vec3(.43,.81,-.4),39.);
   float c=softbox(R,vec3(.78,-.24,.45),36.);
   float strip=pow(max(0.,1.-abs(R.x+.47)*2.2),24.)*smoothstep(-.15,.72,R.y);
   studio=clamp(studio*(1.-.78*softbox(R,vec3(.17,-.44,.53),9.))+vec3(1.2)*a+vec3(1.1)*b+vec3(.8)*c+vec3(.9)*strip,0.,1.5);
   float rim=pow(fresnel,.68);
   vec3 col=mix(transmitted,studio,.10+.76*rim);
   vec3 prism=mix(vec3(.33,.57,1.),vec3(1.,.53,.17),smoothstep(-.85,.85,N.x));
   col=mix(col,prism,.28*pow(fresnel,4.));
   col+=vec3(.42)*a+vec3(.35)*b;
   // The third chapter has a smoked, horizontal dichroic band.
   float smoked=band*(1.-smoothstep(.095,.155,abs(p.y+.025)));
   col=mix(col,col*.15+studio*.20,smoked*.70);
   float alpha=opacity*clamp(.46+.52*rim+.14*smoked,0.,1.);
   gl_FragColor=vec4(col,alpha);
   #include <colorspace_fragment>
 }`;function PC(){let r=new Fs(2,2,2,20,20,20),e=r.attributes.position,t=r.attributes.normal,s=.27,o=1-s,l=new q,c=new q;for(let d=0;d<e.count;d++)l.fromBufferAttribute(e,d),c.set(Mo.clamp(l.x,-o,o),Mo.clamp(l.y,-o,o),Mo.clamp(l.z,-o,o)),l.sub(c).normalize(),t.setXYZ(d,l.x,l.y,l.z),l.multiplyScalar(s).add(c),e.setXYZ(d,l.x,l.y,l.z);return t.needsUpdate=!0,e.needsUpdate=!0,r}function IC(r,e,t){let s=new Cr,o=document.createElement("canvas"),l=o.getContext("2d");if(!l)throw Error("Local optical backdrop unavailable");let c=new Pl(o);c.colorSpace=Dn,c.generateMipmaps=!1,c.minFilter=Gn,c.magFilter=Gn;let d=new Mt(1,1),p=(G=0,X=1)=>new Si({vertexShader:RC,fragmentShader:CC,uniforms:{backdrop:{value:c},viewport:{value:d},opacity:{value:0},band:{value:G},bend:{value:X}},transparent:!0,depthWrite:!0,side:Lr}),m=(G,X,Y)=>{let ce=new Ui(G,p(X,Y));return s.add(ce),ce},g=m(new zl(.88,.34,28,86),0,1.17),b=m(PC(),0,.83),y=m(new Ul(1.13,48,30),1,1.17),S=m(new Ll(.53,1.66,12,44),0,1.07);S.geometry.rotateZ(Math.PI/2);let M=[g,b,y,S],R=new Cr;s.add(R);let x=p(0,1.25),v=[],T=[new Ol(1,0),new kl(1,0),new Dl(1,0)];function F(G){let X=Math.sin(G*71.823+13.734)*11942.88;return X-Math.floor(X)}let I=27;for(let G=0;G<I;G++){let X=G*2.399963,Y=G/(I-1)*2-1,ce=Math.sqrt(1-Y*Y),Se=new q(Math.cos(X)*ce,Y,Math.sin(X)*ce),k=new Ui(T[G%3],x),te=.095+F(G+1)*.11;k.scale.set(te*(1.1+F(G+23)),te*.65,te*(.65+F(G+97))),R.add(k),v.push({m:k,p:Se,s:k.scale.clone(),r:F(G+19),offset:new q(F(G+54)-.5,F(G+73)-.5,F(G+11)-.5)})}let D=Array.from({length:86},()=>({life:0})),C=new Float32Array(D.length*6),_=new Float32Array(C.length),P=new ci,O=new ki(C,3),L=new ki(_,3);O.setUsage(Zf),L.setUsage(Zf),P.setAttribute("position",O),P.setAttribute("color",L);let B=new Rl(P,new Ma({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Hs}));B.frustumCulled=!1;let W=new q(0,0,1),H=Array.from(document.querySelectorAll(".view h1,.view h2")),Z=Array.from(document.querySelectorAll(".view img.portrait-source")),K=matchMedia("(prefers-reduced-motion: reduce)"),se=(G,X,Y)=>Math.max(X,Math.min(Y,G)),Q=G=>G*G*(3-2*G),he=1,re=1,me=1,Ne=0,Le=0,$e=se(window.DAVID_MOTION?.indexFloat??0,0,4),le=0,Pe=0,Oe=0,Ye=0,De=1/0,Ke=-1/0,_t=!0,_e=!1,Xe=0,qe=0,Ve=null,Qe=null,et=0,gt=null,at="idle",dt=0,tt=0,Rt=0,Xt=-1,qt=[];function z(G,X,Y,ce){G&&(G.addEventListener(X,Y,ce),qt.push(()=>G.removeEventListener(X,Y,ce)))}let Jt=r.querySelector(".hero-fallback");function wt(G=!1){let X=o.width/he;l.setTransform(X,0,0,X,0,0);let Y=getComputedStyle(document.body).backgroundColor;l.fillStyle=Y&&Y!=="rgba(0, 0, 0, 0)"?Y:"#f3f1ec",l.fillRect(0,0,he,re);let ce=document.createRange();for(let Se of H){let k=Se.getBoundingClientRect();if(k.bottom<0||k.top>re)continue;let te=document.createTreeWalker(Se,NodeFilter.SHOW_TEXT),ue;for(;ue=te.nextNode();){let be=ue.textContent;if(!be.trim())continue;ce.selectNodeContents(ue);let ge=ce.getBoundingClientRect();if(ge.width<1||ge.height<1)continue;let Me=getComputedStyle(ue.parentElement),Je=parseFloat(Me.fontSize);l.font=Me.fontWeight+" "+Je+"px "+Me.fontFamily,l.textBaseline="middle",l.fillStyle=Me.color,"letterSpacing"in l&&(l.letterSpacing=Me.letterSpacing==="normal"?"0px":Me.letterSpacing),l.fillText(be,ge.left,ge.top+ge.height*.49,ge.width)}}if(G){let Se=(k,te)=>k?.endsWith("%")?parseFloat(k)*te/100:k==="left"||k==="top"?0:k==="right"||k==="bottom"?te:k?.endsWith("px")?parseFloat(k):te*.5;for(let k of Z){if(!k.complete||!k.naturalWidth||!k.naturalHeight||!k.currentSrc)continue;let te=new URL(k.currentSrc,document.baseURI);if(te.origin!==location.origin||te.protocol==="file:")continue;let ue=k.getBoundingClientRect();if(ue.bottom<0||ue.top>re||ue.right<0||ue.left>he||ue.width<1||ue.height<1)continue;let be=getComputedStyle(k);l.save();try{if(be.visibility==="hidden"){let ge=k.parentElement?.querySelector("canvas.portrait-fragments");if(ge&&ge.width>0&&ge.height>0&&getComputedStyle(ge).display!=="none"){let Me=ge.getBoundingClientRect();Me.width>0&&Me.height>0&&l.drawImage(ge,Me.left,Me.top,Me.width,Me.height)}}else{let ge=(be.objectFit==="cover"?Math.max:Math.min)(ue.width/k.naturalWidth,ue.height/k.naturalHeight),Me=k.naturalWidth*ge,Je=k.naturalHeight*ge,[de,Re]=be.objectPosition.split(" ");l.beginPath(),l.rect(ue.left,ue.top,ue.width,ue.height),l.clip(),"filter"in l&&(l.filter=be.filter),l.globalAlpha=Number.isFinite(Number(be.opacity))?se(Number(be.opacity),0,1):1,l.drawImage(k,ue.left+Se(de,ue.width-Me),ue.top+Se(Re,ue.height-Je),Me,Je)}}catch{}finally{l.restore()}}}c.needsUpdate=!0}function lt(){if(!Qe||_e)return;he=Math.max(1,r.clientWidth||innerWidth),re=Math.max(1,r.clientHeight||innerHeight),me=Math.min(devicePixelRatio||1,he<600?1.25:1.6,Math.sqrt(19e5/(he*re)));let G=r.getBoundingClientRect();Qe.setSize(he,re,G.top,G.left),Qe.setDpr(me),o.width=Math.max(1,Math.round(Math.min(1280,he))),o.height=Math.max(1,Math.round(re*o.width/he)),_t=!0,w()}function pe(G){if(K.matches)return;let X=s.position,Y=s.scale.x;for(let ce=0;ce<G;ce++){let Se=D[Xe++%D.length],k=Math.random()*Math.PI*2,te=Y*(.7+Math.random()*.62),ue=Y*(2.2+3.6*Math.random());Object.assign(Se,{x:X.x+Math.cos(k)*te,y:X.y+Math.sin(k)*te,z:.9*Y,vx:Math.cos(k)*ue,vy:Math.sin(k)*ue,vz:(Math.random()-.4)*Y,life:.36+Math.random()*.51}),Se.max=Se.life}}function $t(G){let X=0;for(let Y=0;Y<D.length;Y++){let ce=D[Y],Se=Y*6;if(ce.life<=0){C.fill(0,Se,Se+6);continue}if(ce.life-=G,ce.life<=0){C.fill(0,Se,Se+6);continue}X++,ce.x+=ce.vx*G,ce.y+=ce.vy*G,ce.z+=ce.vz*G,ce.vy-=G*.72;let k=ce.life/ce.max,te=.024+k*.028;C[Se]=ce.x,C[Se+1]=ce.y,C[Se+2]=ce.z,C[Se+3]=ce.x-ce.vx*te,C[Se+4]=ce.y-ce.vy*te,C[Se+5]=ce.z-ce.vz*te,_[Se]=.16+(1-k)*.69,_[Se+1]=.2+(1-k)*.74,_[Se+2]=.24+(1-k)*.71,_[Se+3]=.86,_[Se+4]=.84,_[Se+5]=.77}return O.needsUpdate=L.needsUpdate=!0,X}function nt(){return!_e&&!document.hidden&&!document.querySelector("dialog[open]")}function rt(G){Xt!==G&&(Xt=G,r.dataset.sparkActive=String(G))}function N(){Ne=0,tt=0,Ve=null,qe=0;for(let G of D)G.life=0;rt(0)}function w(){if(!nt()){N();return}Qe?.invalidate()}function j(G){if(!nt()){N();return}let{camera:X,gl:Y}=G;if(Y.getDrawingBufferSize(d),Y.getContext().isContextLost()){t(Error("Optical WebGL context lost"));return}let ce=performance.now(),Se=Ne?Math.min(.04,(ce-Ne)/1e3):.016;Ne=ce;let k=se(window.DAVID_MOTION?.indexFloat??0,0,4),te=1-Math.exp(-10.5*Se);K.matches?($e=k,Oe=Ye=0):($e+=(k-$e)*te,Oe+=(le-Oe)*te,Ye+=(Pe-Ye)*te,Le+=Se);let ue=2*Math.tan(Mo.degToRad(X.fov*.5))*X.position.z,be=ue*X.aspect,ge=he<640,Je=Math.min(be*(ge?.48:.32)/2.45,ue*(ge?.36:.45)/2.45),de=ge?[0,-.01,.025,-.01,0]:[0,-.01,.05,-.01,-.18],Re=ge?[.045,.22,.22,.22,.02]:[.012,.27,.26,.26,.22],ze=[1.05,.49,.54,.49,1.09],xe=Math.min(3,Math.floor($e)),it=Q(se($e-xe,0,1)),st=Mo.lerp,Tt=window.DAVID_CAPSULE_MOTION,en=!K.matches&&Tt?.active&&Number.isFinite(Tt.mix)&&Number.isFinite(Tt.x)&&Number.isFinite(Tt.y),xt=en?se(Tt.mix,0,1):0,pi=en?Tt.mode==="orbit"?"orbit":Tt.mode==="burst"?"burst":"scan":"idle",Ht=pi==="orbit",pt=pi==="burst",zt=pi==="scan",dn=en?se(Number(Tt.progress)||0,0,1):0,vn=pt?Q(se(Number(Tt.burst)||0,0,1)):0,Kn=pt?Q(se(vn*4,0,1)):0,mi=be*st(de[xe],de[xe+1],it),Ki=ue*st(Re[xe],Re[xe+1],it),si=Je*st(ze[xe],ze[xe+1],it),On=en?(se(Tt.x,0,1)-.5)*be:mi,Hr=en?(.5-se(Tt.y,0,1))*ue:Ki,fs=Math.min(be*(ge?.38:.23),ue*(ge?.25:.3))/3.13,dr=Math.min(be*(ge?.34:.19),ue*.29)/2.44,Vr=Math.min(be*(ge?.29:.17),ue*.26)/2.26,Ao=Ht?dr:pt?Vr:fs;s.position.set(st(mi,On,xt),st(Ki,Hr,xt),0),s.scale.setScalar(st(si,Ao,xt));let Gr=.04+$e*.17,ds=en&&Number.isFinite(Tt.angle)?-Tt.angle:Gr,A=pt?Gr+vn*.48:ds+Math.PI*Math.round(((gt??Gr)-ds)/Math.PI);gt=en?A:null;let V=.43+Math.sin(dn*Math.PI*2)*.31,ne=.32+Math.cos(dn*Math.PI*2)*.19;s.rotation.set(st(.16-Ye*.58+$e*.1,Ht?V:pt?.17+.3*vn:.08,xt),st(-.27+Oe*.76+$e*.24,Ht?ne:pt?.23+.42*vn:.04,xt),st(Gr,A,xt));let J=Ht?0:pt?2:3,ee=pt?1-Kn:1;for(let je=0;je<M.length;je++){let Ie=M[je],Zt=Q(se(1-Math.abs($e-je),0,1))*(1-xt)+(je===J?xt*ee:0);Ie.visible=Zt>.002;let Ct=je===0?1:.69,Bt=je===J?Ht?.92:pt?.9:.88:Ct;Ie.material.uniforms.opacity.value=Zt*st(Ct,Bt,xt),je===2&&(Ie.material.uniforms.band.value=pt?1-xt:1);let sn=.68+.32*Zt;je===3&&zt?(Ie.scale.set(st(sn,1.15,xt),st(sn,.74,xt),st(sn,.83,xt)),Ie.rotation.set(st(.34,0,xt),st(.59,0,xt),st(-.28,0,xt))):(Ie.scale.setScalar(sn),Ie.rotation.set(.04+je*.1,.08+je*.17,je===3?-.28:0)),Ie.renderOrder=je+1}let we=Q(se($e-3,0,1)),Fe=se(we*(1-xt)+(pt?xt*Kn:0),0,1);if(R.visible=Fe>.002,x.uniforms.opacity.value=Fe*st(.64,.86,pt?xt:0),en){let je=Math.max(0,Number(Tt.hitCount)||0);if(pi!==at&&(at=pi,dt=0,et=0),zt&&je>et&&xt>.15&&pe(10),Ht){let Ie=Math.floor(dn*5);Ie>dt&&xt>.3&&(pe(3),dt=Ie)}if(pt){let Ie=vn>.55?2:vn>.06?1:0;Ie>dt&&xt>.2&&(pe(Ie===1?12:6),dt=Ie)}et=je}else et=0,at="idle",dt=0;let Ce=we*(K.matches?1:1+.02*Math.sin(Le*1.4));for(let je=0;je<v.length;je++){let{m:Ie,p:bt,s:Zt,r:Ct,offset:Bt}=v[je],sn=.62+Ce*(.5+.38*Ct),Ge=pt?xt:0,Gt=.08+vn*(2+.58*Ct),ot=Ge*vn*(2+1.2*Ct+je*.017),gi=st(sn,Gt,Ge);Ie.position.copy(bt).applyAxisAngle(W,ot).multiplyScalar(gi).addScaledVector(Bt,st(we*.58,vn*.76,Ge)),Ie.rotation.set(Ct*3+we*2.5+ot*2.4,we*(Ct*3.2+1)+je*.18+ot*1.8,we*Ct*4+ot*2.8),Ie.scale.copy(Zt).multiplyScalar(st(.6+.4*we,.48+.48*vn,Ge)),Ie.renderOrder=5}let Ue=Math.abs(scrollY-De)>.5;(_t||Ue)&&ce-Ke>66&&(wt(en&&xt>.02),De=scrollY,Ke=ce,_t=!1),K.matches?tt=0:(tt-=Se,tt<=0&&(pe(4),Rt+=4,r.dataset.sparkAmbientTotal=String(Rt),tt=.125+Math.random()*.04));let Ze=$t(K.matches?1:Se);rt(Ze),Y.render(G.scene,G.camera),r.classList.add("webgl-ready"),Jt&&(Jt.style.opacity="0");let He=Math.abs($e-k)>.001||Math.abs(Oe-le)>.001||Math.abs(Ye-Pe)>.001;!K.matches&&(He||Ze>0||Ue||tt>0)||_t?G.invalidate():Ne=0}function ve(G){if(!(K.matches||document.hidden||document.querySelector("dialog[open]"))){if(le=se(G.clientX/he*2-1,-1,1),Pe=se(G.clientY/re*2-1,-1,1),Ve){let X=Math.hypot(G.clientX-Ve.x,G.clientY-Ve.y);if(qe=Math.min(9,qe+X/11),qe>=1){let Y=Math.floor(qe);pe(Y),qe-=Y}}Ve={x:G.clientX,y:G.clientY},w()}}function fe(G){if(Qe=G,$e=se(window.DAVID_MOTION?.indexFloat??0,0,4),r.dataset.sparkAmbientTotal="0",rt(0),z(window,"pointermove",ve,{passive:!0}),z(document,"pointerleave",()=>{le=Pe=0,Ve=null,w()}),z(window,"scroll",()=>{_t=!0,w()},{passive:!0}),z(window,"blur",()=>{Ve=null,le=Pe=0,w()}),z(window,"resize",lt,{passive:!0}),z(document,"david:viewchange",()=>{_t=!0,w()}),z(document,"visibilitychange",()=>{_t=!0,w()}),z(K,"change",()=>{le=Pe=Oe=Ye=0,tt=0;for(let X of D)X.life=0;_t=!0,w()}),z(document,"david:scrollprogress",()=>{_t=!0,w()}),z(document,"david:capsuleprogress",()=>{_t=!0,w()}),z(document.querySelector("#photo-dialog"),"close",()=>{_t=!0,w()}),"ResizeObserver"in window){let X=new ResizeObserver(lt);X.observe(r),qt.push(()=>X.disconnect())}lt()}function Ee(){if(_e)return;for(_e=!0,Qe=null,rt(0);qt.length;)qt.pop()();let G=new Set,X=new Set;for(let Y of[s,B])Y.traverse(ce=>{if(ce.geometry&&G.add(ce.geometry),ce.material)for(let Se of Array.isArray(ce.material)?ce.material:[ce.material])X.add(Se)});for(let Y of G)Y.dispose();for(let Y of X)Y.dispose();c.dispose()}return{pivot:s,sparkMesh:B,connect:fe,frame:j,dispose:Ee}}function NC({optics:r,fail:e}){let t=ag(s=>s.get);return(0,Br.useLayoutEffect)(()=>{try{r.connect(t())}catch(s){e(s)}return()=>r.dispose()},[r,t,e]),lg(s=>{try{r.frame(s)}catch(o){e(o)}},1),Br.default.createElement(Br.default.Fragment,null,Br.default.createElement("primitive",{object:r.pivot}),Br.default.createElement("primitive",{object:r.sparkMesh}))}var pg=class extends Br.default.Component{constructor(e){super(e),this.state={failed:!1}}static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(e){this.props.fail(e)}render(){return this.state.failed?null:this.props.children}},Ys=document.getElementById("hero-canvas"),zr=Ys?.closest(".hero-stage");if(zr){let r=null,e=null,t=null,s=!1,o=d=>{if(s)return;s=!0,console.info("WebGL unavailable; switching to software optics.",d?.message||""),zr.classList.remove("webgl-ready"),zr.classList.remove("r3f-ready");let p=zr.querySelector(".hero-fallback");p&&(p.style.opacity=""),Ys.removeEventListener("webglcontextlost",l),e?.dispose(),queueMicrotask(()=>{if(r)try{r.unmount()}catch{}else t?.dispose()}),Ys.style.display="none",yx(zr,Ys)},l=d=>{d.preventDefault(),o(Error("WebGL context lost"))};async function c(){try{Ys.addEventListener("webglcontextlost",l),t=new Ia({canvas:Ys,alpha:!0,antialias:!0,powerPreference:"high-performance"}),t.setClearColor(0,0),t.outputColorSpace=Dn,r=dg(Ys);let d=Math.max(1,zr.clientWidth||innerWidth),p=Math.max(1,zr.clientHeight||innerHeight),m=Math.min(devicePixelRatio||1,d<600?1.25:1.6,Math.sqrt(19e5/(d*p))),g=zr.getBoundingClientRect();if(await r.configure({gl:t,frameloop:"demand",dpr:m,size:{width:d,height:p,top:g.top,left:g.left},camera:{fov:37,near:.1,far:30,position:[0,0,7]},flat:!0,onCreated:({gl:b})=>{s||(b.setClearColor(0,0),b.outputColorSpace=Dn,zr.classList.add("r3f-ready"))}}),s)return;e=IC(zr,Ys,o),r.render(Br.default.createElement(pg,{fail:o},Br.default.createElement(NC,{optics:e,fail:o})))}catch(d){o(d)}}c()}});export default LC();
/*! For license information please see hero-r3f.bundle.js.LEGAL.txt */
