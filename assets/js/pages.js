/* Page renderers. All strings come from copy.js. */
(function(){
const {C,P,byId,money,card,wireCards,cart,ICON,img,esc,$,$$} = window.SH;
const q = new URLSearchParams(location.search);

/* ---------- shared chrome ---------- */
function mobileMenu(){
  const rows = C.nav.map((n,i)=>`<button class="mmenu__row" data-i="${i}">${esc(n.label)}${ICON.chev}</button>`).join('');
  const d=document.createElement('div'); d.className='mmenu'; d.id='mmenu';
  d.innerHTML=`<div class="mmenu__top"><span style="font:700 10px/1 var(--mono);letter-spacing:.18em;text-transform:uppercase;color:var(--pink-d)">${esc(C.header.menu)}</span>
    <button class="js-mclose" aria-label="${esc(C.a11y.closeMenu)}">${ICON.close.replace('<svg','<svg style="width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.3"')}</button></div>
    <div class="mmenu__body">${rows}
      <div class="mmenu__group">
        <a href="#">${ICON.heart}${esc(C.header.wishlist)}</a>
        <a href="#">${ICON.user}${esc(C.header.account)}</a>
        <a href="#">${ICON.pin}${esc(C.header.stores)}</a>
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
      <div style="padding:6px 0">${n.mega.columns.map(c=>`<div style="padding:14px 16px 4px"><h4 style="font:700 9.5px/1 var(--mono);letter-spacing:.18em;text-transform:uppercase;color:var(--pink-d);margin-bottom:6px">${esc(c.title)}</h4>${c.links.map(l=>`<a href="${l.href}" style="display:block;padding:9px 0;font-size:14px;color:var(--ink2)">${esc(l.label)}</a>`).join('')}</div>`).join('')}</div>
      <div class="mmenu__promo"><a href="${n.mega.promo.href}"><img src="${img(n.mega.promo.img)}" alt=""><h5>${esc(n.mega.promo.title)}</h5><p style="font-size:12.5px;color:var(--muted)">${esc(n.mega.promo.text)}</p></a></div>`;
    panel.classList.add('is-on');
    $('.js-back',panel).onclick=()=>panel.classList.remove('is-on');
  });
}

function newsletter(){
  const bar=document.createElement('div'); bar.className='nlbar'; bar.id='nlbar';
  bar.innerHTML=`<p>${esc(C.newsletter.barText)}</p><form><input type="email" placeholder="${esc(C.newsletter.placeholder)}" aria-label="${esc(C.newsletter.placeholder)}"><button type="submit">${esc(C.newsletter.barCta)}</button></form><button class="nlbar__x" aria-label="${esc(C.a11y.close)}">&times;</button>`;
  document.body.appendChild(bar);
  $('form',bar).onsubmit=e=>{e.preventDefault(); $('p',bar).textContent=C.newsletter.thanks; $('form',bar).remove();};
  document.body.classList.add('has-nlbar');
  $('.nlbar__x',bar).onclick=()=>{bar.classList.add('is-hidden'); document.body.classList.remove('has-nlbar');};

  if(sessionStorage.getItem('sh-nl')) return;
  const m=document.createElement('div'); m.className='modal'; m.id='nlmodal';
  m.innerHTML=`<div class="modal__scrim"></div><div class="modal__panel"><img src="${img('edit-2')}" alt="">
    <div class="modal__body"><button class="modal__x" aria-label="${esc(C.a11y.close)}">&times;</button>
    <h3>${esc(C.newsletter.title)}</h3><p>${esc(C.newsletter.body)}</p>
    <form><input type="email" placeholder="${esc(C.newsletter.placeholder)}" aria-label="${esc(C.newsletter.placeholder)}"><button class="btn btn--dark" type="submit">${esc(C.newsletter.submit)}</button></form>
    <p style="font-size:11px;margin-top:10px">${esc(C.newsletter.legal)}</p></div></div>`;
  document.body.appendChild(m);
  const close=()=>{ m.classList.remove('is-open'); sessionStorage.setItem('sh-nl','1'); };
  $('.modal__x',m).onclick=close; $('.modal__scrim',m).onclick=close;
  $('form',m).onsubmit=e=>{e.preventDefault(); $('.modal__body',m).innerHTML=`<h3>${esc(C.newsletter.thanks)}</h3>`; sessionStorage.setItem('sh-nl','1');};
  setTimeout(()=>m.classList.add('is-open'), 25000);
}

