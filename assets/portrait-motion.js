(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const rand = (n) => { const v = Math.sin(n*74.313+35.214)*9987.4321;return v-Math.floor(v); };
  // Voronoi partition. Every point in the original portrait belongs to exactly
  // one pane; when their transforms settle the panes reconstruct the cutout.
  function partition(seed) {
    const sites=[];
    for(let j=0;j<5;j++)for(let i=0;i<4;i++) {
      const n=seed+j*4+i;
      sites.push([(i+.18+rand(n)*.64)/4,(j+.18+rand(n+31)*.64)/5]);
    }
    return sites.map((p,k)=>{
      let poly=[[0,0],[1,0],[1,1],[0,1]];
      for(let i=0;i<sites.length&&poly.length;i++) {
        if(i===k)continue;
        const q=sites[i],vx=q[0]-p[0],vy=q[1]-p[1],mx=(q[0]+p[0])/2,my=(q[1]+p[1])/2;
        const dist=([x,y])=>(x-mx)*vx+(y-my)*vy;
        const clipped=[];
        for(let j=0;j<poly.length;j++) {
          const a=poly[j],b=poly[(j+1)%poly.length],da=dist(a),db=dist(b);
          if(da<=0)clipped.push(a);
          if((da>0)!==(db>0)) { const t=da/(da-db);clipped.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}
        }
        poly=clipped;
      }
      return {p,poly};
    });
  }
  function init(){
    const gsap=window.gsap;
    if(!gsap||!('IntersectionObserver' in window))return;
    const entries=new Map();
    const images=[...document.querySelectorAll('button .portrait-source img, button.portrait-source img, button img.portrait-source')];
    const finish=entry=>{
      entry.tween?.kill();entry.tween=null;
      entry.canvas?.remove();entry.canvas=null;
      if(entry.wasHidden){entry.img.style.visibility=entry.oldVisibility;entry.wasHidden=false;}
    };
    function play(entry){
      finish(entry);
      const {img,host,index}=entry;
      if(reduce.matches||!img.complete||!img.naturalWidth)return;
      const w=img.offsetWidth,h=img.offsetHeight,b=Math.min(w,h);
      if(b<20)return;
      try{
        // One prefiltered, transparent raster per active portrait. Each piece
        // samples it via a local clip instead of duplicating the DOM image.
        const pad=Math.ceil(b*.58),dpr=Math.min(devicePixelRatio||1,1.6,Math.sqrt(1500000/((w+2*pad)*(h+2*pad))));
        const canvas=document.createElement('canvas'),raster=document.createElement('canvas');
        canvas.className='portrait-fragments';canvas.setAttribute('aria-hidden','true');
        canvas.width=Math.ceil((w+2*pad)*dpr);canvas.height=Math.ceil((h+2*pad)*dpr);
        Object.assign(canvas.style,{position:'absolute',left:(img.offsetLeft-pad)+'px',top:(img.offsetTop-pad)+'px',width:(w+2*pad)+'px',height:(h+2*pad)+'px',pointerEvents:'none',zIndex:'2'});
        const ctx=canvas.getContext('2d'),rc=raster.getContext('2d');
        if(!ctx||!rc)return;
        raster.width=Math.ceil(w*dpr);raster.height=Math.ceil(h*dpr);
        rc.scale(dpr,dpr);
        const cs=getComputedStyle(img);
        const ratio=cs.objectFit==='cover'?Math.max(w/img.naturalWidth,h/img.naturalHeight):Math.min(w/img.naturalWidth,h/img.naturalHeight);
        const dw=img.naturalWidth*ratio,dh=img.naturalHeight*ratio;
        const [px,py]=cs.objectPosition.split(' ');
        const pos=(v,remaining)=>v?.endsWith('%')?parseFloat(v)*remaining/100:v==='left'||v==='top'?0:v==='right'||v==='bottom'?remaining:v?.endsWith('px')?parseFloat(v):remaining*.5;
        if('filter' in rc)rc.filter=cs.filter;
        // Bake the source's static translucency exactly once. Shard animation
        // alpha remains independent and the final swap cannot flash brighter.
        const sourceOpacity=Number(cs.opacity);
        rc.globalAlpha=Number.isFinite(sourceOpacity)?Math.max(0,Math.min(1,sourceOpacity)):1;
        rc.drawImage(img,pos(px,w-dw),pos(py,h-dh),dw,dh);
        const pieces=partition(7+index*113).map(({p,poly},n)=>{
          const path=new Path2D();
          for(const [j,[x,y]] of poly.entries())j?path.lineTo(x*w,y*h):path.moveTo(x*w,y*h);
          path.closePath();
          const variant=Number(img.closest('[data-photo]')?.dataset.photo||index)%3;
          const rad=rand(n+101),dist=Math.hypot(p[0]-.5,p[1]-.32);
          const a=Math.atan2(p[1]-.32,p[0]-.5),spread=b*(.24+.20*rad);
          let x=Math.cos(a)*spread,y=Math.sin(a)*spread;
          let bend=(rand(n+51)-.5)*b*.33;
          let delay=.03+.25*dist;
          if(variant===1){
            // Lateral wind: separated ribbons enter from alternating sides;
            // face-side planes lock first, silhouette catches up in their wake.
            const side=p[0]>.48?1:-1;
            x=side*b*(.28+.17*rad);y=(p[1]-.45)*b*.35;
            bend=side*b*(.13+.12*rand(n+52));
            delay=.025+.23*Math.abs(p[0]-.48)+.09*p[1];
          }else if(variant===2){
            // Diagonal magnetic orbit: asymmetrical direction and clockwise
            // bending produce a spiralling, rather than radial, reconstruction.
            x=Math.cos(a+.62)*spread+.07*b;
            y=Math.sin(a+.62)*spread-.07*b;
            bend=b*(.18+.15*rad);
            delay=.02+.17*p[1]+.11*(1-p[0]);
          }
          return {path,ox:p[0]*w,oy:p[1]*h,x,y,bend,variant,
            r:(rand(n+211)-.5)*1.95,scale:.58+rand(n+7)*.35,alpha:.78+rand(n+19)*.20,
            delay,duration:1.08+rand(n+11)*.28};
        });
        const state={t:0};
        const draw=()=>{
          ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w+pad*2,h+pad*2);
          ctx.translate(pad,pad);
          for(const q of pieces){
            const t=Math.max(0,Math.min(1,(state.t-q.delay)/q.duration)),u=Math.pow(1-t,2.4);
            // Perpendicular curved flight makes a legible sweep before the
            // easing brings every shard into its exact untransformed position.
            const length=Math.max(1,Math.hypot(q.x,q.y));
            const arc=Math.sin(t*Math.PI)*q.bend*(1-t);
            const x=q.x*u-q.y/length*arc,y=q.y*u+q.x/length*arc;
            const turn=q.r*u+(q.variant===2?.38:-.15)*Math.sin(t*Math.PI)*u;
            const scale=1-(1-q.scale)*u;
            ctx.save();ctx.translate(q.ox+x,q.oy+y);ctx.rotate(turn);
            ctx.scale(scale,scale);ctx.translate(-q.ox,-q.oy);
            ctx.globalAlpha=1-(1-q.alpha)*u;
            ctx.clip(q.path);ctx.drawImage(raster,0,0,w,h);ctx.restore();
          }
        };
        // Paint first, then swap; original remains intact on capability or draw failure.
        draw();if(getComputedStyle(host).position==='static')host.style.position='relative';
        host.append(canvas);entry.canvas=canvas;
        entry.oldVisibility=img.style.visibility;entry.wasHidden=true;img.style.visibility='hidden';
        entry.tween=gsap.to(state,{t:1.77,duration:1.77,ease:'none',onUpdate:()=>{
          try{draw();}catch(_){finish(entry);}
        },onComplete:()=>finish(entry)});
      }catch(_){finish(entry);}
    }
    const observer=new IntersectionObserver(records=>{
      records.forEach(record=>{
        const entry=entries.get(record.target);if(!entry)return;
        if(record.isIntersecting&&record.intersectionRatio>.15&&!entry.visible){
          entry.visible=true;play(entry);
        }else if(!record.isIntersecting){entry.visible=false;finish(entry);}
      });
    },{threshold:[0,.16,.4]});
    for(const [index,img] of images.entries()){
      const host=img.parentElement;if(entries.has(host))continue;
      const entry={img,host,index,visible:false,tween:null,canvas:null,wasHidden:false};
      entries.set(host,entry);
      observer.observe(host);
      img.addEventListener('load',()=>{if(entry.visible&&!entry.canvas)play(entry);});
    }
    const reset=()=>{for(const entry of entries.values())finish(entry);};
    reduce.addEventListener?.('change',reset);
    addEventListener('resize',reset,{passive:true});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
