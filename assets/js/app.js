/* surprise_happines — storefront behaviour. Copy comes from copy.js, products from data.js. */
(function(){
const PAGE = document.body.dataset.page;
function pickLang(){
  const q = new URLSearchParams(location.search).get('lang');
  if(q==='ar'||q==='en'){ try{ localStorage.setItem('sh-lang', q); }catch(e){} return q; }
  try{ return localStorage.getItem('sh-lang')==='ar' ? 'ar' : 'en'; }catch(e){ return 'en'; }
}
const LANG = pickLang();
const C = window.SH_COPY[LANG] || window.SH_COPY.en;
/* The two placeholders live in one file: assets/js/placeholders.js */
const PH = window.SH_PLACEHOLDERS || {};
/* Colour names in the current language (data keeps them in English). */
const colourName = c => (C.colours && C.colours[c]) || c;
/* one number for the whole site: config.js wins over the placeholder */
if(window.SH_CONFIG && window.SH_CONFIG.order && window.SH_CONFIG.order.whatsapp)
  C.contact.whatsapp = String(window.SH_CONFIG.order.whatsapp).replace(/\D/g,'');
else if(PH.whatsapp) C.contact.whatsapp = PH.whatsapp;
if(PH.email && C.footer) C.footer.contactEmail = PH.email;
document.documentElement.lang = LANG;
document.documentElement.dir = C.dir || 'ltr';
/* the skip link is in the page shell, so it takes its words from the copy deck */
{
  const sk = document.querySelector('.skip');
  if(sk && C.a11y && C.a11y.skip) sk.textContent = C.a11y.skip;
}
if(C.meta && C.meta[PAGE]){
  document.title = C.meta[PAGE].title;
  const md = document.querySelector('meta[name="description"]');
  if(md) md.setAttribute('content', C.meta[PAGE].desc);
}
const P = window.SH_PRODUCTS, R = window.SH_RAILS;
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const img = n => `assets/img/${n}.jpg`;
const money = n => n.toLocaleString(LANG==='ar'?'ar-EG':'en-US') + (LANG==='ar'?' جنيه':' EGP');
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const byId = id => P.find(p=>p.id===id);
/* one order, one message: a quantity cap keeps the WhatsApp link sane */
const QTY_MAX = 99;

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
  cash:'<svg viewBox="0 0 24 24"><rect x="3" y="6.5" width="18" height="11" rx="2"/><circle cx="12" cy="12" r="2.4"/><path d="M6.5 9.5v5M17.5 9.5v5"/></svg>',
  wa:'<svg viewBox="0 0 24 24"><path d="M4 20l1.2-3.6A7.6 7.6 0 1 1 8 19.4L4 20z"/><path d="M9.2 8.6c.4-.9.8-.7 1.1 0l.5 1c.1.3 0 .5-.2.7l-.5.5c.6 1.2 1.5 2 2.7 2.5l.5-.5c.2-.2.4-.3.7-.2l1 .5c.7.3.9.7 0 1.1-1 .5-2.4.3-3.9-.7-1.3-.9-2.3-2.3-2.6-3.5-.2-.7-.1-1.3.7-1.4z" fill="currentColor" stroke="none"/></svg>',
  spark:'<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>'
};
/* mark now lives in assets/img/logo-mark.png */

/* ---------------- cart ---------------- */
const cart = {
  read(){ try{ return JSON.parse(localStorage.getItem('sh-bag')||'[]'); }catch(e){ return []; } },
  write(v){ localStorage.setItem('sh-bag', JSON.stringify(v)); paintCount(); paintDrawer(); },
  add(id, colour, card){
    const v=this.read();
    const key=JSON.stringify(card||null);
    const k=v.find(x=>x.id===id&&x.colour===colour&&JSON.stringify(x.card||null)===key);
    if(k) k.qty = Math.min(QTY_MAX, k.qty+1); else v.push({id,colour,qty:1,card:card||null});
    this.write(v); openDrawer();
  },
  remove(i){ const v=this.read(); v.splice(i,1); this.write(v); }
};
/* saved pieces, kept in this browser only — no account, no server */
const wish = {
  key:'sh-wish',
  read(){ try{ const v=JSON.parse(localStorage.getItem(this.key)||'[]'); return Array.isArray(v)?v.filter(id=>byId(id)):[]; }catch(e){ return []; } },
  write(v){ try{ localStorage.setItem(this.key, JSON.stringify(v)); }catch(e){} paintWish(); },
  has(id){ return this.read().includes(id); },
  toggle(id){ const v=this.read(); const i=v.indexOf(id); if(i>-1) v.splice(i,1); else v.push(id); this.write(v); return v.includes(id); }
};
function paintWish(){ $$('.card__wish').forEach(b=>{ const on=b.dataset.wish?wish.has(b.dataset.wish):false; b.classList.toggle('is-on',on); b.setAttribute('aria-pressed',on?'true':'false'); }); }

function paintCount(){ const n=cart.read().reduce((a,b)=>a+b.qty,0); $$('.bag-count').forEach(e=>{ e.textContent=n; e.style.display=n?'block':'none'; }); }

/* ---------------- header ---------------- */
/* the language toggle stays on the page you are reading: same file, same query,
   only lang swapped, so a filtered collection or an open product survives it */
function langHref(){
  const other = LANG==='ar' ? 'en' : 'ar';
  const params = new URLSearchParams(location.search);
  params.set('lang', other);
  const page = (location.pathname.split('/').pop() || 'index.html');
  return `${page}?${params.toString()}`;
}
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
      <button class="icon-btn burger" aria-label="${esc(C.a11y.openMenu)}">${ICON.menu}</button>
      <a class="langswitch" href="${langHref()}" hreflang="${LANG==='ar'?'en':'ar'}" aria-label="${esc(C.langSwitch.label)}">${esc(C.langSwitch.other)}</a>
      <a class="h-wa" href="https://wa.me/${esc(C.contact.whatsapp)}?text=${encodeURIComponent(C.contact.waText)}" target="_blank" rel="noopener">${ICON.wa}<span class="txt">${esc(C.header.whatsapp)}</span></a>
      <a class="icon-btn wish" href="wishlist.html" aria-label="${esc(C.header.wishlist)}">${ICON.heart}</a>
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
  /* the social list lives in config.js: one line per network. A network with
     no url yet shows as a label, not as a dead link. */
  const socialLinks = ()=>((window.SH_CONFIG && window.SH_CONFIG.social) || []).map(s=>{
    const label = (f.socialLabels || {})[s.key] || s.key;
    return s.url
      ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`
      : `<span>${esc(label)}</span>`;
  }).join('');
  const cols = f.columns.map(c=>`<div class="foot"><h4>${esc(c.title)}</h4><ul>${c.links.map(l=>`<li><a href="${l.href}">${esc(l.label)}</a></li>`).join('')}</ul></div>`).join('');
  const el = document.createElement('footer');
  el.className='site-footer';
  el.innerHTML = `<div class="foot-grid">${cols}
    <div class="foot"><h4>${esc(f.contactTitle)}</h4><a class="foot__mail" href="mailto:${f.contactEmail}">${esc(f.contactEmail)}</a>
      <a class="foot__wa" href="https://wa.me/${esc(C.contact.whatsapp)}?text=${encodeURIComponent(C.contact.waText)}" target="_blank" rel="noopener">${ICON.wa}<span>${esc(C.contact.whatsappLabel)}</span></a>
      <p class="foot__note">${esc(C.contact.whatsappNote)}</p>
      <div class="foot-social" style="margin-top:16px">${socialLinks()}</div></div></div>
  <div class="foot-bottom"><span>${esc(f.legal)}</span><span>${esc(f.currencyNote)}</span>
    <ul>${f.legalLinks.map((l,i)=>`<li><a href="${['terms.html','privacy.html','cookies.html'][i]||'terms.html'}">${esc(l)}</a></li>`).join('')}</ul></div>`;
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
  if(!v.length){ body.innerHTML=`<p style="font-size:13px;color:var(--muted)">${esc(C.bag.empty)}</p>`; foot.innerHTML=`<a class="btn btn--dark btn--full" href="collection.html">${esc(C.bag.emptyCta)}</a>`; return; }
  body.innerHTML = v.map((it,i)=>{ const p=byId(it.id), c=C.products[it.id]; return `<div class="drawer__row"><img src="${img(p.img)}" alt=""><div style="flex:1"><h4>${esc(c.name)}</h4><p>${esc(colourName(it.colour||''))} · ${it.qty} × ${money(p.price)}</p><p style="margin-top:4px;font-size:11px;color:var(--muted)">${esc(C.bag.note)}</p>${it.card&&it.card.msg?`<p class="drawer__card">${esc(C.bag.cardLine)} “${esc(it.card.msg)}”</p>`:''}</div><button class="js-rm" data-i="${i}" style="font-size:11px;color:var(--muted);align-self:flex-start">${esc(C.bag.remove)}</button></div>`; }).join('');
  const total = v.reduce((a,b)=>a+byId(b.id).price*b.qty,0);
  foot.innerHTML = `<div class="drawer__sub"><span>${esc(C.bag.subtotal)}</span><b>${money(total)}</b></div><p style="font-size:11.5px;color:var(--muted);margin-bottom:12px">${esc(C.bag.shipping)}</p><a class="btn btn--dark btn--full" href="cart.html">${esc(C.bag.checkout)}</a>`;
  $$('.js-rm', body).forEach(b=>b.onclick=()=>cart.remove(+b.dataset.i));
}
function openDrawer(){ const d=$('#drawer'); if(d){ paintDrawer(); d.classList.add('is-open'); document.body.style.overflow='hidden'; } }
function closeDrawer(){ const d=$('#drawer'); if(d){ d.classList.remove('is-open'); document.body.style.overflow=''; } }

/* ---------------- product card ---------------- */
function card(p, i){
  const c = C.products[p.id] || {name:p.id, desc:''};
  const alt = P[(P.indexOf(p)+5)%P.length];
  return `<article class="card">
    <div class="card__media">
      <a href="product.html?p=${p.id}"><img src="${img(p.img)}" alt="${esc(c.name)}" loading="eager"></a>
      <button class="card__wish${wish.has(p.id)?' is-on':''}" data-wish="${esc(p.id)}" aria-pressed="${wish.has(p.id)?'true':'false'}" aria-label="${esc(C.product.wishlist)}">${ICON.heart}</button>
      ${p.colours.length>1?`<span class="card__pill">${p.colours.length} ${esc(C.card.colours)}</span>`:''}
      <span class="card__tag">${ICON.heart}${esc(C.card.included)}</span>
      <button class="card__quick" data-quick="${p.id}">${esc(C.card.quick)}</button>
    </div>
    <div class="card__body">
      ${p.badge?`<span class="card__badge">${esc(p.badge==='new'?C.card.new:C.card.best)}</span>`:''}
      <a class="card__name" href="product.html?p=${p.id}">${esc(c.name)}</a>
      <span class="card__desc">${esc(c.desc)}</span>
      <span class="card__price">${money(p.price)}</span>
    </div></article>`;
}
function wireCards(root=document){
  $$('.card__wish', root).forEach(b=>b.onclick=e=>{ e.preventDefault(); e.stopPropagation(); const on=wish.toggle(b.dataset.wish); b.classList.toggle('is-on',on); b.setAttribute('aria-pressed',on?'true':'false'); });
  $$('[data-quick]', root).forEach(b=>b.onclick=e=>{ e.preventDefault(); const p=byId(b.dataset.quick); cart.add(p.id, p.colours[0]); });
}
/* ---------------- filtering shared by collection, search and the home tiles ---------------- */
const OCCASIONS = ['birthday','wedding','thanks','baby','home'];
const PRICE_BANDS = ['under-500','under-1000','over-1000'];
function inBand(p,band){
  if(band==='under-500') return p.price<500;
  if(band==='under-1000') return p.price<1000;
  if(band==='over-1000') return p.price>=1000;
  return true;
}
function filterProducts({cat,occ,price}={}){
  return P.filter(p=>{
    if(cat && cat!=='all' && !p.cats.includes(cat)) return false;
    if(occ && !(p.occ||[]).includes(occ)) return false;
    if(price && !inBand(p,price)) return false;
    return true;
  });
}
window.SH = { C, LANG, PAGE, P, byId, money, card, wireCards, cart, wish, paintWish, ICON, img, esc, $, $$, renderHeader, renderFooter, renderDrawer, openDrawer, closeDrawer, OCCASIONS, PRICE_BANDS, inBand, filterProducts, colourName };
})();
