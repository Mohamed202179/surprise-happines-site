/* Page renderers. All strings come from copy.js. */
(function(){
const {C,P,byId,money,card,wireCards,cart,wish,ICON,img,esc,$,$$} = window.SH;
const q = new URLSearchParams(location.search);

/* ---------- shared chrome ---------- */
function mobileMenu(){
  const rows = C.nav.map((n,i)=>`<button class="mmenu__row" data-i="${i}">${esc(n.label)}${ICON.chev}</button>`).join('');
  const d=document.createElement('div'); d.className='mmenu'; d.id='mmenu';
  d.innerHTML=`<div class="mmenu__top"><span class="mm-lbl">${esc(C.header.menu)}</span>
    <button class="js-mclose" aria-label="${esc(C.a11y.closeMenu)}">${ICON.close.replace('<svg','<svg style="width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.3"')}</button></div>
    <div class="mmenu__body">${rows}
      <div class="mmenu__cats"><span class="mm-lbl mm-lbl--pad">${esc(C.collection.filterType)}</span>${['gifts','bags','accessories','perfumes','flowers','mugs','boxes'].map(k=>`<a href="collection.html?c=${k}" style="display:block;padding:11px 16px;font-size:14.5px;color:var(--ink)">${esc(C.collection.titles[k])}</a>`).join('')}</div>
      <div class="mmenu__group">
        <a href="wishlist.html">${ICON.heart}${esc(C.header.wishlist)}</a>
        <a href="account.html">${ICON.user}${esc(C.header.account)}</a>
        <a href="branches.html">${ICON.pin}${esc(C.header.stores)}</a>
      </div></div>
    <div class="mmenu__panel" id="mpanel"></div>`;
  document.body.appendChild(d);
  const panel=$('#mpanel',d);
  $('.js-mclose',d).onclick=()=>d.classList.remove('is-open');
  $$('.mmenu__row',d).forEach(b=>b.onclick=()=>{
    const n=C.nav[+b.dataset.i];
    if(!n.mega){ location.href=n.href; return; }
    panel.innerHTML=`<div class="mmenu__top"><button class="js-back" aria-label="${esc(C.a11y.back)}">${ICON.arrowL.replace('<svg','<svg style="width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.3"')}</button><h4>${esc(n.label)}</h4><span style="width:18px"></span></div>
      <div class="mmenu__back"><a href="${n.href}">${esc(C.a11y.discoverAll||'Discover all')}</a></div>
      <div style="padding:6px 0">${n.mega.columns.map(c=>`<div style="padding:14px 16px 4px"><h4 class="mm-lbl mm-lbl--h4">${esc(c.title)}</h4>${c.links.map(l=>`<a href="${l.href}" style="display:block;padding:9px 0;font-size:14px;color:var(--ink2)">${esc(l.label)}</a>`).join('')}</div>`).join('')}</div>
      <div class="mmenu__promo"><a href="${n.mega.promo.href}"><img src="${img(n.mega.promo.img)}" alt=""><h5>${esc(n.mega.promo.title)}</h5><p style="font-size:12.5px;color:var(--muted)">${esc(n.mega.promo.text)}</p></a></div>`;
    panel.classList.add('is-on');
    $('.js-back',panel).onclick=()=>panel.classList.remove('is-on');
  });
}

function newsletter(){
  if(sessionStorage.getItem('sh-nl')) return;
  const m=document.createElement('div'); m.className='modal'; m.id='nlmodal';
  m.innerHTML=`<div class="modal__scrim"></div>
    <div class="giftbox" role="dialog" aria-modal="true" aria-label="${esc(C.newsletter.title)}">
      <div class="giftbox__lid"><span class="giftbox__strap"></span>
        <svg class="giftbox__bow" viewBox="70 118 380 196" aria-hidden="true">
          <defs><linearGradient id="gBow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#FF5CA6"/><stop offset=".5" stop-color="#FD207D"/><stop offset="1" stop-color="#CF0C60"/>
          </linearGradient></defs>
          <g fill="none" stroke="#FFF0F6" stroke-width="38" stroke-linecap="round">
            <path d="M246 238 C238 268 228 288 216 302"/><path d="M274 238 C282 268 292 288 304 302"/>
          </g>
          <g fill="none" stroke="#FFF0F6" stroke-width="21" stroke-linejoin="round">
            <path d="M250 224 C206 148 118 126 98 160 C78 194 168 252 250 224 Z"/>
            <path d="M270 224 C314 148 402 126 422 160 C442 194 352 252 270 224 Z"/>
            <rect x="236" y="190" width="48" height="58" rx="14"/>
          </g>
          <path d="M246 238 C238 268 228 288 216 302" fill="none" stroke="#100E10" stroke-width="30" stroke-linecap="round"/>
          <path d="M246 238 C238 268 228 288 216 302" fill="none" stroke="url(#gBow)" stroke-width="17" stroke-linecap="round"/>
          <path d="M274 238 C282 268 292 288 304 302" fill="none" stroke="#100E10" stroke-width="30" stroke-linecap="round"/>
          <path d="M274 238 C282 268 292 288 304 302" fill="none" stroke="url(#gBow)" stroke-width="17" stroke-linecap="round"/>
          <path d="M250 224 C206 148 118 126 98 160 C78 194 168 252 250 224 Z" fill="url(#gBow)" stroke="#100E10" stroke-width="13" stroke-linejoin="round"/>
          <path d="M270 224 C314 148 402 126 422 160 C442 194 352 252 270 224 Z" fill="url(#gBow)" stroke="#100E10" stroke-width="13" stroke-linejoin="round"/>
          <path d="M232 188 C200 158 158 150 138 166" fill="none" stroke="#FFFFFF" stroke-opacity=".34" stroke-width="9" stroke-linecap="round"/>
          <path d="M288 188 C320 158 362 150 382 166" fill="none" stroke="#FFFFFF" stroke-opacity=".34" stroke-width="9" stroke-linecap="round"/>
          <rect x="236" y="190" width="48" height="58" rx="14" fill="url(#gBow)" stroke="#100E10" stroke-width="13"/>
          <path d="M244 200 L244 238" stroke="#FFFFFF" stroke-opacity=".3" stroke-width="7" stroke-linecap="round"/>
        </svg>
      </div>
      <button class="giftbox__x" aria-label="${esc(C.a11y.close)}"><span aria-hidden="true">&times;</span></button>
      <div class="giftbox__body">
        <span class="giftbox__side giftbox__side--l" aria-hidden="true"></span>
        <span class="giftbox__side giftbox__side--r" aria-hidden="true"></span>
        <div class="giftbox__panel">
          <h3 class="giftbox__t">${esc(C.newsletter.title)}</h3>
          <p class="giftbox__b">${esc(C.newsletter.body)}</p>
          <form class="giftbox__f"><input type="email" required placeholder="${esc(C.newsletter.placeholder)}" aria-label="${esc(C.newsletter.placeholder)}"><button type="submit">${esc(C.newsletter.submit)}</button></form>
          <p class="giftbox__err" role="alert" hidden></p>
          <p class="giftbox__legal">${esc(C.newsletter.legal)}</p>
        </div>
      </div>
    </div>`;
  document.body.appendChild(m);
  const close=()=>{ m.classList.remove('is-open'); sessionStorage.setItem('sh-nl','1'); };
  $('.giftbox__x',m).onclick=close; $('.modal__scrim',m).onclick=close;
  addEventListener('keydown',e=>{ if(e.key==='Escape' && m.classList.contains('is-open')) close(); });
  const form=$('form',m), inp=$('.giftbox__f input',m), btn=$('.giftbox__f button',m), err=$('.giftbox__err',m);
  const showThanks=()=>{
    $('.giftbox__panel',m).innerHTML=`<p class="giftbox__thanks">${esc(C.newsletter.thanks)}</p>
      <p class="giftbox__code"><span>${esc(C.newsletter.codeLabel)}</span><b>${esc(C.newsletter.code)}</b></p>
      <p class="giftbox__codenote">${esc(C.newsletter.codeNote)}</p>`;
    sessionStorage.setItem('sh-nl','1');
  };
  form.onsubmit=async e=>{
    e.preventDefault();
    const email=(inp.value||'').trim(); if(!email) return;
    const cfg=window.SH_CONFIG||{}, label=btn.textContent;
    err.hidden=true; btn.disabled=true; btn.textContent=C.newsletter.sending;
    let ok=false;
    try{
      const r=await fetch(cfg.signupUrl,{ method:'POST',
        headers:{ 'apikey':cfg.signupKey, 'Authorization':'Bearer '+cfg.signupKey,
                  'Content-Type':'application/json', 'Prefer':'return=minimal' },
        body:JSON.stringify({ email:email, locale:document.documentElement.lang||'en', source:'site-popup' }) });
      ok = r.ok || r.status===409;   /* 409 = already on the list, still a success for the visitor */
    }catch(_){}
    if(ok){ showThanks(); return; }
    btn.disabled=false; btn.textContent=label; err.textContent=C.newsletter.error; err.hidden=false;
  };
  setTimeout(()=>m.classList.add('is-open'), 15000);
}

function scrollHeader(){
  const onScroll=()=>document.body.classList.toggle('is-scrolled', window.scrollY>60);
  onScroll(); addEventListener('scroll',onScroll,{passive:true});
}

/* ---------- home ---------- */
function home(){
  const H = C.home;
  const wa = `https://wa.me/${C.contact.whatsapp}?text=${encodeURIComponent(C.contact.waText)}`;

  const hero = `<section class="hero hero--video">
    <div class="hero__slide is-on">
      <div class="hero__fill" aria-hidden="true"><video class="hero__fillv" src="assets/video/hero-shop.mp4" muted loop playsinline preload="none" tabindex="-1" poster="${img('hero-shop-poster')}"></video></div>
      <video class="hero__clip" src="assets/video/hero-shop.mp4" poster="${img('hero-shop-poster')}" muted loop playsinline autoplay preload="metadata" aria-hidden="true" tabindex="-1"></video>
      <button class="hero__play" type="button" aria-label="${esc((C.home.hero.play)||'شغّل الفيديو')}" hidden><i aria-hidden="true"></i></button>
    </div>
    <div class="hero__content"><div class="hero__copy">
      <span class="hero__eyebrow">${esc(H.hero.eyebrow)}</span>
      <h1 class="hero__title">${esc(H.hero.title)}</h1>
      <p class="hero__sub">${esc(H.hero.sub)}</p>
      <div class="hero__cta">
        <a class="btn btn--dark" href="#occ">${esc(H.hero.primary)}</a>
        <a class="btn btn--ghost" href="${wa}" target="_blank" rel="noopener">${ICON.wa}${esc(H.hero.secondary)}</a>
      </div>
      <div class="hero__chips">
        <span class="chip">${ICON.cash}${esc(H.hero.chips[0])}</span>
        <span class="chip">${ICON.truck}${esc(H.hero.chips[1])}</span>
      </div>
    </div></div>
  </section>`;

  const occ = `<section class="occ" id="occ">
    <div class="occ__head">
      <div><span class="eyebrow">${esc(H.occ.eyebrow)}</span><h2>${esc(H.occ.title)}</h2></div>
      <p>${esc(H.occ.sub)}</p>
    </div>
    <div class="occ__grid">
      ${H.occ.items.map((o,i)=>`<a class="occ__tile${i<2?' occ__tile--wide':''}" href="collection.html?occ=${esc(o.key)}">
        <img src="${img(o.img)}" alt="" loading="${i<2?'eager':'lazy'}">
        <span class="occ__meta"><span class="occ__name">${esc(o.label)}</span></span>
      </a>`).join('')}
    </div>
  </section>`;

  const price = `<section class="priceband">
    <div class="priceband__head"><span class="eyebrow">${esc(H.price.eyebrow)}</span><h2>${esc(H.price.title)}</h2></div>
    <div class="priceband__grid">
      ${H.price.items.map((it,i)=>`<a class="pcard${i===0?' pcard--pink':''}" href="collection.html?price=${esc(it.key)}">
        <span><span class="pcard__label">${esc(it.label)}</span></span>
        <span class="pcard__arrow">${ICON.arrowR}</span>
      </a>`).join('')}
    </div>
  </section>`;

  const rail = (title,link,ids)=>{
    const list = ids.map(id=>byId(id)).filter(Boolean);
    return `<section class="rail">
    <div class="rail__head"><h2>${esc(title)}</h2><a class="link-u" href="collection.html?c=gifts">${esc(link)}</a></div>
    ${list.length ? `<div class="rail__track">${list.map(p=>card(p)).join('')}</div>
    <button class="rail__nav rail__nav--prev" aria-label="${esc(C.a11y.previous)}">${ICON.arrowL}</button>
    <button class="rail__nav rail__nav--next" aria-label="${esc(C.a11y.next)}">${ICON.arrowR}</button>`
    : `<div class="rail__empty"><span class="eyebrow">${esc(C.collection.emptyCatTitle||'')}</span><p>${esc(C.collection.emptyCatBody||'')}</p></div>`}
    </section>`;
  };

  const sig = `<section class="sig" id="card">
    <div class="sig__in">
      <div class="sig__art">
        <div class="sigcard">
          <span class="tag sigcard__tag">${ICON.heart}${esc(H.sig.tag)}</span>
          <div class="sigcard__note">
            <span class="sigcard__to">${esc(H.sig.sample.to)}</span>
            <p class="sigcard__msg">${esc(H.sig.sample.msg)}</p>
            <span class="sigcard__from">${esc(H.sig.sample.from)}</span>
          </div>
        </div>
      </div>
      <div class="sig__copy">
        <span class="eyebrow">${esc(H.sig.eyebrow)}</span>
        <h2>${esc(H.sig.title)}</h2>
        <p>${esc(H.sig.body)}</p>
        <ul class="sig__points">${H.sig.points.map(t=>`<li><span class="tag tag--sm">${ICON.heart}${esc(t)}</span></li>`).join('')}</ul>
        <a class="btn btn--dark" href="collection.html?c=sets">${esc(H.sig.cta)}</a>
      </div>
    </div>
  </section>`;

  const local = `<section class="local">
    <div class="local__in">
      <h2>${esc(H.local.title)}</h2>
      <div class="local__grid">
        ${H.local.items.map(it=>`<div class="local__item"><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div>`).join('')}
      </div>
      <div class="local__cta">
        <a class="btn btn--dark btn--wa" href="${wa}" target="_blank" rel="noopener">${ICON.wa}${esc(H.local.whatsapp)}</a>
        <span class="local__note">${esc(C.contact.whatsappNote)}</span>
      </div>
    </div>
  </section>`;

  $('#app').innerHTML = hero + occ + price
    + rail(H.railOne.title, H.railOne.link, window.SH_RAILS.one)
    + sig
    + rail(H.railTwo.title, H.railTwo.link, window.SH_RAILS.two)
    + local;

  $$('.rail').forEach(r=>{ const t=$('.rail__track',r), nx=$('.rail__nav--next',r), pv=$('.rail__nav--prev',r);
    if(!t||!nx||!pv) return; const step=()=>t.clientWidth/2;
    nx.onclick=()=>t.scrollBy({left:(document.dir==='rtl'?-step():step()),behavior:'smooth'});
    pv.onclick=()=>t.scrollBy({left:(document.dir==='rtl'?step():-step()),behavior:'smooth'}); });
  wireCards();
}

/* ---------- collection ---------- */
function collection(){
  const Cc = C.collection;
  const BANDS=['under-500','under-1000','over-1000'];
  let _c=q.get('c')||'all', _p=q.get('price')||'';
  if(BANDS.includes(_c)){ _p=_p||_c; _c='all'; }
  const state = { cat:_c, occ:q.get('occ')||'', price:_p, sort:0 };
  const catBanner = k => ({accessories:'cat-jewellery',jewellery:'cat-jewellery',flowers:'cat-candles',home:'cat-candles',boxes:'cat-sets',sets:'cat-sets',mugs:'cat-gifts',bags:'cat-gifts',perfumes:'cat-gifts','under-1000':'cat-gifts'}[k]||'cat-gifts');
  const occBanner = k => ({birthday:'cat-gifts',wedding:'cat-sets',thanks:'cat-keepsakes',baby:'cat-new',home:'cat-candles'}[k]||'cat-gifts');
  const FLT = new URLSearchParams(location.search).get('flt')||'C';
  let openGroup = '';
  const TYPES = ['gifts','bags','accessories','perfumes','flowers','mugs','boxes'];
  const VISIBLE = TYPES.filter(k=>window.SH_PRODUCTS.some(p=>(p.cats||[]).includes(k)));

  const heading = () => state.occ ? (Cc.occHeading[state.occ]||Cc.title)
                     : state.price ? (Cc.priceHeading[state.price]||Cc.title)
                     : (Cc.titles[state.cat]||Cc.title);
  const copyLine = () => state.occ ? (Cc.occCopy[state.occ]||Cc.description)
                      : state.price ? (Cc.priceCopy[state.price]||Cc.description)
                      : Cc.description;
  const shareUrl = () => {
    const ps = new URLSearchParams();
    ps.set('c', state.cat||'gifts');
    if(state.occ) ps.set('occ', state.occ);
    if(state.price) ps.set('price', state.price);
    if(window.SH && window.SH.LANG==='ar') ps.set('lang','ar');
    return 'collection.html?'+ps.toString();
  };
  const chip = (label,on,kind,key)=>`<button class="plp-chip${on?' is-on':''}" data-k="${kind}" data-v="${esc(key)}">${esc(label)}</button>`;
  const CHK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const fltGroup = (g,label,value,has,opts,key) => `<div class="flt-wrap" data-g="${g}">
        <button class="flt-btn${has?' has':''}${openGroup===g?' is-open':''}" data-g="${g}" aria-expanded="${openGroup===g?'true':'false'}" aria-haspopup="listbox"><em>${esc(label)}</em><span>${esc(value)}</span><i class="flt-cv" aria-hidden="true"></i></button>
        <div class="flt-menu${openGroup===g?' is-open':''}" role="listbox">${opts.map(([v,t])=>{
          const on = (g==='type') ? (v==='all' ? !TYPES.includes(state.cat) : state.cat===v)
                   : (g==='occ' ? state.occ===v : state.price===v);
          return `<button class="flt-opt${on?' is-on':''}" role="option" aria-selected="${on?'true':'false'}" data-k="${key}" data-v="${esc(v)}"><span>${esc(t)}</span>${CHK}</button>`}).join('')}<button class="flt-reset" data-r="${g}">${esc(Cc.clearOne||'مسح')}</button></div></div>`;

  function render(){
    let items = window.SH.filterProducts(state);
    if(state.sort===1) items=[...items].sort((a,b)=>a.price-b.price);
    if(state.sort===2) items=[...items].sort((a,b)=>b.price-a.price);
    if(state.sort===3) items=[...items].sort((a,b)=>(b.badge==='new')-(a.badge==='new'));

    const occChips = chip(Cc.allOccasions, !state.occ,'occ','') + window.SH.OCCASIONS.map(k=>chip(Cc.occHeading[k], state.occ===k,'occ',k)).join('');
    const priceChips = chip(Cc.allPrices, !state.price,'price','') + window.SH.PRICE_BANDS.map(k=>chip(Cc.priceHeading[k], state.price===k,'price',k)).join('');
    const typeSel = (state.occ||state.price) ? 'all' : state.cat;
    const typeChips = chip(Cc.allTypes, !TYPES.includes(typeSel),'cat','all') + TYPES.map(k=>chip(Cc.titles[k], typeSel===k,'cat',k)).join('');
    const bannerImg = state.occ ? occBanner(state.occ) : catBanner(state.cat);

    const catalogEmpty = !window.SH_PRODUCTS.length;
    const catEmpty = !catalogEmpty && state.cat && state.cat!=='all' && !state.occ && !state.price
      && !window.SH_PRODUCTS.some(p=>(p.cats||[]).includes(state.cat));
    const results = items.length
      ? `<section class="grid-products" id="grid">${items.map(p=>card(p)).join('')}</section>`
      : catalogEmpty
      ? `<section class="plp-empty"><div class="plp-empty__in">
           <span class="eyebrow">${esc(Cc.breadcrumb[1]||'')}</span>
           <h2>${esc(Cc.emptyCatTitle||Cc.emptyTitle)}</h2><p>${esc(Cc.emptyCatBody||Cc.emptyBody)}</p>
           <a class="btn btn--dark" href="https://wa.me/${esc(C.contact.whatsapp)}" target="_blank" rel="noopener">${esc(C.contact.whatsappLabel)}</a></div></section>`
      : catEmpty
      ? `<section class="plp-empty"><div class="plp-empty__in">
           <span class="eyebrow">${esc(Cc.titles[state.cat]||'')}</span>
           <h2>${esc(new URLSearchParams(location.search).get('empty')==='old'?(Cc.emptyTitle):(Cc.emptyCatTitle||Cc.emptyTitle))}</h2><p>${esc(new URLSearchParams(location.search).get('empty')==='old'?(Cc.emptyBody):(Cc.emptyCatBody||Cc.emptyBody))}</p>
           <a class="btn btn--dark" href="https://wa.me/${esc(C.contact.whatsapp)}" target="_blank" rel="noopener">${esc(C.contact.whatsappLabel)}</a></div></section>`
      : `<section class="plp-empty"><div class="plp-empty__in">
           <span class="eyebrow">${esc(Cc.filterOccasion)} · ${esc(Cc.filterPrice)}</span>
           <h2>${esc(Cc.emptyTitle)}</h2><p>${esc(Cc.emptyBody)}</p>
           <button class="btn btn--dark" id="clearall">${esc(Cc.emptyCta)}</button></div></section>`;

    $('#app').innerHTML = `
    <section class="plp-banner"><img src="${img(bannerImg)}" alt="">
      <div class="plp-banner__in">
        <div class="crumbs"><a href="index.html">${esc(C.a11y.home)}</a><span>/</span>${(state.cat==='all'||(!state.occ&&!state.price&&state.cat==='gifts'))?'':`<a href="collection.html">${esc(Cc.breadcrumb[1])}</a><span>/</span>`}<span>${esc(heading())}</span></div>
        <h1>${esc(heading())}</h1><p>${esc(copyLine())}</p>
      </div></section>
    ${catEmpty ? '' : `<section class="plp-filters flt-C">
      <div class="flt-btns">
        ${fltGroup('occ', Cc.filterOccasion, state.occ?Cc.occHeading[state.occ]:Cc.allOccasions, !!state.occ, [['',Cc.allOccasions],...window.SH.OCCASIONS.map(k=>[k,Cc.occHeading[k]])], 'occ')}
        ${fltGroup('price', Cc.filterPrice, state.price?Cc.priceHeading[state.price]:Cc.allPrices, !!state.price, [['',Cc.allPrices],...window.SH.PRICE_BANDS.map(k=>[k,Cc.priceHeading[k]])], 'price')}
        ${fltGroup('type', Cc.filterType, Cc.titles[state.cat]||Cc.allTypes, TYPES.includes(state.cat), [['all',Cc.allTypes],...TYPES.map(k=>[k,Cc.titles[k]])], 'cat')}
      </div>
    </section>`}
    ${catEmpty ? '' : `<div class="resultsbar"><span><em id="rcount">${items.length}</em> ${esc(items.length===1?Cc.resultsOne:Cc.resultsMany)}</span>
      <label class="sortsel"><span>${esc(Cc.sortLabel)}</span>
        <select id="sortsel">${Cc.sortOptions.map((o,i)=>`<option value="${i}"${i===state.sort?' selected':''}>${esc(o)}</option>`).join('')}</select></label></div>`}
    ${results}`;

    try{ history.replaceState(null,'',shareUrl()); }catch(e){}
    document.title = `${heading()} — ${C.brand.wordmark}`;
    const md=document.querySelector('meta[name="description"]'); if(md) md.setAttribute('content', copyLine());

    $$('.plp-chip').forEach(b=>b.onclick=()=>{
      const k=b.dataset.k, v=b.dataset.v;
      if(k==='cat') state.cat = (v==='all'?'all':v); else state[k]=v;
      render();
    });
    const cs=$('#sortsel'); if(cs) cs.onchange=()=>{ state.sort=+cs.value; render(); };
    $$('.flt-btn').forEach(b=>b.onclick=e=>{ e.stopPropagation();
      openGroup = openGroup===b.dataset.g ? '' : b.dataset.g; render(); });
    $$('.flt-opt').forEach(o=>o.onclick=e=>{ e.stopPropagation(); const k=o.dataset.k, v=o.dataset.v;
      if(k==='cat') state.cat=(v==='all'?'all':v); else state[k]=v; openGroup=''; render(); });
    $$('.flt-reset').forEach(r=>r.onclick=e=>{ e.stopPropagation(); const g=r.dataset.r;
      if(g==='occ') state.occ=''; else if(g==='price') state.price=''; else state.cat='all'; openGroup=''; render(); });
    window.__fltClose = ()=>{ if(openGroup){ openGroup=''; render(); } };
    const cl=$('#clearall'); if(cl) cl.onclick=()=>{ state.occ=''; state.price=''; state.cat='all'; render(); };
    wireCards();
  }
  render();
}


/* ---------- cart + order ---------- */
function cartPage(){
  const O = C.order, SO = window.SH_ORDER;
  const fmtNum=n=>window.SH.LANG==='ar'?String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d]):String(n);
  const all = cart.read();
  const rows = all.filter(it=>byId(it.id));
  if(rows.length !== all.length) cart.write(rows);
  const sub = rows.reduce((a,it)=>a+byId(it.id).price*it.qty,0);
  const wa = SO.whatsapp();
  const contact = SO.contact();
  const pays = SO.payments();
  const payLabels = O.payLabels || {};
  let payKey = pays.length ? pays[0].key : "";
  const payLabel = k => payLabels[k] || k;

  const itemRow = (it,i)=>{
    const p=byId(it.id), c=C.products[p.id]||{name:it.id};
    return `<li class="cartrow" data-i="${i}">
      <img class="cartrow__img" src="${img(p.img)}" alt="">
      <div class="cartrow__mid">
        <a class="cartrow__name" href="product.html?p=${esc(p.id)}">${esc(c.name)}</a>
        <span class="cartrow__meta">${esc(window.SH.colourName(it.colour||''))} · ${money(p.price)}</span>
        <div class="cartrow__qty">
          <button class="qtybtn" data-op="dec" aria-label="−">−</button><b>${it.qty}</b><button class="qtybtn" data-op="inc" aria-label="+">+</button>
        </div>
      </div>
      <div class="cartrow__end">
        <span class="cartrow__line">${money(p.price*it.qty)}</span>
        <button class="cartrow__rm" data-rm="1">${esc(O.remove)}</button>
      </div>
    </li>`;
  };

  if(!rows.length){
    $('#app').innerHTML = `
    <section class="plp-banner plp-banner--slim"><div class="plp-banner__in">
      <div class="crumbs"><a href="index.html">${esc(C.a11y.home)}</a><span>/</span><span>${esc(O.title)}</span></div>
      <h1>${esc(O.title)}</h1></div></section>
    <section class="plp-empty"><div class="plp-empty__in">
      <span class="eyebrow">${esc(O.title)}</span>
      <h2>${esc(O.empty)}</h2>
      <a class="btn btn--dark" href="collection.html">${esc(O.emptyCta)}</a></div></section>`;
    document.title = `${O.title} — ${C.brand.wordmark}`;
    return;
  }

  $('#app').innerHTML = `
  <section class="plp-banner plp-banner--slim"><div class="plp-banner__in">
    <div class="crumbs"><a href="index.html">${esc(C.a11y.home)}</a><span>/</span><span>${esc(O.title)}</span></div>
    <h1>${esc(O.title)}</h1></div></section>

  <section class="cart">
    <div class="cart__col">
      <h2 class="cart__h">${esc(O.itemsHead)}</h2>
      <ul class="cart__list">${rows.map(itemRow).join('')}</ul>

      <div class="cart__sum">
        <div class="cart__sumrow"><span>${esc(O.subtotal)}</span><b>${money(sub)}</b></div>
        <div class="cart__sumrow cart__sumrow--muted"><span>${esc(O.delivery)}</span><span>${esc(O.deliveryTbd)}</span></div>
        <div class="cart__sumrow cart__sumrow--total"><span>${esc(O.total)}</span><b>${money(sub)}</b></div>
        <p class="cart__cod">${esc(O.cod)}</p>
      </div>

      <div class="pay" id="pay">
        <h2 class="cart__h">${esc(O.payTitle)}</h2>
        <div class="pay__list" role="radiogroup" aria-label="${esc(O.payTitle)}">
          ${pays.map((p,i)=>`<label class="pay__opt${i===0?' is-on':''}">
            <input type="radio" name="pay" value="${esc(p.key)}"${i===0?' checked':''}>
            <span class="pay__mark" aria-hidden="true"></span>
            <span class="pay__text">${esc(payLabel(p.key))}</span>
          </label>`).join('')}
        </div>
        <p class="pay__hint" id="payhint"></p>
      </div>

      <form class="orderform" id="orderform" novalidate>
        <h2 class="cart__h">${esc(O.formTitle)}</h2>
        <p class="orderform__note">${esc(O.formNote)}</p>
        <div class="field"><label for="of-name">${esc(O.name)}</label>
          <input id="of-name" name="name" type="text" autocomplete="name" maxlength="60" placeholder="${esc(O.namePh)}"><span class="field__err" data-for="name"></span></div>
        <div class="field"><label for="of-phone">${esc(O.phone)}</label>
          <input id="of-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="${esc(O.phonePh)}"><span class="field__err" data-for="phone"></span></div>
        <div class="field"><label for="of-gov">${esc(O.gov)}</label>
          <select id="of-gov" name="gov"><option value="">${esc(O.govPh)}</option>${SO.governorates.map(g=>`<option value="${g[0]}">${esc(window.SH.LANG==='en'?g[2]:g[1])}</option>`).join('')}</select>
          <span class="field__err" data-for="gov"></span></div>
        <div class="field"><label for="of-address">${esc(O.address)}</label>
          <textarea id="of-address" name="address" rows="3" maxlength="220" placeholder="${esc(O.addressPh)}"></textarea><span class="field__err" data-for="address"></span></div>
        <div class="field"><label for="of-gift">${esc(O.giftNote)}</label>
          <textarea id="of-gift" name="gift" rows="2" maxlength="200" placeholder="${esc(O.giftNotePh)}"></textarea></div>
        <div class="field"><label for="of-note">${esc(O.note)}</label>
          <textarea id="of-note" name="note" rows="2" maxlength="300" placeholder="${esc(O.notePh)}"></textarea></div>
        <button class="btn btn--wa btn--full" id="of-send" type="submit">${ICON.wa}${esc(O.confirm)}</button>
      </form>
    </div>

    <aside class="cart__aside">
      <h2 class="cart__h">${esc(O.previewTitle)}</h2>
      <p class="cart__hint">${esc(O.previewHint)}</p>
      <pre class="orderpreview" id="orderpreview"></pre>
    </aside>
  </section>`;

  document.title = `${O.title} — ${C.brand.wordmark}`;

  const form=$('#orderform'), pv=$('#orderpreview');
  /* the details saved on «بياناتي» fill the form, so a repeat buyer types nothing */
  try{
    const me=JSON.parse(localStorage.getItem('sh-me')||'null');
    if(me) ['name','phone','gov','address'].forEach(k=>{ if(form.elements[k] && !form.elements[k].value && me[k]) form.elements[k].value=me[k]; });
  }catch(e){}
  const val=n=>{ const el=form.elements[n]; return el?String(el.value||'').trim():''; };

  const buildMessage = ()=>{
    const lines=[];
    lines.push(`${O.msgTitle} — ${C.brand.wordmark}`);
    lines.push('');
    lines.push(`${O.msgItems}:`);
    rows.forEach((it,i)=>{ const p=byId(it.id), c=C.products[p.id]||{name:it.id};
      lines.push(`${fmtNum(i+1)}. ${c.name} — ${fmtNum(it.qty)} × ${money(p.price)} = ${money(p.price*it.qty)}`); });
    lines.push('');
    lines.push(`${O.subtotal}: ${money(sub)}`);
    lines.push(`${O.delivery}: ${O.deliveryTbd}`);
    lines.push(`${O.total}: ${money(sub)}`);
    lines.push('');
    lines.push(`${O.msgCustomer}:`);
    lines.push(`${O.name}: ${val('name')||'—'}`);
    lines.push(`${O.phone}: ${val('phone')||'—'}`);
    lines.push(`${O.gov}: ${SO.govName(val('gov'),window.SH.LANG)||'—'}`);
    lines.push(`${O.address}: ${val('address')||'—'}`);
    if(val('gift')) lines.push(`${O.giftNote.replace(/\s*\(.*\)/,'')}: ${val('gift')}`);
    if(val('note')) lines.push(`${O.note.replace(/\s*\(.*\)/,'')}: ${val('note')}`);
    lines.push('');
    lines.push(`${O.msgPay}: ${payLabel(payKey)}`);
    if(SO.needsTransfer(payKey)){
      lines.push(`${O.msgPayTo}: ${contact}`);
      lines.push(O.msgPayShot);
    }
    return lines.join('\n');
  };

  const paintPreview=()=>{ if(pv) pv.textContent = buildMessage(); };

  const paintPay=()=>{
    $$('.pay__opt').forEach(l=>{
      const inp=l.querySelector('input');
      l.classList.toggle('is-on', !!inp && inp.checked);
    });
    const hint=$('#payhint');
    if(hint) hint.innerHTML = SO.needsTransfer(payKey)
      ? esc(String(O.payHintTransfer||'').replace('{n}','@@')).replace('@@', `<b>${esc(contact)}</b>`)
      : esc(O.payHintCod||'');
    paintPreview();
  };
  $$('.pay__opt input').forEach(inp=>inp.addEventListener('change',()=>{
    if(inp.checked){ payKey=inp.value; paintPay(); }
  }));

  const setErr=(k,msg)=>{ const e=form.querySelector(`.field__err[data-for="${k}"]`); if(e) e.textContent=msg||''; const inp=form.elements[k]; if(inp) inp.classList.toggle('is-bad', !!msg); };

  $$('.cartrow').forEach(li=>{
    const i=+li.dataset.i;
    li.querySelectorAll('.qtybtn').forEach(b=>b.onclick=()=>{
      const v=cart.read(); const it=v[i]; if(!it) return;
      if(b.dataset.op==='inc') it.qty=Math.min(typeof QTY_MAX==='number'?QTY_MAX:99, it.qty+1); else it.qty=Math.max(1,it.qty-1);
      cart.write(v); cartPage();
    });
    const rm=li.querySelector('.cartrow__rm');
    if(rm) rm.onclick=()=>{ const v=cart.read(); v.splice(i,1); cart.write(v); cartPage(); };
  });

  form.addEventListener('input',paintPreview);
  form.addEventListener('change',paintPreview);
  form.addEventListener('submit',e=>{
    e.preventDefault();
    let ok=true;
    if(val('name').length<2){ setErr('name',O.errName); ok=false; } else setErr('name','');
    if(!SO.phoneOk(val('phone'))){ setErr('phone',O.errPhone); ok=false; } else setErr('phone','');
    if(!val('gov')){ setErr('gov',O.errGov); ok=false; } else setErr('gov','');
    if(val('address').length<5){ setErr('address',O.errAddress); ok=false; } else setErr('address','');
    if(!ok){ const first=form.querySelector('.is-bad'); if(first) first.focus(); return; }
    paintPreview();
    const msg=buildMessage();
    /* keep the order and the details in this browser: «بياناتي» lists them */
    try{
      const order={ts:Date.now(), items:rows.map(it=>({id:it.id,qty:it.qty,colour:it.colour})), total:sub, pay:payKey, msg};
      const all=JSON.parse(localStorage.getItem('sh-orders')||'[]');
      all.unshift(order);
      localStorage.setItem('sh-orders', JSON.stringify(all.slice(0,10)));
      localStorage.setItem('sh-me', JSON.stringify({name:val('name'),phone:val('phone'),gov:val('gov'),address:val('address')}));
    }catch(err){}
    const url=`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`;
    window.open(url,'_blank','noopener');
  });

  paintPay();
}

