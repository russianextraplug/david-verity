(() => {
  'use strict';
  const views = [...document.querySelectorAll('.view[data-index]')].sort((a,b) => +a.dataset.index - +b.dataset.index);
  if (!views.length) return;
  // Keep the document a normal readable, continuously scrolling exhibition.
  views.forEach(view => { view.hidden = false; });
  const n = views.length;
  const g = window.gsap, st = window.ScrollTrigger;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const links = [...document.querySelectorAll('[data-route]')];
  const counters = [...document.querySelectorAll('[data-counter]')];
  const fills = [...document.querySelectorAll('[data-progress]')];
  const previousButtons=[...document.querySelectorAll('[data-prev]')];
  const nextButtons=[...document.querySelectorAll('[data-next]')];
  const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
  const route = id => views.findIndex(view => view.id === id.replace(/^#/, ''));
  const number = v => String(v).padStart(2,'0');
  const header = document.querySelector('.site-header');
  let active = -1, anchors = [], maxScroll = 0, pending = null, timeout = 0;
  let bootIndex = route(location.hash);
  if (bootIndex < 0) bootIndex = null;
  let measureFrame = 0, lastFill = -1;
  const titleMotion = new Map();
  let last = null, lastY = scrollY, lastTime = performance.now(), velocity = 0, raf = 0, ctx = null;

  function measure() {
    const previous=anchors;
    const y = scrollY;
    const scrolling = document.scrollingElement || document.documentElement;
    maxScroll = Math.max(0, scrolling.scrollHeight - innerHeight);
    // Sections reserve fixed header/footer space themselves. Align their
    // outer top with the viewport rather than applying the header twice.
    anchors = views.map((view,i) => i === 0 ? 0 : clamp(view.getBoundingClientRect().top + y, 0,maxScroll));
    // Initial hash navigation must survive font swaps, portrait hydration and
    // the browser's own initial fragment jump. Cancel the boot anchor as soon
    // as the visitor interacts; never recenter manual scrolling afterwards.
    if(bootIndex !== null && Math.abs(y-anchors[bootIndex])>1) {
      window.scrollTo({top:anchors[bootIndex],left:0,behavior:'instant'});
    } else if(pending && previous.length && Math.abs(previous[pending.index]-anchors[pending.index])>1) {
      window.scrollTo({top:anchors[pending.index],left:0,behavior:pending.instant?'instant':'smooth'});
    }
    queue();
  }
  function requestMeasure(){
    if(!measureFrame) measureFrame=requestAnimationFrame(()=>{measureFrame=0;measure();});
  }
  function hashIndex() { return route(location.hash); }
  function emit(type,detail) {
    document.dispatchEvent(new CustomEvent(type,{detail,bubbles:true}));
  }
  function focusTitle(index){
    const title=views[index]?.querySelector('h1,h2');
    if(title){title.setAttribute('tabindex','-1');title.focus({preventScroll:true});}
  }
  function updateActive(i) {
    if (active === i) return;
    active = i;
    const view = views[i];
    views.forEach((el,k) => el.classList.toggle('is-active', k === i));
    for (const el of [document.documentElement,document.body]) {
      el.dataset.theme = view.dataset.theme || 'dark';
      el.dataset.view = view.id;
    }
    for (const link of links) {
      if (route(link.dataset.route) === i) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    counters.forEach(el => { el.textContent = number(i + 1) + ' / ' + number(n); });
    let lostFocus=false;
    for(const [buttons,disabled] of [[previousButtons,i===0],[nextButtons,i===n-1]]){
      for(const button of buttons){
        if(disabled && document.activeElement===button) lostFocus=true;
        button.disabled=disabled;
      }
    }
    if(lostFocus && !pending) focusTitle(i);
    emit('david:viewchange',{id:view.id,index:i});
  }
  function finishPending(focus = true) {
    if (!pending) return;
    const jump = pending;
    pending = null;
    clearTimeout(timeout);
    if(focus) {
      // A native jump may arrive while the scrub tween is catching up.
      // Settle just this heading, so navigation never lands on blank text.
      st?.update?.();
      titleMotion.get(jump.index)?.scrollTrigger?.getTween()?.progress(1);
    }
    if(focus && jump.focus) focusTitle(jump.index);
  }
  function syncHash(i) {
    if (pending || bootIndex !== null || location.hash === '#main' || (!location.hash && i === 0) || hashIndex() === i) return;
    // Updating only the current history entry makes scrolling back reversible
    // without creating a history entry for every chapter crossed.
    try { history.replaceState(history.state,'','#' + views[i].id); } catch (_) {}
  }
  function tick(now) {
    raf = 0;
    if (!anchors.length) return;
    const y = clamp(scrollY,0,maxScroll);
    const dt = Math.max(8,Math.min(100,now-lastTime));
    const v = clamp((y-lastY)*1000/dt,-9000,9000);
    if(reduce.matches) velocity=0;
    else velocity += (v-velocity)*(1-Math.exp(-dt/96));
    if (Math.abs(velocity)<.75) velocity=0;
    lastY=y; lastTime=now;

    let segment=0;
    while(segment<n-1 && y>=anchors[segment+1]-.5) segment++;
    const length=Math.max(1,(anchors[segment+1] ?? maxScroll)-anchors[segment]);
    const local=clamp((y-anchors[segment])/length,0,1);
    const p=clamp(segment+local,0,n-1);
    const i=clamp(Math.round(p),0,n-1);
    const detail={indexFloat:p,index:i,local,velocity:reduce.matches?0:velocity};
    window.DAVID_MOTION=detail;
    updateActive(i);
    const ratio=maxScroll>0?clamp(y/maxScroll,0,1):1;
    // Velocity decay updates the WebGL scene even when scrolling stops; don't
    // rewrite DOM style during that decay if the indicator hasn't moved.
    if(ratio!==lastFill){
      lastFill=ratio;
      for(const bar of fills) {
        if(bar.tagName==='PROGRESS'){bar.max=1;bar.value=ratio;}
        else {bar.style.transformOrigin='left center';bar.style.transform='scaleX('+ratio+')';}
      }
    }
    if(!last || Math.abs(last.indexFloat-p)>.00001 || last.index!==i || Math.abs(last.local-local)>.00001 || Math.abs(last.velocity-detail.velocity)>.1) {
      last=detail;
      emit('david:scrollprogress',detail);
    }
    if(pending && Math.abs(y-anchors[pending.index])<2) finishPending();
    syncHash(i);
    if(velocity) queue();
  }
  function queue() { if(!raf) raf=requestAnimationFrame(tick); }

  function go(i,{push=true,focus=true,instant=reduce.matches}={}) {
    if(i<0 || i>=n) return;
    bootIndex=null;
    if(!push && pending?.index===i) return;
    finishPending(false);
    measure();
    if(push && location.hash!=='#'+views[i].id) {
      try { history.pushState(null,'','#'+views[i].id); } catch (_) {}
    }
    pending={index:i,focus,instant};
    timeout=setTimeout(()=>{finishPending(false);queue();},2200);
    window.scrollTo({top:anchors[i] || 0,left:0,behavior:instant?'instant':'smooth'});
    queue();
  }
  const step=sign=>go(clamp((pending?.index ?? Math.max(0,active))+sign,0,n-1));
  document.addEventListener('click',event=>{
    if(event.defaultPrevented || event.button!==0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const button=event.target.closest?.('[data-route],[data-prev],[data-next]');
    if(!button || button.matches('[disabled]') || button.target==='_blank') return;
    event.preventDefault();
    if(button.hasAttribute('data-prev')) step(-1);
    else if(button.hasAttribute('data-next')) step(1);
    else go(route(button.dataset.route));
  });
  document.addEventListener('keydown',event=>{
    if(event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.isContentEditable || event.target.closest?.('input,textarea,select,[contenteditable],[role="slider"]') ||
      document.querySelector('dialog[open],[aria-modal="true"]:not([hidden])')) return;
    bootIndex=null;
    if(event.key==='ArrowLeft' || event.key==='ArrowRight') {
      event.preventDefault(); step(event.key==='ArrowLeft'?-1:1);
    } else if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key)) finishPending(false);
  });
  // Interrupting a programmatic scroll never blocks or consumes the user's input.
  function interrupt(event){
    bootIndex=null;
    // Keep repeated next/previous clicks relative to the requested chapter,
    // rather than allowing pointerdown to erase an in-flight destination.
    if(event.type!=='wheel' && event.target.closest?.('[data-route],[data-prev],[data-next]')) return;
    finishPending(false);
  }
  for(const name of ['wheel','touchstart','pointerdown']) window.addEventListener(name,interrupt,{passive:true});
  function onHistory() {
    const i=hashIndex();
    if(bootIndex!==null && i===bootIndex){measure();return;}
    if(i>=0 || !location.hash) go(Math.max(i,0),{push:false,focus:false});
  }
  try { history.scrollRestoration='manual'; } catch (_) {}
  window.addEventListener('popstate',onHistory);
  window.addEventListener('hashchange',onHistory);
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',requestMeasure,{passive:true});
  document.fonts?.ready.then(requestMeasure);

  // Each chapter has its own motion vocabulary. Only text is animated here:
  // portrait fragments are rendered by a separate module without contention.
  let restoreTitles=[];
  const closedClip='inset(12% -22% 11% -22%)';
  const openClip='inset(-28% -22% -28% -22%)';
  const splitTitle=title=>{
    const original=title.innerHTML;
    const oldLabel=title.getAttribute('aria-label');
    const oldWrap=title.style.whiteSpace;
    // The existing BR elements remain explicit breaks. Glyph wrappers must
    // not introduce new automatic line breaks within a word.
    title.style.whiteSpace='nowrap';
    const labelCopy=title.cloneNode(true);
    labelCopy.querySelectorAll('[aria-hidden="true"]').forEach(node=>node.remove());
    labelCopy.querySelectorAll('br').forEach(node=>node.replaceWith(' '));
    const label=labelCopy.textContent.trim();
    if(!oldLabel && label) title.setAttribute('aria-label',label);
    // Keep headings and line breaks semantic, and retain the original type
    // styles. Glyph wrappers transform individually but don't animate layout.
    const walker=document.createTreeWalker(title,NodeFilter.SHOW_TEXT);
    const pieces=[];
    while(walker.nextNode()) pieces.push(walker.currentNode);
    const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ru',{granularity:'grapheme'}):null;
    const glyphs=[];
    for(const node of pieces) {
      const frag=document.createDocumentFragment();
      for(const ch of segmenter?[...segmenter.segment(node.data)].map(x=>x.segment):Array.from(node.data)) {
        if(/^\s+$/.test(ch)) {frag.append(ch);continue;}
        const glyph=document.createElement('i');
        glyph.className='glyph';
        glyph.setAttribute('aria-hidden','true');
        // I elements avoid the typography rules that already style spans.
        glyph.style.cssText='display:inline-block;font-style:normal;font-weight:inherit;line-height:inherit;letter-spacing:inherit;transform-origin:50% 66%;';
        glyph.textContent=ch; frag.append(glyph); glyphs.push(glyph);
      }
      node.replaceWith(frag);
    }
    restoreTitles.push(()=>{
      title.innerHTML=original;
      title.style.whiteSpace=oldWrap;
      if(oldLabel===null) title.removeAttribute('aria-label');
      else title.setAttribute('aria-label',oldLabel);
    });
    return glyphs;
  };
  function clearMotion(){
    ctx?.revert();ctx=null;
    titleMotion.clear();
    restoreTitles.forEach(restore=>restore());restoreTitles=[];
  }
  function buildMotion() {
    clearMotion();
    if(!g || !st || reduce.matches) return;
    try {
      g.registerPlugin(st);
      ctx=g.context(()=>{});
      ctx.add(()=>{
        for(const view of views) {
          const title=view.querySelector('h1,h2');
          const id=view.id;
          const glyphs=title?splitTitle(title):[];
          const initial=id==='home';
          if(glyphs.length) {
            if(initial) {
              // Cover: an optical shutter lifts an individually staggered wordmark.
              g.fromTo(glyphs,{yPercent:29,rotationX:-14,opacity:.66,clipPath:closedClip},
                {yPercent:0,rotationX:0,opacity:1,clipPath:openClip,stagger:{each:.035,from:'start'},
                 duration:.52,ease:'expo.out'});
            } else {
              const tl=g.timeline({scrollTrigger:{trigger:view,start:'top 100%',end:'top 23%',scrub:.24,invalidateOnRefresh:true}});
              titleMotion.set(+view.dataset.index,tl);
              switch(id) {
                case 'gaze':
                  // The point of focus spreads from the middle to the edges.
                  tl.fromTo(glyphs,{xPercent:i=>i<glyphs.length/2?-20:20,yPercent:39,opacity:.52,clipPath:closedClip},
                    {xPercent:0,yPercent:0,opacity:1,clipPath:openClip,duration:.63,ease:'expo.out',
                    stagger:{each:.028,from:'center'}},0);
                  break;
                case 'moment': {
                  // Opposing lines pass one another like two strips of film.
                  const firstLine=title.querySelector('span:not([aria-hidden])');
                  const upper=glyphs.filter(el=>firstLine?.contains(el));
                  const lower=glyphs.filter(el=>!upper.includes(el));
                  tl.fromTo(upper,{xPercent:-37,yPercent:26,opacity:.57,skewX:-4,clipPath:'inset(9% -22% 9% -22%)'},
                    {xPercent:0,yPercent:0,opacity:1,skewX:0,clipPath:openClip,duration:.64,ease:'expo.out',stagger:.025},0);
                  tl.fromTo(lower,{xPercent:33,yPercent:-22,opacity:.57,skewX:5,clipPath:'inset(9% -22% 9% -22%)'},
                    {xPercent:0,yPercent:0,opacity:1,skewX:0,clipPath:openClip,duration:.64,ease:'expo.out',stagger:{each:.025,from:'end'}},.11);
                  break;
                }
                case 'detail':
                  // Tracking gathers into perfect alignment without changing letter spacing.
                  tl.fromTo(glyphs,{xPercent:i=>(i-(glyphs.length-1)/2)*5,yPercent:i=>i%2===0?19:-19,
                    rotationZ:i=>i%2===0?-2:2,opacity:.54,scale:.96},
                    {xPercent:0,yPercent:0,rotationZ:0,opacity:1,scale:1,duration:.65,ease:'expo.out',
                    stagger:{each:.018,from:'edges'}},0);
                  break;
                default:
                  // Finale: facets settle on the baseline with a rhythmic diagonal stagger.
                  tl.fromTo(glyphs,{xPercent:i=>i%2===0?-14:14,yPercent:i=>i%2===0?36:-31,
                    rotationZ:i=>i%2===0?-6:6,opacity:.55,scale:.94,clipPath:closedClip},
                    {xPercent:0,yPercent:0,rotationZ:0,opacity:1,scale:1,clipPath:openClip,
                     duration:.66,ease:'expo.out',stagger:{each:.033,from:'start'}},0);
              }
            }
            // The settled words stay readable, and the entire line has its own
            // slow optical drift independent of the animated individual glyphs.
            g.fromTo(title,{y:initial?0:15},{y:-22,ease:'none',
              scrollTrigger:{trigger:view,start:initial?'top top':'top bottom',end:'bottom top',scrub:.4,invalidateOnRefresh:true}});
          }
          const texts=[...view.querySelectorAll('.reveal:not(h1):not(h2)')]
            .filter(el=>!el.closest('figure')&&!el.querySelector('img,canvas'));
          for(const el of texts) {
            if(initial){
              g.fromTo(el,{y:el.matches('.hero-helper')?6:10,opacity:.66},
                {y:0,opacity:1,duration:.44,delay:el.matches('.hero-helper')?.13:.07,ease:'expo.out'});
              continue;
            }
            const eyebrow=el.matches('.eyebrow');
            const lateral=id==='moment'?(eyebrow?-17:17):id==='detail'?18:0;
            const isFinal=el.matches('.archive-finale');
            g.fromTo(el,{x:lateral,y:isFinal?24:eyebrow?-8:14,opacity:.65},
              {x:0,y:0,opacity:1,ease:'expo.out',scrollTrigger:{trigger:el,
               start:'top 100%',end:isFinal?'top 70%':'top 65%',scrub:isFinal?.34:.24}});
          }
        }
      });
      st.refresh();
    } catch (_) { clearMotion(); }
  }
  reduce.addEventListener?.('change',()=>{
    buildMotion();
    measure();
    // If motion preference is enabled while a native smooth jump is already
    // travelling, honor the new preference immediately, not just on the next
    // navigation. The target and its focus handoff remain unchanged.
    if(reduce.matches && pending && !pending.instant){
      pending.instant=true;
      window.scrollTo({top:anchors[pending.index] || 0,left:0,behavior:'instant'});
    }
  });
  // Build the glyphs before measuring section anchors. Repeat the initial
  // deep-link jump after late layout, and release it after loading settles.
  buildMotion();
  measure();
  lastY=scrollY;
  if(window.ResizeObserver) {
    const observer=new ResizeObserver(requestMeasure);
    views.forEach(el=>observer.observe(el));
    if(header) observer.observe(header);
  }
  window.addEventListener('load',requestMeasure,{once:true});
  const loaded=document.readyState==='complete'?Promise.resolve():
    new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));
  Promise.all([loaded,document.fonts?.ready || Promise.resolve()]).then(()=>{
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      measure();
      if(bootIndex!==null) {
        st?.update?.();
        titleMotion.get(bootIndex)?.scrollTrigger?.getTween()?.progress(1);
        lastY=scrollY;
      }
      bootIndex=null;
      queue();
    }));
  });
  // Re-measure a BFCache-restored layout without disturbing its resting scroll.
  window.addEventListener('pageshow',event=>{if(event.persisted){measure();queue();}});
  queue();
})();
