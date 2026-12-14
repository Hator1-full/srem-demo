(() => {
  const mb = document.querySelector('.menu-btn'), sheet = document.getElementById('sheet');
  if (!mb || !sheet) return;
  const set = on => { mb.setAttribute('aria-expanded', on); mb.setAttribute('aria-label', on ? 'Zamknij menu' : 'Otwórz menu'); sheet.classList.toggle('on', on); };
  mb.addEventListener('click', () => set(mb.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('on')) { set(false); mb.focus(); } });
  sheet.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
})();


(() => {
  const f = document.querySelector('[data-plan]');
  if (!f) return;
  const TEL = '+48603599061';
  const tl = f.querySelector('[data-tl]'), sms = f.querySelector('[data-sms]');
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent);
  const fmt = m => { m = ((m % 1440) + 1440) % 1440; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
  const osob = n => n === 1 ? 'osoba' : (n >= 2 && n <= 4) ? 'osoby' : 'osób';
  function upd() {
    const d = new FormData(f);
    const cer = +d.get('h') * 60 + +d.get('m');
    const drive = +d.get('dojazd'), n = +d.get('osoby'), foto = !!d.get('foto');
    const leave = cer - drive - 15;            // wyjazd z kwadransem zapasu
    const dress = leave - 45;                  // ubieranie, welon, zdjęcia z rodzicami
    const fotoT = foto ? 30 : 0;
    const brideEnd = dress - fotoT;
    const brideStart = brideEnd - 90;
    const start = brideStart - n * 45 - 15;    // 15 min na rozłożenie stanowiska
    const rows = [
      [start, 'Przyjazd wizażystki', 'rozłożenie stanowiska, światło', true],
      ...(n ? [[start + 15, `Makijaż: ${n} ${osob(n)}`, 'mama, świadkowa, druhny (po 45 min)']] : []),
      [brideStart, 'Makijaż Panny Młodej', 'ok. 90 minut, z rzęsami i utrwaleniem', true],
      ...(foto ? [[brideEnd, 'Zdjęcia z przygotowań', 'detale, suknia, ostatnie poprawki']] : []),
      [dress, 'Ubieranie i błogosławieństwo', 'zapas na nerwy i welon'],
      [leave, 'Wyjazd', `dojazd ok. ${drive} min + kwadrans zapasu`],
      [cer, 'Ceremonia', '', true],
    ];
    tl.innerHTML = rows.map(([t, a, b, k]) => `<li${k ? ' class="key"' : ''}><time>${fmt(t)}</time><p><b>${a}</b>${b ? `<small>${b}</small>` : ''}</p></li>`).join('');
    const msg = `Dzień dobry, pytam o termin makijażu ślubnego.\nCeremonia o ${fmt(cer)}, oprócz mnie ${n} ${osob(n)} do makijażu.\nZ planera wychodzi start o ${fmt(start)}.\nData ślubu: `;
    sms.href = `sms:${TEL}${ios ? '&' : '?'}body=${encodeURIComponent(msg)}`;
  }
  f.addEventListener('change', upd); upd();
})();
