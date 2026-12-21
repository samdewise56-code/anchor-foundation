(() => {
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('anchor-theme');
  if (savedTheme === 'dark') document.documentElement.dataset.theme = 'dark';
  if (themeToggle) {
    const updateThemeLabel = () => {
      const dark = document.documentElement.dataset.theme === 'dark';
      themeToggle.textContent = dark ? '☀' : '☾';
      themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      themeToggle.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
      themeToggle.setAttribute('aria-pressed', String(dark));
    };
    updateThemeLabel();
    themeToggle.addEventListener('click', () => {
      const dark = document.documentElement.dataset.theme === 'dark';
      if (dark) delete document.documentElement.dataset.theme;
      else document.documentElement.dataset.theme = 'dark';
      localStorage.setItem('anchor-theme', dark ? 'light' : 'dark');
      updateThemeLabel();
    });
  }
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
  const header = document.querySelector('.site-header');
  if (header) {
    const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }
  document.querySelectorAll('.card-grid .card, .gallery-grid .gallery-item').forEach((el, index) => {
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay', `${Math.min(index * 90, 450)}ms`);
  });
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  document.querySelectorAll('[data-count]').forEach(counter => {
    const target = Number(counter.dataset.count);
    const suffix = counter.dataset.suffix || '';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      counter.textContent = `${target}${suffix}`;
      return;
    }
    let started = false;
    const countObserver = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting || started) return;
      started = true;
      const start = performance.now();
      const duration = 1200;
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObserver.disconnect();
    }, { threshold: .5 });
    countObserver.observe(counter);
  });
  const backTop = document.querySelector('.back-top');
  if (backTop) { window.addEventListener('scroll', () => backTop.classList.toggle('is-visible', window.scrollY > 600), { passive: true }); backTop.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'})); }
  const year = document.querySelector('[data-year]'); if (year) year.textContent = new Date().getFullYear();
})();
