// loader
window.addEventListener('load',()=>{
  const l=document.getElementById('loader');
  if(l) setTimeout(()=>l.classList.add('out'),500);
});

// nav scroll
const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled',window.scrollY>50);
},{passive:true});

// mobile menu
const navToggle=document.getElementById('navToggle');
const navBackdrop=document.getElementById('navBackdrop');
function closeNav(){
  nav.classList.remove('nav--open');
  navBackdrop.classList.remove('active');
  navBackdrop.setAttribute('aria-hidden','true');
  if(navToggle){navToggle.setAttribute('aria-expanded','false');}
  document.body.style.overflow='';
}
function openNav(){
  nav.classList.add('nav--open');
  navBackdrop.classList.add('active');
  navBackdrop.setAttribute('aria-hidden','false');
  if(navToggle){navToggle.setAttribute('aria-expanded','true');}
  document.body.style.overflow='hidden';
}
if(navToggle){
  navToggle.addEventListener('click',()=>{
    if(nav.classList.contains('nav--open')) closeNav(); else openNav();
  });
}
if(navBackdrop){
  navBackdrop.addEventListener('click',closeNav);
}
document.querySelectorAll('#navMenu a').forEach(a=>{
  a.addEventListener('click',()=>{
    if(window.matchMedia('(max-width:860px)').matches) closeNav();
  });
});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape') closeNav();
});

// particles (homepage only)
const pc=document.getElementById('ptcls');
if(pc){
  for(let i=0;i<14;i++){
    const d=document.createElement('div');
    d.className='ptcl';
    const s=Math.random()*10+4;
    d.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*100}%;background:rgba(${Math.random()>0.5?'255,149,30':'74,222,128'},0.15);animation-duration:${Math.random()*14+8}s;animation-delay:${Math.random()*12}s`;
    pc.appendChild(d);
  }
}

// Product tab panels (homepage)
function showProd(id,btn){
  document.querySelectorAll('.ppanel').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.products-tabs .ptab').forEach(b=>b.classList.remove('active'));
  const panel=document.getElementById(id);
  if(panel) panel.classList.add('active');
  if(btn) btn.classList.add('active');
}

// FormSubmit.co — POST enquiries to inbox set in assets/js/form-config.js (OMNIOLA_INBOX)
function initFormSubmitActions(){
  const inbox=typeof window.OMNIOLA_INBOX!=='undefined'&&window.OMNIOLA_INBOX?window.OMNIOLA_INBOX:'info@omniolaessentials.com';
  document.querySelectorAll('form[data-formsubmit]').forEach(form=>{
    form.setAttribute('action','https://formsubmit.co/'+encodeURIComponent(inbox));
    form.setAttribute('method','POST');
  });
}
if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',initFormSubmitActions);
}else{
  initFormSubmitActions();
}

// reveal
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('v')});
},{threshold:0.08});
document.querySelectorAll('.r,.r2').forEach(el=>obs.observe(el));
