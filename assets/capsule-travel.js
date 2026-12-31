/* Shared, finite scan / orbit / burst choreography for both renderers.
 * Coordinates are normalized screen space; angle is clockwise radians.
 * The document retains its normal scroll and navigation behavior. */
(()=>{
  'use strict';
  if('DAVID_CAPSULE_MOTION' in window) return;
  const sections=[...document.querySelectorAll('.view[data-index]')];
  const photos=new Map(sections.map(section=>[
    Number(section.dataset.index),
    [...section.querySelectorAll('button .portrait-source')].map((node,key)=>({
      key, node:node.matches('img')?node:node.querySelector('img') || node
    }))
  ]));
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
  const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
  const dialog=document.querySelector('#photo-dialog');
  const topbar=document.querySelector('.site-header'),bottomBar=document.querySelector('.site-footer');
  let snapshot=Object.freeze({active:false,mode:'idle',burst:0,mix:0,x:.5,y:.5,angle:0,chapter:0,progress:0,hitCount:0});
  Object.defineProperty(window,'DAVID_CAPSULE_MOTION',{enumerable:true,get:()=>snapshot});
  let chapter=0,session=null,frame=0,checkFrame=0,timer=0,dirty=true,disposed=false;
  let chapterAt=performance.now(),lastScroll=chapterAt-1000,hits=new Set(),completedMode='idle';
  const modeForChapter=['idle','scan','orbit','scan','burst'];

  /* Deterministic trajectory: x progresses edge to edge, each supplied center
   * is interpolated at its exact horizontal coordinate. Smooth Hermite
   * intervals keep the vertical path and its slope continuous through stops. */
  function sample(points,progress,direction=1){
    const p=clamp(progress),s=.18*p+.82*smooth(p);
    const dir=direction<0?-1:1;
    const knots=points.map(({x,y})=>({x:clamp(x,.001,.999),y:clamp(y,.001,.999)}))
      .sort((a,b)=>a.x-b.x);
    if(!knots.length)knots.push({x:.5,y:.5});
    // Immutable endpoint extension; the gentle bend is away from the portrait
    // center and returns smoothly as it crosses the actual photo.
    const first=knots[0],last=knots[knots.length-1];
    knots.unshift({x:0,y:clamp(first.y-.035,.03,.97)});
    knots.push({x:1,y:clamp(last.y+.035,.03,.97)});
    const x=dir>0?s:1-s;
    let j=0;while(j<knots.length-2 && x>knots[j+1].x)j++;
    const a=knots[j],b=knots[j+1],dx=Math.max(.001,b.x-a.x);
    const t=clamp((x-a.x)/dx),y=a.y+(b.y-a.y)*smooth(t);
    const slope=(b.y-a.y)*6*t*(1-t)/dx;
    const angle=clamp(Math.atan(slope)*.84,-.38,.38);
    const mix=smooth(Math.min(p/.15,(1-p)/.15));
    return {x:clamp(x),y:clamp(y),angle,mix,progress:p};
  }
  // Each chapter's gesture has an independent, testable spatial path.
  function sampleMode(mode,geometry,progress,direction=1){
    const p=clamp(progress),mix=smooth(Math.min(p/.15,(1-p)/.15));
    if(mode==='scan'){
      return {...sample(Array.isArray(geometry)?geometry:geometry.points,p,direction),mode,burst:0};
    }
    if(mode==='orbit'){
      const dir=direction<0?-1:1;
      const phase=-Math.PI/2+dir*Math.PI*2*(.28*p+.72*smooth(p));
      const x=geometry.x+geometry.rx*Math.cos(phase);
      const y=geometry.y+geometry.ry*Math.sin(phase);
      // Use the tangent in actual screen aspect, unwrapped to keep angle
      // continuous as the object completes its circuit.
      const raw=Math.atan2(dir*geometry.ry*Math.cos(phase),-dir*geometry.rx*Math.sin(phase)*(geometry.aspect||1));
      const expected=phase+dir*Math.PI/2;
      const angle=raw+Math.round((expected-raw)/(Math.PI*2))*Math.PI*2;
      return {x:clamp(x),y:clamp(y),angle,mix,progress:p,mode,burst:0};
    }
    if(mode==='burst'){
      const gather=smooth(p/.4);
      return {x:clamp(geometry.x),y:clamp(geometry.y+.037*(1-gather)),angle:0,
        mix,progress:p,mode,burst:smooth((p-.4)/.42)};
    }
    return {x:.5,y:.5,angle:0,mix:0,progress:p,mode:'idle',burst:0};
  }
  Object.defineProperty(window,'DavidCapsulePath',{value:Object.freeze({sample,sampleMode}),enumerable:false});

  const opticalStage=document.querySelector('.hero-stage');
  function publish(next){
    const changed=Object.keys(next).some(key=>next[key]!==snapshot[key]);
    if(!changed)return;
    snapshot=Object.freeze(next);
    if(opticalStage){
      opticalStage.dataset.capsuleActive=String(next.active);
      opticalStage.dataset.capsuleChapter=String(next.chapter);
      opticalStage.dataset.capsuleHits=String(next.hitCount);
      opticalStage.dataset.capsuleProgress=next.progress.toFixed(3);
      opticalStage.dataset.capsuleX=next.x.toFixed(3);opticalStage.dataset.capsuleY=next.y.toFixed(3);
      opticalStage.dataset.capsuleMode=next.mode==='idle'?completedMode:next.mode;
      opticalStage.dataset.capsuleBurst=next.burst.toFixed(3);
    }
    document.dispatchEvent(new CustomEvent('david:capsuleprogress',{detail:snapshot,bubbles:true}));
  }
  function idle(progress=0){
    publish({active:false,mode:'idle',burst:completedMode==='burst'?1:0,mix:0,x:snapshot.x,y:snapshot.y,angle:0,chapter,progress,hitCount:hits.size});
  }
  function stop(){
    if(frame)cancelAnimationFrame(frame);frame=0;
    if(session){session=null;idle();}
  }
  function updateChapter(){
    const next=clamp(Math.round(window.DAVID_MOTION?.index??0),0,4);
    if(next===chapter)return;
    stop();
    chapter=next;chapterAt=performance.now();
    hits=new Set();completedMode='idle';dirty=true;
    const section=sections.find(el=>+el.dataset.index===chapter);
    if(section)delete section.dataset.capsuleMode;
    idle();
  }

  function getViewport(){
    const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight);
    const top=clamp(topbar?.getBoundingClientRect().bottom??0,0,h);
    const bottom=clamp(bottomBar?.getBoundingClientRect().top??h,top,h);
    return {w,h,top,bottom};
  }
  function offset(position,extra){
    if(position?.endsWith('%'))return parseFloat(position)*extra/100;
    if(position==='left'||position==='top')return 0;
    if(position==='right'||position==='bottom')return extra;
    if(position?.endsWith('px'))return parseFloat(position);
    return extra*.5;
  }
  function readPhoto(entry,v){
    const node=entry.node,r=node.getBoundingClientRect();
    if(r.width<=1||r.height<=1)return null;
    let x=r.left,y=r.top,w=r.width,h=r.height;
    // The source elements use object-fit:contain. Center the path on the
    // rendered image pixels, not on letterbox padding around the portrait.
    if(node instanceof HTMLImageElement){
      if(!node.complete||!node.naturalWidth)return null;
      const nw=node.naturalWidth || Number(node.getAttribute('width')),nh=node.naturalHeight || Number(node.getAttribute('height'));
      const cs=getComputedStyle(node);
      if(nw>0&&nh>0&&(cs.objectFit==='contain'||cs.objectFit==='scale-down')){
        const scale=Math.min(w/nw,h/nh,cs.objectFit==='scale-down'?1:Infinity);
        const dw=nw*scale,dh=nh*scale;
        const [px,py]=cs.objectPosition.split(' ');
        x+=offset(px,w-dw);y+=offset(py,h-dh);w=dw;h=dh;
      }
    }
    const cx=x+w*.5,cy=y+h*.5;
    const visibleWidth=Math.max(0,Math.min(x+w,v.w)-Math.max(x,0));
    const visibleHeight=Math.max(0,Math.min(y+h,v.bottom)-Math.max(y,v.top));
    const ratio=visibleWidth*visibleHeight/Math.max(1,w*h);
    const centerInside=cx>=0&&cx<=v.w&&cy>=v.top+8&&cy<=v.bottom-8;
    return {key:entry.key,x:clamp(cx/v.w),y:clamp(cy/v.h),left:x/v.w,top:y/v.h,width:w/v.w,height:h/v.h,ratio,centerInside};
  }
  function measure(){
    const viewport=getViewport();
    const points=(photos.get(chapter)||[]).map(entry=>readPhoto(entry,viewport)).filter(Boolean);
    return {points,viewport};
  }
  const visibleEnough=p=>p.centerInside&&p.ratio>=.45;
  const stillVisible=p=>p.centerInside&&p.ratio>=.24;
  function allowed(){return !disposed&&!document.hidden&&!reduce.matches&&!dialog?.open&&chapter>0;}

  function clearTimer(){if(timer)clearTimeout(timer);timer=0;}
  function scheduleCheck(wait=0){
    if(disposed||document.hidden||reduce.matches)return;
    if(wait>0){
      clearTimer();
      timer=setTimeout(()=>{timer=0;scheduleCheck();},wait);
      return;
    }
    if(session||completedMode!=='idle')return;
    if(!checkFrame)checkFrame=requestAnimationFrame(check);
  }
  function bestPortrait(points){
    return points.slice().sort((a,b)=>b.ratio-a.ratio||Math.abs(a.y-.5)-Math.abs(b.y-.5))[0];
  }
  function makeGeometry(mode,points,viewport){
    if(!points.length)return null;
    if(mode==='scan')return points;
    if(mode==='orbit'){
      const p=points[0];
      const minY=viewport.top/viewport.h+.025,maxY=viewport.bottom/viewport.h-.025;
      const rx=Math.min(p.width*.5+.026,p.x-.05,.95-p.x);
      const ry=Math.min(p.height*.5+.032,p.y-minY,maxY-p.y);
      // A partial portrait shouldn't cause a loop compressed into a line.
      if(rx<Math.max(.07,p.width*.35)||ry<Math.max(.07,p.height*.36))return null;
      return {x:p.x,y:p.y,rx,ry,aspect:viewport.w/viewport.h};
    }
    if(mode==='burst'){
      // The gallery's visual center is deliberately high, above the visible
      // cutout rather than through the eyes. On mobile, one visible portrait
      // suffices; there is still just one burst for the entire chapter.
      const top=viewport.top/viewport.h,bottom=viewport.bottom/viewport.h;
      const head=Math.min(...points.map(p=>p.top));
      return {x:.5,y:clamp(head-.045,top+.045,Math.min(bottom-.12,.41))};
    }
    return null;
  }
  function choose(layout,mode){
    if(completedMode!=='idle')return null;
    const shown=layout.points.filter(p=>visibleEnough(p)&&(mode!=='orbit'||p.ratio>=.66));
    if(!shown.length)return null;
    const targets=mode==='burst'?shown:[bestPortrait(shown)];
    const geometry=makeGeometry(mode,targets,layout.viewport);
    return geometry?{targets,geometry}:null;
  }
  function check(now){
    checkFrame=0;
    updateChapter();
    if(!allowed()||session||completedMode!=='idle')return;
    const settled=Math.max(lastScroll+125,chapterAt+170)-now;
    const motion=window.DAVID_MOTION;
    if(settled>0 || Math.abs(motion?.velocity??0)>220){
      scheduleCheck(Math.max(40,settled));return;
    }
    const mode=modeForChapter[chapter];
    const layout=measure(),chosen=choose(layout,mode);
    if(!chosen)return;
    const {targets,geometry}=chosen;
    const direction=chapter===3?-1:1;
    session={chapter,mode,keys:targets.map(p=>p.key),points:targets,geometry,direction,
      duration:mode==='orbit'?2250:mode==='burst'?2000:1800,
      started:now,lastX:direction>0?0:1,viewport:layout.viewport};
    dirty=false;
    publish({active:true,...sampleMode(mode,geometry,0,direction),chapter,hitCount:hits.size});
    frame=requestAnimationFrame(animate);
  }
  function animate(now){
    frame=0;
    updateChapter();
    const run=session;
    if(!run||!allowed()||run.chapter!==chapter){stop();return;}
    if(dirty){
      dirty=false;
      const layout=measure();
      if(Math.abs(layout.viewport.w-run.viewport.w)>8||
        Math.abs(layout.viewport.h-run.viewport.h)>40){
        stop();scheduleCheck(150);return;
      }
      // Burst needs just one suitably visible portrait; other gestures are
      // always tied to exactly the portrait they began with.
      const targets=run.keys.map(key=>layout.points.find(p=>p.key===key)).filter(p=>p&&stillVisible(p));
      const geometry=makeGeometry(run.mode,targets,layout.viewport);
      if(!geometry){stop();scheduleCheck(150);return;}
      run.points=targets;run.geometry=geometry;
    }
    const p=clamp((now-run.started)/run.duration);
    const next=sampleMode(run.mode,run.geometry,p,run.direction);
    if(run.mode==='scan'){
      for(const point of run.points){
        const crossed=run.direction>0?run.lastX<=point.x&&next.x>=point.x:
          run.lastX>=point.x&&next.x<=point.x;
        if(crossed)hits.add(point.key);
      }
      run.lastX=next.x;
    }
    if(p>=1 && run.mode==='orbit')for(const point of run.points)hits.add(point.key);
    publish({active:true,...next,chapter,hitCount:hits.size});
    if(p<1){frame=requestAnimationFrame(animate);return;}
    completedMode=run.mode;
    const section=sections.find(el=>+el.dataset.index===chapter);
    if(section)section.dataset.capsuleMode=completedMode;
    session=null;
    idle(1);
  }
  function onGeometry(){
    dirty=true;
    scheduleCheck();
  }
  function onScroll(){
    lastScroll=performance.now();dirty=true;
    clearTimer();
    scheduleCheck();
  }
  function onRoute(){
    updateChapter();
    // Native scroll / resize already invalidates geometry. Velocity-only
    // decay events may keep waking the evaluation but need no layout reads
    // while an active traversal is using unchanged portrait coordinates.
    scheduleCheck();
  }
  function onPreference(){
    if(reduce.matches){clearTimer();stop();if(checkFrame){cancelAnimationFrame(checkFrame);checkFrame=0;}idle(completedMode==='idle'?0:1);}
    else {chapterAt=performance.now();onGeometry();}
  }
  function onVisibility(){
    if(document.hidden||dialog?.open){clearTimer();stop();if(checkFrame){cancelAnimationFrame(checkFrame);checkFrame=0;}}
    else onGeometry();
  }
  const observer=window.IntersectionObserver?new IntersectionObserver(onGeometry,{threshold:[0,.08,.24,.45,.7,1]}):null;
  const resize=window.ResizeObserver?new ResizeObserver(onGeometry):null;
  for(const entries of photos.values())for(const entry of entries){
    observer?.observe(entry.node);resize?.observe(entry.node);
    entry.node.addEventListener('load',onGeometry,{passive:true});
  }
  const modalObserver=dialog?new MutationObserver(onVisibility):null;
  modalObserver?.observe(dialog,{attributes:true,attributeFilter:['open']});
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onGeometry,{passive:true});
  window.visualViewport?.addEventListener('resize',onGeometry,{passive:true});
  document.addEventListener('david:viewchange',onRoute);
  document.addEventListener('david:scrollprogress',onRoute);
  document.addEventListener('visibilitychange',onVisibility);
  reduce.addEventListener?.('change',onPreference);
  window.addEventListener('load',onGeometry,{once:true});
  document.fonts?.ready.then(onGeometry);
  window.addEventListener('pagehide',event=>{
    clearTimer();stop();
    if(checkFrame){cancelAnimationFrame(checkFrame);checkFrame=0;}
    if(!event.persisted){disposed=true;observer?.disconnect();resize?.disconnect();modalObserver?.disconnect();}
  });
  window.addEventListener('pageshow',onGeometry);
  updateChapter();
  scheduleCheck();
})();