/* ---------- the simple pages: branches, wishlist, my details, help ---------- */
function simplePage(title, bodyHtml){
  return `<section class="plp-banner plp-banner--slim"><div class="plp-banner__in">
    <div class="crumbs"><a href="index.html">${esc(C.a11y.home)}</a><span>/</span><span>${esc(title)}</span></div>
    <h1>${esc(title)}</h1></div></section>
  <section class="pgs"><div class="pgs__in">${bodyHtml}</div></section>`;
}
const waHref = txt => `https://wa.me/${C.contact.whatsapp}?text=${encodeURIComponent(txt)}`;

function branchesPage(){
  const Pg = C.pages.branches;
  const row = (label,value)=>`<div class="pgcard__row"><span class="pgcard__k">${esc(label)}</span>
      <b class="pgcard__v${value?'':' is-empty'}">${esc(value||Pg.pending)}</b></div>`;
  const map = Pg.addressValue
    ? `<a class="btn btn--oline" href="https://maps.google.com/?q=${encodeURIComponent(Pg.addressValue+' '+Pg.city)}" target="_blank" rel="noopener">${esc(Pg.mapLabel||'Map')}</a>`
    : '';
  $('#app').innerHTML = simplePage(Pg.title, `
    <span class="eyebrow">${esc(Pg.eyebrow)}</span>
    <p class="pgs__lead">${esc(Pg.lead)}</p>
    <div class="pgcard">
      <div class="pgcard__row"><span class="pgcard__k">${esc(C.header.stores)}</span><b class="pgcard__v">${esc(Pg.city)}</b></div>
      ${row(Pg.addressLabel, Pg.addressValue)}
      ${row(Pg.hoursLabel, Pg.hoursValue)}
    </div>
    <div class="pgs__cta">
      <a class="btn btn--wa" href="${waHref(C.contact.waText)}" target="_blank" rel="noopener">${ICON.wa}${esc(Pg.whatsapp)}</a>
      <a class="btn btn--oline" href="tel:${esc(window.SH_CONFIG.order.contact)}">${esc(Pg.call)}</a>
      ${map}
    </div>
    <p class="pgs__back"><a class="link-u" href="collection.html">${esc(Pg.back)}</a></p>`);
  document.title = `${Pg.title} — ${C.brand.wordmark}`;
}

