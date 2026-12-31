/* One moving optical capsule. The actual navigation remains normal HTML. */
(() => {
  'use strict';
  const nav=document.querySelector('.site-nav');
  const lens=document.getElementById('liquid-nav-lens');
  const canvas=document.getElementById('liquid-nav-canvas');
  if(!nav || !lens || !nav.contains(lens)) return;
  const links=[...nav.querySelectorAll('[data-route]')];
  if(!links.length) return;

  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const gsap=window.gsap;
  let engine=null, attempted=false, frame=0, tween=null, target=null, snap=false;
  let visible=false, disposed=false;

  lens.setAttribute('aria-hidden','true');
  lens.style.left='0px';
  lens.style.top='0px';
  lens.style.transformOrigin='50% 50%';
  lens.style.pointerEvents='none';
  if(canvas){canvas.setAttribute('aria-hidden','true'); canvas.style.pointerEvents='none'; }

  function ensureEngine(){
    if(engine || attempted || !canvas || !window.DavidLiquidGlass?.init) return;
    attempted=true;
    try {
      engine=window.DavidLiquidGlass.init(canvas,lens) || null;
    } catch (_) { engine=null; }
  }
  function repaint(){
    if(!visible || disposed || document.hidden) return;
    // The renderer collapses both calls into one scheduled frame, and
    // wakes only during motion or when the page behind the glass changes.
    try { engine?.resize?.();engine?.render?.(); } catch (_) {}
  }
  function hide(){
    tween?.kill();tween=null;
    visible=false;target=null;
    lens.hidden=true;
    nav.classList.remove('lens-ready');
    // Keep the active link's own CSS pill as a fallback.
  }
  function same(a,b){
    return a && b && ['x','y','width','height'].every(key=>Math.abs(a[key]-b[key])<.45);
  }
  function readTarget(){
    const current=links.find(a=>a.getAttribute('aria-current')==='page');
    if(!current) return null;
    const bounds=nav.getBoundingClientRect();
    const link=current.getBoundingClientRect();
    if(bounds.width<2 || bounds.height<2 || !link.width || !link.height ||
       link.right<=bounds.left+1 || link.left>=bounds.right-1 ||
       link.bottom<=bounds.top+1 || link.top>=bounds.bottom-1) return null;
    const offsetX=bounds.left+nav.clientLeft-nav.scrollLeft;
    const offsetY=bounds.top+nav.clientTop-nav.scrollTop;
    const padding=bounds.width<480?6:9;
    // Avoid using scrollWidth: the animated absolute capsule itself can
    // temporarily extend overflow when travelling between labels.
    const last=links[links.length-1].getBoundingClientRect();
    const contentRight=Math.max(nav.clientWidth,last.right-offsetX+padding);
    const left=Math.max(0,link.left-offsetX-padding);
    const right=Math.min(contentRight,link.right-offsetX+padding);
    const height=Math.max(1,Math.min(40,link.height-6,bounds.height-4));
    return {x:left,y:link.top-offsetY+(link.height-height)/2,
      width:Math.max(1,right-left),height};
  }
  function position(immediate=false){
    if(disposed || document.hidden) return;
    const next=readTarget();
    if(!next){hide();return;}
    const first=!visible;
    if(first){
      lens.hidden=false;
      visible=true;
    }
    const force=first || immediate || reduce.matches;
    if(!force && same(target,next)){ensureEngine();repaint();return;}
    target=next;
    tween?.kill(); tween=null;
    if(gsap){
      if(force) gsap.set(lens,{xPercent:0,yPercent:0,x:next.x,y:next.y,width:next.width,height:next.height});
      else tween=gsap.to(lens,{
        x:next.x,y:next.y,width:next.width,height:next.height,
        duration:.46,ease:'expo.out',overwrite:'auto',
        onUpdate:repaint,
        onComplete:()=>{tween=null;repaint();}
      });
    } else {
      lens.style.transform='translate3d('+next.x+'px,'+next.y+'px,0)';
      lens.style.width=next.width+'px';
      lens.style.height=next.height+'px';
    }
    // Switch off the independent fallback pill only after the reusable
    // capsule has a valid location. Its CSS glass remains usable without GL.
    nav.classList.add('lens-ready');
    ensureEngine();
    repaint();
  }
  function queue(immediate=false){
    if(disposed) return;
    snap=snap || immediate;
    if(frame) return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      const currentSnap=snap;snap=false;
      position(currentSnap);
    });
  }
  const routeChanged=()=>queue();
  document.addEventListener('david:viewchange',routeChanged);
  nav.addEventListener('scroll',routeChanged,{passive:true});
  window.addEventListener('resize',routeChanged,{passive:true});
  window.visualViewport?.addEventListener('resize',routeChanged,{passive:true});
  window.addEventListener('load',()=>queue(true),{once:true});
  document.fonts?.ready.then(()=>queue(true));
  reduce.addEventListener?.('change',()=>queue(true));

  // Observe the authoritative aria-current state too, so the lens still
  // follows when the nav is changed prior to the custom event.
  const mutations=new MutationObserver(routeChanged);
  mutations.observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-current']});
  const observer=window.ResizeObserver?new ResizeObserver(routeChanged):null;
  observer?.observe(nav);
  links.forEach(link=>observer?.observe(link));

  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){
      tween?.kill();tween=null;target=null;
      if(frame){cancelAnimationFrame(frame);frame=0;}
    } else queue(true);
  });
  window.addEventListener('pageshow',()=>queue(true));
  window.addEventListener('pagehide',event=>{
    if(event.persisted) return;
    disposed=true;
    if(frame)cancelAnimationFrame(frame);
    tween?.kill();observer?.disconnect();mutations.disconnect();
    try{engine?.destroy?.();}catch(_){}
    engine=null;
  });

  // Initial placement is immediate rather than sliding from the origin.
  position(true);
})();
