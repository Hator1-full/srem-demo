// Słodowa: menu na telefonie, przełącznik Burgery/Bar na pierwszym ekranie, aktywna kategoria w menu.
(() => {
  // menu na telefonie
  const btn = document.querySelector('.menu-btn'), sheet = document.getElementById('sheet');
  if (btn && sheet) {
    const set = open => { btn.setAttribute('aria-expanded', open); sheet.classList.toggle('open', open); };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    sheet.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    matchMedia('(min-width: 768px)').addEventListener('change', () => set(false));
  }

  // Burgery / Bar — wieczorem (od 19:00 do 4:00) domyślnie bar
  const hero = document.querySelector('.hero[data-mode]');
  if (hero) {
    const buttons = hero.querySelectorAll('.mode button');
    const pick = mode => {
      hero.dataset.mode = mode;
      buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
      hero.querySelectorAll('[data-for]').forEach(el => { el.hidden = el.dataset.for !== mode; });
      hero.querySelectorAll('.pic img').forEach(img => img.classList.toggle('on', img.dataset.mode === mode));
    };
    buttons.forEach(b => b.addEventListener('click', () => pick(b.dataset.mode)));
    const h = new Date().getHours();
    pick(h >= 19 || h < 4 ? 'bar' : 'kuchnia');
  }

  // menu: podświetlenie kategorii, którą właśnie widać
  const chips = [...document.querySelectorAll('.chips a')];
  if (chips.length && 'IntersectionObserver' in window) {
    const strip = document.querySelector('.chips .wrap');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      chips.forEach(c => {
        const on = c.getAttribute('href') === '#' + e.target.id;
        c.classList.toggle('on', on);
        if (on) strip.scrollTo({ left: c.offsetLeft - 16, behavior: 'smooth' });
      });
    }), { rootMargin: '-40% 0px -55% 0px' });
    chips.forEach(c => { const s = document.querySelector(c.getAttribute('href')); if (s) io.observe(s); });
  }
})();