function wishlistPage(){
  const Pg = C.pages.wishlist;
  const ids = wish.read();
  if(!ids.length){
    $('#app').innerHTML = `<section class="plp-banner plp-banner--slim"><div class="plp-banner__in">
        <div class="crumbs"><a href="index.html">${esc(C.a11y.home)}</a><span>/</span><span>${esc(Pg.title)}</span></div>
        <h1>${esc(Pg.title)}</h1></div></section>
      <section class="plp-empty"><div class="plp-empty__in">
        <span class="eyebrow">${esc(Pg.eyebrow)}</span>
        <h2>${esc(Pg.empty)}</h2>
        <a class="btn btn--dark" href="collection.html">${esc(Pg.emptyCta)}</a></div></section>`;
    document.title = `${Pg.title} — ${C.brand.wordmark}`;
    return;
  }
  const rows = ids.map(id=>{
    const p=byId(id), c=C.products[p.id]||{name:p.id,desc:''};
    return `<li class="wrow" data-id="${esc(p.id)}">
      <a class="wrow__media" href="product.html?p=${esc(p.id)}"><img src="${img(p.img)}" alt="${esc(c.name)}"></a>
      <div class="wrow__mid">
        <a class="wrow__name" href="product.html?p=${esc(p.id)}">${esc(c.name)}</a>
        <span class="wrow__price">${money(p.price)}</span>
        <div class="wrow__acts">
          <button class="btn btn--dark btn--sm" data-add="${esc(p.id)}">${esc(Pg.add)}</button>
          <button class="wrow__rm" data-rm="${esc(p.id)}">${esc(Pg.remove)}</button>
        </div>
      </div>
    </li>`;
  }).join('');
  $('#app').innerHTML = simplePage(Pg.title, `
    <span class="eyebrow">${esc(Pg.eyebrow)}</span>
    <p class="pgs__lead">${esc(Pg.lead)}</p>
    <ul class="wlist">${rows}</ul>
    <p class="pgs__back"><a class="link-u" href="collection.html">${esc(Pg.emptyCta)}</a></p>`);
  document.title = `${Pg.title} — ${C.brand.wordmark}`;
  $$('[data-add]').forEach(b=>b.onclick=()=>{ const p=byId(b.dataset.add); cart.add(p.id, p.colours[0]); b.textContent=Pg.added; setTimeout(()=>{b.textContent=Pg.add;},1400); });
  $$('[data-rm]').forEach(b=>b.onclick=()=>{ wish.write(wish.read().filter(id=>id!==b.dataset.rm)); wishlistPage(); });
}

