
const header=document.querySelector('.header'), menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks');
function syncHeader(){if(header)header.classList.toggle('scrolled',window.scrollY>35)}
window.addEventListener('scroll',syncHeader);syncHeader();
menu?.addEventListener('click',()=>nav?.classList.toggle('open'));
document.querySelectorAll('.navlinks a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
const obs=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('show')),{threshold:.1});
document.querySelectorAll('.reveal').forEach(e=>obs.observe(e));
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
