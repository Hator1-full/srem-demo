(() => {
  const mb = document.querySelector('.menu-btn'), sheet = document.getElementById('sheet');
  if (!mb || !sheet) return;
  const set = on => { mb.setAttribute('aria-expanded', on); mb.setAttribute('aria-label', on ? 'Zamknij menu' : 'Otwórz menu'); sheet.classList.toggle('on', on); };
  mb.addEventListener('click', () => set(mb.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('on')) { set(false); mb.focus(); } });
  sheet.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
})();


(() => {
  const f = document.querySelector('[data-calc]');
  if (!f) return;
  const SIZES = [["18", "Okr\u0105g\u0142y \u00f8 18 cm", 8, 85], ["22", "Okr\u0105g\u0142y \u00f8 22 cm", 12, 120], ["26", "Okr\u0105g\u0142y \u00f8 26 cm", 16, 160], ["blacha", "Blacha 25 \u00d7 35 cm", 24, 230]], FL = [["klasyk", "Klasyczny", "Twaróg, masło, jajka, kruchy spód. Bez polepszaczy, bez skrótów.", 12, "krem"], ["malina", "Z malinami", "Klasyczny sernik z warstwą malin i lekko kwaśnym musem.", 14, "maliny"], ["truskawka", "Z truskawkami", "Sezonowo: świeże truskawki na wierzchu.", 14, "truskawki"], ["czekolada", "Czekoladowy", "Ciemna czekolada w masie i na spodzie. Dla łasuchów.", 14, "ciastka"], ["baskijski", "Baskijski", "Przypalony z wierzchu, kremowy w środku. Bez spodu.", 15, "kawa"], ["owoce", "Leśne owoce", "Jagody, jeżyny i porzeczki, galaretka z owoców.", 15, "owoce"]], TEL = '+48725877117';
  const $ = s => f.querySelector(s);
  const range = $('[name=osoby]'), out = $('[data-people-out]');
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent);
  const plural = n => n === 1 ? 'kawałek' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) ? 'kawałki' : 'kawałków';
  function plan(n) {
    // najmniejszy rozmiar, który wystarczy; powyżej blachy łączymy kilka
    let rest = n, parts = [];
    const big = SIZES[SIZES.length - 1];
    while (rest > big[2]) { parts.push(big); rest -= big[2]; }
    parts.push(SIZES.find(s => s[2] >= rest));
    return parts;
  }
  function upd() {
    const n = +range.value;
    out.textContent = n;
    const smak = FL.find(x => x[0] === new FormData(f).get('smak'));
    const extra = smak[3] - 12; // droższe smaki: dopłata za kawałek
    const parts = plan(n);
    const portions = parts.reduce((a, s) => a + s[2], 0);
    const price = parts.reduce((a, s) => a + s[3] + extra * s[2], 0);
    const names = {};
    parts.forEach(s => names[s[1]] = (names[s[1]] || 0) + 1);
    const label = Object.entries(names).map(([k, v]) => (v > 1 ? v + ' × ' : '') + k).join(' + ');
    $('[data-size]').textContent = label;
    $('[data-portions]').textContent = `${portions} ${plural(portions)}`;
    $('[data-price]').textContent = price.toLocaleString('pl-PL');
    const d = Math.min(52, 18 + portions * 1.1);
    const c = $('[data-cake]');
    c.style.width = d + 'px'; c.style.height = (parts[0][0] === 'blacha' ? d * .72 : d) + 'px';
    c.style.borderRadius = parts[0][0] === 'blacha' ? '6px' : '50%';
    const fd = new FormData(f);
    const napis = (fd.get('napis') || '').trim();
    const msg = [`Dzień dobry, chcę zamówić sernik.`, `Smak: ${smak[1].toLowerCase()}`, `Rozmiar: ${label} (${portions} ${plural(portions)}, dla ${n} osób)`,
      `Termin: ${fd.get('kiedy').replace(' (napiszę)', '')}`, napis ? `Napis: ${napis}` : '', `Cena z kalkulatora: ok. ${price} zł`].filter(Boolean).join('\n');
    $('[data-sms]').href = `sms:${TEL}${ios ? '&' : '?'}body=${encodeURIComponent(msg)}`;
  }
  f.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => {
    range.value = Math.max(+range.min, Math.min(+range.max, +range.value + +b.dataset.step)); upd();
  }));
  f.addEventListener('input', upd); f.addEventListener('change', upd); upd();
})();

(() => {
  const v = document.querySelector('[data-vitrine]');
  if (!v) return;
  const FL = [["klasyk", "Klasyczny", "Twaróg, masło, jajka, kruchy spód. Bez polepszaczy, bez skrótów.", 12, "krem"], ["malina", "Z malinami", "Klasyczny sernik z warstwą malin i lekko kwaśnym musem.", 14, "maliny"], ["truskawka", "Z truskawkami", "Sezonowo: świeże truskawki na wierzchu.", 14, "truskawki"], ["czekolada", "Czekoladowy", "Ciemna czekolada w masie i na spodzie. Dla łasuchów.", 14, "ciastka"], ["baskijski", "Baskijski", "Przypalony z wierzchu, kremowy w środku. Bez spodu.", 15, "kawa"], ["owoce", "Leśne owoce", "Jagody, jeżyny i porzeczki, galaretka z owoców.", 15, "owoce"]];
  const tabs = v.querySelectorAll('.vit-tab'), art = v.querySelector('[data-vit-art]');
  tabs.forEach(t => t.addEventListener('click', () => {
    const f = FL.find(x => x[0] === t.dataset.k);
    tabs.forEach(x => x.setAttribute('aria-selected', x === t));
    art.innerHTML = t.querySelector('svg').outerHTML;
    v.querySelector('[data-vit-name]').textContent = f[1];
    v.querySelector('[data-vit-desc]').textContent = f[2];
    v.querySelector('[data-vit-price]').textContent = f[3] + ' zł';
  }));
})();