function accountPage(){
  const Pg = C.pages.account, SO = window.SH_ORDER;
  const me = (()=>{ try{ return JSON.parse(localStorage.getItem('sh-me')||'null')||{}; }catch(e){ return {}; } })();
  const orders = (()=>{ try{ return JSON.parse(localStorage.getItem('sh-orders')||'[]'); }catch(e){ return []; } })();
  const fmtDate = ts => new Date(ts).toLocaleDateString(window.SH.LANG==='ar'?'ar-EG':'en-GB',{day:'numeric',month:'long',year:'numeric'});
  const orderRows = orders.length ? orders.map((o,i)=>`<li class="orow">
      <div class="orow__top"><b>${esc(fmtDate(o.ts))}</b><span>${money(o.total)}</span></div>
      <p class="orow__items">${o.items.map(it=>{const p=byId(it.id); const c=p?(C.products[p.id]||{name:it.id}):null; return c?`${esc(c.name)} × ${it.qty}`:'';}).filter(Boolean).join(' · ')}</p>
      <p class="orow__meta">${esc(Pg.payment)}: ${esc((C.order.payLabels||{})[o.pay]||o.pay)}</p>
      <a class="btn btn--wa btn--sm" href="${waHref(o.msg||'')}" target="_blank" rel="noopener">${ICON.wa}${esc(Pg.reorder)}</a>
    </li>`).join('') : `<li class="orow orow--empty">${esc(Pg.noOrders)}</li>`;
  $('#app').innerHTML = simplePage(Pg.title, `
    <span class="eyebrow">${esc(Pg.eyebrow)}</span>
    <p class="pgs__lead">${esc(Pg.lead)}</p>
    <form class="orderform pgform" id="meform" novalidate>
      <h2 class="cart__h">${esc(Pg.formTitle)}</h2>
      <div class="field"><label for="me-name">${esc(C.order.name)}</label>
        <input id="me-name" name="name" type="text" autocomplete="name" maxlength="60" value="${esc(me.name||'')}" placeholder="${esc(C.order.namePh)}"></div>
      <div class="field"><label for="me-phone">${esc(C.order.phone)}</label>
        <input id="me-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="16" value="${esc(me.phone||'')}" placeholder="${esc(C.order.phonePh)}"></div>
      <div class="field"><label for="me-gov">${esc(C.order.gov)}</label>
        <select id="me-gov" name="gov"><option value="">${esc(C.order.govPh)}</option>${SO.governorates.map(g=>`<option value="${g[0]}"${me.gov===g[0]?' selected':''}>${esc(window.SH.LANG==='en'?g[2]:g[1])}</option>`).join('')}</select></div>
      <div class="field"><label for="me-address">${esc(C.order.address)}</label>
        <textarea id="me-address" name="address" rows="3" maxlength="220" placeholder="${esc(C.order.addressPh)}">${esc(me.address||'')}</textarea></div>
      <button class="btn btn--dark btn--full" type="submit">${esc(Pg.save)}</button>
      <p class="pgform__ok" id="meok" hidden>${esc(Pg.saved)}</p>
    </form>
    <h2 class="cart__h pgs__h">${esc(Pg.ordersTitle)}</h2>
    <ul class="olist">${orderRows}</ul>
    ${orders.length?`<button class="link-u pgs__clear" id="clearorders">${esc(Pg.clear)}</button>`:''}
    <p class="pgs__back"><a class="link-u" href="cart.html">${esc(C.order.title)}</a></p>`);
  document.title = `${Pg.title} — ${C.brand.wordmark}`;
  const f=$('#meform');
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const v=n=>String(f.elements[n].value||'').trim();
    try{ localStorage.setItem('sh-me', JSON.stringify({name:v('name'),phone:v('phone'),gov:v('gov'),address:v('address')})); }catch(err){}
    const ok=$('#meok'); if(ok){ ok.hidden=false; setTimeout(()=>{ ok.hidden=true; },2000); }
  });
  const cl=$('#clearorders');
  if(cl) cl.onclick=()=>{ try{ localStorage.removeItem('sh-orders'); }catch(e){} accountPage(); };
}

