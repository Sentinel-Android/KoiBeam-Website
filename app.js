// All motion is progressive enhancement. Copy and links remain in the HTML.
const root = document.documentElement;
const media = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionButton = document.querySelector('.motion-toggle');
let userMotion = null;
try { userMotion = sessionStorage.getItem('koibeam-motion'); } catch { /* Storage is optional. */ }
let paused = userMotion ? userMotion === 'paused' : media.matches;
let frame = 0;

const stage = document.querySelector('.device-stage');

const topButton=document.querySelector('#scroll-top');
function updateTopButton(){
  if(!topButton)return;
  const visible=(window.scrollY||0)>80;
  topButton.hidden=false;
  topButton.classList.toggle('is-visible',visible);
  topButton.setAttribute('aria-hidden',String(!visible));
  topButton.tabIndex=visible?0:-1;
  topButton.inert=!visible;
}
topButton?.addEventListener('click',()=>window.scrollTo({top:0,left:0,behavior:paused||media.matches?'auto':'smooth'}));
updateTopButton();
const clamp = n => Math.min(1, Math.max(0, n));

function renderScroll() {
  frame = 0;
  if (paused || document.hidden) return;
  const stageBounds = stage?.getBoundingClientRect();
  if (stageBounds && stageBounds.bottom > 0 && stageBounds.top < innerHeight) {
    stage.style.setProperty('--hero-progress', clamp(-stageBounds.top / 600).toFixed(3));
  }
}
function queueScroll() { updateTopButton(); if (!paused && !frame) frame = requestAnimationFrame(renderScroll); }
function applyMotion() {
  root.classList.toggle('motion-paused', paused);
  motionButton?.setAttribute('aria-pressed', String(paused));
  motionButton?.setAttribute('aria-label', paused ? 'Enable motion' : 'Pause motion');
  if (paused) {
    cancelAnimationFrame(frame); frame = 0;
    stage?.style.setProperty('--hero-progress', '0');
  } else queueScroll();

}
motionButton?.addEventListener('click', () => {
  paused = !paused;
  userMotion = paused ? 'paused' : 'active';
  try { sessionStorage.setItem('koibeam-motion', userMotion); } catch { /* Optional preference. */ }
  applyMotion();
});
media.addEventListener('change', () => { if (!userMotion) { paused = media.matches; applyMotion(); } });
applyMotion();
window.addEventListener('scroll', queueScroll, { passive: true });
window.addEventListener('resize', queueScroll, { passive: true });
document.addEventListener('visibilitychange', queueScroll);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('is-visible'); observer.unobserve(entry.target);
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  root.classList.add('reveal-ready');
}

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#mobile-nav');
function closeMenu(returnFocus = false) {
  if (!menu || !menuButton) return;
  menu.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  if (returnFocus) menuButton.focus();
}
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menu.hidden = open;
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
});
menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu && !menu.hidden) closeMenu(true); });
document.addEventListener('click', e => { if (menu && !menu.hidden && !e.target.closest('.site-header')) closeMenu(); });
matchMedia('(min-width: 761px)').addEventListener('change', e => { if (e.matches) closeMenu(); });

const connectionTabs = [...document.querySelectorAll('.connection-tabs [role="tab"]')];
function selectConnection(tab, focus=false) {
  connectionTabs.forEach(t=>{
    const selected = t===tab;
    t.setAttribute('aria-selected',String(selected)); t.tabIndex = selected?0:-1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
  });

  if (focus) tab.focus();
}
connectionTabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>selectConnection(tab));
  tab.addEventListener('keydown',event=>{
    const keys = {ArrowRight:(index+1)%connectionTabs.length,ArrowLeft:(index-1+connectionTabs.length)%connectionTabs.length,Home:0,End:connectionTabs.length-1};
    if (event.key in keys) { event.preventDefault(); selectConnection(connectionTabs[keys[event.key]],true); }
  });
});




// The app views come straight from the Flutter widget builds.
for(const gallery of document.querySelectorAll('[data-gallery]')){
  const choices=[...gallery.querySelectorAll('[data-view]')];
  const themes=[...gallery.querySelectorAll('[data-tone]')];
  const photos=[...gallery.querySelectorAll('[data-platform]')];
  const zoom=gallery.querySelector('dialog');
  let view=choices[0],tone='dark',enlarged;
  function refresh(){
    choices.forEach(el=>el.setAttribute('aria-pressed',String(el===view)));
    themes.forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.tone===tone)));
    photos.forEach(el=>{
      const os=el.dataset.platform;
      el.src=view.getAttribute('data-'+os+'-'+tone);
      el.alt=gallery.dataset.gallery+' on '+os+' in '+tone+' mode, '+(os==='Android'?view.dataset.mobileLabel:view.textContent);
    });
    gallery.querySelector('[data-summary]').textContent=view.dataset.note;
  }
  choices.forEach(el=>el.addEventListener('click',()=>{view=el;refresh()}));
  themes.forEach(el=>el.addEventListener('click',()=>{tone=el.dataset.tone;refresh()}));
  for(const image of photos){
    image.closest('button').addEventListener('click',()=>{
      enlarged=image;
      const photo=zoom.querySelector('img');
      photo.src=image.src;photo.alt=image.alt;
      zoom.showModal();
    });
  }
  zoom.querySelector('button').addEventListener('click',()=>zoom.close());
  zoom.addEventListener('click',event=>{if(event.target===zoom)zoom.close()});
  zoom.addEventListener('close',()=>enlarged?.closest('button').focus({preventScroll:true}));
  refresh();
}
// Demonstrations run locally. They never pair devices or touch user files.
for(const group of document.querySelectorAll('[data-demo]')){
 const buttons=[...group.querySelectorAll('button[data-example]')];
 const panels=[...group.querySelectorAll('[data-result]')];
 function choose(button){
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   panels.forEach(p=>p.hidden=p.dataset.result!==button.dataset.example);
 }
 buttons.forEach(b=>b.addEventListener('click',()=>choose(b)));
 if(buttons.length)choose(buttons[0]);
 const keys=group.querySelectorAll('[data-key]');
 const status=group.querySelector('[data-input]');
 keys.forEach(key=>key.addEventListener('click',()=>{
   keys.forEach(k=>k.setAttribute('aria-pressed',String(k===key)));
   status.textContent=key.dataset.key;
 }));
 const receivers=[...group.querySelectorAll('input[data-receiver]')];
 const update=()=>{
  receivers.forEach(r=>r.closest('label').classList.toggle('listens',r.checked));
  const count=receivers.filter(r=>r.checked).length;
  group.querySelector('[data-output]').textContent=count===0?'Select a receiver':count===1?'1 receiver selected':'2 receivers selected';
 };
 receivers.forEach(r=>r.addEventListener('change',update));
 if(receivers.length)update();
}
