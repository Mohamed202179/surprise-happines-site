/* Opening sequence: the gift box opens and the shop comes out of it.
   The box sits closed on the ground. The lid and bow lift off, the box settles,
   and the page itself rises out of the box, growing until it fills the screen.
   The page is the real page: #app is scaled down and lifted so its bottom sits
   inside the box, then grows to full size (see cardRise in style.css).
   It plays by itself, once per session; a tap or Esc opens the page straight
   away. The layer only exists when the head gate added .intro-on, so no JS, no
   sessionStorage or prefers-reduced-motion means the site opens directly. */
(function(){
  const el = document.getElementById('intro');
  const html = document.documentElement;
  if(!el || !html.classList.contains('intro-on')) return;
  window.__introReady = 1;

  const C = (window.SH && window.SH.C) || {};
  const T = C.intro || {};
  const ar = html.lang === 'ar';
  const skip = document.getElementById('intro-skip');
  const box = document.getElementById('intro-box');

  const skipLabel = T.skip || (ar ? 'تخطي' : 'Skip');
  skip.textContent = skipLabel;
  skip.setAttribute('aria-label', ar ? 'تخطي المقدمة وافتح الصفحة' : 'Skip the opening and open the page');

  /* remember the visit straight away, so a reload never replays it */
  try{ sessionStorage.setItem('sh-intro','1'); }catch(e){}

  /* where the box is on this screen decides how small the page starts and how
     far up it has to sit: measure it, never hard-code it, so 390 and 1440 both
     line up and the card's bottom is always inside the box body */
  function measure(){
    const r = box.getBoundingClientRect();
    const vw = window.innerWidth, vh = window.innerHeight;
    /* the box's front wall stays in front of the page: the page has to start
       narrower than the box's mouth, so it comes out through the opening
       instead of hanging over it */
    const rb = box.querySelector('.intro__body').getBoundingClientRect();
    /* small screens: the page fits the mouth. wide screens: the page is wider
       than the box, so it has to start tall enough to show above the rim. */
    const s = Math.min(.44, Math.max((rb.width * .72) / vw, (rb.height * 1.15) / vh));
    /* and its bottom edge is seated just inside the mouth, hidden behind it */
    /* the body's outline is drawn centred on its edge, so half of it hangs
       below the bbox: seat the page that much lower so the box's bottom rim
       never shows under it */
    const bottom = rb.bottom + 7 * (r.width / 400);
    el.style.setProperty('--card-s', s.toFixed(4));
    html.style.setProperty('--card-s', s.toFixed(4));
    html.style.setProperty('--lift', Math.round(vh - bottom) + 'px');
    return rb.width;
  }
  const mouthW = measure();

  /* the page is in front of the box's front wall only once it is wider than
     the mouth: before that it is still coming out of the opening */
  const app = document.getElementById('app');
  function watchOut(){
    if(done || !app) return;
    if(app.getBoundingClientRect().width >= mouthW - 1){ el.classList.add('is-out'); return; }
    requestAnimationFrame(watchOut);
  }
  requestAnimationFrame(watchOut);

  let done = false;
  const timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));

  function finish(){
    if(done) return;
    done = true;
    timers.forEach(clearTimeout);
    el.classList.add('is-gone');
    html.classList.remove('intro-on');
    /* drop the intro's hold on the page so nothing is left transformed */
    const app = document.getElementById('app');
    if(app){ app.style.animation = 'none'; app.style.height = ''; app.style.overflow = ''; app.style.transform = 'none'; app.style.outline = 'none'; }
  }

  function skipNow(){
    if(done) return;
    el.classList.add('is-skip');
    setTimeout(finish, 220);
  }

  /* the clock starts with the script, not with the first paint: a slow first
     paint must not push the whole sequence back */
  el.classList.add('is-ready');                 /* the box sits closed */
  at(200, ()=> el.classList.add('is-lift'));    /* the lid and bow come off */
  at(640, ()=> el.classList.add('is-rise'));    /* the page starts coming out */
  at(900, ()=> skip.classList.add('is-on'));
  at(1980, ()=> el.classList.add('is-clear'));  /* box gone: page is usable */
  at(2320, finish);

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