function helpPage(){
  const Pg = C.pages.help, n = String(window.SH_CONFIG.order.contact);
  const block = (t,b)=>`<div class="pgsec"><h2>${esc(t)}</h2><p>${esc(b)}</p></div>`;
  $('#app').innerHTML = simplePage(Pg.title, `
    <span class="eyebrow">${esc(Pg.eyebrow)}</span>
    <p class="pgs__lead">${esc(Pg.lead)}</p>
    ${block(Pg.payTitle, String(Pg.payBody).replace('{n}', n))}
    ${block(Pg.shipTitle, Pg.shipBody)}
    ${block(Pg.backTitle, Pg.backBody)}
    ${block(Pg.careTitle, Pg.careBody)}
    <div class="pgs__cta">
      <a class="btn btn--wa" href="${waHref(C.contact.waText)}" target="_blank" rel="noopener">${ICON.wa}${esc(Pg.orderCta)}</a>
      <a class="btn btn--oline" href="cart.html">${esc(Pg.cartCta)}</a>
    </div>`);
  document.title = `${Pg.title} — ${C.brand.wordmark}`;
}

function policyPage(key){
  const Pg = C.policy[key];
  const filled = Pg.sections.some(x=>x.body && String(x.body).trim());
  const body = Pg.sections.map(x=>`<div class="pgsec"><h2>${esc(x.h)}</h2>${x.body?`<p>${esc(x.body)}</p>`:''}</div>`).join('');
  $('#app').innerHTML = simplePage(Pg.title, `
    <span class="eyebrow">${esc(Pg.eyebrow)}</span>
    <p class="pgs__lead">${esc(Pg.lead)}</p>
    ${filled?'':`<p class="pgs__empty">${esc(Pg.empty)}</p>`}
    ${body}`);
  document.title = `${Pg.title} — ${C.brand.wordmark}`;
}
function termsPage(){ policyPage('terms'); }
function privacyPage(){ policyPage('privacy'); }
function cookiesPage(){ policyPage('cookies'); }

