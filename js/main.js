(() => {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open'); navToggle.setAttribute('aria-expanded', 'false');
    }));
  }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  const backTop = document.querySelector('.back-top');
  if (backTop) { window.addEventListener('scroll', () => backTop.classList.toggle('is-visible', window.scrollY > 600), { passive: true }); backTop.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'})); }
  const year = document.querySelector('[data-year]'); if (year) year.textContent = new Date().getFullYear();
})();
