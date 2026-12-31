// Software projection of a dielectric object, used if WebGL cannot be initialized.
export function mountGlassFallback(stage, originalCanvas) {
  if (!stage || stage.querySelector('#hero-canvas-2d')) return;
  const canvas = document.createElement('canvas');
  canvas.id = 'hero-canvas-2d';
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none'});
  const ctx=canvas.getContext('2d');
  if (!ctx) return;
  stage.append(canvas);
  stage.classList.add('canvas2d-ready');
  if(originalCanvas) originalCanvas.style.display='none';
  const staticFallback=stage.querySelector('.hero-fallback');
  if(staticFallback) staticFallback.hidden=true,staticFallback.style.display='none';
  let w=0,h=0,dpr=1,frame=0,last=0,phase=0,rx=.15,ry=-.22,tx=0,ty=0,dirty=true;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const src=document.createElement('canvas'),sc=src.getContext('2d');
  // Cache the static optic so stationary spark emission does not recompute its
  // projected hull and refraction bands on every animation frame.
  const opticCache=document.createElement('canvas'),oc=opticCache.getContext('2d');
  let cacheValid=false,nextAmbient=0,emitted=0,lastDiagnostic=0,pendingPointer=0;
  stage.dataset.sparkAmbientTotal='0';stage.dataset.sparkActive='0';
  const tau=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), mix=(a,b,t)=>a+(b-a)*t;
  const smooth=x=>x*x*(3-2*x), power=(a,n)=>Math.sign(a)*Math.pow(Math.abs(a),n);
  const particles=[];
  let stageBox, lastText=0, lastSpark=0, motionUntil=0;
  function emit(count,ambient,cx,cy,R){
    for(let i=0;i<count&&particles.length<58;i++){
      const duration=.36+Math.random()*.51;
      particles.push({a:Math.random()*tau,v:44+Math.random()*88,life:1,duration,r:1+Math.random()*2.1,cx,cy,R,ambient});
      if(ambient)emitted++;
    }
  }
  const capsuleState=()=>window.DAVID_CAPSULE_MOTION;
  function wake(duration=0){
    motionUntil=Math.max(motionUntil,performance.now()+duration);
    if(document.hidden||document.querySelector('#photo-dialog[open]')){if(frame)cancelAnimationFrame(frame);frame=0;last=0;nextAmbient=0;particles.length=0;pendingPointer=0;stage.dataset.sparkActive='0';return;}
    if(!frame)frame=requestAnimationFrame(paint);
  }
  const shapes=[
    [1,1,.68,.82],[1,1,.97,.43],[1,1,1,1],[1.36,.64,.65,.75],[1,1,1,1]
  ];
  // Samples of a superellipsoid. A low exponent gives the rounded, optical cube.
  const samples=[];
  for(let j=0;j<=14;j++){
    const p=-Math.PI/2+j*Math.PI/14;
    for(let i=0;i<48;i++){
      const a=i*tau/48;
      samples.push([Math.cos(p),Math.sin(p),Math.cos(a),Math.sin(a)]);
    }
  }
  function hull(points){
    points.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
    const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    const lo=[],hi=[];
    for(const p of points){while(lo.length>1&&cross(lo.at(-2),lo.at(-1),p)<=0)lo.pop();lo.push(p);}
    for(let i=points.length-1;i>=0;i--){const p=points[i];while(hi.length>1&&cross(hi.at(-2),hi.at(-1),p)<=0)hi.pop();hi.push(p);}
    lo.pop();hi.pop();return lo.concat(hi);
  }
  function outline(points){
    const path=new Path2D(); if(!points.length)return path;
    path.moveTo(...points[0]); for(const p of points.slice(1))path.lineTo(...p);path.closePath();return path;
  }
  function resize(){
    const box=stage.getBoundingClientRect();
    w=Math.max(1,box.width);h=Math.max(1,box.height);stageBox=box;
    dpr=Math.min(devicePixelRatio||1,1.8,Math.sqrt(1800000/(w*h)));
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    opticCache.width=canvas.width;opticCache.height=canvas.height;cacheValid=false;
    src.width=Math.round(w);src.height=Math.round(h);
    dirty=true;wake();
  }
  new ResizeObserver(resize).observe(stage);
  resize();
  // Recreate the actual heading behind the glass on an offscreen raster. This
  // provides dark mirrored lettering as the lens travels across chapters.
  function updateText(now, lens){
    if(now-lastText<67)return;
    if(!dirty&&now>=motionUntil)return;
    dirty=false;lastText=now;stageBox=stage.getBoundingClientRect();
    const titles=document.querySelectorAll('[data-index] h1,[data-index] h2');
    sc.clearRect(0,0,w,h);
    for(const title of titles){
    const bounds=title.getBoundingClientRect();
    if(bounds.bottom<stageBox.top||bounds.top>stageBox.bottom)continue;
    const walker=document.createTreeWalker(title,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
      const node=walker.currentNode;
      if(!node.textContent.trim())continue;
      const range=document.createRange();range.selectNodeContents(node);
      const r=range.getBoundingClientRect(),cs=getComputedStyle(node.parentElement);
      if(r.bottom<stageBox.top||r.top>stageBox.bottom||!r.width)continue;
      sc.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      sc.textBaseline='middle';sc.fillStyle=cs.color;
      if('letterSpacing' in sc)sc.letterSpacing=cs.letterSpacing;
      let str=node.textContent;
      if(cs.textTransform==='uppercase')str=str.toUpperCase();
      sc.fillText(str,r.left-stageBox.left,r.top-stageBox.top+r.height*.5,r.width);
    }}
    // Optical material during a pill's passage through real photo cutouts.
    // Rasterize only visible sources overlapping the small lens footprint;
    // use the exact existing image, transparent pixels, sizing and CSS filter.
    if(lens?.mix>.015){
      const {cx,cy,R}=lens,overlap=b=>b.right-stageBox.left>cx-R*1.9&&b.left-stageBox.left<cx+R*1.9&&b.bottom-stageBox.top>cy-R*1.9&&b.top-stageBox.top<cy+R*1.9;
      for(const img of document.querySelectorAll('main button img.portrait-source,main button .portrait-source img')){
        if(!img.complete||!img.naturalWidth)continue;
        const box=img.getBoundingClientRect();if(!box.width||!box.height||!overlap(box))continue;
        const cs=getComputedStyle(img);
        const fragment=img.parentElement.querySelector('canvas.portrait-fragments');
        sc.save();
        if(cs.visibility==='hidden'&&fragment){
          const b=fragment.getBoundingClientRect();
          sc.drawImage(fragment,b.left-stageBox.left,b.top-stageBox.top,b.width,b.height);
        } else if(cs.visibility!=='hidden'){
          const scale=(cs.objectFit==='cover'?Math.max:Math.min)(box.width/img.naturalWidth,box.height/img.naturalHeight);
          const dw=scale*img.naturalWidth,dh=scale*img.naturalHeight;
          const [px,py]=cs.objectPosition.split(' ');
          const off=(v,r)=>v?.endsWith('%')?parseFloat(v)*r/100:v==='left'||v==='top'?0:v==='right'||v==='bottom'?r:v?.endsWith('px')?parseFloat(v):r*.5;
          sc.beginPath();sc.rect(box.left-stageBox.left,box.top-stageBox.top,box.width,box.height);sc.clip();
          if('filter' in sc)sc.filter=cs.filter;
          sc.globalAlpha=Number.isFinite(Number(cs.opacity))?clamp(Number(cs.opacity),0,1):1;
          sc.drawImage(img,box.left-stageBox.left+off(px,box.width-dw),box.top-stageBox.top+off(py,box.height-dh),dw,dh);
        }
        sc.restore();
      }
    }
  }
  addEventListener('scroll',()=>{dirty=true;wake(750)},{passive:true});
  document.addEventListener('david:scrollprogress',()=>{dirty=true;wake(750);});
  document.addEventListener('david:viewchange',()=>{dirty=true;wake(950);});
  document.addEventListener('david:capsuleprogress',()=>{dirty=true;wake(200);});
  document.querySelector('#photo-dialog')?.addEventListener('close',()=>{dirty=true;wake(300);});
  addEventListener('pointermove',e=>{
    if(reduced.matches||document.querySelector('#photo-dialog[open]'))return;
    tx=clamp((e.clientY-innerHeight/2)/innerHeight,-.6,.6);
    ty=clamp((e.clientX-innerWidth/2)/innerWidth,-.6,.6);
    const now=performance.now();
    if(now-lastSpark>36&&particles.length<58){
      pendingPointer=Math.min(8,pendingPointer+2);lastSpark=now;
    }
    wake(400);
  },{passive:true});
  document.addEventListener('pointerleave',()=>{tx=ty=0;wake(300);});
  function gradient(x0,y0,x1,y1,stops){
    const g=ctx.createLinearGradient(x0,y0,x1,y1);
    for(const [n,c] of stops)g.addColorStop(n,c);return g;
  }
  function paint(now){
    frame=0;
    if(document.hidden||document.querySelector('#photo-dialog[open]')){last=0;nextAmbient=0;particles.length=0;pendingPointer=0;stage.dataset.sparkActive='0';return;}
    const dt=Math.min(.055,(now-(last||now))/1000);last=now;
    const wanted=clamp(Number(window.DAVID_MOTION?.indexFloat??0)||0,0,4);
    const ease=reduced.matches?1:1-Math.exp(-dt*8);
    phase=mix(phase,wanted,ease);rx=mix(rx,reduced.matches?.12:tx*.9+.15,ease);
    ry=mix(ry,reduced.matches?-.18:ty*1.5-.23,ease);
    const i=Math.min(3,Math.floor(phase)),f=smooth(phase-i),shape=shapes[i].map((v,k)=>mix(v,shapes[i+1][k],f));
    const layout=[[.50,.49,1],[.49,.23,.49],[.55,.24,.54],[.49,.24,.49],[.32,.28,.91]];
    const pos=layout[i].map((v,k)=>mix(v,layout[i+1][k],f));
    const pass=capsuleState(),motion=reduced.matches?0:clamp(Number(pass?.mix)||0,0,1);
    const mode=pass?.mode||'idle';
    const pill=mode==='scan'?motion:0,orbit=mode==='orbit'?motion:0,burstMode=mode==='burst'?motion:0;
    const burst=burstMode>0?clamp(Number(pass?.burst)||0,0,1):0;
    const round=orbit+burstMode;
    const optical=pill+round;
    const baseRoll=Math.sin(phase*.8)*.42+ry*.22;
    const angle=Number(pass?.angle)||0;
    const diff=Math.atan2(Math.sin(angle-baseRoll),Math.cos(angle-baseRoll));
    const cx=w*mix(pos[0],clamp(Number.isFinite(pass?.x)?pass.x:.5,0,1),optical);
    const cy=h*mix(pos[1],clamp(Number.isFinite(pass?.y)?pass.y:.5,0,1),optical);
    const baseR=Math.min(w*.31,h*.24,220)*pos[2];
    const scanR=Math.min(w*.082,h*.12,112),orbitR=Math.min(w*.083,h*.10,100),burstR=Math.min(w*.105,h*.145,146);
    const R=baseR*(1-optical)+scanR*pill+orbitR*orbit+burstR*burstMode;
    const roll=baseRoll+diff*optical;
    if(!reduced.matches){
      if(now>=nextAmbient){emit(w<650?3:4,true,cx,cy,R);nextAmbient=now+125+Math.random()*40;}
      if(pendingPointer){emit(pendingPointer,false,cx,cy,R);pendingPointer=0;}
    }
    const quiet=mix(phase<1?mix(1,.61,smooth(phase)):.61,.86,optical);
    const xp=Math.cos(rx),xs=Math.sin(rx),yp=Math.cos(ry),ys=Math.sin(ry),zp=Math.cos(roll),zs=Math.sin(roll);
    function proj(x,y,z){
      const a=x*yp+z*ys,b=z*yp-x*ys,c=y*xp-b*xs,d=y*xs+b*xp;
      const k=1/(1-d*.15);
      return [cx+(a*zp-c*zs)*R*k,cy+(a*zs+c*zp)*R*k];
    }
    const moving=Math.abs(phase-wanted)+Math.abs(rx-(reduced.matches?.12:tx*.9+.15))+Math.abs(ry-(reduced.matches?-.18:ty*1.5-.23))>.001;
    const settled=!moving&&!dirty&&now>=motionUntil&&!pass?.active;
    if(cacheValid&&settled){
      ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(opticCache,0,0);
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }else{
      cacheValid=false;
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
      updateText(now,{cx,cy,R,mix:optical});
    const baseScatter=smooth(clamp(phase-3,0,1));
    const scatter=clamp(baseScatter*(1-optical)+burst*burstMode,0,1);
    if(scatter<.98){
      const points=samples.map(([c,s,a,b])=>{
        const sx=c*a,sy=s,sz=c*b;
        // Convex hull of two spherical caps with a straight tangent cylinder:
        // distinct 2.5:1 capsule, not an ordinary stretched ellipse.
        const ox=shape[0]*power(c,shape[3])*power(a,shape[3]),oy=shape[1]*power(s,shape[3]),oz=shape[2]*power(c,shape[3])*power(b,shape[3]);
        return proj(ox*(1-optical)+(sx*.53+Math.sign(sx)*.72)*pill+sx*round,oy*(1-optical)+sy*.53*pill+sy*round,oz*(1-optical)+sz*.53*pill+sz*(orbit*.62+burstMode));
      });
      const path=outline(hull(points));
      ctx.save();ctx.globalAlpha=(1-scatter)*quiet;ctx.clip(path);
      const blackness=Math.max(0,1-Math.abs(phase-2))*(1-optical);
      ctx.fillStyle=gradient(cx-R,cy-R,cx+R,cy+R,[[0,`rgba(228,240,238,${mix(.68,.28,optical)})`],[.4,`rgba(250,251,246,${mix(.24,.10,optical)})`],[1,`rgba(132,153,151,${mix(.39,.21,optical)})`]]);ctx.fillRect(cx-R*2,cy-R*2,R*4,R*4);
      // Vary magnification and offset by horizontal bands. The projected surface
      // remains a smooth, transparent shape, with the optical distortion inside.
      const bandHeight=w<650?6:5;
      const srcLeft=clamp(cx-R*1.6,0,w),srcWidth=Math.max(1,Math.min(w-srcLeft,R*3.2));
      for(let y=Math.max(0,cy-R*1.35);y<Math.min(h,cy+R*1.35);y+=bandHeight){
        const k=clamp((y-cy)/R,-1.25,1.25),m=.86+Math.cos(k*Math.PI*.65)*.38;
        const sy=clamp(cy+(y-cy)/m+rx*R*.14,0,Math.max(0,h-bandHeight));
        const flip= Math.abs(k)>.66&&phase<2.8&&optical<.5;
        ctx.save();
        if(flip){ctx.translate(cx*2,0);ctx.scale(-1,1);}
        ctx.globalAlpha=(1-scatter)*quiet*mix(.77,.92,optical);
        ctx.drawImage(src,srcLeft,sy,srcWidth,Math.min(bandHeight+1,h-sy),cx+(srcLeft-cx)*m+ry*R*.12,y,srcWidth*m,bandHeight+.6);
        ctx.restore();
      }
      if(blackness>.02){
        ctx.globalAlpha=(1-scatter)*quiet*blackness;
        ctx.fillStyle=gradient(cx,cy-R*.18,cx,cy+R*.18,[[0,'rgba(26,31,32,0)'],[.23,'rgba(26,31,32,.62)'],[.75,'rgba(26,31,32,.56)'],[1,'rgba(26,31,32,0)']]);
        ctx.fillRect(cx-R*2,cy-R*.18,R*4,R*.36);
      }
      ctx.globalAlpha=(1-scatter)*quiet;
      const g=ctx.createRadialGradient(cx-R*.26,cy-R*.36,R*.03,cx,cy,R*1.17);
      g.addColorStop(0,'rgba(255,255,255,.26)');g.addColorStop(.44,'rgba(255,255,255,.03)');g.addColorStop(.72,'rgba(120,149,146,.09)');g.addColorStop(.93,'rgba(13,31,31,.48)');g.addColorStop(1,'rgba(247,255,252,.88)');
      ctx.fillStyle=g;ctx.fillRect(cx-R*2,cy-R*2,R*4,R*4);
      // Face highlights pivot with the object. Spectral edges are deliberately
      // narrow, so they read as glass dispersion instead of neon outlines.
      const band=gradient(cx-R,cy-R*.9,cx+R,cy+R,[[0,'rgba(250,255,254,0)'],[.17,'rgba(255,255,255,.95)'],[.205,'rgba(228,243,246,.05)'],[.6,'rgba(255,255,255,0)'],[.69,'rgba(255,255,255,.72)'],[.72,'rgba(255,255,255,0)'],[1,'rgba(255,255,255,0)']]);
      ctx.fillStyle=band;ctx.fillRect(cx-R*2,cy-R*2,R*4,R*4);
      if((phase<.95&&optical<.99)||orbit>.01){
        ctx.globalAlpha=Math.max((1-phase)*.9*(1-optical),orbit*.82)*(1-scatter);
        const inner=outline(Array.from({length:64},(_,n)=>proj(.63*Math.cos(n*tau/64),.63*Math.sin(n*tau/64),.45)));
        ctx.lineWidth=R*mix(.145,.105,orbit);ctx.strokeStyle=gradient(cx-R,cy-R,cx+R,cy+R,[[0,'#faffff'],[.26,'#243139'],[.36,'#d4fbfb'],[.65,'#fbffff'],[.82,'#0c151d'],[1,'#ffefdc']]);ctx.stroke(inner);
        ctx.lineWidth=Math.max(1,R*.014);ctx.strokeStyle='rgba(240,255,255,.96)';ctx.stroke(inner);
        if(orbit>.01){
          ctx.globalAlpha=orbit*.8;
          const edgeRing=outline(Array.from({length:64},(_,n)=>proj(.88*Math.cos(n*tau/64),.88*Math.sin(n*tau/64),.22)));
          ctx.lineWidth=Math.max(1,R*.025);
          const a=proj(-.85*Math.cos(roll),-.85*Math.sin(roll),.35),b=proj(.85*Math.cos(roll),.85*Math.sin(roll),.35);
          ctx.strokeStyle=gradient(a[0],a[1],b[0],b[1],[[0,'rgba(250,255,255,0)'],[.3,'rgba(251,255,254,.96)'],[.5,'rgba(165,201,211,.65)'],[.78,'rgba(224,170,129,.8)'],[1,'rgba(255,255,255,0)']]);
          ctx.stroke(edgeRing);
        }
      }
      if(pill>.01){
        ctx.globalAlpha=.75*pill;
        const p0=proj(-.67,-.36,.34),p1=proj(.67,-.36,.34);
        ctx.lineWidth=Math.max(1,R*.022);ctx.lineCap='round';
        ctx.strokeStyle=gradient(p0[0],p0[1],p1[0],p1[1],[[0,'rgba(255,255,255,0)'],[.2,'rgba(255,255,255,.96)'],[.76,'rgba(255,255,255,.8)'],[1,'rgba(255,255,255,0)']]);
        ctx.beginPath();ctx.moveTo(...p0);ctx.lineTo(...p1);ctx.stroke();
      }
      ctx.restore();ctx.save();ctx.globalAlpha=(1-scatter)*quiet;
      ctx.lineWidth=1.35;ctx.strokeStyle=gradient(cx-R,cy-R,cx+R,cy+R,[[0,'#ffffff'],[.26,'#95a9af'],[.48,'#2a3c48'],[.6,'#dcf5f4'],[.84,'#bc9c7e'],[1,'#ffffff']]);ctx.stroke(path);
      ctx.restore();
    }
    if(scatter>.01){
      ctx.save();ctx.globalAlpha=scatter*.62;
      const count=w<650?17:27;
      for(let j=0;j<count;j++){
        const a=j*2.39996,r=Math.sqrt((j+.5)/count),spin=ry+j*.47;
        const spreadX=mix(.72+scatter*1.12,.16+burst*2.2,burstMode);
        const spreadY=mix(.7+scatter*.55,.15+burst*1.75,burstMode);
        const x=cx+Math.cos(a)*R*r*spreadX,y=cy+Math.sin(a)*R*r*spreadY;
        const s=(.055+.082*((j*7)%13)/13)*R;
        ctx.save();ctx.translate(x,y);ctx.rotate(spin+scatter*j*.2+burstMode*burst*(j%2===0?1:-1)*Math.PI*1.4);
        const p=new Path2D();p.moveTo(-s*.8,-s*.48);p.lineTo(s*.5,-s*.72);p.lineTo(s,s*.18);p.lineTo(s*.1,s*.8);p.closePath();
        ctx.fillStyle=gradient(-s,-s,s,s,[[0,'#fdfefd'],[.32,'#dae0df'],[.43,'#5e6e75'],[.64,'#fefefb'],[1,'#b6c9c7']]);ctx.fill(p);
        ctx.strokeStyle='rgba(119,136,139,.75)';ctx.lineWidth=.7;ctx.stroke(p);ctx.restore();
      }ctx.restore();
    }
      if(settled&&oc){oc.setTransform(1,0,0,1,0,0);oc.clearRect(0,0,opticCache.width,opticCache.height);oc.drawImage(canvas,0,0);cacheValid=true;}
    }
    if(!reduced.matches){
      for(let j=particles.length-1;j>=0;j--){const p=particles[j];p.life-=dt/p.duration;if(p.life<=0){particles.splice(j,1);continue;}
        const r=p.R*.92+(1-p.life)*p.v;
        const x=p.cx+Math.cos(p.a)*r,y=p.cy+Math.sin(p.a)*r;
        ctx.globalAlpha=Math.sqrt(p.life)*.95;ctx.strokeStyle=j%7===0?'#6b859f':'#98704c';ctx.lineWidth=1.15;ctx.lineCap='round';
        const endX=x+Math.cos(p.a)*p.r*2.3,endY=y+Math.sin(p.a)*p.r*2.3;
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(endX,endY);ctx.stroke();
        ctx.globalAlpha=p.life*.9;ctx.fillStyle='#fff4d9';ctx.beginPath();ctx.arc(endX,endY,.95,0,tau);ctx.fill();
      }ctx.globalAlpha=1;
    }
    if(now-lastDiagnostic>120){
      lastDiagnostic=now;const total=String(emitted),active=String(particles.length);
      if(stage.dataset.sparkAmbientTotal!==total)stage.dataset.sparkAmbientTotal=total;
      if(stage.dataset.sparkActive!==active)stage.dataset.sparkActive=active;
    }
    if(!reduced.matches||dirty)frame=requestAnimationFrame(paint);else last=0;
  }
  document.addEventListener('visibilitychange',()=>{dirty=true;wake(300);});
  reduced.addEventListener('change',()=>{particles.length=0;nextAmbient=0;pendingPointer=0;stage.dataset.sparkActive='0';dirty=true;wake();});
  wake(350);
}