function scrollHeader(){
  const onScroll=()=>document.body.classList.toggle('is-scrolled', window.scrollY>60);
  onScroll(); addEventListener('scroll',onScroll,{passive:true});
}

/* ---------- home ---------- */
function home(){
  const H=C.home;
  const slides=H.hero.map((s,i)=>`<div class="hero__slide${i===0?' is-on':''}"><picture>
      <source media="(max-width:760px)" srcset="${img(i===0?'hero-2-m':'hero-1-m')}">
      <img src="${img(i===0?'hero-2':'hero-1')}" alt=""></picture></div>`).join('');
  const dots=H.hero.map((s,i)=>`<button class="${i===0?'is-on':''}" aria-label="${esc(C.a11y.slide)} ${i+1}"></button>`).join('');
  const hero=`<section class="hero">${slides}
    <div class="hero__content"><div class="hero__panel">
      <div class="hero__eyebrow" id="h-eyebrow">${esc(H.hero[0].eyebrow)}</div>
      <h1 class="hero__title" id="h-title">${esc(H.hero[0].title)}</h1>
      <p class="hero__sub" id="h-sub">${esc(H.hero[0].subtitle)}</p>
      <div class="hero__cta"><a class="btn btn--light" href="collection.html?c=gifts" id="h-p">${esc(H.hero[0].primary)}</a>
      <a class="btn btn--oline" href="collection.html?c=new" id="h-s">${esc(H.hero[0].secondary)}</a></div>
    </div></div>
    <button class="hero__arrow hero__arrow--prev" aria-label="${esc(C.a11y.previous)}">${ICON.arrowL}</button>
    <button class="hero__arrow hero__arrow--next" aria-label="${esc(C.a11y.next)}">${ICON.arrowR}</button>
    <div class="hero__dots">${dots}</div></section>`;

  const intro=`<section class="intro"><h2 class="intro__title">${esc(H.intro.title)}</h2><p class="intro__body">${esc(H.intro.body)}</p></section>`;
  const cats=`<section class="cats"><div class="cats__grid">${H.categories.items.map(c=>`<a class="cat" href="${c.href}"><img src="${img(c.img)}" alt="${esc(c.label)}" loading="lazy"><span class="cat__label">${esc(c.label)}</span></a>`).join('')}</div></section>`;
  const rail=(ids,title,link)=>`<div class="sec-title"><h2>${esc(title)}</h2></div>
    <section class="rail"><div class="rail__head"><h2 style="visibility:hidden;height:0">.</h2>${link?`<a class="link-u" href="collection.html?c=gifts">${esc(link)}</a>`:''}</div>
    <div class="rail__track">${ids.map(id=>card(byId(id))).join('')}</div>
    <button class="rail__nav rail__nav--prev" aria-label="${esc(C.a11y.previous)}">${ICON.arrowL}</button>
    <button class="rail__nav rail__nav--next" aria-label="${esc(C.a11y.next)}">${ICON.arrowR}</button></section>`;
  const split=(d,flip)=>`<section class="split${flip?' split--flip':''}"><div class="split__media"><img src="${img(d.img)}" alt=""></div>
    <div class="split__body"><span class="eyebrow">${esc(d.eyebrow)}</span><h2>${esc(d.title)}</h2><p>${esc(d.body)}</p>
    <a class="btn btn--dark" href="collection.html?c=gifts">${esc(d.cta)}</a></div></section>`;
  const svc=[ICON.truck,ICON.returns,ICON.shield];
  const services=`<section class="services">${H.services.map((s,i)=>`<div class="svc">${svc[i]}<div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></div>`).join('')}</section>`;

  $('#app').innerHTML = hero+intro+cats+rail(window.SH_RAILS.one,H.railOne.title,H.railOneLink)+split(H.editorialOne,false)
    +rail(window.SH_RAILS.two,H.railTwo.title,H.railOneLink)+split(H.editorialTwo,true)+services;

  // hero carousel
  const slidesEl=$$('.hero__slide'), dotEl=$$('.hero__dots button'); let hi=0, timer;
  const go=i=>{ hi=(i+slidesEl.length)%slidesEl.length;
    slidesEl.forEach((s,k)=>s.classList.toggle('is-on',k===hi)); dotEl.forEach((d,k)=>d.classList.toggle('is-on',k===hi));
    const s=H.hero[hi]; $('#h-eyebrow').textContent=s.eyebrow; $('#h-title').textContent=s.title; $('#h-sub').textContent=s.subtitle;
    $('#h-p').textContent=s.primary; $('#h-s').textContent=s.secondary; };
  const start=()=>{ clearInterval(timer); timer=setInterval(()=>go(hi+1), 7000); };
  $('.hero__arrow--next').onclick=()=>{go(hi+1);start();};
  $('.hero__arrow--prev').onclick=()=>{go(hi-1);start();};
  dotEl.forEach((d,k)=>d.onclick=()=>{go(k);start();});
  start();
  // rails
  $$('.rail').forEach(r=>{ const t=$('.rail__track',r); const step=()=>t.clientWidth/2;
    $('.rail__nav--next',r).onclick=()=>t.scrollBy({left:step(),behavior:'smooth'});
    $('.rail__nav--prev',r).onclick=()=>t.scrollBy({left:-step(),behavior:'smooth'}); });
  wireCards();
}

