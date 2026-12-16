(() => {
  const doc = document.documentElement;
  const EN = doc.lang === 'en';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  doc.classList.remove('no-js');
  requestAnimationFrame(() => doc.classList.add('is-ready'));
  document.getElementById('year').textContent = new Date().getFullYear();

  /* header border + mobile menu */
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 60);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    header.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  /* highlight the nav item for the section in view */
  const links = new Map([...nav.querySelectorAll('a[href^="#"]')].map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const link = links.get(e.target.id);
      if (link && e.isIntersecting) {
        links.forEach(l => l.classList.remove('is-active'));
        if (!link.parentElement.classList.contains('nav-cta')) link.classList.add('is-active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  /* contact background photo: fetch only when the section gets close */
  const contact = document.getElementById('contact');
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver(es => { if (es[0].isIntersecting) { contact.classList.add('has-bg'); co.disconnect(); } }, { rootMargin: '600px 0px' });
    co.observe(contact);
  } else contact.classList.add('has-bg');

  /* reveal on scroll */
  const reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('is-in'));
  } else {
    const ro = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); ro.unobserve(e.target); } });
    }, { threshold: .15 });
    reveals.forEach(el => ro.observe(el));
  }

  /* hero slideshow */
  const slides = [...document.querySelectorAll('.hero .slide')];
  const bars = [...document.querySelectorAll('.hero .bar')];
  const slideNum = document.querySelector('.slide-num');
  const slideName = document.querySelector('.slide-name');
  const SLIDE_MS = 6000;
  document.querySelector('.hero').style.setProperty('--slide-ms', SLIDE_MS + 'ms');
  let at = 0, timer = null;
  const go = n => {
    at = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-on', i === at));
    bars.forEach((b, i) => {
      b.classList.remove('is-on');
      b.classList.toggle('is-done', i < at);
      b.setAttribute('aria-selected', String(i === at));
    });
    void bars[at].offsetWidth; // restart the progress animation
    bars[at].classList.add('is-on');
    slideNum.textContent = String(at + 1).padStart(2, '0');
    slideName.textContent = slides[at].dataset.name;
    [slides[at], slides[(at + 1) % slides.length]].forEach(sl => {
      const im = sl.querySelector('img');
      if (im.dataset.srcset) { im.srcset = im.dataset.srcset; im.removeAttribute('data-srcset'); }
    });
    if (!reduce) { clearTimeout(timer); timer = setTimeout(() => go(at + 1), SLIDE_MS); }
  };
  bars.forEach((b, i) => b.addEventListener('click', () => go(i)));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearTimeout(timer); else if (!reduce) go(at);
  });
  go(0);

  /* services: one sticky preview frame that follows the active row */
  const frame = document.querySelector('.svc-frame');
  const frameNum = document.querySelector('.svc-frame-num');
  const rows = [...document.querySelectorAll('.svc')];
  const cache = new Map();
  let current = null;

  const show = row => {
    if (row === current) return;
    current = row;
    rows.forEach(r => r.classList.toggle('is-active', r === row));
    frameNum.textContent = row.querySelector('.svc-n').textContent;
    const key = row.dataset.img;
    let img = cache.get(key);
    if (!img) {
      img = frame.querySelector(`img[data-key="${key}"]`) || new Image();
      if (!img.dataset.key) {
        img.src = `assets/img/${key}.webp`;
        img.alt = '';
        img.dataset.key = key;
        frame.appendChild(img);
      }
      cache.set(key, img);
    }
    frame.querySelectorAll('img').forEach(i => i.classList.toggle('is-on', i === img));
  };

  const firstImg = frame.querySelector('img');
  cache.set('s-conf', firstImg);
  firstImg.dataset.key = 's-conf';
  show(rows[0]);

  rows.forEach(r => {
    r.addEventListener('mouseenter', () => show(r));
    r.tabIndex = 0;
    r.addEventListener('focus', () => show(r));
  });
  const rowObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) show(e.target); });
  }, { rootMargin: '-48% 0px -48% 0px' });
  rows.forEach(r => rowObs.observe(r));

  /* lightbox */
  const box = document.getElementById('lightbox');
  const boxImg = box.querySelector('img');
  const boxCap = box.querySelector('.lb-cap');
  document.querySelectorAll('.g-item').forEach(btn => {
    const img = btn.querySelector('img');
    btn.setAttribute('aria-label', (EN ? 'Enlarge: ' : 'تكبير: ') + img.alt);
    btn.addEventListener('click', () => {
      boxImg.src = btn.dataset.full || img.src;
      boxImg.alt = img.alt;
      boxCap.textContent = img.alt;
      if (typeof box.showModal === 'function') box.showModal();
      else window.open(boxImg.src, '_blank');
    });
  });
  box.querySelector('.lb-close').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });

  /* project brief -> email draft */
  const form = document.getElementById('brief');
  const err = form.querySelector('.form-error');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.name.trim() || !d.msg.trim()) { err.hidden = false; return; }
    err.hidden = true;
    const L = EN
      ? { s: 'Project brief', n: 'Name', o: 'Organisation', t: 'Project type', d: 'Expected date' }
      : { s: 'ملخص مشروع', n: 'الاسم', o: 'الجهة', t: 'نوع المشروع', d: 'الموعد المتوقع' };
    const subject = `${L.s} — ${d.type}${d.org ? ' — ' + d.org : ''}`;
    const lines = [`${L.n}: ${d.name}`];
    if (d.org) lines.push(`${L.o}: ${d.org}`);
    lines.push(`${L.t}: ${d.type}`);
    if (d.date) lines.push(`${L.d}: ${d.date}`);
    lines.push('', d.msg);
    const body = lines.join('\n');
    window.location.href = `mailto:info@acim-event.sa?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