/* ---------- product ---------- */
function product(){
  const id=q.get('p')||'';
  const p=byId(id);
  if(!p){
    const Cc2=C.collection;
    $('#app').innerHTML=`<section class="plp-banner"><img src="${img('cat-gifts')}" alt="">
      <div class="plp-banner__in"><div class="crumbs"><a href="index.html">${esc(C.a11y.home)}</a><span>/</span><span>${esc(Cc2.title)}</span></div>
      <h1>${esc(Cc2.emptyCatTitle||Cc2.emptyTitle)}</h1></div></section>
      <section class="plp-empty"><div class="plp-empty__in">
        <span class="eyebrow">${esc(Cc2.breadcrumb[1]||'')}</span>
        <h2>${esc(Cc2.emptyCatTitle||Cc2.emptyTitle)}</h2><p>${esc(Cc2.emptyCatBody||Cc2.emptyBody)}</p>
        <a class="btn btn--dark" href="collection.html">${esc(Cc2.allTypes)}</a></div></section>`;
    document.title=`${Cc2.title} — ${C.brand.wordmark}`;
    return;
  }
  const c=C.products[p.id]||{name:p.id,desc:''}, d=C.productDetail[p.id]||{};
  const others=P.filter(x=>x.id!==p.id).slice(0,6);
  const catLabel=C.collection.titles[p.cats[0]]||C.collection.titles.gifts;
  const P2=C.product;
  const waHref=`https://wa.me/${C.contact.whatsapp}?text=${encodeURIComponent(P2.waMsg.replace('{name}',c.name).replace('{price}',money(p.price)))}`;
  const papers=[['blush','paper--blush'],['ivory','paper--ivory'],['black','paper--black']];
  const fmtNum=n=>window.SH.LANG==='ar'?String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d]):String(n);

  $('#app').innerHTML=`
  <section class="pdp"><div class="pdp__in">
    <div class="pdp__thumbs">${`<button class="is-on"><img src="${img(p.img)}" alt=""></button>`}</div>
    <div class="pdp__stage"><img src="${img(p.img)}" alt="${esc(c.name)}" id="stageimg"></div>
    <div class="pdp__info">
      <div class="crumbs"><a href="index.html">${esc(C.a11y.home)}</a><span>/</span><a href="collection.html?c=${esc(p.cats[0])}">${esc(catLabel)}</a><span>/</span><span>${esc(c.name)}</span></div>
      <h1 class="pdp__title">${esc(c.name)}</h1><p class="pdp__desc">${esc(c.desc)}</p><p class="pdp__price">${money(p.price)}</p>
      <div class="pdp__label">${esc(P2.colour)}</div>
      <div class="swatches">${p.colours.map((col,i)=>`<button class="swatch${i===0?' is-on':''}" data-col="${esc(col)}"><img src="${img(p.img)}" alt=""><span>${esc(window.SH.colourName(col))}</span></button>`).join('')}</div>
      <div class="pdp__local">
        <div class="pdp__local-item">${ICON.cash}<div><h4>${esc(P2.codTitle)}</h4><p>${esc(P2.codNote)}</p></div></div>
        <div class="pdp__local-item">${ICON.truck}<div><h4>${esc(P2.shipTitle)}</h4><p>${esc(P2.shipNote)}</p></div></div>
      </div>
      <div class="pdp__buy">
        <button class="btn btn--dark btn--full" id="add">${esc(P2.addToBag)}</button>
        <a class="btn btn--wa btn--full" href="${waHref}" target="_blank" rel="noopener">${ICON.wa}${esc(P2.orderWa)}</a>
      </div>
      <div class="expert">${ICON.spark}<div><h4>${esc(P2.expertTitle)}</h4><p>${esc(P2.expertBody)}</p></div></div>
      <div style="margin-top:18px">
        <div class="acc is-open"><button class="acc__h">${esc(P2.detailsTitle)}${ICON.chevD}</button><div class="acc__b">${esc(d.body||'')}<div class="meta"><span>${esc(P2.materialLabel)}</span><span>${esc(d.material||'')}</span><span>${esc(P2.sizeLabel)}</span><span>${esc(d.size||'')}</span><span>${esc(P2.articleNo)}</span><span>SH-${p.id.toUpperCase()}</span></div></div></div>
        <div class="acc"><button class="acc__h">${esc(P2.shippingTitle)}${ICON.chevD}</button><div class="acc__b">${esc(P2.shippingBody)}</div></div>
        <div class="acc"><button class="acc__h">${esc(P2.careTitle)}${ICON.chevD}</button><div class="acc__b">${esc(P2.careBody)}</div></div>
        <div class="acc"><button class="acc__h">${esc(P2.giftTitle)}${ICON.chevD}</button><div class="acc__b">${esc(P2.giftBody)}</div></div>
      </div>
    </div></div></section>

  <section class="cardstep" id="card">
    <div class="cardstep__head">
      <span class="eyebrow">${esc(P2.cardEyebrow)}</span>
      <h2>${esc(P2.cardTitle)}</h2>
      <p>${esc(P2.cardNote)}</p>
    </div>
    <div class="cardstep__in">
      <div class="cardstep__form">
        <div class="cstep"><span class="cstep__label">${esc(P2.cardPaper)}</span>
          <div class="paperpick">${papers.map((pr,i)=>`<button class="paperpick__b${i===0?' is-on':''}" data-paper="${pr[0]}" aria-label="${esc(P2.cardPapers[i])}"><i class="${pr[1]}"></i><span>${esc(P2.cardPapers[i])}</span></button>`).join('')}</div></div>
        <label class="cstep"><span class="cstep__label">${esc(P2.cardTo)}</span>
          <input id="c-to" maxlength="24" placeholder="${esc(P2.cardToPlaceholder)}" autocomplete="off"></label>
        <label class="cstep"><span class="cstep__label">${esc(P2.cardMsg)}</span>
          <textarea id="c-msg" maxlength="140" rows="3" placeholder="${esc(P2.cardMsgPlaceholder)}"></textarea>
          <span class="cstep__count"><em id="c-count">0</em>/${fmtNum(140)}</span></label>
        <label class="cstep"><span class="cstep__label">${esc(P2.cardFrom)}</span>
          <input id="c-from" maxlength="24" placeholder="${esc(P2.cardFromPlaceholder)}" autocomplete="off"></label>
      </div>
      <div class="cardstep__preview">
        <span class="cstep__label">${esc(P2.cardPreview)}</span>
        <div class="sigcard sigcard--preview" id="pv" data-paper="blush">
          <span class="tag sigcard__tag">${ICON.heart}${esc(C.home.sig.tag)}</span>
          <div class="sigcard__note">
            <span class="sigcard__to" id="pv-to">${esc(P2.cardTo)}: —</span>
            <p class="sigcard__msg" id="pv-msg">${esc(P2.cardEmpty)}</p>
            <span class="sigcard__from" id="pv-from">${esc(P2.cardFrom)}: —</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="sec-title"><h2>${esc(P2.related)}</h2></div>
  <section class="rail"><div class="rail__head"><span></span><a class="link-u" href="collection.html?c=gifts">${esc(C.home.railOne.link)}</a></div>
    <div class="rail__track">${others.map(x=>card(x)).join('')}</div></section>`;

  document.title = `${c.name} — ${C.brand.wordmark}`;
  const md=document.querySelector('meta[name="description"]'); if(md) md.setAttribute('content', `${c.name}. ${c.desc}`);

  let colour=p.colours[0];
  const cardState={paper:'blush', to:'', msg:'', from:''};
  const pvTo=$('#pv-to'), pvMsg=$('#pv-msg'), pvFrom=$('#pv-from'), pv=$('#pv'), cnt=$('#c-count');

  const paint=()=>{
    pv.dataset.paper=cardState.paper;
    pvTo.textContent = cardState.to ? `${P2.cardTo}: ${cardState.to}` : `${P2.cardTo}: —`;
    pvMsg.textContent = cardState.msg || P2.cardEmpty;
    pvMsg.classList.toggle('is-empty', !cardState.msg);
    pvFrom.textContent = cardState.from ? `${P2.cardFrom}: ${cardState.from}` : `${P2.cardFrom}: —`;
    if(cnt) cnt.textContent = fmtNum(cardState.msg.length);
  };
  $$('.paperpick__b').forEach(b=>b.onclick=()=>{ $$('.paperpick__b').forEach(x=>x.classList.remove('is-on')); b.classList.add('is-on'); cardState.paper=b.dataset.paper; paint(); });
  $('#c-to').oninput=e=>{ cardState.to=e.target.value; paint(); };
  $('#c-from').oninput=e=>{ cardState.from=e.target.value; paint(); };
  $('#c-msg').oninput=e=>{ cardState.msg=e.target.value; paint(); };
  paint();

  $$('.swatch').forEach(b=>b.onclick=()=>{ $$('.swatch').forEach(x=>x.classList.remove('is-on')); b.classList.add('is-on'); colour=b.dataset.col; });
  $$('.pdp__thumbs button').forEach(b=>b.onclick=()=>{ $$('.pdp__thumbs button').forEach(x=>x.classList.remove('is-on')); b.classList.add('is-on'); });
  $('#add').onclick=()=>{
    const card = cardState.msg.trim() ? {paper:cardState.paper, to:cardState.to.trim(), msg:cardState.msg.trim(), from:cardState.from.trim()} : null;
    cart.add(p.id, colour, card);
  };
  $$('.acc__h').forEach(h=>h.onclick=()=>h.closest('.acc').classList.toggle('is-open'));
  wireCards();
}