/* ---------- collection ---------- */
function collection(){
  const cat=q.get('c')||'gifts';
  const titles={gifts:'Gifts',jewellery:'Jewellery',home:'Home & candles',keepsakes:'Keepsakes',sets:'Gift sets',new:'New in','under-1000':'Under 1,000 EGP'};
  const title=titles[cat]||C.collection.title;
  const bannerImg = cat==='jewellery'?'cat-jewellery':cat==='home'?'cat-candles':cat==='keepsakes'?'cat-keepsakes':cat==='sets'?'cat-sets':cat==='new'?'cat-new':'cat-gifts';
  let items = cat==='gifts' ? P.slice() : P.filter(p=>p.cats.includes(cat));
  if(!items.length) items=P.slice();

  const groups=C.collection.filterGroups.map(g=>`<div class="fgroup" data-g="${g.key}"><button>${esc(g.label)}${ICON.chevD}</button>
    <div class="fpanel">${g.options.map(o=>`<label><input type="checkbox" value="${esc(o)}">${esc(o)}</label>`).join('')}
    <button class="fpanel__reset">${esc(C.collection.reset)}</button></div></div>`).join('');

  $('#app').innerHTML=`
  <section class="plp-banner"><img src="${img(bannerImg)}" alt="">
    <div class="plp-banner__in"><div class="crumbs"><a href="index.html">${esc(C.a11y.home)}</a><span>/</span><a href="collection.html?c=gifts">${esc(C.collection.breadcrumb[1])}</a><span>/</span><span>${esc(title)}</span></div>
    <h1>${esc(title)}</h1><p>${esc(C.collection.description)} <a class="readmore" href="#">${esc(C.collection.readMore)}</a></p></div></section>
  <div class="filterbar"><div class="filterbar__in">${groups}</div></div>
  <div class="resultsbar"><span><em id="rcount">${items.length}</em> <span id="rlabel">${esc(C.collection.resultsMany)}</span></span>
    <button class="sortbtn" id="sortbtn"><span id="sortcur">${esc(C.collection.sortLabel)}: ${esc(C.collection.sortOptions[0])}</span>${ICON.chevD}</button></div>
  <section class="grid-products" id="grid">${items.map(p=>card(p)).join('')}</section>`;

  wireCards();
  $$('.fgroup>button').forEach(b=>b.onclick=e=>{ const g=b.parentElement; $$('.fgroup').forEach(o=>{if(o!==g)o.classList.remove('is-open')}); g.classList.toggle('is-open'); e.stopPropagation(); });
  document.addEventListener('click',()=>$$('.fgroup').forEach(g=>g.classList.remove('is-open')));
  $$('.fpanel').forEach(p=>p.onclick=e=>e.stopPropagation());

  let sortIdx=0;
  const render=()=>{
    const active={}; $$('.fgroup').forEach(g=>{ const on=$$('input:checked',g).map(i=>i.value); if(on.length) active[g.dataset.g]=on; });
    let out=items.filter(p=>{
      if(active.category && !active.category.some(v=>p.cats.includes(v.toLowerCase().replace(/ /g,'-').replace('gift-boxes','gifts')))) return false;
      if(active.colour && !active.colour.some(v=>p.colours.includes(v))) return false;
      if(active.price){ const ok=active.price.some(v=>{ const n=p.price; return v.startsWith('Under')?n<1000: v.startsWith('1,000')?n>=1000&&n<=2500: v.startsWith('2,500')?n>2500&&n<=5000: n>5000; }); if(!ok) return false; }
      return true;
    });
    if(sortIdx===1) out=[...out].sort((a,b)=>a.price-b.price);
    if(sortIdx===2) out=[...out].sort((a,b)=>b.price-a.price);
    if(sortIdx===3) out=[...out].sort((a,b)=>(b.badge==='new')-(a.badge==='new'));
    $('#grid').innerHTML = out.length? out.map(p=>card(p)).join('') : `<p style="grid-column:1/-1;padding:60px 20px;text-align:center;color:var(--muted);font-size:13px">${esc(C.collection.empty)}</p>`;
    $('#rcount').textContent=out.length; $('#rlabel').textContent = out.length===1?C.collection.resultsOne:C.collection.resultsMany;
    wireCards();
  };
  $$('.fpanel input').forEach(i=>i.onchange=render);
  $$('.fpanel__reset').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const g=b.closest('.fgroup'); $$('input',g).forEach(i=>i.checked=false); render(); });
  $('#sortbtn').onclick=()=>{ sortIdx=(sortIdx+1)%C.collection.sortOptions.length; $('#sortcur').textContent=`${C.collection.sortLabel}: ${C.collection.sortOptions[sortIdx]}`; render(); };
}

