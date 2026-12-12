// Wspólne zachowanie: dzisiejszy dzień w godzinach, status „Teraz otwarte”, pojawianie się przy przewijaniu, pasek na telefonie.
//
// Godziny w HTML:  <ul class="hours"><li data-days="1,2,3,4,5" data-open="08:00-20:00">…</li> … </ul>
//   data-days: 0 = niedziela … 6 = sobota; brak data-open = zamknięte.
//   Zamknięcie wcześniej niż otwarcie (np. 12:00-01:00) oznacza pracę po północy.
// Status:          <p class="status" data-status></p>  (wypełniany na podstawie pierwszej listy .hours na stronie)
(() => {
  document.documentElement.classList.add('js');
  const now = new Date();
  const day = now.getDay();

  // 1. dziś w godzinach
  const hoursLists = document.querySelectorAll('.hours');
  hoursLists.forEach(ul => ul.querySelectorAll('li[data-days]').forEach(li => {
    if (li.dataset.days.split(',').map(Number).includes(day)) li.classList.add('today');
  }));

  // 2. status otwarcia
  const src = hoursLists[0];
  if (src) {
    const plan = {}; // dzień -> [otwarcie, zamknięcie] w minutach (zamknięcie może być > 1440)
    const min = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
    src.querySelectorAll('li[data-days]').forEach(li => {
      if (!li.dataset.open) return;
      const [o, c] = li.dataset.open.split('-').map(min);
      li.dataset.days.split(',').map(Number).forEach(d => { plan[d] = [o, c <= o ? c + 1440 : c]; });
    });
    const fmt = m => { m %= 1440; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
    const naDzien = ['w niedzielę', 'w poniedziałek', 'we wtorek', 'w środę', 'w czwartek', 'w piątek', 'w sobotę'];
    const t = now.getHours() * 60 + now.getMinutes();
    let open = null;
    if (plan[day] && t >= plan[day][0] && t < plan[day][1]) open = plan[day][1];
    const prev = (day + 6) % 7; // po północy: wczorajsza zmiana jeszcze trwa
    if (!open && plan[prev] && plan[prev][1] > 1440 && t < plan[prev][1] - 1440) open = plan[prev][1];
    let text;
    if (open) text = `Teraz otwarte, do ${fmt(open)}`;
    else {
      let when = '';
      if (plan[day] && t < plan[day][0]) when = `dziś o ${fmt(plan[day][0])}`;
      else for (let k = 1; k <= 7; k++) {
        const d = (day + k) % 7;
        if (plan[d]) { when = `${k === 1 ? 'jutro' : naDzien[d]} o ${fmt(plan[d][0])}`; break; }
      }
      text = `Teraz zamknięte${when ? `, otwieramy ${when}` : ''}`;
    }
    document.querySelectorAll('[data-status]').forEach(el => { el.textContent = text; el.classList.toggle('is-open', !!open); });
  }

  // 3. pojawianie się przy przewijaniu
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rv = document.querySelectorAll('.rv');
  if (still || !('IntersectionObserver' in window)) rv.forEach(el => el.classList.add('in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(el => io.observe(el));
  }

  // 4. pasek na telefonie pojawia się, gdy przycisk z pierwszego ekranu zniknie z widoku
  const bar = document.querySelector('.actionbar'), cta = document.querySelector('[data-hero-cta]');
  if (bar && cta && 'IntersectionObserver' in window)
    new IntersectionObserver(([e]) => bar.classList.toggle('on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(cta);
  else if (bar) bar.classList.add('on');
})();
