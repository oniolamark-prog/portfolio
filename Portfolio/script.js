// Simple interactive behaviors: nav toggle, reveal on scroll, form handler
document.addEventListener('DOMContentLoaded', ()=>{

  // nav toggle for small screens
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle && navToggle.addEventListener('click', ()=> {
    if(nav.style.display === 'flex') nav.style.display = '';
    else nav.style.display = 'flex';
  });

  // reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('visible');
    });
  }, {threshold: 0.12});
  revealEls.forEach(el => obs.observe(el));

});

// simple contact form handler (non-remote)
function contactSubmit(e){
  e.preventDefault();
  const f = e.target;
  const name = f.name.value.trim();
  const email = f.email.value.trim();
  alert(`Thank you, ${name}!\nThis demo form does not send messages.\nPlease email: youremail@example.com`);
  f.reset();
}