/* ---------- product ---------- */
function product(){
  const id=q.get('p')||'petal-candle';
  const p=byId(id)||P[0], c=C.products[p.id], d=C.productDetail[p.id]||{};
  const others=P.filter(x=>x.id!==p.id).slice(0,6);
  $('#app').innerHTML=`<section class="pdp"><div class="pdp__in">
    <div class="pdp__thumbs">${[0,1,2,3].map(i=>`<button class="${i===0?'is-on':''}"><img src="${img(p.img)}" alt=""></button>`).join('')}</div>
    <div class="pdp__stage"><img src="${img(p.img)}" alt="${esc(c.name)}" id="stageimg">
      <button class="pdp__arrow pdp__arrow--prev">${ICON.arrowL}</button><button class="pdp__arrow pdp__arrow--next">${ICON.arrowR}</button></div>
    <div class="pdp__info">
      <div class="crumbs"><a href="index.html">${esc(C.a11y.home)}</a><span>/</span><a href="collection.html?c=gifts">${esc(C.collection.breadcrumb[1])}</a><span>/</span><span>${esc(c.name)}</span></div>
      <h1 class="pdp__title">${esc(c.name)}</h1><p class="pdp__desc">${esc(c.desc)}</p><p class="pdp__price">${money(p.price)}</p>
      <div class="pdp__label">${esc(C.product.colour)}</div>
      <div class="swatches">${p.colours.map((col,i)=>`<button class="swatch${i===0?' is-on':''}" data-col="${esc(col)}"><img src="${img(p.img)}" alt=""><span>${esc(col)}</span></button>`).join('')}</div>
      <div class="expert">${ICON.spark}<div><h4>${esc(C.product.expertTitle)}</h4><p>${esc(C.product.expertBody)}</p></div></div>
      <p class="deliv"><i class="dot"></i><span>${esc(C.product.deliveryTitle)} · ${esc(C.product.deliveryNote)}</span></p>
      <p class="deliv"><i class="dot"></i><span>${esc(C.product.pickupTitle)} · ${esc(C.product.pickupNote)}</span></p>
      <div class="pdp__buy"><button class="btn btn--dark btn--full" id="add">${esc(C.product.addToBag)}</button></div>
      <div class="pdp__svc"><div>${ICON.truck}${esc(C.home.services[0].title)}</div><div>${ICON.returns}14 days returns</div><div>${ICON.shield}2 years warranty</div></div>
      <div style="margin-top:18px">
        <div class="acc is-open"><button class="acc__h">${esc(C.product.detailsTitle)}${ICON.chevD}</button><div class="acc__b">${esc(d.body||'')}<div class="meta"><span>${esc(C.product.materialLabel)}</span><span>${esc(d.material||'')}</span><span>${esc(C.product.sizeLabel)}</span><span>${esc(d.size||'')}</span><span>${esc(C.product.articleNo)}</span><span>SH-${p.id.toUpperCase()}</span></div></div></div>
        <div class="acc"><button class="acc__h">${esc(C.product.shippingTitle)}${ICON.chevD}</button><div class="acc__b">${esc(C.product.shippingBody)}</div></div>
        <div class="acc"><button class="acc__h">${esc(C.product.careTitle)}${ICON.chevD}</button><div class="acc__b">${esc(C.product.careBody)}</div></div>
        <div class="acc"><button class="acc__h">${esc(C.product.giftTitle)}${ICON.chevD}</button><div class="acc__b">${esc(C.product.giftBody)}</div></div>
      </div>
    </div></div></section>
    <div class="sec-title"><h2>${esc(C.product.related)}</h2></div>
    <section class="rail"><div class="rail__head"><span></span><a class="link-u" href="collection.html?c=gifts">${esc(C.home.railOneLink)}</a></div>
      <div class="rail__track">${others.map(x=>card(x)).join('')}</div></section>`;

  let colour=p.colours[0];
  $$('.swatch').forEach(b=>b.onclick=()=>{ $$('.swatch').forEach(x=>x.classList.remove('is-on')); b.classList.add('is-on'); colour=b.dataset.col; });
  $$('.pdp__thumbs button').forEach(b=>b.onclick=()=>{ $$('.pdp__thumbs button').forEach(x=>x.classList.remove('is-on')); b.classList.add('is-on'); });
  $('#add').onclick=()=>cart.add(p.id, colour);
  $$('.acc__h').forEach(h=>h.onclick=()=>h.closest('.acc').classList.toggle('is-open'));
  wireCards();
}

