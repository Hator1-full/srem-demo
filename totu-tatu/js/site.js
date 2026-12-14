(() => {
  const mb = document.querySelector('.menu-btn'), sheet = document.getElementById('sheet');
  if (!mb || !sheet) return;
  const set = on => { mb.setAttribute('aria-expanded', on); mb.setAttribute('aria-label', on ? 'Zamknij menu' : 'Otwórz menu'); sheet.classList.toggle('on', on); };
  mb.addEventListener('click', () => set(mb.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('on')) { set(false); mb.focus(); } });
  sheet.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
})();


(() => {
  const nav = document.querySelector('.nav');
  const onS = () => nav.classList.toggle('solid', scrollY > 40);
  onS(); addEventListener('scroll', onS, { passive: true });

  const g = document.querySelector('[data-guide]');
  if (g) {
    const S = [["xs", "XS", "do 5 cm", "Napis, symbol, mały minimalistyczny wzór.", "Tatuaż XS", "200 zł", 5], ["s", "S", "5–10 cm", "Mały obrazek na nadgarstku, kostce, karku.", "Sesja krótka", "350 zł", 10], ["m", "M", "10–20 cm", "Przedramię, łydka, łopatka. Zwykle jedna sesja.", "Sesja krótka lub długa", "350–800 zł", 18], ["l", "L", "od 20 cm", "Plecy, udo, rękaw. Projekt dzielimy na kilka sesji.", "Sesja długa", "800 zł za sesję", 30]];
    const upd = () => {
      const k = g.querySelector('input:checked').value, s = S.find(x => x[0] === k);
      g.querySelector('[data-bar]').style.width = (s[6] / 30 * 100) + '%';
      g.querySelector('[data-bar-l]').textContent = s[2];
      g.querySelector('[data-desc]').textContent = s[3];
      g.querySelector('[data-pick]').textContent = s[4];
      g.querySelector('[data-price]').textContent = s[5];
    };
    g.addEventListener('change', upd); upd();
  }

  const h = document.querySelector('[data-heal]');
  if (h) {
    const H = [[1, 3, "Pierwsze dni", "Zostaw opatrunek tyle, ile zaleci tatuator. Potem myj tatuaż letnią wodą z delikatnym mydłem i osusz ręcznikiem papierowym.", ["Myj 2–3 razy dziennie", "Cienka warstwa maści", "Luźne ubranie"]], [4, 7, "Łuszczenie", "Skóra zaczyna się łuszczyć i może swędzieć. To normalne. Nie drap i nie zrywaj strupków.", ["Nie drap, delikatnie poklep", "Maść nadal cienko", "Bez sauny i basenu"]], [8, 14, "Swędzenie mija", "Większość strupków odpada. Kolor może wydawać się matowy, to jeszcze nie koniec gojenia.", ["Zwykły krem nawilżający", "Bez słońca i solarium", "Bez basenu i jeziora"]], [15, 30, "Skóra się zamyka", "Z wierzchu wygląda na zagojony, w głębi skóra wciąż pracuje. Kolor wraca do pełnej mocy.", ["Krem z filtrem SPF 50 na słońce", "Nawilżanie codziennie", "Pytania? Napisz do nas"]]];
    const r = h.querySelector('[data-range]');
    const upd = () => {
      const d = +r.value, i = H.findIndex(p => d >= p[0] && d <= p[1]), p = H[i];
      h.querySelector('[data-day]').textContent = d;
      h.querySelector('[data-prange]').textContent = `Dni ${p[0]}–${p[1]}`;
      h.querySelector('[data-ptitle]').textContent = p[2];
      h.querySelector('[data-ptext]').textContent = p[3];
      h.querySelector('[data-plist]').innerHTML = p[4].map(x => `<li>${x}</li>`).join('');
      h.querySelectorAll('[data-ph]').forEach(s => s.classList.toggle('on', +s.dataset.ph <= i));
    };
    r.addEventListener('input', upd); upd();
  }
})();