/* ---------- search ---------- */
function search(){
  const raw=(q.get('q')||'').trim();
  const tokens=raw.toLowerCase().split(/\s+/).filter(Boolean);
  const Cc=C.collection, Cs=C.search;
  const hay=p=>{
    const pc=C.products[p.id];
    const occ=(p.occ||[]).map(k=>Cc.occHeading[k]||'').join(' ');
    const types=p.cats.map(k=>Cc.titles[k]||'').join(' ');
    const bands=p.price<500?Cc.priceHeading['under-500']:p.price<1000?Cc.priceHeading['under-1000']:Cc.priceHeading['over-1000'];
    return `${pc.name} ${pc.desc} ${occ} ${types} ${bands} ${p.price}`.toLowerCase();
  };
  const list = tokens.length ? P.filter(p=>{ const h=hay(p); return tokens.every(t=>h.includes(t)); }) : [];

  const occChips = window.SH.OCCASIONS.map(k=>`<a class="plp-chip" href="collection.html?occ=${k}">${esc(Cc.occHeading[k])}</a>`).join('');
  const ideaChips = Cs.ideas.map(t=>`<a class="plp-chip" href="search.html?q=${encodeURIComponent(t)}">${esc(t)}</a>`).join('');

  const head = `<section class="searchhead">
    <h1>${esc(Cs.title)}</h1>
    <form class="searchform" id="sf"><input name="q" value="${esc(raw)}" placeholder="${esc(C.header.searchPlaceholder)}" aria-label="${esc(C.header.search)}"><button class="btn btn--dark" type="submit">${esc(C.header.searchSubmit)}</button></form>
    <p>${esc(Cs.hint)}</p></section>`;

  const ideas = `<section class="searchideas">
    <div class="plp-fgroup"><span class="plp-flabel">${esc(Cs.byOccasion)}</span><div class="plp-chips">${occChips}</div></div>
    <div class="plp-fgroup"><span class="plp-flabel">${esc(Cs.byIdea)}</span><div class="plp-chips">${ideaChips}</div></div></section>`;

  const body = tokens.length
    ? `<div class="resultsbar"><span><em>${list.length}</em> ${esc(list.length===1?Cs.foundOne:Cs.foundMany)}</span>
        <span class="resultsbar__for">${esc(Cs.resultsFor)} “${esc(raw)}”</span>
        <a class="link-u" href="search.html">${esc(Cs.clear)}</a></div>
       <section class="grid-products" id="grid">${list.length?list.map(p=>card(p)).join('')
        :`<div class="plp-empty" style="grid-column:1/-1"><div class="plp-empty__in">
            <h2>${esc(Cs.noResults)}</h2><p>${esc(Cs.suggestion)}</p>
            <a class="btn btn--dark" href="collection.html?c=gifts">${esc(Cc.emptyCta)}</a></div></div>`}</section>`
    : '';

  $('#app').innerHTML = head + ideas + body;
  $('#sf').onsubmit=e=>{ e.preventDefault(); const v=$('#sf input').value.trim(); location.href = v? 'search.html?q='+encodeURIComponent(v) : 'search.html'; };
  wireCards();
}


