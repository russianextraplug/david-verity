import * as T from './three.module.js';
import {mountGlassFallback} from './glass-fallback.js';

// A screen-space optical bench. No external imagery is needed: the page typography
// is painted onto a small local canvas and the glass bends that replica in real time.
const VERTEX=`
 varying vec3 n,v,p;
 void main(){
   p=position;
   vec4 mv=modelViewMatrix*vec4(position,1.);
   n=normalize(normalMatrix*normal);v=-mv.xyz;
   gl_Position=projectionMatrix*mv;
 }`;
const GLASS=`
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
 }`;
function roundedBox(){
  const g=new T.BoxGeometry(2,2,2,20,20,20),a=g.attributes.position,n=g.attributes.normal;
  const radius=.27,inner=1-radius,v=new T.Vector3(),o=new T.Vector3();
  for(let i=0;i<a.count;i++){
    v.fromBufferAttribute(a,i);o.set(T.MathUtils.clamp(v.x,-inner,inner),T.MathUtils.clamp(v.y,-inner,inner),T.MathUtils.clamp(v.z,-inner,inner));
    v.sub(o).normalize();n.setXYZ(i,v.x,v.y,v.z);v.multiplyScalar(radius).add(o);a.setXYZ(i,v.x,v.y,v.z);
  }
  n.needsUpdate=true;a.needsUpdate=true;return g;
}
function mount(stage,canvas){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setClearColor(0x000000,0);renderer.outputColorSpace=T.SRGBColorSpace;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(37,1,.1,30);
  camera.position.z=7;const pivot=new T.Group();scene.add(pivot);
  const paper=document.createElement('canvas'),pen=paper.getContext('2d');
  const texture=new T.CanvasTexture(paper);texture.colorSpace=T.SRGBColorSpace;texture.generateMipmaps=false;texture.minFilter=T.LinearFilter;texture.magFilter=T.LinearFilter;
  const viewport=new T.Vector2(1,1);
  const makeMaterial=(band=0,bend=1)=>new T.ShaderMaterial({vertexShader:VERTEX,fragmentShader:GLASS,uniforms:{
    backdrop:{value:texture},viewport:{value:viewport},opacity:{value:0},band:{value:band},bend:{value:bend}},
    transparent:true,depthWrite:true,side:T.FrontSide});
  const make=(geo,band,bend)=>{const m=new T.Mesh(geo,makeMaterial(band,bend));pivot.add(m);return m;};
  const ring=make(new T.TorusGeometry(.88,.34,28,86),0,1.17);
  const cube=make(roundedBox(),0,.83);
  const sphere=make(new T.SphereGeometry(1.13,48,30),1,1.17);
  const capsule=make(new T.CapsuleGeometry(.53,1.66,12,44),0,1.07);
  capsule.geometry.rotateZ(Math.PI/2);
  const shapes=[ring,cube,sphere,capsule];
  const fragmentGroup=new T.Group();pivot.add(fragmentGroup);
  const fragmentMaterial=makeMaterial(0,1.25);
  const shards=[],fractureGeometry=[new T.TetrahedronGeometry(1,0),new T.OctahedronGeometry(1,0),new T.IcosahedronGeometry(1,0)];
  function deterministic(i){const n=Math.sin(i*71.823+13.734)*11942.88;return n-Math.floor(n);}
  const shardCount=27;
  for(let i=0;i<shardCount;i++){const angle=i*2.399963,py=(i/(shardCount-1))*2-1,r=Math.sqrt(1-py*py),p=new T.Vector3(Math.cos(angle)*r,py,Math.sin(angle)*r);
    const m=new T.Mesh(fractureGeometry[i%3],fragmentMaterial);
    const size=.095+deterministic(i+1)*.11;
    m.scale.set(size*(1.1+deterministic(i+23)),size*.65,size*(.65+deterministic(i+97)));fragmentGroup.add(m);
    shards.push({m,p,s:m.scale.clone(),r:deterministic(i+19),offset:new T.Vector3(deterministic(i+54)-.5,deterministic(i+73)-.5,deterministic(i+11)-.5)});
  }
  const particles=Array.from({length:86},()=>({life:0})),pf=new Float32Array(particles.length*6),cf=new Float32Array(pf.length);
  const geo=new T.BufferGeometry(),pa=new T.BufferAttribute(pf,3),ca=new T.BufferAttribute(cf,3);
  pa.setUsage(T.DynamicDrawUsage);ca.setUsage(T.DynamicDrawUsage);geo.setAttribute('position',pa);geo.setAttribute('color',ca);
  const sparkMesh=new T.LineSegments(geo,new T.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T.NormalBlending}));sparkMesh.frustumCulled=false;scene.add(sparkMesh);
  const titles=Array.from(document.querySelectorAll('.view h1,.view h2'));
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  const sm=v=>v*v*(3-2*v);
  let W=1,H=1,dpr=1,raf=0,last=0,sceneTime=0,ix=0,tx=0,ty=0,px=0,py=0,lastScroll=Infinity,lastPaint=-Infinity;
  let dirty=true,lost=false,stopped=false,next=0,budget=0,previous=null;
  const fallback=stage.querySelector('.hero-fallback');
  function paintBackdrop(){
    const s=paper.width/W;pen.setTransform(s,0,0,s,0,0);
    const base=getComputedStyle(document.body).backgroundColor;
    pen.fillStyle=base&&base!=='rgba(0, 0, 0, 0)'?base:'#f3f1ec';
    pen.fillRect(0,0,W,H);
    const range=document.createRange();
    for(const title of titles){
      const rect=title.getBoundingClientRect();if(rect.bottom<0||rect.top>H)continue;
      const walker=document.createTreeWalker(title,NodeFilter.SHOW_TEXT);
      let node;while((node=walker.nextNode())){
        const str=node.textContent;if(!str.trim())continue;
        range.selectNodeContents(node);const b=range.getBoundingClientRect();if(b.width<1||b.height<1)continue;
        const c=getComputedStyle(node.parentElement),fontSize=parseFloat(c.fontSize);
        pen.font=c.fontWeight+' '+fontSize+'px '+c.fontFamily;pen.textBaseline='middle';pen.fillStyle=c.color;
        if('letterSpacing' in pen)pen.letterSpacing=c.letterSpacing==='normal'?'0px':c.letterSpacing;
        // Text spans include their own letter spacing and the same transform as the DOM.
        pen.fillText(str,b.left,b.top+b.height*.49,b.width);
      }
    }
    texture.needsUpdate=true;
  }
  function resize(){
    W=stage.clientWidth||innerWidth;H=stage.clientHeight||innerHeight;
    dpr=Math.min(devicePixelRatio||1,W<600?1.25:1.6,Math.sqrt(1900000/(W*H)));
    renderer.setPixelRatio(dpr);renderer.setSize(W,H,false);
    viewport.set(canvas.width,canvas.height);camera.aspect=W/H;camera.updateProjectionMatrix();
    paper.width=Math.max(1,Math.round(Math.min(1280,W)));paper.height=Math.max(1,Math.round(H*paper.width/W));
    dirty=true;wake();
  }
  function emit(n){
    if(motion.matches)return;
    const center=pivot.position,sc=pivot.scale.x;
    for(let i=0;i<n;i++){const p=particles[next++%particles.length],a=Math.random()*Math.PI*2,r=sc*(.70+Math.random()*.62),speed=sc*(2.2+3.6*Math.random());
      Object.assign(p,{x:center.x+Math.cos(a)*r,y:center.y+Math.sin(a)*r,z:.9*sc,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,vz:(Math.random()-.4)*sc,life:.36+Math.random()*.51});p.max=p.life;}
  }
  function updateParticles(dt){
    let active=0;
    for(let i=0;i<particles.length;i++){const p=particles[i],k=i*6;
      if(p.life<=0){pf.fill(0,k,k+6);continue;}
      p.life-=dt;if(p.life<=0){pf.fill(0,k,k+6);continue;}active++;
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=dt*.72;
      const a=p.life/p.max,len=.024+a*.028;
      pf[k]=p.x;pf[k+1]=p.y;pf[k+2]=p.z;pf[k+3]=p.x-p.vx*len;pf[k+4]=p.y-p.vy*len;pf[k+5]=p.z-p.vz*len;
      // Dark warm-silver glints remain visible on the light paper background.
      cf[k]=.16+(1-a)*.69;cf[k+1]=.20+(1-a)*.74;cf[k+2]=.24+(1-a)*.71;
      cf[k+3]=.86;cf[k+4]=.84;cf[k+5]=.77;
    }pa.needsUpdate=ca.needsUpdate=true;return active;
  }
  function wake(){if(stopped||lost||document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;last=0;return;}if(!raf)raf=requestAnimationFrame(frame);}
  function frame(now){
    raf=0;if(stopped||lost||document.hidden)return;
    const dt=last?Math.min(.04,(now-last)/1000):.016;last=now;
    const target=clamp(window.DAVID_MOTION?.indexFloat??0,0,4),ease=1-Math.exp(-10.5*dt);
    if(motion.matches){ix=target;px=py=0;}else{ix+=(target-ix)*ease;px+=(tx-px)*ease;py+=(ty-py)*ease;sceneTime+=dt;}
    const wh=2*Math.tan(T.MathUtils.degToRad(camera.fov*.5))*camera.position.z,ww=wh*camera.aspect;
    const small=W<640;
    const widthFraction=small?.48:.32;
    const radius=Math.min(ww*widthFraction/2.45,wh*(small?.36:.45)/2.45);
    const xPositions=small?[0,-.01,.025,-.01,0]:[0,-.01,.05,-.01,-.18],yPositions=small?[.045,.22,.22,.22,.02]:[.012,.27,.26,.26,.22];
    const scales=[1.05,.49,.54,.49,1.09],phase=Math.min(3,Math.floor(ix)),local=sm(clamp(ix-phase,0,1));
    pivot.position.set(ww*T.MathUtils.lerp(xPositions[phase],xPositions[phase+1],local),wh*T.MathUtils.lerp(yPositions[phase],yPositions[phase+1],local),0);
    pivot.scale.setScalar(radius*T.MathUtils.lerp(scales[phase],scales[phase+1],local));
    pivot.rotation.set(.16-py*.58+ix*.1,-.27+px*.76+ix*.24,.04+ix*.17);
    // Each adjacent pair exchanges scale and opacity, with aligned boundaries.
    for(let i=0;i<shapes.length;i++){
      const m=shapes[i],f=sm(clamp(1-Math.abs(ix-i),0,1));m.visible=f>.002;
      m.material.uniforms.opacity.value=f*(i===0?1:.69);m.scale.setScalar(.68+.32*f);m.rotation.set(.04+i*.1,.08+i*.17,i===3?-.28:0);
      m.renderOrder=i+1;
    }
    const fragmented=sm(clamp(ix-3,0,1));fragmentGroup.visible=fragmented>.002;
    fragmentMaterial.uniforms.opacity.value=fragmented*.64;
    const drift=fragmented*(motion.matches?1:1+.02*Math.sin(sceneTime*1.4));
    for(let i=0;i<shards.length;i++){const {m,p,s,r,offset}=shards[i];
      const spread=.62+drift*(.50+.38*r);m.position.copy(p).multiplyScalar(spread).addScaledVector(offset,fragmented*.58);
      m.rotation.set(r*3+fragmented*2.5,fragmented*(r*3.2+1)+i*.18,fragmented*r*4);
      m.scale.copy(s).multiplyScalar(.6+.4*fragmented);m.renderOrder=5;
    }
    const scrolling=Math.abs(scrollY-lastScroll)>.5;
    if((dirty||scrolling)&&now-lastPaint>66){paintBackdrop();lastScroll=scrollY;lastPaint=now;dirty=false;}
    const activeParticles=updateParticles(motion.matches?1:dt);
    renderer.render(scene,camera);stage.classList.add('webgl-ready');if(fallback)fallback.style.opacity='0';
    const changing=Math.abs(ix-target)>.001||Math.abs(px-tx)>.001||Math.abs(py-ty)>.001;
    if((!motion.matches&&(changing||activeParticles>0||scrolling))||dirty)raf=requestAnimationFrame(frame);
    else last=0;
  }
  function pointer(e){
    if(motion.matches||document.hidden||document.querySelector('dialog[open]'))return;
    tx=clamp(e.clientX/W*2-1,-1,1);ty=clamp(e.clientY/H*2-1,-1,1);
    if(previous){const distance=Math.hypot(e.clientX-previous.x,e.clientY-previous.y);
      budget=Math.min(9,budget+distance/11);if(budget>=1){const n=Math.floor(budget);emit(n);budget-=n;}}
    previous={x:e.clientX,y:e.clientY};wake();
  }
  window.addEventListener('pointermove',pointer,{passive:true});
  document.addEventListener('pointerleave',()=>{tx=ty=0;previous=null;wake();});
  window.addEventListener('scroll',()=>{dirty=true;wake();},{passive:true});
  window.addEventListener('blur',()=>{previous=null;tx=ty=0;wake();});
  window.addEventListener('resize',resize,{passive:true});
  document.addEventListener('david:viewchange',()=>{dirty=true;wake();});
  document.addEventListener('visibilitychange',()=>{dirty=true;wake();});
  motion.addEventListener('change',()=>{tx=ty=px=py=0;for(const p of particles)p.life=0;dirty=true;wake();});
  // Navigation dispatches continuous progress on scroll; the fixed stage remains active on every chapter.
  document.addEventListener('david:scrollprogress',()=>{dirty=true;wake();});
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();lost=true;stopped=true;wake();stage.classList.remove('webgl-ready');if(fallback)fallback.style.opacity='';
    canvas.style.display='none';mountGlassFallback(stage,canvas);
  },{once:true});
  resize();
}
const canvas=document.getElementById('hero-canvas'),stage=canvas?.closest('.hero-stage');
if(stage)try{mount(stage,canvas);}catch(err){
  stage.classList.remove('webgl-ready');
  console.info('WebGL unavailable; switching to software optics.');
  mountGlassFallback(stage,canvas);
}
