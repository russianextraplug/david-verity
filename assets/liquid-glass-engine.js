/*
 * David navigation liquid-glass adapter.
 * Refraction/shape GLSL adapted from Liquid Glass JS, container.js, commit 78cb6cc.
 * Copyright (c) 2025 Armagan Amcalar — MIT. See LIQUID-GLASS-LICENSE.txt.
 * Only the local capsule vicinity is sampled; no screenshots, html2canvas, or network.
 */
(() => {
  'use strict';
  const VERTEX=`
    attribute vec2 a_position;
    attribute vec2 a_texcoord;
    varying vec2 v_texcoord;
    void main() {
      gl_Position = vec4(a_position, 0, 1);
      v_texcoord = a_texcoord;
    }`;
  const FRAGMENT=`
    precision mediump float;
    uniform sampler2D u_image;
    uniform vec2 u_resolution;
    uniform vec2 u_textureSize;
    uniform vec2 u_textureOffset;
    uniform float u_borderRadius;
    uniform float u_warp;
    uniform float u_edgeIntensity;
    uniform float u_rimIntensity;
    uniform float u_baseIntensity;
    uniform float u_edgeDistance;
    uniform float u_rimDistance;
    uniform float u_baseDistance;
    uniform float u_cornerBoost;
    uniform float u_rippleEffect;
    uniform float u_tintOpacity;
    varying vec2 v_texcoord;

    // Upstream Container: exact signed-distance function for the capsule.
    float pillDistance(vec2 coord, vec2 size, float radius) {
      vec2 center = size * 0.5;
      vec2 pixelCoord = coord * size;
      vec2 capsuleStart = vec2(radius, center.y);
      vec2 capsuleEnd = vec2(size.x - radius, center.y);
      vec2 capsuleAxis = capsuleEnd - capsuleStart;
      float capsuleLength = length(capsuleAxis);
      if (capsuleLength > 0.0) {
        vec2 toPoint = pixelCoord - capsuleStart;
        float t = clamp(dot(toPoint, capsuleAxis) / dot(capsuleAxis, capsuleAxis), 0.0, 1.0);
        vec2 closestPointOnAxis = capsuleStart + t * capsuleAxis;
        return length(pixelCoord - closestPointOnAxis) - radius;
      } else {
        return length(pixelCoord - center) - radius;
      }
    }
    void main() {
      vec2 coord = v_texcoord;
      // Upstream page coordinates replaced with crop-local coordinates.
      vec2 textureCoord = (u_textureOffset + coord * u_resolution) / u_textureSize;
      float distFromEdgeShape = -pillDistance(coord, u_resolution, u_borderRadius);
      // Upstream capsule's surface normal, including the spherical endcaps.
      vec2 center = vec2(0.5, 0.5);
      vec2 pixelCoord = coord * u_resolution;
      vec2 capsuleStart = vec2(u_borderRadius, center.y * u_resolution.y);
      vec2 capsuleEnd = vec2(u_resolution.x - u_borderRadius, center.y * u_resolution.y);
      vec2 capsuleAxis = capsuleEnd - capsuleStart;
      float capsuleLength = length(capsuleAxis);
      vec2 shapeNormal;
      if (capsuleLength > 0.0) {
        vec2 toPoint = pixelCoord - capsuleStart;
        float t = clamp(dot(toPoint, capsuleAxis) / dot(capsuleAxis, capsuleAxis), 0.0, 1.0);
        vec2 closestPointOnAxis = capsuleStart + t * capsuleAxis;
        vec2 normalDir = pixelCoord - closestPointOnAxis;
        shapeNormal = length(normalDir) > 0.0 ? normalize(normalDir) : vec2(0.0, 1.0);
      } else {
        shapeNormal = normalize(coord - center + vec2(0.00001));
      }
      distFromEdgeShape = max(distFromEdgeShape, 0.0);
      float distFromLeft = coord.x;
      float distFromRight = 1.0 - coord.x;
      float distFromTop = coord.y;
      float distFromBottom = 1.0 - coord.y;
      float distFromEdge = distFromEdgeShape / min(u_resolution.x, u_resolution.y);
      // Upstream layered glass refraction, corner boost, and rim ripple.
      float normalizedDistance = distFromEdge * min(u_resolution.x, u_resolution.y);
      float baseIntensity = 1.0 - exp(-normalizedDistance * u_baseDistance);
      float edgeIntensity = exp(-normalizedDistance * u_edgeDistance);
      float rimIntensity = exp(-normalizedDistance * u_rimDistance);
      float baseComponent = u_warp > 0.5 ? baseIntensity * u_baseIntensity : 0.0;
      float totalIntensity = baseComponent + edgeIntensity * u_edgeIntensity + rimIntensity * u_rimIntensity;
      vec2 baseRefraction = shapeNormal * totalIntensity;
      float cornerProximityX = min(distFromLeft, distFromRight);
      float cornerProximityY = min(distFromTop, distFromBottom);
      float cornerDistance = max(cornerProximityX, cornerProximityY);
      float cornerNormalized = cornerDistance * min(u_resolution.x, u_resolution.y);
      float cornerBoost = exp(-cornerNormalized * 0.3) * u_cornerBoost;
      vec2 cornerRefraction = shapeNormal * cornerBoost;
      vec2 perpendicular = vec2(-shapeNormal.y, shapeNormal.x);
      float rippleEffect = sin(distFromEdge * 25.0) * u_rippleEffect * rimIntensity;
      vec2 textureRefraction = perpendicular * rippleEffect;
      vec2 totalRefraction = baseRefraction + cornerRefraction + textureRefraction;
      textureCoord += totalRefraction;
      // Bounded nine-tap approximation to Container's Gaussian sampling.
      vec2 texelSize = 1.0 / u_textureSize;
      vec2 b=texelSize * 1.3;
      vec4 color=texture2D(u_image,textureCoord)*4.0;
      color+=texture2D(u_image,textureCoord+vec2(b.x,0.0))*2.0;
      color+=texture2D(u_image,textureCoord-vec2(b.x,0.0))*2.0;
      color+=texture2D(u_image,textureCoord+vec2(0.0,b.y))*2.0;
      color+=texture2D(u_image,textureCoord-vec2(0.0,b.y))*2.0;
      color+=texture2D(u_image,textureCoord+b);
      color+=texture2D(u_image,textureCoord-b);
      color+=texture2D(u_image,textureCoord+vec2(b.x,-b.y));
      color+=texture2D(u_image,textureCoord+vec2(-b.x,b.y));
      color/=16.0;
      // Upstream vertical tint plus slight capsule edge polish for the paper UI.
      float gradientPosition = coord.y;
      vec3 topTint = vec3(1.0, 1.0, 1.0);
      vec3 bottomTint = vec3(0.72, 0.72, 0.72);
      vec3 gradientTint = mix(topTint, bottomTint, gradientPosition);
      vec3 tintedColor = mix(color.rgb, gradientTint, u_tintOpacity);
      vec3 topSample = texture2D(u_image,(u_textureOffset+u_resolution*vec2(.5,.14))/u_textureSize).rgb;
      vec3 bottomSample = texture2D(u_image,(u_textureOffset+u_resolution*vec2(.5,.86))/u_textureSize).rgb;
      vec3 sampledGradient=mix(topSample,bottomSample,gradientPosition);
      vec3 finalTinted = mix(tintedColor, sampledGradient, u_tintOpacity * 0.3);
      float glint=exp(-normalizedDistance*.50)*(1.0-smoothstep(.30,.71,coord.y));
      float darkEdge=exp(-normalizedDistance*.66)*smoothstep(.23,.92,coord.y);
      finalTinted=mix(finalTinted,vec3(1.0),glint*.49);
      finalTinted=mix(finalTinted,vec3(.36,.37,.38),darkEdge*.19);
      // Upstream capsule antialiased shape mask.
      float maskDistance = pillDistance(coord, u_resolution, u_borderRadius);
      float mask = 1.0 - smoothstep(-1.0, 1.0, maskDistance);
      gl_FragColor = vec4(finalTinted, mask*.94);
    }`;
  const instances=new WeakMap();
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const intersects=(a,b)=>a.right>b.left&&a.left<b.right&&a.bottom>b.top&&a.top<b.bottom;

  function init(canvas,host) {
    if(!canvas||!host||typeof canvas.getContext!=='function')return false;
    if(instances.has(canvas))return instances.get(canvas);
    let gl;
    try { gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false,preserveDrawingBuffer:true,powerPreference:'low-power',failIfMajorPerformanceCaveat:true}); }
    catch(_){return false;}
    if(!gl)return false;
    const resources={shaders:[],buffers:[],program:null,texture:null};
    let raf=0,dead=false,ro=null;
    const crop=document.createElement('canvas'),ctx=crop.getContext('2d',{alpha:false});
    if(!ctx)return false;
    const header=host.closest('.site-header')||document.querySelector('.site-header');
    const titles=Array.from(document.querySelectorAll('main h1,main h2'));
    const imgCandidates=Array.from(document.querySelectorAll('main figure img')).filter(img=>!img.closest('.portrait-fragments'));
    const listeners=[];
    function listen(target,event,handler,opts){target.addEventListener(event,handler,opts);listeners.push([target,event,handler,opts]);}
    function remove(){
      if(dead)return;
      dead=true;if(raf)cancelAnimationFrame(raf);raf=0;
      host.classList.remove('liquid-webgl-ready');
      canvas.removeAttribute('data-liquid-renderer');
      for(const [target,event,handler,opts] of listeners)target.removeEventListener(event,handler,opts);
      ro?.disconnect();
      if(!gl.isContextLost()){
        if(resources.texture)gl.deleteTexture(resources.texture);
        for(const b of resources.buffers)gl.deleteBuffer(b);
        if(resources.program)gl.deleteProgram(resources.program);
        for(const s of resources.shaders)gl.deleteShader(s);
      }
      instances.delete(canvas);
    }
    function compile(type,source){
      const s=gl.createShader(type);if(!s)throw Error('Shader allocation failed');
      resources.shaders.push(s);gl.shaderSource(s,source);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s)||'Shader compilation failed');
      return s;
    }
    function fillCrop(rect,pad,W,H){
      // Draw the local area beneath the active navigation glass only. The header
      // and active section colors are taken from the live stylesheet. Photos or
      // headings are rendered only if their bounds intersect this tiny crop.
      const bounds={left:rect.left-pad,top:rect.top-pad,right:rect.right+pad,bottom:rect.bottom+pad};
      const active=document.querySelector('.view.is-active')||document.querySelector('.view');
      const bodyColor=getComputedStyle(document.body).backgroundColor;
      ctx.fillStyle=bodyColor==='rgba(0, 0, 0, 0)'?'#ededed':bodyColor;ctx.fillRect(0,0,W,H);
      if(active){ctx.fillStyle=getComputedStyle(active).backgroundColor;ctx.fillRect(0,0,W,H);}
      ctx.save();ctx.translate(-bounds.left,-bounds.top);
      for(const img of imgCandidates){
        if(!img.complete||!img.naturalWidth||!img.currentSrc)continue;
        const src=new URL(img.currentSrc,document.baseURI);
        if(src.origin!==location.origin&&src.protocol!=='file:')continue;
        const b=img.getBoundingClientRect();if(!intersects(b,bounds)||b.width<1||b.height<1)continue;
        try{ctx.drawImage(img,b.left,b.top,b.width,b.height);}catch(_){}
      }
      const range=document.createRange();
      for(const title of titles){
        if(!intersects(title.getBoundingClientRect(),bounds))continue;
        const walker=document.createTreeWalker(title,NodeFilter.SHOW_TEXT);
        let text;
        while((text=walker.nextNode())){
          if(!text.textContent.trim())continue;range.selectNodeContents(text);
          const b=range.getBoundingClientRect();if(!intersects(b,bounds)||b.width<1||b.height<1)continue;
          const style=getComputedStyle(text.parentElement);
          ctx.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
          ctx.fillStyle=style.color;ctx.textBaseline='middle';
          if('letterSpacing' in ctx)ctx.letterSpacing=style.letterSpacing==='normal'?'0px':style.letterSpacing;
          ctx.fillText(style.textTransform==='uppercase'?text.textContent.toUpperCase():text.textContent,b.left,b.top+b.height*.5,b.width);
        }
      }
      if(header){
        const b=header.getBoundingClientRect(),cs=getComputedStyle(header);
        if(intersects(b,bounds)){
          ctx.fillStyle=cs.backgroundColor;ctx.fillRect(b.left,b.top,b.width,b.height);
          const bw=parseFloat(cs.borderBottomWidth)||0;
          if(bw){ctx.fillStyle=cs.borderBottomColor;ctx.fillRect(b.left,b.bottom-bw,b.width,bw);}
        }
      }
      ctx.restore();
    }
    let draw, schedule;
    try {
      const vs=compile(gl.VERTEX_SHADER,VERTEX),fs=compile(gl.FRAGMENT_SHADER,FRAGMENT);
      const p=resources.program=gl.createProgram();gl.attachShader(p,vs);gl.attachShader(p,fs);gl.linkProgram(p);
      if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p)||'Shader link failed');
      gl.useProgram(p);
      function attrib(name,values){
        const b=gl.createBuffer();resources.buffers.push(b);gl.bindBuffer(gl.ARRAY_BUFFER,b);
        gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(values),gl.STATIC_DRAW);
        const loc=gl.getAttribLocation(p,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
      }
      // Original Container's two triangles and top-down UV mapping.
      attrib('a_position',[-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]);
      attrib('a_texcoord',[0,1,1,1,0,0,0,0,1,1,1,0]);
      const texture=resources.texture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
      const loc=name=>gl.getUniformLocation(p,name);
      const u={};for(const name of ['image','resolution','textureSize','textureOffset','borderRadius','warp','edgeIntensity','rimIntensity','baseIntensity','edgeDistance','rimDistance','baseDistance','cornerBoost','rippleEffect','tintOpacity'])u[name]=loc('u_'+name);
      gl.uniform1i(u.image,0);
      for(const [name,value] of Object.entries({warp:1,edgeIntensity:.018,rimIntensity:.028,baseIntensity:.005,edgeDistance:.16,rimDistance:.8,baseDistance:.1,cornerBoost:.012,rippleEffect:.016,tintOpacity:.23}))gl.uniform1f(u[name],value);
      gl.clearColor(0,0,0,0);
      draw=()=>{
        raf=0;if(dead||document.hidden)return;
        if(gl.isContextLost()){remove();return;}
        const rect=canvas.getBoundingClientRect();if(rect.width<2||rect.height<2)return;
        const w=rect.width,h=rect.height,pad=36,tw=Math.ceil(w+pad*2),th=Math.ceil(h+pad*2);
        const dpr=clamp(devicePixelRatio||1,1,1.65),pw=Math.round(w*dpr),ph=Math.round(h*dpr);
        if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph;}
        if(crop.width!==tw||crop.height!==th){crop.width=tw;crop.height=th;}
        try {
          fillCrop(rect,pad,tw,th);
          gl.bindTexture(gl.TEXTURE_2D,texture);
          gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,crop);
          gl.viewport(0,0,pw,ph);gl.useProgram(p);
          gl.uniform2f(u.resolution,w,h);gl.uniform2f(u.textureSize,tw,th);gl.uniform2f(u.textureOffset,pad,pad);
          gl.uniform1f(u.borderRadius,Math.min(w,h)*.5);
          gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,6);
          if(gl.getError()!==gl.NO_ERROR){remove();return;}
          host.classList.add('liquid-webgl-ready');canvas.setAttribute('data-liquid-renderer','liquid-glass-js');
        } catch(_){remove();}
      };
      schedule=()=>{if(!dead&&!document.hidden&&!raf)raf=requestAnimationFrame(draw);};
      listen(canvas,'webglcontextlost',remove,{once:true});
      listen(window,'scroll',schedule,{passive:true});
      listen(window,'resize',schedule,{passive:true});
      listen(document,'david:viewchange',schedule);
      listen(document,'david:scrollprogress',schedule);
      listen(document,'visibilitychange',schedule);
      if('ResizeObserver' in window){ro=new ResizeObserver(schedule);ro.observe(host);}
      const api={render:schedule,resize:schedule,destroy:remove};instances.set(canvas,api);
      schedule();return api;
    } catch(_){remove();return false;}
  }
  window.DavidLiquidGlass={init};
})();
