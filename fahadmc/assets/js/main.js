(() => {
  const S = window.SITE, I = window.ICONS || {};
  const root = document.documentElement;
  root.classList.remove('no-js'); root.classList.add('js');
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- English strings (Arabic lives in the HTML) ---------- */
  const EN = {
    'skip': 'Skip to content', 'menu': 'Menu',
    'nav.about': 'About', 'nav.numbers': 'Numbers', 'nav.works': 'Work', 'nav.clients': 'Clients', 'nav.accounts': 'Accounts', 'nav.contact': 'Contact',
    'hero.name': 'FAHAD MC',
    'role.1': 'Event Host', 'role.2': 'Speaker', 'role.3': 'Content Creator',
    'hero.welcome': 'Welcome to my personal website — here you will find my highlighted work and experience.',
    'hero.cta1': 'View my work', 'hero.cta2': 'Get in touch', 'scroll': 'Explore',
    'about.title': 'About Fahad',
    'about.p1': 'I’m Fahad — I work in hosting, public speaking, content creation and training.',
    'about.p2': 'Over more than six years I have built varied experience on stage and in front of the camera, hosted many events and workshops, and founded digital communities focused on professional development.',
    'numbers.title': 'In numbers',
    'works.title': 'Selected work', 'works.more': 'Show more',
    'clients.title': 'Organizations I’ve been glad to work with',
    'accounts.title': 'My accounts',
    'contact.title': 'Contact & collaboration',
    'contact.text': 'For media hosting and events, advertising, and professional collaboration opportunities.',
    'footer.rights': 'All rights reserved to FAHAD MC.'
  };
  const UI = {
    ar: { whatsapp: 'واتساب', email: 'البريد الإلكتروني', play: 'تشغيل', close: 'إغلاق', linkedin: 'راسلني على LinkedIn', accounts: 'حساباتي', title: 'فهد إم سي | مقدم فعاليات ومتحدث — FAHAD MC' },
    en: { whatsapp: 'WhatsApp', email: 'Email', play: 'Play', close: 'Close', linkedin: 'Message me on LinkedIn', accounts: 'My accounts', title: 'FAHAD MC | Saudi MC & Speaker — فهد إم سي' }
  };
  const AR = {};
  document.querySelectorAll('[data-i18n]').forEach(el => { AR[el.dataset.i18n] = el.textContent; });

  let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('fmc-lang') || 'ar';
  if (lang !== 'en') lang = 'ar';

  /* ---------- builders ---------- */
  const icon = id => I[id] ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[id]}"/></svg>` : '';
  const accounts = (S.accounts || []).filter(a => a.url);

  function socials(el) {
    if (!el) return;
    el.innerHTML = accounts.map(a => `<li><a href="${esc(a.url)}" target="_blank" rel="noopener" aria-label="${esc(a.name)}">${icon(a.id)}</a></li>`).join('');
  }

  function stats() {
    $('#stats').innerHTML = S.stats.map(s =>
      `<li class="reveal"><span class="stat-n" data-to="${s.value}">0<b>${esc(s.suffix || '')}</b></span><span class="stat-l">${esc(s[lang])}</span></li>`).join('');
  }

  function works(keepOpen) {
    const grid = $('#work-grid'), vis = S.worksVisible || 6;
    grid.innerHTML = S.works.map((w, i) => {
      const n = String(i + 1).padStart(2, '0');
      const org = lang === 'en' ? w.org_en : w.org_ar;
      const playable = !!(w.video && (w.video.id || w.video.src));
      const poster = w.poster
        ? `<img class="poster" src="${esc(w.poster)}" alt="" loading="lazy" decoding="async">`
        : `<span class="slate"><img src="assets/img/mono-gold.svg" alt="" loading="lazy"></span>`;
      const tag = playable ? 'button type="button"' : 'div';
      const close = playable ? 'button' : 'div';
      return `<li class="work reveal${i >= vis && !keepOpen ? ' is-hidden' : ''}">
        <${tag} class="work-media${playable ? ' playable' : ''}" data-i="${i}"${playable ? ` aria-label="${UI[lang].play}: ${esc(w[lang])}"` : ''}>
          ${poster}<span class="work-no">${n}</span>${playable ? '<span class="play" aria-hidden="true"></span>' : ''}
        </${close}>
        <div class="work-meta"><h3>${esc(w[lang])}</h3>${org ? `<span class="work-org">${esc(org)}</span>` : ''}</div>
      </li>`;
    }).join('');
    $('#more').parentElement.hidden = keepOpen || S.works.length <= vis;
  }

  function clients() {
    $('#client-wall').innerHTML = S.clients.map(c => `<li class="reveal">${c.logo
      ? `<img src="${esc(c.logo)}" alt="${esc(c[lang])}" loading="lazy">`
      : `<span class="client-name">${esc(c[lang])}</span>`}</li>`).join('');
  }

  function accountList() {
    const arrow = '<svg class="acc-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
    $('#account-list').innerHTML = accounts.map(a => `<li class="reveal"><a href="${esc(a.url)}" target="_blank" rel="noopener">
      <span class="acc-icon">${icon(a.id)}</span><span class="acc-name">${esc(a.name)}</span><span class="acc-handle">${esc(a.handle)}</span>${arrow}</a></li>`).join('');
  }

  function contact() {
    const c = S.contact || {}, t = UI[lang], out = [];
    if (c.whatsapp) out.push(`<a class="btn btn-gold" href="https://wa.me/${esc(c.whatsapp.replace(/\D/g, ''))}" target="_blank" rel="noopener">${icon('whatsapp')}${t.whatsapp}</a>`);
    if (c.email) out.push(`<a class="btn btn-line" href="mailto:${esc(c.email)}">${t.email}</a>`);
    if (!out.length) {
      const li = accounts.find(a => a.id === 'linkedin');
      if (li) out.push(`<a class="btn btn-gold" href="${esc(li.url)}" target="_blank" rel="noopener">${icon('linkedin')}${t.linkedin}</a>`);
    }
    $('#contact-actions').innerHTML = out.join('');
  }

  function heroMedia() {
    if (!S.hero || !S.hero.photo || !$('#hero-media')) return;
    $('#hero-media').innerHTML = `<img class="stage-photo" src="${esc(S.hero.photo)}" alt="FAHAD MC" fetchpriority="high">`;
  }

  /* ---------- language ---------- */
  function setLang(l, first) {
    lang = l;
    root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.dataset.i18n; el.textContent = l === 'en' ? (EN[k] || AR[k]) : AR[k]; });
    document.title = UI[l].title;
    const btn = $('#lang'); btn.textContent = l === 'ar' ? 'EN' : 'ع'; btn.setAttribute('aria-label', l === 'ar' ? 'English' : 'العربية');
    $('#player-close').setAttribute('aria-label', UI[l].close);
    const open = !first && $('#more').parentElement.hidden;
    stats(); works(open); clients(); accountList(); contact();
    observe(); counters(true);
    if (!first) localStorage.setItem('fmc-lang', l);
  }
  $('#lang').addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));

  /* ---------- reveal ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' }) : null;
  function observe() {
    document.querySelectorAll('.reveal:not(.is-in)').forEach(el => io ? io.observe(el) : el.classList.add('is-in'));
  }

  /* ---------- counters ---------- */
  const fmt = n => n.toLocaleString('en-US');
  let countedOnce = false;
  function counters(reset) {
    const els = document.querySelectorAll('.stat-n');
    const finish = () => els.forEach(el => { el.firstChild.nodeValue = fmt(+el.dataset.to); });
    if (countedOnce || !io || matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    if (!reset) return;
    const box = $('#stats');
    const co = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      co.disconnect(); countedOnce = true;
      const t0 = performance.now(), D = 1600;
      const step = t => {
        const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3);
        document.querySelectorAll('.stat-n').forEach(el => { el.firstChild.nodeValue = fmt(Math.round(+el.dataset.to * e)); });
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: .35 });
    co.observe(box);
  }

  /* ---------- show more ---------- */
  $('#more').addEventListener('click', () => {
    document.querySelectorAll('.work.is-hidden').forEach(el => { el.classList.remove('is-hidden'); el.classList.add('is-new', 'is-in'); });
    $('#more').parentElement.hidden = true;
  });

  /* ---------- video player ---------- */
  const dlg = $('#player'), frame = $('#player-frame');
  $('#work-grid').addEventListener('click', e => {
    const m = e.target.closest('.work-media.playable'); if (!m) return;
    const v = S.works[+m.dataset.i].video; let html = '', tall = false;
    if (v.type === 'youtube') html = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="video"></iframe>`;
    else if (v.type === 'tiktok') { tall = true; html = `<iframe src="https://www.tiktok.com/embed/v2/${encodeURIComponent(v.id)}" allow="autoplay; encrypted-media" allowfullscreen title="video"></iframe>`; }
    else if (v.type === 'mp4') html = `<video src="${esc(v.src)}" controls autoplay playsinline></video>`;
    frame.classList.toggle('is-tall', tall || !!v.vertical);
    frame.innerHTML = html;
    dlg.showModal();
  });
  const closePlayer = () => { dlg.close(); };
  $('#player-close').addEventListener('click', closePlayer);
  dlg.addEventListener('click', e => { if (e.target === dlg) closePlayer(); });
  dlg.addEventListener('close', () => { frame.innerHTML = ''; });

  /* ---------- header + menu + scroll-spy ---------- */
  const header = $('.site-header'), nav = $('#nav'), menu = $('#menu');
  const onScroll = () => header.classList.toggle('is-solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', open); nav.classList.toggle('is-open', open); header.classList.toggle('menu-open', open);
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); header.classList.remove('menu-open'); } });
  if (io) {
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));
  }

  /* ---------- broadcast timecode (model 2) ---------- */
  const tc = $('#timecode');
  if (tc && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const t0 = performance.now(), p2 = n => String(n).padStart(2, '0');
    setInterval(() => {
      const f = Math.floor((performance.now() - t0) / 40), fr = f % 25, s = Math.floor(f / 25);
      tc.textContent = `${p2(Math.floor(s / 3600))}:${p2(Math.floor(s / 60) % 60)}:${p2(s % 60)}:${p2(fr)}`;
    }, 40);
  }

  /* ---------- design switcher (review only: remove when one model is chosen) ---------- */
  const cur = (location.pathname.match(/model-(\d)/) || [])[1];
  if (cur) {
    const sw = document.createElement('nav');
    sw.className = 'model-switch'; sw.setAttribute('aria-label', 'Designs');
    sw.innerHTML = `<a href="index.html" title="كل التصاميم">⋯</a>` + [1, 2, 3].map(n => `<a href="model-${n}.html"${+cur === n ? ' aria-current="page"' : ''}>${n}</a>`).join('');
    document.body.appendChild(sw);
  }

  /* ---------- init ---------- */
  heroMedia();
  socials($('#hero-socials')); socials($('#footer-socials'));
  setLang(lang, true);
  document.querySelectorAll('.sec-head, .about-body, .contact-inner > *').forEach(el => el.classList.add('reveal'));
  observe();
})();
