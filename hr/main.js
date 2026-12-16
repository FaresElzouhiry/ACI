(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const G = window.gsap;
  const ST = window.ScrollTrigger;
  const motion = !!(G && ST) && !reduce;
  const AR = document.documentElement.lang === 'ar';
  const PLAN_AR = { 'HR Essentials': 'الموارد البشرية الأساسية', 'HR Professional': 'الموارد البشرية الاحترافية', 'HR Premium': 'الموارد البشرية المتميزة', 'Accounting Basic': 'المحاسبة الأساسية', 'Accounting Standard': 'المحاسبة القياسية', 'Accounting Premium': 'المحاسبة المتميزة' };
  if (motion) G.registerPlugin(ST);

  /* ---------------- Riyadh clock (hero dial + nav) ---------------- */
  const ticks = $('.dial__ticks');
  if (ticks) {
    const ns = 'http://www.w3.org/2000/svg';
    for (let i = 0; i < 60; i++) {
      const l = document.createElementNS(ns, 'line');
      const major = i % 5 === 0;
      l.setAttribute('x1', 200); l.setAttribute('x2', 200);
      l.setAttribute('y1', 30); l.setAttribute('y2', major ? 50 : 39);
      l.setAttribute('transform', `rotate(${i * 6} 200 200)`);
      if (major) l.setAttribute('class', 'is-major');
      ticks.appendChild(l);
    }
  }
  const tf = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Riyadh', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
  const hH = $('.dial__h'), hM = $('.dial__m'), hS = $('.dial__s'), clocks = $$('.js-time');
  let lastS = -1, turns = 0;
  const tick = () => {
    const p = Object.fromEntries(tf.formatToParts(new Date()).map((x) => [x.type, x.value]));
    const h = +p.hour % 12, m = +p.minute, s = +p.second;
    if (s < lastS) turns++;
    lastS = s;
    if (hS) {
      hS.style.transform = `rotate(${(turns * 60 + s) * 6}deg)`;
      hM.style.transform = `rotate(${(m + s / 60) * 6}deg)`;
      hH.style.transform = `rotate(${(h + m / 60) * 30}deg)`;
    }
    clocks.forEach((t) => { t.textContent = `${p.hour}:${p.minute}`; });
  };
  tick();
  setInterval(tick, 1000);

  /* ---------------- smooth scroll ---------------- */
  let lenis = null;
  if (motion && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1 });
    lenis.on('scroll', ST.update);
    G.ticker.add((t) => lenis.raf(t * 1000));
    G.ticker.lagSmoothing(0);
  }

  /* ---------------- nav ---------------- */
  const nav = $('#nav');
  const bar = $('.nav__progress span');
  const toggle = $('#navToggle');
  const links = $('#navLinks');
  let menuOpen = false;
  let lastY = window.scrollY;

  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-solid', y > 40);
    if (Math.abs(y - lastY) > 4) {
      nav.classList.toggle('is-hidden', y > lastY && y > 500 && !menuOpen);
      lastY = y;
    }
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
  nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));

  const setMenu = (open) => {
    menuOpen = open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', AR ? (open ? 'إغلاق القائمة' : 'فتح القائمة') : (open ? 'Close menu' : 'Open menu'));
    links.classList.toggle('is-open', open);
    nav.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (lenis) open ? lenis.stop() : lenis.start();
    if (open && motion) {
      G.fromTo($$(':scope > li', links), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.06, duration: 0.9, ease: 'expo.out', delay: 0.2 });
    }
  };
  toggle.addEventListener('click', () => setMenu(!menuOpen));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) { setMenu(false); toggle.focus(); }
  });
  matchMedia('(min-width: 901px)').addEventListener('change', (e) => {
    if (e.matches && menuOpen) setMenu(false);
    if (e.matches && motion) G.set($$(':scope > li', links), { clearProps: 'all' });
  });

  // in-page links
  $$('a[href^="#"]:not(.skip)').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const target = id.length > 1 && $(id);
    if (!target) return;
    e.preventDefault();
    if (menuOpen) setMenu(false);
    if (lenis) lenis.scrollTo(target, { offset: id === '#top' ? 0 : -40, duration: 1.5 });
    else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', id);
  }));

  // current section in nav
  const navA = $$('.nav__links a[href^="#"]');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navA.forEach((a) => {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navA.map((a) => $(a.getAttribute('href'))).filter(Boolean).forEach((s) => spy.observe(s));
  }

  /* ---------------- tabs with sliding indicator ---------------- */
  $$('[role="tablist"]').forEach((list) => {
    const tabs = $$('[role="tab"]', list);
    const ind = $('.seg__ind', list);
    const current = () => tabs.find((t) => t.getAttribute('aria-selected') === 'true');
    const place = (tab) => {
      if (!ind || !tab) return;
      ind.style.width = tab.offsetWidth + 'px';
      ind.style.transform = `translateX(${tab.offsetLeft}px)`;
    };
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        $('#' + t.getAttribute('aria-controls')).hidden = !on;
      });
      place(tab);
      if (focus) tab.focus();
      if (motion) ST.refresh();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const map = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
        if (!(e.key in map)) return;
        e.preventDefault();
        select(tabs[(map[e.key] + tabs.length) % tabs.length], true);
      });
    });
    place(current());
    addEventListener('resize', () => place(current()));
    if (document.fonts) document.fonts.ready.then(() => place(current()));
  });

  /* ---------------- pricing estimator ---------------- */
  const nf = new Intl.NumberFormat('en-US');
  const setP = (r) => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min)) * 100 + '%');
  const emp = $('#emp'), empOut = $('#empOut');
  const trx = $('#trx'), trxOut = $('#trxOut');

  const calcHR = () => {
    const n = +emp.value;
    empOut.textContent = n;
    setP(emp);
    $$('#hrPlans .plan').forEach((p) => {
      const rate = +p.dataset.rate, min = +p.dataset.min, raw = rate * n;
      $('.js-total', p).textContent = nf.format(Math.max(raw, min));
      $('.js-note', p).textContent = AR
        ? (raw < min ? `يُطبّق الحد الأدنى الشهري (${n} × ${rate} ريال = ${nf.format(raw)})` : `${n} موظف × ${rate} ريال`)
        : (raw < min ? `Monthly minimum applies (${n} × SAR ${rate} = ${nf.format(raw)})` : `${n} employee${n > 1 ? 's' : ''} × SAR ${rate}`);
    });
  };
  const calcAcc = () => {
    const t = +trx.value;
    trxOut.textContent = t;
    setP(trx);
    const plans = $$('#accPlans .plan');
    const best = plans.find((p) => t <= +p.dataset.limit) || plans[plans.length - 1];
    plans.forEach((p) => {
      const base = +p.dataset.base, limit = +p.dataset.limit, extra = Math.max(0, t - limit);
      $('.js-total', p).textContent = nf.format(base + extra * 8);
      $('.js-note', p).textContent = AR
        ? (extra ? `${nf.format(base)} ريال + ${extra} عملية إضافية × 8 ريال` : `ضمن حد الـ ${limit} عملية`)
        : (extra ? `SAR ${nf.format(base)} + ${extra} extra × SAR 8` : `Within the ${limit} transaction limit`);
      p.classList.toggle('is-best', p === best);
    });
  };
  emp.addEventListener('input', calcHR);
  trx.addEventListener('input', calcAcc);
  calcHR();
  calcAcc();

  /* ---------------- contact form ---------------- */
  const msg = $('#f-msg');
  $$('[data-plan]').forEach((b) => b.addEventListener('click', () => {
    const plan = b.dataset.plan;
    const isHR = plan.startsWith('HR');
    const r = $(`input[name="service"][value="${isHR ? 'HR packages' : 'Financial & accounting'}"]`);
    if (r) r.checked = true;
    msg.value = AR
      ? `أرغب في باقة ${PLAN_AR[plan] || plan}` + (isHR ? ` لعدد ${emp.value} موظف تقريبًا.` : `، بعدد ${trx.value} عملية شهريًا تقريبًا.`)
      : `I'm interested in the ${plan} package` + (isHR ? ` for about ${emp.value} employees.` : `, with about ${trx.value} transactions per month.`);
  }));

  const form = $('#quoteForm');
  const note = $('#formNote');
  const check = (id, ok) => {
    const input = $('#f-' + id), err = $('#e-' + id);
    input.setAttribute('aria-invalid', String(!ok));
    if (ok) input.removeAttribute('aria-describedby'); else input.setAttribute('aria-describedby', 'e-' + id);
    err.hidden = ok;
    return ok;
  };
  ['name', 'email'].forEach((id) => $('#f-' + id).addEventListener('blur', (e) => {
    if (e.target.value) check(id, id === 'email' ? e.target.checkValidity() : e.target.value.trim().length > 1);
  }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = form.elements;
    const okName = check('name', f.name.value.trim().length > 1);
    const okEmail = check('email', f.email.value.trim() !== '' && f.email.checkValidity());
    if (!okName || !okEmail) { $('[aria-invalid="true"]', form).focus(); return; }
    const svc = AR ? ($('input[name="service"]:checked', form).dataset.ar || f.service.value) : f.service.value;
    const body = (AR
      ? [`الاسم: ${f.name.value}`, `الشركة: ${f.company.value}`, `البريد: ${f.email.value}`, `الجوال: ${f.phone.value}`, `الخدمة: ${svc}`]
      : [`Name: ${f.name.value}`, `Company: ${f.company.value}`, `Email: ${f.email.value}`, `Phone: ${f.phone.value}`, `Service: ${svc}`]
    ).concat(['', f.message.value]).join('\n');
    location.href = `mailto:info@acim.world?subject=${encodeURIComponent((AR ? 'طلب عرض سعر: ' : 'Quote request: ') + svc)}&body=${encodeURIComponent(body)}`;
    note.textContent = AR ? 'سيفتح تطبيق البريد لديك والطلب جاهز.' : 'Your email app is opening with the request filled in.';
  });

  $('#yr').textContent = new Date().getFullYear();

  /* ---------------- pointer effects ---------------- */
  if (fine) {
    $$('.spot').forEach((el) => el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', e.clientX - r.left + 'px');
      el.style.setProperty('--my', e.clientY - r.top + 'px');
    }));
  }

  /* ---------------- no-motion fallback ---------------- */
  const loader = $('.loader');
  if (!motion) {
    if (loader) loader.remove();
    $$('.steps__line span, .path__fill').forEach((el) => { el.style.transform = 'none'; });
    return;
  }

  /* ================= GSAP motion ================= */

  // intro: loader -> hero
  const lines = $$('.hero__title .ln > span');
  const heroBits = $$('[data-hero]');
  const count = $('.loader__count');
  G.set(lines, { yPercent: 115 });
  G.set(heroBits, { autoAlpha: 0, y: 26 });
  G.set('.dial svg', { autoAlpha: 0, scale: 0.8, rotate: -40, transformOrigin: '50% 50%' });
  G.set('.hero__media img', { scale: 1.18 });
  const o = { v: 0 };
  G.timeline({ defaults: { ease: 'expo.out' } })
    .to(o, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { count.textContent = String(Math.round(o.v)).padStart(2, '0'); } })
    .to('.loader__bar span', { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, 0)
    .to(loader, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '+=0.05')
    .to('.hero__media img', { scale: 1, duration: 2.4 }, '-=0.55')
    .to(lines, { yPercent: 0, duration: 1.4, stagger: 0.11 }, '<0.05')
    .to('.dial svg', { autoAlpha: 1, scale: 1, rotate: 0, duration: 2 }, '<0.15')
    .to(heroBits, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.07 }, '<0.35')
    .add(() => loader.remove());

  // magnetic buttons
  if (fine) {
    $$('.magnetic').forEach((b) => {
      const xTo = G.quickTo(b, 'x', { duration: 0.6, ease: 'power3' });
      const yTo = G.quickTo(b, 'y', { duration: 0.6, ease: 'power3' });
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.25);
        yTo((e.clientY - r.top - r.height / 2) * 0.35);
      });
      b.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  }

  // 1) horizontal "path to Saudi" (created first so later triggers include its pin spacing)
  const mm = G.matchMedia();
  mm.add('(min-width: 1025px)', () => {
    const path = $('#path'), pin = $('.path__pin', path), track = $('.path__track', path);
    path.classList.add('is-h');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    const base = { trigger: pin, start: 'top top', end: () => '+=' + dist(), invalidateOnRefresh: true };
    G.to(track, { x: () => (AR ? dist() : -dist()), ease: 'none', scrollTrigger: { ...base, pin: true, scrub: 1, anticipatePin: 1 } });
    G.fromTo('.path__fill', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { ...base, scrub: true } });
    return () => path.classList.remove('is-h');
  });
  mm.add('(max-width: 1024px)', () => {
    G.fromTo('.path__fill', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.path__track', start: 'top 70%', end: 'bottom 70%', scrub: true } });
  });

  // hero parallax out
  G.to('.hero__media', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  G.to('.hero__in', { yPercent: -10, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: '.hero', start: '25% top', end: 'bottom top', scrub: true } });
  G.to('.dial', { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // manifesto: words light up while scrolling
  const mt = $('.js-words');
  if (mt) {
    const split = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const s = document.createElement('span');
            s.className = 'w';
            s.textContent = part;
            frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) split(n);
      });
    };
    split(mt);
    G.fromTo($$('.w', mt), { opacity: 0.13 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: mt, start: 'top 80%', end: 'bottom 50%', scrub: true } });
  }

  // generic reveals
  $$('[data-reveal]').forEach((el) => {
    G.from(el, { y: 50, autoAlpha: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  $$('[data-stagger]').forEach((g) => {
    G.from(g.children, { y: 40, autoAlpha: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: g, start: 'top 86%', once: true } });
  });
  $$('.reveal-img').forEach((el) => {
    G.fromTo(el, { clipPath: 'inset(16% 12% 16% 12% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 20px)', duration: 1.7, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
  $$('.parallax').forEach((el) => {
    const img = $('img', el);
    if (img) G.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // number counters
  $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count, c = { v: 0 };
    el.textContent = '0';
    G.to(c, { v: end, duration: 2.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true }, onUpdate: () => { el.textContent = Math.round(c.v); } });
  });

  // services: floating image preview that follows the cursor
  const prev = $('.svc-preview');
  if (fine && prev) {
    const imgs = $$('img', prev);
    const list = $('.svc');
    G.set(prev, { xPercent: 15, yPercent: -50, scale: 0.6 });
    const xTo = G.quickTo(prev, 'x', { duration: 0.7, ease: 'power3' });
    const yTo = G.quickTo(prev, 'y', { duration: 0.7, ease: 'power3' });
    const pTo = G.quickTo(prev, 'xPercent', { duration: 0.7, ease: 'power3' });
    const follow = (e) => { xTo(e.clientX); yTo(e.clientY); pTo(e.clientX > innerWidth * 0.55 ? -115 : 15); };
    list.addEventListener('pointerenter', (e) => {
      G.set(prev, { x: e.clientX, y: e.clientY });
      follow(e);
      shown = true;
      G.to(prev, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'expo.out', overwrite: 'auto' });
    });
    let px = -1, py = -1, shown = false;
    const hide = () => {
      if (!shown) return;
      shown = false;
      G.to(prev, { autoAlpha: 0, scale: 0.6, duration: 0.4, ease: 'power3.in', overwrite: 'auto' });
    };
    list.addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; shown = true; follow(e); });
    list.addEventListener('pointerleave', hide);
    // the list can scroll away from under a still cursor: hide when it is no longer under the pointer
    addEventListener('scroll', () => {
      if (!shown) return;
      const el = document.elementFromPoint(px, py);
      if (!el || !el.closest('.svc')) hide();
    }, { passive: true });
    $$('a', list).forEach((a) => a.addEventListener('pointerenter', () => {
      imgs.forEach((im, i) => im.classList.toggle('is-on', i === +a.dataset.img));
    }));
  }

  // process line draws as you scroll
  G.to('.steps__line span', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 65%', end: 'bottom 65%', scrub: true } });

  // footer "Thank you"
  G.from('.foot__big', { yPercent: 35, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top 90%', end: 'top 35%', scrub: true } });

  addEventListener('load', () => ST.refresh());
  if (document.fonts) document.fonts.ready.then(() => ST.refresh());
})();
