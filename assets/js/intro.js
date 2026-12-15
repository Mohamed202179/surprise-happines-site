/* Opening sequence: the gift box is a sticker on the wrapping paper.
   The paper covers the shop. The sticker's top-right corner lifts, the whole
   box peels off the paper and lifts away, the paper underneath is still whole,
   then it splits down the middle and the two sheets open away from each other
   and the shop is simply there. No zoom, no fade: the page was under the paper
   the whole time.
   It plays by itself, once per session; a tap or Esc opens the page straight
   away. The layer only exists when the head gate added .intro-on, so no JS, no
   sessionStorage or prefers-reduced-motion means the site opens directly. */
(function(){
  const el = document.getElementById('intro');
  const html = document.documentElement;
  if(!el || !html.classList.contains('intro-on')) return;
  window.__introReady = 1;
  window.__introT0 = performance.now();

  const C = (window.SH && window.SH.C) || {};
  const T = C.intro || {};
  const ar = html.lang === 'ar';
  const skip = document.getElementById('intro-skip');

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

  /* the clock starts with the script, not with the first paint: a slow first
     paint must not push the whole sequence back */
  el.classList.add('is-ready');                  /* paper on, sticker stuck flat */
  at(240,  ()=> el.classList.add('is-peel'));    /* the right edge lifts and the sticker rolls off */
  at(960, ()=> el.classList.add('is-off'));     /* the rolled sticker lifts away; paper is whole */
  at(1180, ()=> el.classList.add('is-part'));    /* the two sheets open away from each other */
  at(980,  ()=> skip.classList.add('is-on'));
  at(1830, ()=> el.classList.add('is-clear'));   /* page is usable */
  at(2060, finish);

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
