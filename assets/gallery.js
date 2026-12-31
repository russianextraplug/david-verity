(() => {
  'use strict';
  const photos = [
    ['Анфас', 'Давид в очках и тёмной куртке смотрит прямо в объектив.', 1254, 1254],
    ['Вполоборота', 'Давид вполоборота улыбается.', 1086, 1448],
    ['Блеск и жест', 'Давид улыбается, держа чёрный футляр в руке.', 1179, 1334]
  ];
  function init() {
    const modal = document.querySelector('#photo-dialog');
    const img = modal?.querySelector('#lightbox-img');
    const caption = modal?.querySelector('#lightbox-caption, [data-photo-caption]');
    if (!modal || !img || !caption || typeof modal.showModal !== 'function') return;
    if (modal.dataset.galleryReady) return;
    modal.dataset.galleryReady = 'true';
    const close = modal.querySelector('[data-close-photo]');
    const prev = modal.querySelector('[data-lightbox-prev]');
    const next = modal.querySelector('[data-lightbox-next]');
    for (const [button, label] of [[close,'Закрыть фотографию'], [prev,'Предыдущее фото'], [next,'Следующее фото']]) {
      if (button && !button.hasAttribute('aria-label')) button.setAttribute('aria-label', label);
    }
    if (!modal.hasAttribute('aria-label') && !modal.hasAttribute('aria-labelledby')) modal.setAttribute('aria-label', 'Просмотр фотографий Давида');
    caption.setAttribute('aria-live','polite');
    caption.setAttribute('aria-atomic','true');
    let active = 0, opener = null, backdropDown = false, swipe = null;
    function show(i) {
      active = (i + photos.length) % photos.length;
      img.alt = photos[active][1];
      img.width = photos[active][2];
      img.height = photos[active][3];
      img.src = 'assets/cut-0' + (active+1) + '.png';
      caption.textContent = (active+1) + ' из 3 · ' + photos[active][0];
    }
    function launch(trigger) {
      const index = Number(trigger.dataset.photo);
      if (!Number.isInteger(index) || !photos[index]) return;
      opener = trigger;
      show(index);
      if (!modal.open) modal.showModal();
      close?.focus({preventScroll:true});
    }
    document.querySelectorAll('[data-photo]').forEach(trigger => {
      trigger.setAttribute('aria-haspopup','dialog');
      trigger.setAttribute('aria-controls',modal.id);
      if (!trigger.matches('button, a[href], input[type=button]')) {
        trigger.setAttribute('role','button');
        trigger.tabIndex = 0;
        trigger.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); launch(trigger); }
        });
      }
      trigger.addEventListener('click', e => { e.preventDefault(); launch(trigger); });
    });
    prev?.addEventListener('click', () => show(active-1));
    next?.addEventListener('click', () => show(active+1));
    close?.addEventListener('click', () => modal.close());
    modal.addEventListener('keydown', e => {
      if (!modal.open || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Home' || e.key === 'End') {
        e.preventDefault(); e.stopPropagation();
        show(e.key==='Home'?0:e.key==='End'?photos.length-1:active+(e.key==='ArrowLeft'?-1:1));
      }
    });
    img.style.touchAction='pan-y pinch-zoom';
    img.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch'&&e.isPrimary)swipe={id:e.pointerId,x:e.clientX,y:e.clientY};
    });
    img.addEventListener('pointerup',e=>{
      if(!swipe||swipe.id!==e.pointerId)return;
      const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;swipe=null;
      if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)show(active+(dx>0?-1:1));
    });
    img.addEventListener('pointercancel',()=>{swipe=null;});
    function outside(e) {
      if (e.target !== modal) return false;
      const r = modal.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    }
    modal.addEventListener('pointerdown', e => { backdropDown = outside(e); });
    modal.addEventListener('pointerup', e => { if (backdropDown && outside(e)) modal.close(); backdropDown = false; });
    modal.addEventListener('pointercancel', () => { backdropDown = false; });
    modal.addEventListener('close', () => { if (opener?.isConnected) opener.focus({preventScroll:true}); opener = null; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
