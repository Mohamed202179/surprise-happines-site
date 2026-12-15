(function(){
  var q=new URLSearchParams(location.search);
  if(!q.has('fonts')) return;
  var KEYS=['cairo','amiri','alexandria','noto','lalezar'];
  var NAMES={cairo:'كايرو',amiri:'أميري',alexandria:'إسكندرية',noto:'نوتو',lalezar:'لاله زار'};
  var stored=null; try{stored=sessionStorage.getItem('sh-font')}catch(e){}
  var cur=q.get('font')||stored||'cairo';
  if(KEYS.indexOf(cur)<0) cur='cairo';
  function apply(f){
    document.documentElement.setAttribute('data-font',f);
    document.documentElement.setAttribute('lang','ar');
    document.documentElement.setAttribute('dir','rtl');
    try{sessionStorage.setItem('sh-font',f)}catch(e){}
    [].forEach.call(document.querySelectorAll('.fs-chip'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-f')===f?'true':'false')});
    try{var u=new URL(location.href);u.searchParams.set('fonts','1');u.searchParams.set('font',f);history.replaceState(null,'',u)}catch(e){}
  }
  apply(cur);
  function bar(){
    var d=document.createElement('div');d.className='fs-bar';d.setAttribute('role','group');d.setAttribute('aria-label','الخط العربي');
    var l=document.createElement('span');l.className='fs-bar__lbl';l.textContent='الخط';d.appendChild(l);
    KEYS.forEach(function(k){
      var b=document.createElement('button');b.type='button';b.className='fs-chip';b.setAttribute('data-f',k);b.textContent=NAMES[k];
      b.addEventListener('click',function(){apply(k)});
      d.appendChild(b);
    });
    document.body.appendChild(d);
    [].forEach.call(d.querySelectorAll('.fs-chip'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-f')===cur?'true':'false')});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',bar); else bar();
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]'); if(!a) return;
    var h=a.getAttribute('href'); if(!h||h.charAt(0)==='#'||/^(mailto:|tel:|https?:)/.test(h)) return;
    try{var u=new URL(h,location.href);u.searchParams.set('fonts','1');u.searchParams.set('font',document.documentElement.getAttribute('data-font')||cur);a.href=u.pathname.split('/').pop()+u.search;}catch(err){}
  },true);
})();
