(() => {
  const mb = document.querySelector('.menu-btn'), sheet = document.getElementById('sheet');
  if (!mb || !sheet) return;
  const set = on => { mb.setAttribute('aria-expanded', on); mb.setAttribute('aria-label', on ? 'Zamknij menu' : 'Otwórz menu'); sheet.classList.toggle('on', on); };
  mb.addEventListener('click', () => set(mb.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('on')) { set(false); mb.focus(); } });
  sheet.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
})();


(() => {
  const TEL = '+48604719708';
  // pasek nawigacji robi się pełny po zjechaniu z pierwszego ekranu
  const nav = document.querySelector('.nav');
  const onS = () => nav.classList.toggle('solid', scrollY > 40);
  onS(); addEventListener('scroll', onS, { passive: true });

  // status: gdy kwiaciarnia zamknięta, podkreślamy kwiatomat
  document.querySelectorAll('.live').forEach(l => {
    const st = l.querySelector('[data-status]'), kw = l.querySelector('[data-kw]');
    if (!st || !kw) return;
    const open = st.classList.contains('is-open');
    st.textContent = 'Kwiaciarnia: ' + st.textContent.charAt(0).toLowerCase() + st.textContent.slice(1);
    kw.textContent = open ? 'Kwiatomat: działa całą dobę' : 'Kwiatomat działa teraz, całą dobę';
  });

  // kreator zamówienia
  const f = document.querySelector('[data-build]');
  if (!f) return;
  const out = f.querySelector('[data-budget-out]'), pv = f.querySelector('[data-preview]');
  const adres = f.querySelector('[data-adres]'), sms = f.querySelector('[data-sms]');
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent);
  function text() {
    const d = new FormData(f);
    const kol = d.getAll('kolor');
    const dost = d.get('odbior') === 'dostawa';
    adres.hidden = !dost;
    out.textContent = d.get('budzet') + ' zł';
    const lines = [
      'Dzień dobry, chcę zamówić bukiet.',
      `Okazja: ${d.get('okazja')}`,
      `Budżet: ok. ${d.get('budzet')} zł`,
      `Kolory: ${kol.length ? kol.join(', ').toLowerCase() : 'dowolne'}`,
      `Na kiedy: ${d.get('kiedy').replace(' (wpiszę niżej)', '')}`,
      dost ? `Dostawa: ${(d.get('adres') || '').trim() || 'adres podam'}` : 'Odbiór w kwiaciarni',
    ];
    const u = (d.get('uwagi') || '').trim();
    if (u) lines.push(`Uwagi / bilecik: ${u}`);
    return lines.join('\n');
  }
  function upd() {
    const t = text();
    pv.textContent = t;
    sms.href = `sms:${TEL}${ios ? '&' : '?'}body=${encodeURIComponent(t)}`;
  }
  f.addEventListener('input', upd); f.addEventListener('change', upd); upd();
  // kreator krok po kroku
  const steps = f.querySelectorAll('[data-step]');
  if (steps.length) {
    f.classList.add('js-wz');
    const top = f.querySelector('[data-wz-top]'), navw = f.querySelector('[data-wz-nav]');
    const back = f.querySelector('[data-back]'), next = f.querySelector('[data-next]');
    top.hidden = false; navw.hidden = false;
    let cur = 0;
    const show = i => {
      cur = i;
      steps.forEach((s, k) => s.classList.toggle('on', k === i));
      f.querySelector('[data-wz-n]').textContent = i === steps.length - 1 ? 'Gotowe: sprawdź i wyślij' : `Krok ${i + 1} z ${steps.length}`;
      f.querySelector('[data-wz-bar]').style.width = ((i + 1) / steps.length * 100) + '%';
      back.disabled = i === 0;
      next.hidden = i === steps.length - 1;
    };
    back.addEventListener('click', () => show(Math.max(0, cur - 1)));
    next.addEventListener('click', () => { show(Math.min(steps.length - 1, cur + 1)); f.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    show(0);
  }

  const ok = f.querySelector('[data-copy-ok]');
  f.querySelector('[data-copy]').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(text()); ok.hidden = false; setTimeout(() => ok.hidden = true, 3000); }
    catch (e) { ok.textContent = 'Nie udało się skopiować. Zaznacz tekst powyżej.'; ok.hidden = false; }
  });
})();
