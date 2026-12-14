(() => {
  const mb = document.querySelector('.menu-btn'), sheet = document.getElementById('sheet');
  if (!mb || !sheet) return;
  const set = on => { mb.setAttribute('aria-expanded', on); mb.setAttribute('aria-label', on ? 'Zamknij menu' : 'Otwórz menu'); sheet.classList.toggle('on', on); };
  mb.addEventListener('click', () => set(mb.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('on')) { set(false); mb.focus(); } });
  sheet.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
})();


(() => {
  const HINT = {"tradzik": "Zaczynamy od konsultacji i oceny skóry. Potem seria zabiegów oczyszczających i plan pielęgnacji w domu.", "przebarwienia": "Przebarwienia i ślady po trądziku wymagają serii zabiegów. Najlepszy czas na kwasy to jesień i zima.", "wlosy": "Najpierw badanie skóry głowy pod kamerą. Na jego podstawie dobieramy terapię, zamiast zgadywać.", "brwi": "Makijaż permanentny zawsze poprzedza rozmowa i rysunek kształtu. Po 4–6 tygodniach umawiamy dopigmentowanie.", "zmeczona": "Na start dobre jest oczyszczanie i nawilżenie. Efekt widać od razu, a skóra lepiej przyjmuje kosmetyki."};
  const chips = document.querySelectorAll('.chip');
  const hint = document.querySelector('[data-hint]');
  const link = document.querySelector('[data-ask-link]');
  const list = document.querySelector('[data-list]');
  const defHint = hint ? hint.textContent : '';
  function pick(c, push) {
    chips.forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c));
    if (hint) { hint.textContent = c ? HINT[c] : defHint; hint.classList.toggle('on', !!c); }
    if (link) { link.hidden = !c; if (c) link.href = 'zabiegi/?p=' + c; }
    if (list) {
      list.classList.toggle('filtering', !!c);
      let first = null;
      list.querySelectorAll('.tr').forEach(tr => {
        const hit = !!c && tr.dataset.c.split(' ').includes(c);
        tr.classList.toggle('hit', hit);
        if (hit && !first) first = tr;
      });
      if (push) {
        const u = new URL(location.href);
        c ? u.searchParams.set('p', c) : u.searchParams.delete('p');
        history.replaceState(null, '', u);
        if (first && first.getBoundingClientRect().top > innerHeight * .85) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }
  chips.forEach(b => b.addEventListener('click', () => pick(b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.c, true)));
  const p = new URLSearchParams(location.search).get('p');
  if (p && HINT[p]) pick(p, false);

  const idx = document.querySelectorAll('.idx a');
  if (idx.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) idx.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('.tr-group').forEach(g => io.observe(g));
  }
  const f = document.querySelector('[data-form]');
  if (f) f.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(f), err = f.querySelector('[data-err]');
    const imie = (d.get('imie') || '').trim(), tel = (d.get('tel') || '').trim();
    const ok = imie && /^[+\d][\d\s-]{6,17}$/.test(tel);
    err.hidden = !!ok;
    if (!ok) { (imie ? f.tel : f.imie).focus(); return; }
    const body = `Dzień dobry,\n\n${d.get('msg') ? d.get('msg') + '\n\n' : 'Chciałabym umówić wizytę.\n\n'}Temat: ${d.get('temat')}\n${imie}, tel. ${tel}`;
    location.href = `mailto:gabinetkosmetologii@onet.pl?subject=${encodeURIComponent(d.get('temat') + ' – zapytanie ze strony')}&body=${encodeURIComponent(body)}`;
  });
})();
