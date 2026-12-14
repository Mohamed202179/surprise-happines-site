/* Opening sequence: the logo arrives as a gift and the visitor pulls the ribbon.
   The pull is a real drag on the bow: the ribbon stretches and unspools, the lid
   lifts with the distance pulled, and letting go early springs it shut again.
   The layer only exists when the head gate added .intro-on, so no JS, no
   sessionStorage or prefers-reduced-motion means the site opens directly. */
(function(){
  const el = document.getElementById('intro');
  const html = document.documentElement;
  if(!el || !html.classList.contains('intro-on')) return;
  window.__introReady = 1;

  const C = (window.SH && window.SH.C) || {};
  const T = C.intro || {};
  const $ = s => el.querySelector(s);

  const svg   = $('.intro__svg');
  const hit   = document.getElementById('i-hit');
  const bow   = $('.intro__bow');
  const boxG  = $('.intro__box');
  const lid   = $('.intro__lid');
  const tag   = document.getElementById('i-tag');
  const strap = $('.i-strap-body');
  const strapLid = document.getElementById('i-strap-lid');
  const strapCap = $('.i-strap-cap');
  const tailL = document.getElementById('i-tail-l'),  tailLB = document.getElementById('i-tail-lb');
  const tailR = document.getElementById('i-tail-r'),  tailRB = document.getElementById('i-tail-rb');
  const hint  = document.getElementById('intro-hint');
  const skip  = document.getElementById('intro-skip');
  const hearts = document.getElementById('intro-hearts');

  hint.textContent = T.pull || 'Pull the ribbon';
  skip.textContent = T.skip || 'Skip';
  requestAnimationFrame(()=> el.classList.add('is-ready'));

  /* remember the visit straight away, so a reload never replays it */
  try{ sessionStorage.setItem('sh-intro','1'); }catch(e){}

  /* ---------- geometry ---------- */
  const TH_PX  = 118;   /* drag distance, in CSS px, that opens the box */
  const MAX_PX = 210;   /* how far the bow may travel */
  let scale = 1;        /* SVG user units per CSS px */
  const measure = ()=>{
    const w = svg.getBoundingClientRect().width || 280;
    scale = 520 / w;
  };
  measure();
  addEventListener('resize', measure);

  let phase = 'idle';           /* idle | drag | spring | open | gone */
  const pos = {x:0, y:0};       /* bow offset, SVG units */
  const q   = {x:0, y:0};       /* normalised pull, spring state */
  const vq  = {x:0, y:0};
  let lift = 0;                 /* lid lift, SVG units */
  let rawPull = 0;              /* how far the ribbon has been pulled, SVG units */
  let startX = 0, startY = 0, pointerId = null;
  let raf = 0, openT0 = 0, openFrom = {x:0,y:0}, openFromLift = 0;
  let waitT = 0;

  const easeOutCubic = t => 1 - Math.pow(1-t, 3);
  const easeOutBack  = t => 1 + 2.2*Math.pow(t-1,3) + 1.2*Math.pow(t-1,2);

  /* ---------- render ---------- */
  function render(){
    const th = TH_PX * scale;
    const p  = Math.min(1.4, Math.hypot(pos.x, pos.y) / th);

    bow.setAttribute('transform',
      'translate(' + pos.x.toFixed(2) + ' ' + pos.y.toFixed(2) + ') rotate(' + (pos.x*0.045).toFixed(2) + ' 262 214)');
    lid.setAttribute('transform',
      'translate(0 ' + (-lift).toFixed(2) + ') rotate(' + (-lift*0.05).toFixed(2) + ' 262 300)');
    boxG.setAttribute('transform', 'translate(' + (pos.x*0.05).toFixed(2) + ' ' + (pos.y*0.03).toFixed(2) + ')');
    tag.setAttribute('transform',
      'translate(' + (-pos.x*0.28).toFixed(1) + ' ' + (-pos.y*0.5).toFixed(1) + ') rotate(' + (pos.x*0.09).toFixed(2) + ' 262 248)');

    /* the ribbon slides on the box: the band narrows as it is pulled loose */
    const w = 40 - Math.min(18, p*18);
    const x = 260 - w/2;
    strap.setAttribute('x', x.toFixed(2));
    strap.setAttribute('width', w.toFixed(2));
    strapLid.setAttribute('x', x.toFixed(2));
    strapCap.setAttribute('x', x.toFixed(2));
    strapCap.setAttribute('width', w.toFixed(2));
    strapLid.setAttribute('width', w.toFixed(2));
    /* the band from the knot stretches down to the box: it lengthens as the
       ribbon is lifted off, and goes slack when the bow is pulled down */
    const sh = Math.max(8, Math.min(250, 300 - (238 + pos.y)));
    strapLid.setAttribute('height', sh.toFixed(2));

    /* the tails unspool: they lengthen toward the pull */
    const ext = Math.min(1, p) * 86;
    const exL = 216 - pos.x*0.10, eyL = 302 + ext;
    const exR = 304 - pos.x*0.10, eyR = 302 + ext;
    const dL = 'M246 238 C238 ' + (258 + ext*0.42).toFixed(1) + ' ' + exL.toFixed(1) + ' ' + (eyL-30).toFixed(1) + ' ' + exL.toFixed(1) + ' ' + eyL.toFixed(1);
    const dR = 'M274 238 C282 ' + (258 + ext*0.42).toFixed(1) + ' ' + exR.toFixed(1) + ' ' + (eyR-30).toFixed(1) + ' ' + exR.toFixed(1) + ' ' + eyR.toFixed(1);
    tailL.setAttribute('d', dL);  tailLB.setAttribute('d', dL);
    tailR.setAttribute('d', dR);  tailRB.setAttribute('d', dR);
  }

  function tick(now){
    raf = requestAnimationFrame(tick);

    if(phase === 'drag'){
      /* the lid rises with the distance pulled, not with the bow's offset */
      lift += (Math.min(92, rawPull/(TH_PX*scale) * 92) - lift) * 0.4;
      render();
      return;
    }

    if(phase === 'spring'){
      const K = 0.17, Cd = 0.24;
      vq.x += (-K*q.x - Cd*vq.x);
      vq.y += (-K*q.y - Cd*vq.y);
      q.x += vq.x; q.y += vq.y;
      const th = TH_PX * scale;
      pos.x = q.x*th; pos.y = q.y*th;
      lift += (0 - lift) * 0.22;
      render();
      if(Math.hypot(q.x,q.y) < 0.004 && Math.hypot(vq.x,vq.y) < 0.004){
        q.x = q.y = vq.x = vq.y = 0; pos.x = pos.y = 0; lift = 0;
        phase = 'idle'; el.classList.remove('is-pulling'); render();
      }
      return;
    }

    if(phase === 'open'){
      const t = Math.min(1, (now - openT0) / 820);
      const eo = easeOutCubic(t);
      const eb = easeOutBack(t);
      lift = openFromLift + (172 - openFromLift) * eb;
      pos.x = openFrom.x*(1-eo) + 54*eo;
      pos.y = openFrom.y*(1-eo) - 430*eo;
      bow.style.opacity = t < 0.45 ? 1 : Math.max(0, 1 - (t-0.45)/0.55);
      lid.style.opacity = t < 0.4 ? 1 : Math.max(0, 1 - (t-0.4)/0.6);
      render();
      if(t >= 1){ phase = 'gone'; cancelAnimationFrame(raf); raf = 0; }
      return;
    }
  }

  function start(){ if(!raf) raf = requestAnimationFrame(tick); }

  /* ---------- drag ---------- */
  function down(e){
    if(phase === 'open' || phase === 'gone') return;
    if(phase === 'spring'){ phase = 'idle'; q.x = q.y = vq.x = vq.y = 0; }
    phase = 'drag';
    rawPull = 0;
    pointerId = e.pointerId;
    startX = e.clientX; startY = e.clientY;
    el.classList.add('is-pulling');
    clearTimeout(waitT);
    try{ hit.setPointerCapture(pointerId); }catch(err){}
    start();
    if(e.cancelable) e.preventDefault();
  }

  function move(e){
    if(phase !== 'drag') return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    /* the pull is measured on the raw drag; the bow itself travels less, so
       pulling down unrolls the ribbon instead of dragging it across the box */
    rawPull = Math.min(MAX_PX, Math.hypot(dx, dy)) * scale;
    pos.x = Math.max(-170, Math.min(170, dx * scale));
    pos.y = Math.max(-205, Math.min(62,  dy * scale));
    if(e.cancelable) e.preventDefault();
  }

  function up(e){
    if(phase !== 'drag') return;
    try{ if(pointerId!=null) hit.releasePointerCapture(pointerId); }catch(err){}
    pointerId = null;
    const th = TH_PX * scale;
    if(rawPull >= th){
      openFrom = {x:pos.x, y:pos.y};
      openFromLift = lift;
      open();
    } else {
      phase = 'spring';
      q.x = pos.x/th; q.y = pos.y/th;
      vq.x = 0; vq.y = 0;
      armWait();
      start();
    }
  }

  hit.addEventListener('pointerdown', down);
  hit.addEventListener('pointermove', move);
  hit.addEventListener('pointerup', up);
  hit.addEventListener('pointercancel', up);
  el.addEventListener('dragstart', e=>e.preventDefault());

  /* ---------- the scene finishes ---------- */
  function spawnHearts(){
    if(!hearts || hearts.childElementCount) return;
    const tints = ['#FD207D','#0A0A0A','#FDA4C4','#FD207D','#FFFFFF'];
    for(let i=0;i<16;i++){
      const h = document.createElement('i');
      const ang = (-90 + (Math.random()*110 - 55)) * Math.PI/180;
      const dist = 100 + Math.random()*140;
      h.style.setProperty('--tx', Math.round(Math.cos(ang)*dist*1.15)+'px');
      h.style.setProperty('--ty', Math.round(Math.sin(ang)*dist)+'px');
      h.style.setProperty('--tr', Math.round(Math.random()*90-45)+'deg');
      h.style.setProperty('--dl', (Math.random()*0.3).toFixed(2)+'s');
      h.style.setProperty('--d', (0.95+Math.random()*0.5).toFixed(2)+'s');
      h.style.width = h.style.height = (10+Math.round(Math.random()*12))+'px';
      if(i%5===1) h.style.filter = 'brightness(0)';
      else if(i%5===4) h.style.filter = 'brightness(0) invert(1)';
      hearts.appendChild(h);
    }
  }

  function open(){
    if(phase === 'open' || phase === 'gone') return;
    phase = 'open';
    openT0 = performance.now();
    clearTimeout(waitT);
    skip.classList.remove('is-on');
    el.classList.remove('is-pulling');
    el.classList.add('is-open');
    spawnHearts();
    setTimeout(()=> el.classList.add('is-leaving'), 1250);
    setTimeout(()=>{
      el.classList.add('is-gone');
      html.classList.remove('intro-on');
    }, 2060);
    start();
  }

  /* nobody is trapped: one quiet line, after a few seconds, that just skips it */
  function armWait(){
    clearTimeout(waitT);
    waitT = setTimeout(()=>{ if(phase === 'idle' || phase === 'spring') skip.classList.add('is-on'); }, 4200);
  }
  armWait();

  function skipNow(){
    if(phase === 'gone') return;
    phase = 'gone';
    cancelAnimationFrame(raf); raf = 0;
    clearTimeout(waitT);
    el.classList.add('is-skip');
    setTimeout(()=>{
      el.classList.add('is-gone');
      html.classList.remove('intro-on');
    }, 320);
  }
  skip.addEventListener('click', skipNow);
  document.addEventListener('keydown', e=>{ if(e.key === 'Escape') skipNow(); });

  /* the page behind must not scroll while the layer is up */
  function stopWheel(e){ e.preventDefault(); }
  document.addEventListener('wheel', stopWheel, {passive:false});

  render();
})();
