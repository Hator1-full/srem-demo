// Siejak HAIR: menu na telefonie i przełącznik długości włosów w cenniku.
(() => {
  const btn = document.querySelector('.menu-btn'), sheet = document.getElementById('sheet');
  if (btn && sheet) {
    const set = open => { btn.setAttribute('aria-expanded', open); sheet.classList.toggle('open', open); };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    sheet.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    matchMedia('(min-width: 768px)').addEventListener('change', () => set(false));
  }

  // Cennik: krótkie / do ramion / długie. Ceny w data-p="krótkie,do ramion,długie".
  const lens = [...document.querySelectorAll('.len button')];
  if (lens.length) {
    const fmt = n => Number(n).toLocaleString('pl-PL').replace(/\s/g, ' ');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const live = document.getElementById('len-live');
    const pick = (i, animate) => {
      lens.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
      document.querySelectorAll('[data-p]').forEach(el => {
        const v = el.querySelector('.v'), val = fmt(el.dataset.p.split(',')[i]);
        if (v.textContent === val) return;
        if (!animate || still) { v.textContent = val; return; }
        v.classList.add('tick');
        setTimeout(() => { v.textContent = val; v.classList.remove('tick'); }, 160);
      });
      if (live) live.textContent = 'Ceny dla włosów: ' + lens[i].dataset.name;
      try { localStorage.setItem('siejak-len', i); } catch (e) {}
    };
    lens.forEach((b, i) => b.addEventListener('click', () => pick(i, true)));
    let start = 1;
    try { const s = +localStorage.getItem('siejak-len'); if (s >= 0 && s < lens.length && localStorage.getItem('siejak-len') !== null) start = s; } catch (e) {}
    pick(start, false);
  }
})();
