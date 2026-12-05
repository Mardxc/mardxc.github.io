document.addEventListener('DOMContentLoaded', () => {
  // Smooth active nav highlighting
  const navLinks = document.querySelectorAll('.brand-navbar .nav-link[href^="#"]');
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    const pos = window.scrollY + 140;
    let currentId = '';
    sections.forEach((sec) => {
      if (sec.offsetTop <= pos) {
        currentId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
});

// Menú móvil: al tocar un ancla de la misma página, cerrar el offcanvas y dejar que el navegador haga scroll.
document.addEventListener('click', (e) => {
  const link = e.target.closest ? e.target.closest('.offcanvas a[href^="#"]') : null;
  if (!link || !window.bootstrap) return;
  const inst = window.bootstrap.Offcanvas.getInstance(link.closest('.offcanvas'));
  if (inst) inst.hide();
});
