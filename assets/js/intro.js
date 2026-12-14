/* Opening sequence: the page arrives as a wrapped gift.
   Two sheets of his dotted paper meet at a hot-pink ribbon. The ribbon pulls
   itself free, the bow lifts away with the tag, and the two sheets are pulled
   apart to show the shop. It plays by itself, once per session; a tap or Esc
   opens the page straight away. The layer only exists when the head gate added
   .intro-on, so no JS, no sessionStorage or prefers-reduced-motion means the
   site opens directly with no layer. */
(function(){
  const el = document.getElementById('intro');
  const html = document.documentElement;
  if(!el || !html.classList.contains('intro-on')) return;
  window.__introReady = 1;

  const C = (window.SH && window.SH.C) || {};
  const T = C.intro || {};
  const ar = html.lang === 'ar';
  const skip = document.getElementById('intro-skip');
  const hearts = document.getElementById('intro-hearts');

  const skipLabel = T.skip || (ar ? 'تخطي' : 'Skip');
  skip.textContent = skipLabel;
  skip.setAttribute('aria-label', ar ? 'تخطي المقدمة وافتح الصفحة' : 'Skip the opening and open the page');

  /* remember the visit straight away, so a reload never replays it */
  try{ sessionStorage.setItem('sh-intro','1'); }catch(e){}

  let done = false;
  const timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));

  function finish(){
    if(done) return;
    done = true;
    timers.forEach(clearTimeout);
    el.classList.add('is-gone');
    html.classList.remove('intro-on');
  }

  function skipNow(){
    if(done) return;
    el.classList.add('is-skip');
    setTimeout(finish, 240);
  }

  /* a handful of hearts out of the seam as it opens */
  function spawnHearts(){
    if(!hearts || hearts.childElementCount) return;
    for(let i=0;i<10;i++){
      const h = document.createElement('i');
      const ang = (-90 + (Math.random()*120 - 60)) * Math.PI/180;
      const dist = 90 + Math.random()*130;
      h.style.setProperty('--tx', Math.round(Math.cos(ang)*dist)+'px');
      h.style.setProperty('--ty', Math.round(Math.sin(ang)*dist)+'px');
      h.style.setProperty('--tr', Math.round(Math.random()*80-40)+'deg');
      h.style.setProperty('--dl', (Math.random()*0.22).toFixed(2)+'s');
      h.style.setProperty('--d', (0.9+Math.random()*0.45).toFixed(2)+'s');
      h.style.width = h.style.height = (9+Math.round(Math.random()*10))+'px';
      hearts.appendChild(h);
    }
  }

  /* the clock starts with the script, not with the first paint: a slow first
     paint must not push the whole sequence back */
  el.classList.add('is-ready');              /* 1. the ribbon tightens on its own */
  at(620, ()=> el.classList.add('is-pull')); /* 2. it lets go, the bow lifts away */
  at(900, ()=>{ el.classList.add('is-open'); spawnHearts(); });  /* 3. the sheets part */
  at(1040, ()=> skip.classList.add('is-on'));
  at(1720, ()=> el.classList.add('is-clear'));   /* sheets gone: page is usable */
  at(2140, finish);

  /* nobody is trapped: any tap, click or Esc opens the page at once */
  el.addEventListener('pointerdown', e=>{
    if(e.target.closest && e.target.closest('.intro__skip')) return;
    skipNow();
  });
  skip.addEventListener('click', e=>{ e.preventDefault(); e.stopPropagation(); skipNow(); });
  document.addEventListener('keydown', e=>{
    if(e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') skipNow();
  });
})();