/* the shop clip in the hero: muted autoplay, poster still under reduced motion,
   and a tap-to-play fallback for browsers that refuse autoplay */
function heroVideo(){
  const v=document.querySelector('.hero__clip'); if(!v) return;
  const btn=document.querySelector('.hero__play');
  const fill=document.querySelector('.hero__fillv');
  const show=()=>{ if(btn) btn.hidden=false; };
  const hide=()=>{ if(btn) btn.hidden=true; };
  const start=(el)=>{ if(!el) return;
    el.muted=true; el.defaultMuted=true; el.setAttribute('muted',''); el.playsInline=true;
    try{ const pr=el.play(); if(pr&&pr.catch) pr.catch(()=>{}); }catch(e){}
  };
  const attempt=()=>{
    v.muted=true; v.defaultMuted=true; v.setAttribute('muted','');
    let pr;
    try{ pr=v.play(); }catch(e){ show(); return; }
    if(pr&&pr.then){ pr.then(()=>{ hide(); start(fill); }).catch(()=>{ show(); }); }
    else { hide(); start(fill); }
  };
  attempt();
  if(btn) btn.addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); attempt(); });
  /* the first gesture anywhere unlocks playback (iOS Low Power Mode) */
  ['pointerdown','touchstart','click','keydown'].forEach(ev=>
    document.addEventListener(ev,()=>{ if(v.paused) attempt(); },{passive:true}));
  /* keep trying quietly while the page is visible */
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&v.paused) attempt(); });
}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded',()=>{
  window.SH.renderHeader(); window.SH.renderFooter(); window.SH.renderDrawer();
  mobileMenu(); newsletter(); scrollHeader();
  const page=document.body.dataset.page;
  ({home,collection,product,search,cart:cartPage,branches:branchesPage,wishlist:wishlistPage,account:accountPage,help:helpPage,
    terms:termsPage,privacy:privacyPage,cookies:cookiesPage}[page]||(()=>{}))();
  heroVideo();
});
})();
