(() => {
  'use strict';
  const init = () => {
    if(document.getElementById('ink-motion'))return;
    const NS='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(NS,'svg');svg.id='ink-motion';svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
    Object.assign(svg.style,{position:'fixed',inset:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:'6',overflow:'hidden'});
    const stage=document.querySelector('.glass-stage');if(!stage)return;
    stage.after(svg);
    const node=(tag,attrs,parent=svg)=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);parent.append(e);return e;};
    const orbit=node('g',{},svg),shower=node('g',{},svg);
    // Purposefully irregular open curves: a graphite gesture rather than perfect vector ellipses.
    const trails=[
      ['M -126 27 C -152 -44 -84 -112 29 -110 C 116 -108 161 -67 127 -18 C 91 37 12 79 -78 76 C -156 73 -162 11 -104 -36 C -40 -90 69 -73 107 -22',1.8,.72],
      ['M -138 -12 C -126 -73 -28 -91 64 -73 C 152 -56 167 16 99 61 C 34 104 -76 111 -124 58 C -155 23 -122 -15 -82 -37',.86,.47],
      ['M 91 -92 Q 114 -82 126 -64 M -135 59 Q -122 77 -104 83',1.1,.58]
    ].map(([d,width,opacity])=>({el:node('path',{d,fill:'none',stroke:'#252626','stroke-width':width,'stroke-linejoin':'round','stroke-linecap':'round',pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':0,'vector-effect':'non-scaling-stroke'},orbit),opacity}));
    const confetti=Array.from({length:12},(_,i)=>{
      const random=k=>{const f=Math.sin((i+1)*37.176+k*91.32)*43758.547;return f-Math.floor(f);};
      const angle=2*Math.PI*(i/12+random(1)*.04),distance=85+random(2)*140;
      const el=node('path',{d:i%3===0?'M -3 -3 L 5 0 L 0 6 Z':i%3===1?'M -4 -1 L 3 -3 L 4 2 L -2 3 Z':'M -1 -4 L 1 -4 L 2 2 L -1 4 Z',fill:i%4===0?'#baa262':i%4===1?'#8f9290':'#292b2b',opacity:0},shower);
      return {el,angle,distance,spin:random(3)*660-330,delay:random(4)*.15};
    });
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,smooth=x=>x*x*(3-2*x);
    const layout=[[.50,.49,1],[.49,.23,.49],[.55,.24,.54],[.49,.24,.49],[.32,.28,.91]];
    let w=1,h=1,frame=0,last=0,index=0,target=0,px=0,py=0,tx=0,ty=0,gestureAt=-Infinity,burstAt=-Infinity,archive=false,prev=null,travelFade=0,travelTarget=0,orbitBlend=0,orbitTarget=0,orbitX=.5,orbitY=.5,orbitAngle=0,burstFired=false,burstX=.32,burstY=.28;
    function wake(){if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0;last=0;return;}if(!frame)frame=requestAnimationFrame(draw);}
    function resize(){w=innerWidth;h=innerHeight;svg.setAttribute('viewBox','0 0 '+w+' '+h);wake();}
    function progress(e){
      target=clamp(Number(e?.detail?.indexFloat??window.DAVID_MOTION?.indexFloat??0)||0,0,4);
      if(!motion.matches&&Math.abs(target-index)>.045){
        const now=performance.now();if(now-gestureAt>700)gestureAt=now;
      }
      wake();
    }
    // Reuse the existing graphite paths. Scans eclipse the parked sketch;
    // the small expressive orbit instead follows the shared moving optical pose.
    function capsule(e){
      const state=e?.detail??window.DAVID_CAPSULE_MOTION;
      const mix=clamp(Number(state?.mix)||0,0,1);
      travelTarget=state?.active?smooth(clamp(mix/.28,0,1)):0;
      orbitTarget=state?.active&&state.mode==='orbit'?travelTarget:0;
      if(orbitTarget>0){
        orbitX=clamp(Number(state.x)||0,0,1);orbitY=clamp(Number(state.y)||0,0,1);
        orbitAngle=(Number(state.angle)||0)*180/Math.PI;
      }
      // Re-arm only after leaving the archive. The burst is driven by its own
      // optical phase, not by chapter arrival or every progress callback.
      if(state&&state.chapter!==4){burstFired=false;burstAt=-Infinity;}
      if(state?.chapter===4&&state.active&&state.mode==='burst'&&!burstFired&&
        (Number(state.burst)||0)>0){
        burstFired=true;
        if(!motion.matches){
          burstAt=performance.now();burstX=clamp(Number(state.x)||0,0,1);burstY=clamp(Number(state.y)||0,0,1);
        }
      }
      wake();
    }
    function chapter(e){
      const i=Number(e?.detail?.index??window.DAVID_MOTION?.index??0);
      archive=i===4;
      if(!archive){burstFired=false;burstAt=-Infinity;}
      if(i!==0){tx=ty=0;prev=null;}
      if(!motion.matches)gestureAt=performance.now();
      progress();
    }
    function draw(now){
      frame=0;if(document.hidden)return;
      const dt=last?clamp((now-last)/1000,.008,.05):.016;last=now;
      const reduced=motion.matches,k=reduced?1:1-Math.exp(-dt*8.5);
      index=lerp(index,target,k);px=lerp(px,reduced?0:tx,k);py=lerp(py,reduced?0:ty,k);travelFade=lerp(travelFade,travelTarget,k);orbitBlend=lerp(orbitBlend,orbitTarget,k);
      const i=Math.min(3,Math.floor(index)),f=smooth(clamp(index-i,0,1));
      const loc=layout[i].map((v,j)=>lerp(v,layout[i+1][j],f));
      const cx=w*(w<640?lerp(.5,loc[0],.5):loc[0]),cy=h*loc[1];
      const r=Math.min(w*.31,h*.24,220)*loc[2];
      const rotation=-16+index*19+px*12,vertical=.70+.10*Math.cos(index+py);
      const followX=lerp(cx+px*r*.06,w*orbitX,orbitBlend);
      const followY=lerp(cy+py*r*.06,h*orbitY,orbitBlend);
      const followR=lerp(r,Math.min(w*.12,h*.14,110),orbitBlend);
      const followAngle=lerp(rotation,orbitAngle,orbitBlend);
      orbit.setAttribute('transform','translate('+followX+' '+followY+') rotate('+followAngle+') scale('+(followR/100)+' '+(followR/100*vertical)+')');
      const elapsed=(now-gestureAt)/1000,drawPhase=reduced?1:clamp(elapsed/.85,0,1);
      const pulse=reduced?0:elapsed<0?0:elapsed<.85?1:Math.max(0,1-(elapsed-.85)/.9);
      const base=index<.8?.23:.07,fade=index>3.3?clamp((4-index)/.7,0,1):1;
      orbit.setAttribute('opacity',(base+pulse*(index<.85?.40:.18))*fade*(1-travelFade)+.30*orbitBlend);
      trails.forEach(({el,opacity},j)=>{
        const reveal=smooth(clamp((drawPhase-j*.07)/(1-j*.07),0,1));
        el.setAttribute('stroke-dashoffset',reduced?0:1-reveal);el.setAttribute('stroke-opacity',opacity);
      });
      const burstAge=(now-burstAt)/1000;
      if(!reduced&&burstAge>=0&&burstAge<1.65&&archive){
        shower.setAttribute('opacity','1');
        const cx2=w*burstX,cy2=h*burstY;
        confetti.forEach(({el,angle,distance,spin,delay})=>{
          const t=clamp((burstAge-delay)/1.15,0,1),travel=1-Math.pow(1-t,3),size=w<600?.64:1;
          const x=cx2+Math.cos(angle)*distance*size*travel,y=cy2+Math.sin(angle)*distance*size*travel+42*t*t;
          el.setAttribute('transform','translate('+x+' '+y+') rotate('+spin*travel+') scale('+size+')');
          el.setAttribute('opacity',Math.max(0,Math.sin(t*Math.PI)*.58));
        });
      }else shower.setAttribute('opacity','0');
      const moving=Math.abs(index-target)+Math.abs(px-tx)+Math.abs(py-ty)+Math.abs(travelFade-travelTarget)+Math.abs(orbitBlend-orbitTarget)>.001;
      if(!reduced&&(moving||elapsed<1.75||archive&&burstAge<1.65&&burstAge>=0))frame=requestAnimationFrame(draw);
      else last=0;
    }
    window.addEventListener('pointermove',e=>{
      if(motion.matches||target>.95||document.querySelector('dialog[open]'))return;
      tx=clamp(e.clientX/w*2-1,-1,1);ty=clamp(e.clientY/h*2-1,-1,1);
      if(prev&&Math.hypot(e.clientX-prev.x,e.clientY-prev.y)>4&&performance.now()-gestureAt>950)gestureAt=performance.now();
      prev={x:e.clientX,y:e.clientY};wake();
    },{passive:true});
    document.addEventListener('pointerleave',()=>{tx=ty=0;prev=null;wake();});
    document.addEventListener('david:scrollprogress',progress);
    document.addEventListener('david:capsuleprogress',capsule);
    document.addEventListener('david:viewchange',chapter);
    document.addEventListener('visibilitychange',wake);
    window.addEventListener('resize',resize,{passive:true});
    motion.addEventListener('change',()=>{tx=ty=0;burstAt=gestureAt=-Infinity;wake();});
    target=clamp(Number(window.DAVID_MOTION?.indexFloat??0)||0,0,4);index=target;gestureAt=motion.matches?-Infinity:performance.now();
    archive=target>=3.5;
    capsule();travelFade=travelTarget;orbitBlend=orbitTarget;
    resize();
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
