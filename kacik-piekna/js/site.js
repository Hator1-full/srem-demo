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
  const P = {"klasyczny": 90, "hybryda": {"baza": 130, "kolor": 140}, "zel": {"k": 140, "s": 160, "d": 170, "xxl": 180}, "przedluzanie": {"k": 170, "s": 180, "d": 200, "xxl": 220}, "odnowa": {"k": 150, "s": 170, "d": 180, "xxl": 200}}, LEN = {"k": 6, "s": 20, "d": 36, "xxl": 52}, TEL = '+48603599061';
  const NAMES = { klasyczny: 'Manicure klasyczny', hybryda: 'Manicure hybrydowy', zel: 'Manicure żelowy', przedluzanie: 'Przedłużanie żelem', odnowa: 'Odnowa' };
  const LN = { k: 'krótkie', s: 'średnie', d: 'długie', xxl: 'XXL' };
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent);
  const nailBox = document.querySelector('[data-nail]'), cap = document.querySelector('[data-cap]');
  function svg(L, french, tone) {
    const tip = 92 - L;
    const np = `M34 150 L34 104 C34 ${tip+30} 46 ${tip} 60 ${tip} C74 ${tip} 86 ${tip+30} 86 104 L86 150 Q60 160 34 150Z`;
    return `<svg class="nail" viewBox="0 0 120 230" aria-hidden="true"><path d="M24 230 V122 C24 92 40 78 60 78 C80 78 96 92 96 122 V230Z" fill="#E7C2AE"/><path d="M24 230 V122 C24 92 40 78 60 78 C80 78 96 92 96 122 V230Z" fill="url(#kpsh)" opacity=".5"/><path d="${np}" fill="${tone}"/>` +
      (french ? `<clipPath id="kpc"><path d="${np}"/></clipPath><rect x="20" y="${tip-4}" width="80" height="${Math.max(0, 100 - tip)}" fill="#1C1717" clip-path="url(#kpc)"/>` : '') +
      `<path d="M44 140 C42 120 44 ${tip+34} 52 ${tip+14}" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".55"/></svg>`;
  }
  function upd() {
    const d = new FormData(f), u = d.get('usluga');
    const hasLen = !['klasyczny', 'hybryda'].includes(u);
    f.querySelector('[data-len-f]').hidden = !hasLen;
    f.querySelector('[data-hyb-f]').hidden = u !== 'hybryda';
    let base = u === 'klasyczny' ? P.klasyczny : u === 'hybryda' ? P.hybryda[d.get('hyb')] : P[u][d.get('dl')];
    let lo = base, hi = base;
    if (d.get('french')) { lo += 10; hi += 10; }
    if (d.get('inny')) { lo += 20; hi += 20; }
    if (d.get('zdob')) { lo += 10; hi += 50; }
    f.querySelector('[data-sum]').textContent = lo === hi ? `${lo} zł` : `${lo}–${hi} zł`;
    const L = hasLen ? LEN[d.get('dl')] : 4;
    const tone = u === 'klasyczny' ? '#EBCFC6' : '#EAB8AE';
    nailBox.innerHTML = svg(L, !!d.get('french'), tone);
    const label = NAMES[u] + (hasLen ? ', ' + LN[d.get('dl')] : u === 'hybryda' ? ', ' + d.get('hyb') : '');
    cap.textContent = label + (d.get('french') ? ' · french' : '');
    const extras = [d.get('french') && 'french/babyboomer', d.get('zdob') && 'zdobienia', d.get('inny') && 'uzupełnienie po innym salonie'].filter(Boolean);
    const msg = `Dzień dobry, chcę się umówić na: ${label}${extras.length ? ' + ' + extras.join(', ') : ''}.\nZ cennika wychodzi ${lo === hi ? lo : lo + '–' + hi} zł.\nKiedy jest wolny termin?`;
    f.querySelector('[data-sms]').href = `sms:${TEL}${ios ? '&' : '?'}body=${encodeURIComponent(msg)}`;
  }
  f.addEventListener('change', upd); upd();
})();
