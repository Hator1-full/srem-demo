// Shared behaviour: word-by-word h1, character scramble, strikes drawn in view, today's hours, scroll progress, phone bar.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // [data-words]: wrap each word of text nodes so they enter one by one (keeps inner markup like .plq)
  if (!still) document.querySelectorAll('[data-words]').forEach(el => {
    let i = 0;
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/([ \t\n]+)/).forEach(t => { // split on plain spaces only, so &nbsp; keeps words together
          if (!t) return;
          if (/^[ \t\n]+$/.test(t)) return f.append(t);
          const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = t; f.append(s);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && !c.matches('.plq,.brk,.strike')) walk(c);
      else if (c.nodeType === 1) { c.classList.add('w'); c.style.setProperty('--i', i++); }
    });
    walk(el);
  });

  // [data-scramble]: random characters settle into the real word once
  const pool = 'ABCDEFGHIJKLMNOPRSTUWZŁŚŻĆ0123456789#%&@';
  const scramble = el => {
    const final = el.textContent; let t = 0;
    const id = setInterval(() => {
      t++;
      el.textContent = [...final].map((ch, k) => ch === ' ' || k < t / 2 ? ch : pool[Math.random() * pool.length | 0]).join('');
      if (t / 2 >= final.length) { clearInterval(id); el.textContent = final; }
    }, 28);
  };

  // in view: strikes draw, scrambles run (each once)
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    if (e.target.hasAttribute('data-scramble') && !still) scramble(e.target);
    io.unobserve(e.target);
  }), { threshold: .6 });
  document.querySelectorAll('.strike, [data-scramble], [data-inview]').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // today in the hours table (0 = niedziela)
  const day = new Date().getDay();
  document.querySelectorAll('.hours tr[data-days]').forEach(tr => {
    if (tr.dataset.days.split(',').map(Number).includes(day)) tr.classList.add('today');
  });

  // scroll progress line
  const bar = document.querySelector('.progress');
  if (bar) {
    const set = () => bar.style.setProperty('--p', scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
    addEventListener('scroll', set, { passive: true }); set();
  }

  // phone bar appears once the hero button has scrolled away
  const ab = document.querySelector('.actionbar'), cta = document.querySelector('[data-hero-cta]');
  if (ab && cta && 'IntersectionObserver' in window)
    new IntersectionObserver(([e]) => ab.classList.toggle('on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(cta);
})();
