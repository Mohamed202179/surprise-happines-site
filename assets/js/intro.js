/* Opening sequence: the logo arrives as a gift, the visitor pulls the ribbon.
   The layer is only shown when the head gate added .intro-on, so no JS,
   no sessionStorage or prefers-reduced-motion means the site opens directly. */
(function(){
  const el = document.getElementById('intro');
  const html = document.documentElement;
  if(!el || !html.classList.contains('intro-on')) return;
  window.__introReady = 1;

  const C = (window.SH && window.SH.C) || {};
  const T = C.intro || {};
  const hint = document.getElementById('intro-hint');
  const ribbon = el.querySelector('.intro__ribbon');
  const svg = el.querySelector('.intro__svg');
  const hearts = document.getElementById('intro-hearts');

  hint.textContent = T.pull || 'Pull the ribbon';
  requestAnimationFrame(()=> el.classList.add('is-ready'));

  /* remember the visit straight away, so a reload never replays it */
  try{ sessionStorage.setItem('sh-intro','1'); }catch(e){}

  let dragging=false, sx=0, sy=0, moved=0, done=false, autoT=null, nudgeT=null;

  const k = ()=> 512 / (svg.getBoundingClientRect().width || 290);

  nudgeT = setTimeout(()=>{ if(!done){ el.classList.add('is-nudge'); hint.textContent = T.nudge || 'Or just tap anywhere'; } }, 4000);
  autoT  = setTimeout(()=>{ if(!done) open(); }, 7000);

  function stopWheel(e){ e.preventDefault(); }
  function stopKeys(e){
    if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].indexOf(e.key)>-1) e.preventDefault();
  }
  document.addEventListener('wheel', stopWheel, {passive:false});
  document.addEventListener('keydown', stopKeys);
  function off(){
    document.removeEventListener('wheel', stopWheel, {passive:false});
    document.removeEventListener('keydown', stopKeys);
  }

  function spawnHearts(){
    if(!hearts || hearts.childElementCount) return;
    const tints = ['#FD207D','#0A0A0A','#FDA4C4','#FD207D','#FFFFFF'];
    for(let i=0;i<14;i++){
      const h=document.createElement('i');
      const ang = (-90 + (Math.random()*110 - 55)) * Math.PI/180;
      const dist = 90 + Math.random()*130;
      h.style.setProperty('--tx', Math.round(Math.cos(ang)*dist*1.15)+'px');
      h.style.setProperty('--ty', Math.round(Math.sin(ang)*dist)+'px');
      h.style.setProperty('--tr', Math.round(Math.random()*90-45)+'deg');
      h.style.setProperty('--dl', (Math.random()*0.28).toFixed(2)+'s');
      h.style.setProperty('--d', (0.9+Math.random()*0.5).toFixed(2)+'s');
      h.style.width = h.style.height = (10+Math.round(Math.random()*12))+'px';
      if(i%5===1) h.style.filter='brightness(0)';
      else if(i%5===4) h.style.filter='brightness(0) invert(1)';
      hearts.appendChild(h);
    }
  }

  function open(){
    if(done) return;
    done = true;
    clearTimeout(nudgeT); clearTimeout(autoT);
    el.classList.remove('is-nudge');
    spawnHearts();
    el.classList.add('is-open');
    setTimeout(()=> el.classList.add('is-leaving'), 1500);
    setTimeout(()=>{
      el.classList.add('is-gone');
      html.classList.remove('intro-on');
      off();
    }, 2260);
  }

  function down(e){
    if(done) return;
    dragging = true; moved = 0;
    const p = e.touches ? e.touches[0] : e;
    sx = p.clientX; sy = p.clientY;
    clearTimeout(nudgeT); clearTimeout(autoT);
    el.classList.remove('is-nudge');
    el.classList.add('is-pulling');
    if(e.pointerId!=null && el.setPointerCapture){ try{ el.setPointerCapture(e.pointerId); }catch(err){} }
  }

  function move(e){
    if(!dragging || done) return;
    const p = e.touches ? e.touches[0] : e;
    let x = p.clientX - sx, y = p.clientY - sy;
    const m = Math.hypot(x,y);
    if(m > moved) moved = m;
    const max = 120;
    if(m > max){ x *= max/m; y *= max/m; }
    const s = k();
    ribbon.style.setProperty('--rx', (x*s).toFixed(1)+'px');
    ribbon.style.setProperty('--ry', (y*s).toFixed(1)+'px');
    ribbon.style.setProperty('--rr', (x*0.05).toFixed(1)+'deg');
    ribbon.style.transform = 'translate('+(x*s).toFixed(1)+'px,'+(y*s).toFixed(1)+'px) rotate('+(x*0.05).toFixed(1)+'deg)';
    if(e.cancelable) e.preventDefault();
    if(m > 78) open();
  }

  function up(){
    if(!dragging || done){ dragging = false; return; }
    dragging = false;
    if(moved < 8){ open(); return; }            /* a plain tap or swipe-through */
    ribbon.style.transition = 'transform .45s cubic-bezier(.2,1.4,.4,1)';
    ribbon.style.transform = '';
    ribbon.style.setProperty('--rx','0px');
    ribbon.style.setProperty('--ry','0px');
    ribbon.style.setProperty('--rr','0deg');
    setTimeout(()=>{ ribbon.style.transition=''; }, 470);
    autoT = setTimeout(()=>{ if(!done) open(); }, 3600);
  }

  el.addEventListener('pointerdown', down);
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('click', ()=>{ if(!done && moved<8) open(); });
  el.addEventListener('dragstart', e=>e.preventDefault());
})();