/* ---------- search ---------- */
function search(){
  const term=(q.get('q')||'').trim();
  const list = term? P.filter(p=>{ const c=C.products[p.id]; return (c.name+' '+c.desc).toLowerCase().includes(term.toLowerCase()); }) : [];
  $('#app').innerHTML=`<section class="searchhead"><h1>${esc(C.search.title)}</h1>
    <form class="searchform" id="sf"><input name="q" value="${esc(term)}" placeholder="${esc(C.header.searchPlaceholder)}" aria-label="${esc(C.header.search)}"><button class="btn btn--dark" type="submit">${esc(C.header.searchSubmit)}</button></form>
    <p>${term? `${esc(C.search.resultsFor)} “${esc(term)}”` : esc(C.search.suggestion)}</p></section>
    ${term?`<div class="resultsbar"><span><em>${list.length}</em> ${esc(list.length===1?C.collection.resultsOne:C.collection.resultsMany)}</span><span style="font-size:12px">${esc(C.collection.sortLabel)}: ${esc(C.collection.sortOptions[0])}</span></div>`:''}
    <section class="grid-products" style="border-top:0">${list.length?list.map(p=>card(p)).join(''):(term?`<p style="grid-column:1/-1;padding:50px 20px;text-align:center;color:var(--muted);font-size:13px">${esc(C.search.noResults)}</p>`:'')}</section>`;
  $('#sf').onsubmit=e=>{e.preventDefault(); location.href='search.html?q='+encodeURIComponent($('#sf input').value);};
  wireCards();
}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded',()=>{
  window.SH.renderHeader(); window.SH.renderFooter(); window.SH.renderDrawer();
  mobileMenu(); newsletter(); scrollHeader();
  const page=document.body.dataset.page;
  ({home,collection,product,search}[page]||(()=>{}))();
});
})();
