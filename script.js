// Menu mobile
const btn=document.querySelector('.menu-btn'),nav=document.querySelector('.nav');
if(btn&&nav){btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',open);});}
// Revelação ao rolar
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// Formulário de orçamento -> WhatsApp
const form=document.getElementById('quoteForm');
if(form){form.addEventListener('submit',e=>{
  e.preventDefault();
  const d=new FormData(form);
  const msg=`Oi, Bruna! Meu nome é ${d.get('nome')}. Meu objetivo é: ${d.get('objetivo')}. Quero orçamento de: ${d.get('servico')}. ${d.get('msg')||''}`.trim();
  window.open('https://wa.me/5531989914624?text='+encodeURIComponent(msg),'_blank');
});}
