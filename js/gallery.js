(() => {
  const items = [...document.querySelectorAll('.gallery-item')]; const box = document.querySelector('.lightbox');
  if (!items.length || !box) return; const image = box.querySelector('img'); const caption = box.querySelector('figcaption'); let index = 0;
  const show = (i) => { index = (i + items.length) % items.length; const source = items[index].querySelector('img'); image.src = source.currentSrc || source.src; image.alt = source.alt; caption.textContent = source.alt; box.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; box.querySelector('.lightbox__close').focus(); };
  const close = () => { box.setAttribute('aria-hidden','true'); document.body.style.overflow=''; };
  items.forEach((item, i) => item.addEventListener('click', () => show(i)));
  box.querySelector('.lightbox__close').addEventListener('click', close); box.querySelector('.lightbox__nav--prev').addEventListener('click', () => show(index-1)); box.querySelector('.lightbox__nav--next').addEventListener('click', () => show(index+1));
  box.addEventListener('click', e => { if (e.target === box) close(); }); document.addEventListener('keydown', e => { if (box.getAttribute('aria-hidden') === 'true') return; if(e.key==='Escape') close(); if(e.key==='ArrowLeft') show(index-1); if(e.key==='ArrowRight') show(index+1); });
})();
