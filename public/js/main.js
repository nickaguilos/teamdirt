document.getElementById('menuBtn')?.addEventListener('click',()=>{
  const m = document.getElementById('mobileNav');
  if(!m) return;
  m.classList.toggle('hidden');
});
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// import '/node_modules/bootstrap/dist/js/bootstrap.bundle.min.js';