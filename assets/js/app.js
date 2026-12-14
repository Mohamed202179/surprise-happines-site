/* surprise_happines — storefront behaviour. Copy comes from copy.js, products from data.js. */
(function(){
const C = (window.SH_COPY.en), P = window.SH_PRODUCTS, R = window.SH_RAILS;
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const img = n => `assets/img/${n}.jpg`;
const money = n => n.toLocaleString('en-US') + ' EGP';
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const byId = id => P.find(p=>p.id===id);

const ICON = {
  heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.6-7-9.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 7 3.4C19 15.4 12 20 12 20z"/></svg>',
  search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
  user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c1.2-3.6 4-5.4 7-5.4S17.8 16.4 19 20"/></svg>',
  bag:'<svg viewBox="0 0 24 24"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9.5 8V6.5a2.5 2.5 0 0 1 5 0V8"/></svg>',
  pin:'<svg viewBox="0 0 24 24"><path d="M12 21s6-6.2 6-11a6 6 0 1 0-12 0c0 4.8 6 11 6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
  menu:'<svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
  close:'<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  chev:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
  chevD:'<svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg>',
  arrowL:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  arrowR:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
  truck:'<svg viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg>',
  returns:'<svg viewBox="0 0 24 24"><path d="M4 10a8 8 0 1 1 2 6"/><path d="M4 5v5h5"/></svg>',
  shield:'<svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3z"/></svg>',
  spark:'<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>'
};
const MARK = '<svg class="h-brand__mark" viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="#25262B" stroke-width="1.5" stroke-linejoin="round"><rect x="8" y="15" width="24" height="18" fill="#FB9FAC"/><rect x="6" y="11" width="28" height="5" fill="#F45E7B"/><path d="M20 11v22"/><path d="M20 11c-2.4-5.4-9.5-4.6-8.4-.6.8 3 8.4.6 8.4.6zM20 11c2.4-5.4 9.5-4.6 8.4-.6-.8 3-8.4.6-8.4.6z"/><path d="M25 18h7v7.5L28.5 27 25 25.5z" fill="#fff"/></g><path d="M28.5 20.2c1.5 0 2.2 1.2 1.6 2.4l-1.6 2.4-1.6-2.4c-.6-1.2.1-2.4 1.6-2.4z" fill="#F45E7B"/></svg>';

/* ---------------- cart ---------------- */
const cart = {
  read(){ try{ return JSON.parse(localStorage.getItem('sh-bag')||'[]'); }catch(e){ return []; } },
  write(v){ localStorage.setItem('sh-bag', JSON.stringify(v)); paintCount(); paintDrawer(); },
  add(id, colour){ const v=this.read(); const k=v.find(x=>x.id===id&&x.colour===colour); if(k) k.qty++; else v.push({id,colour,qty:1}); this.write(v); openDrawer(); },
  remove(i){ const v=this.read(); v.splice(i,1); this.write(v); }
};
function paintCount(){ const n=cart.read().reduce((a,b)=>a+b.qty,0); $$('.bag-count').forEach(e=>{ e.textContent=n; e.style.display=n?'block':'none'; }); }

/* ---------------- header ---------------- */
function renderHeader(){
  const ann = C.announcement.map((t,i)=>`<div class="ann__item${i===0?' is-on':''}">${esc(t)}</div>`).join('');
  const nav = C.nav.map(n=>`<li><a href="${n.href}" data-nav="${esc(n.label)}"${n.mega?' data-mega="1"':''}>${esc(n.label)}</a></li>`).join('');
  const h = document.createElement('header');
  h.className='site-header is-clear';
  h.innerHTML = `
  <div class="announcement"><div class="ann__track">${ann}</div><button class="ann__close" aria-label="${esc(C.a11y.close)}">&times;</button></div>
  <div class="header-main">
    <div class="h-left">
      <span><i class="flag"></i><span class="h-left__country">${esc(C.header.country)}</span></span>
      <span class="h-left__stores">${esc(C.header.stores)}</span>
    </div>
    <a class="h-brand" href="index.html" aria-label="${esc(C.brand.wordmark)}"><img class="h-brand__logo" src="assets/img/logo-mark.png" alt="" aria-hidden="true"><span class="h-brand__word">${esc(C.brand.wordmark)}</span></a>
    <div class="h-right">
      <span class="txt">${esc(C.header.account)}</span>
      <button class="icon-btn burger" aria-label="${esc(C.a11y.openMenu)}">${ICON.menu}</button>
      <a class="icon-btn wish" href="#" aria-label="${esc(C.header.wishlist)}">${ICON.heart}</a>
      <a class="icon-btn" href="search.html" aria-label="${esc(C.header.search)}">${ICON.search}</a>
      <button class="icon-btn js-bag" aria-label="${esc(C.header.bag)}">${ICON.bag}<span class="bag-count" style="display:none">0</span></button>
    </div>
    <nav class="h-nav"><ul>${nav}</ul></nav>
  </div>`;
  document.body.prepend(h);
  const mega = document.createElement('div'); mega.className='mega'; mega.id='mega';
  document.body.appendChild(mega);

  // announcement rotation
  const items = $$('.ann__item', h); let ai=0;
  if(items.length>1) setInterval(()=>{ items[ai].classList.remove('is-on'); ai=(ai+1)%items.length; items[ai].classList.add('is-on'); }, 6000);
  $('.ann__close', h).onclick = e => e.target.closest('.announcement').remove();

  // mega menu
  let closeT;
  function openMega(key){
    const item = C.nav.find(n=>n.label===key); if(!item||!item.mega) return;
    const m = item.mega;
    const cols = m.columns.map(col=>`<div><h4>${esc(col.title)}</h4><ul>${col.links.map(l=>`<li><a href="${l.href}">${esc(l.label)}</a></li>`).join('')}</ul></div>`).join('');
    mega.innerHTML = `<div class="mega__in">${cols}<div class="mega__promo"><a href="${m.promo.href}"><img src="${img(m.promo.img)}" alt=""><h5>${esc(m.promo.title)}</h5><p>${esc(m.promo.text)}</p><span class="link-u">${esc(m.promo.cta)}</span></a></div></div>`;
    mega.style.top = h.offsetHeight + 'px';
    mega.classList.add('is-open'); clearTimeout(closeT);
    $$('.h-nav a', h).forEach(a=>a.classList.toggle('is-active', a.dataset.nav===key));
  }
  function closeMega(){ mega.classList.remove('is-open'); $$('.h-nav a',h).forEach(a=>a.classList.remove('is-active')); }
  $$('.h-nav a', h).forEach(a=>{
    a.addEventListener('mouseenter', ()=> a.dataset.mega ? openMega(a.dataset.nav) : (clearTimeout(closeT), closeMega()));
    a.addEventListener('focus', ()=> a.dataset.mega && openMega(a.dataset.nav));
  });
  [h, mega].forEach(n=>{
    n.addEventListener('mouseleave', ()=>{ closeT=setTimeout(closeMega, 140); });
    n.addEventListener('mouseenter', ()=> clearTimeout(closeT));
  });
  $('.burger', h).onclick = ()=> document.body.classList.add('mmenu-open') || $('#mmenu').classList.add('is-open');
  $$('.js-bag').forEach(b=>b.onclick=openDrawer);
  paintCount();
}

/* ---------------- footer ---------------- */
function renderFooter(){
  const f = C.footer;
  const cols = f.columns.map(c=>`<div class="foot"><h4>${esc(c.title)}</h4><ul>${c.links.map(l=>`<li><a href="${l.href}">${esc(l.label)}</a></li>`).join('')}</ul></div>`).join('');
  const el = document.createElement('footer');
  el.className='site-footer';
  el.innerHTML = `<div class="foot-grid">${cols}
    <div class="foot"><h4>${esc(f.contactTitle)}</h4><a class="foot__mail" href="mailto:${f.contactEmail}">${esc(f.contactEmail)}</a><p class="foot__note">${esc(f.contactNote)}</p>
      <div class="foot-social" style="margin-top:16px">${f.social.map(s=>`<a href="#">${esc(s)}</a>`).join('')}</div></div></div>
  <div class="foot-bottom"><span>${esc(f.legal)}</span><span>${esc(f.currencyNote)}</span>
    <ul>${f.legalLinks.map(l=>`<li><a href="#">${esc(l)}</a></li>`).join('')}</ul></div>`;
  document.body.appendChild(el);
}

/* ---------------- bag drawer ---------------- */
function renderDrawer(){
  const d = document.createElement('div');
  d.className='drawer'; d.id='drawer';
  d.innerHTML = `<div class="drawer__scrim"></div><div class="drawer__panel">
    <div class="drawer__head"><h3>${esc(C.bag.title)}</h3><button class="js-close" aria-label="${esc(C.a11y.close)}">${ICON.close.replace('<svg','<svg style="width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.4"')}</button></div>
    <div class="drawer__body" id="drawer-body"></div>
    <div class="drawer__foot" id="drawer-foot"></div></div>`;
  document.body.appendChild(d);
  $('.drawer__scrim', d).onclick = closeDrawer;
  $('.js-close', d).onclick = closeDrawer;
}
function paintDrawer(){
  const body=$('#drawer-body'), foot=$('#drawer-foot'); if(!body) return;
  const v=cart.read();
  if(!v.length){ body.innerHTML=`<p style="font-size:13px;color:var(--muted)">${esc(C.bag.empty)}</p>`; foot.innerHTML=`<a class="btn btn--dark btn--full" href="collection.html?c=gifts">${esc(C.bag.emptyCta)}</a>`; return; }
  body.innerHTML = v.map((it,i)=>{ const p=byId(it.id), c=C.products[it.id]; return `<div class="drawer__row"><img src="${img(p.img)}" alt=""><div style="flex:1"><h4>${esc(c.name)}</h4><p>${esc(it.colour||'')} · ${it.qty} × ${money(p.price)}</p><p style="margin-top:4px;font-size:11px;color:var(--muted)">${esc(C.bag.note)}</p></div><button class="js-rm" data-i="${i}" style="font-size:11px;color:var(--muted);align-self:flex-start">${esc(C.bag.remove)}</button></div>`; }).join('');
  const total = v.reduce((a,b)=>a+byId(b.id).price*b.qty,0);
  foot.innerHTML = `<div class="drawer__sub"><span>${esc(C.bag.subtotal)}</span><b>${money(total)}</b></div><p style="font-size:11.5px;color:var(--muted);margin-bottom:12px">${esc(C.bag.shipping)}</p><a class="btn btn--dark btn--full" href="collection.html?c=gifts">${esc(C.bag.checkout)}</a>`;
  $$('.js-rm', body).forEach(b=>b.onclick=()=>cart.remove(+b.dataset.i));
}
function openDrawer(){ const d=$('#drawer'); if(d){ paintDrawer(); d.classList.add('is-open'); document.body.style.overflow='hidden'; } }
function closeDrawer(){ const d=$('#drawer'); if(d){ d.classList.remove('is-open'); document.body.style.overflow=''; } }

/* ---------------- product card ---------------- */
function card(p, i){
  const c = C.products[p.id];
  const alt = P[(P.indexOf(p)+5)%P.length];
  return `<article class="card">
    <div class="card__media">
      <a href="product.html?p=${p.id}"><img src="${img(p.img)}" alt="${esc(c.name)}" loading="eager"></a>
      <button class="card__wish" aria-label="${esc(C.product.wishlist)}">${ICON.heart}</button>
      ${p.colours.length>1?`<span class="card__pill">${p.colours.length} colours</span>`:''}
      <button class="card__quick" data-quick="${p.id}">Quick shop</button>
    </div>
    <div class="card__body">
      ${p.badge?`<span class="card__badge">${esc(p.badge==='new'?'New in':'Bestseller')}</span>`:''}
      <a class="card__name" href="product.html?p=${p.id}">${esc(c.name)}</a>
      <span class="card__desc">${esc(c.desc)}</span>
      <span class="card__price">${money(p.price)}</span>
    </div></article>`;
}
function wireCards(root=document){
  $$('.card__wish', root).forEach(b=>b.onclick=e=>{ e.preventDefault(); b.classList.toggle('is-on'); });
  $$('[data-quick]', root).forEach(b=>b.onclick=e=>{ e.preventDefault(); const p=byId(b.dataset.quick); cart.add(p.id, p.colours[0]); });
}
window.SH = { C, P, byId, money, card, wireCards, cart, ICON, img, esc, $, $$, renderHeader, renderFooter, renderDrawer, openDrawer, closeDrawer };
})();
