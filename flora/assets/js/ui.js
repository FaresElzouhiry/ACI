/* Flora & More — language, header, video loading, process steps, brief form */
(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  /* ---------------- language ---------------- */
  var EN = {
    'skip': 'Skip to content',
    'brand.label': 'Flora & More',
    'nav.label': 'Main menu',
    'nav.menu': 'Menu',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.process': 'How we work',
    'nav.contact': 'Contact',
    'cta.header': 'Let’s talk about your space',
    'hero.eyebrow': 'Planting · Afforestation · Landscape',
    'hero.title': 'Spaces that breathe,<br>and grow with you.',
    'hero.sub': 'From the first seedling to the final detail, we craft green spaces closer to nature and more in tune with your day.',
    'hero.cta1': 'Start your space’s story',
    'hero.cta2': 'Explore our services',
    'hero.meter': 'From seed to first leaf',
    'hero.replay': 'Replay the video',
    'about.eyebrow': 'About Flora & More',
    'about.t1': 'We believe every space',
    'about.t2': 'has a story worth blooming.',
    'about.body': 'Flora & More is a company specialised in planting, afforestation and landscaping. We care for every detail of a place from the very first idea, and shape it into outdoor spaces that bring together the beauty of nature and the needs of everyday life.',
    'p1.t': 'Beauty that starts with a considered choice',
    'p1.d': 'We choose plants and trees that suit the place and its nature, so the space stays beautiful and grows with you.',
    'p2.t': 'A green space, your way',
    'p2.d': 'We design around how you use the place: a family majlis, an entrance that welcomes your guests, or a quiet courtyard.',
    'p3.t': 'From the first idea to the last detail',
    'p3.d': 'We start by understanding the nature of the place, then choose the details that serve it.',
    'svc.eyebrow': 'From the soil to the full picture',
    'svc.title': 'Everything your green space needs.',
    'svc.body': 'Complete services for outdoor spaces, starting from your vision and translated into details full of life.',
    's1.t': 'Landscape design',
    's1.d': 'We draw the outline of your outdoor space and arrange its elements to suit the place and the way it is used.',
    's2.t': 'Afforestation & tree planting',
    's2.d': 'Choosing where trees go, arranging and planting them to give your spaces shade and a green presence.',
    's3.t': 'Planting works',
    's3.d': 'Arranging beds, choosing plants and placing them to add variety and life to the scene.',
    'band.quote': 'We plant beauty,<br>and let nature tell the story.',
    'proc.eyebrow': 'Clear steps, a result closer to your vision',
    'proc.title': 'From a small idea to a space that grows.',
    'proc.body': 'Every project has a beginning, and every detail has its place. We walk with you step by step until the picture is complete.',
    'st1.t': 'We listen to the idea',
    'st1.d': 'We get to know the place, its needs and what you are hoping for.',
    'st2.t': 'We plan the space',
    'st2.d': 'We arrange the planting and trees to suit the site.',
    'st3.t': 'We build it',
    'st3.d': 'We turn the agreed concept into a real, tangible space.',
    'st4.t': 'We hand over the details',
    'st4.d': 'We review the work and finish the final touches with care.',
    'dusk.title': 'A green space your way,<br>from morning till late at night.',
    'dusk.cta': 'Start your space’s story',
    'ct.eyebrow': 'The first step is a conversation',
    'ct.title': 'Have a space? Let’s watch it bloom.',
    'ct.body': 'We welcome your questions about planting, afforestation and landscaping. Tell us about the space you would like to grow.',
    'ct.wa': 'WhatsApp',
    'ct.mail': 'Email',
    'f.title': 'Tell us about your space',
    'f.name': 'Name',
    'f.city': 'City',
    'f.area': 'Approx. area (m²)',
    'f.type': 'Type of space',
    'f.pick': 'Choose…',
    'f.o1': 'Home garden',
    'f.o2': 'Courtyard or roof',
    'f.o3': 'Entrance or frontage',
    'f.o4': 'Commercial space',
    'f.o5': 'Other',
    'f.msg': 'Your message',
    'f.ph': 'e.g. We would like an outdoor seating area with shade trees around the pool…',
    'f.send': 'Send via WhatsApp',
    'f.note': 'Opens WhatsApp with a ready message. Nothing is stored.',
    'ft.tag': 'We plant beauty, and let nature tell the story.',
    'ft.links': 'Links',
    'ft.copy': '© 2026 Flora & More',
    'ft.preview': 'Preview version'
  };
  var META = {
    ar: { title: document.title, desc: $('meta[name="description"]').content },
    en: { title: 'Flora & More | Planting, Afforestation & Landscape', desc: 'Flora & More is a company specialised in planting, afforestation and landscaping. From the first seedling to the final detail, we craft green spaces closer to nature.' }
  };
  var textNodes = $$('[data-i18n]');
  var AR = {};
  textNodes.forEach(function (n) { if (!(n.dataset.i18n in AR)) AR[n.dataset.i18n] = n.innerHTML; });
  var attrNodes = $$('[data-i18n-attr]').map(function (n) {
    var pairs = n.dataset.i18nAttr.split(';').map(function (p) { var a = p.split(':'); return { attr: a[0], key: a[1], ar: n.getAttribute(a[0]) }; });
    return { el: n, pairs: pairs };
  });
  var langBtn = $('#lang');

  function setLang(l, save) {
    var en = l === 'en';
    root.lang = en ? 'en' : 'ar';
    root.dir = en ? 'ltr' : 'rtl';
    textNodes.forEach(function (n) { var k = n.dataset.i18n, v = en ? EN[k] : AR[k]; if (v != null) n.innerHTML = v; });
    attrNodes.forEach(function (o) { o.pairs.forEach(function (p) { var v = en ? EN[p.key] : p.ar; if (v != null) o.el.setAttribute(p.attr, v); }); });
    document.title = META[en ? 'en' : 'ar'].title;
    $('meta[name="description"]').content = META[en ? 'en' : 'ar'].desc;
    langBtn.textContent = en ? 'عربي' : 'EN';
    langBtn.setAttribute('lang', en ? 'ar' : 'en');
    langBtn.setAttribute('aria-label', en ? 'العربية' : 'English');
    root.classList.remove('lang-pending');
    if (save) { try { localStorage.setItem('flora-lang', en ? 'en' : 'ar'); } catch (e) {} }
    var url = new URL(location.href);
    if (url.searchParams.has('lang')) { url.searchParams.set('lang', en ? 'en' : 'ar'); history.replaceState(null, '', url); }
  }
  langBtn.addEventListener('click', function () { setLang(root.lang === 'en' ? 'ar' : 'en', true); });
  if (root.lang === 'en') setLang('en', false); else root.classList.remove('lang-pending');

  /* ---------------- header + menu ---------------- */
  var header = $('.site-header'), menu = $('#menu'), darkZones = $$('[data-dark]');
  function closeMenu() { root.classList.remove('nav-open'); menu.setAttribute('aria-expanded', 'false'); }
  menu.addEventListener('click', function () {
    var open = !root.classList.contains('nav-open');
    root.classList.toggle('nav-open', open);
    menu.setAttribute('aria-expanded', String(open));
  });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', function (e) { if (root.classList.contains('nav-open') && !e.target.closest('.site-header')) closeMenu(); });

  function onScroll() {
    var y = header.offsetHeight / 2, dark = false;
    darkZones.forEach(function (z) { var r = z.getBoundingClientRect(); if (r.top <= y && r.bottom >= y) dark = true; });
    header.classList.toggle('is-dark', dark);
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { ticking = false; onScroll(); });
  }, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* ---------------- helpers ---------------- */
  function load(v) {
    if (!v.dataset.src) return;
    v.src = v.dataset.src;
    v.removeAttribute('data-src');
    v.preload = 'auto';
  }
  function play(v) {
    if (reduce) return;
    load(v);
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  /* ---------------- hero video ---------------- */
  var hero = $('#hero'), hv = $('#hero-video'), meter = $('#meter'), replay = $('#replay');
  var portrait = window.matchMedia('(max-aspect-ratio: 4/5)').matches && window.innerWidth < 820;
  hv.poster = portrait ? 'assets/video/hero-m.jpg' : 'assets/video/hero.jpg';
  hv.src = portrait ? 'assets/video/hero-m.mp4' : 'assets/video/hero.mp4';
  requestAnimationFrame(function () { hero.classList.add('is-in'); });

  var heroVisible = true;
  function tick() {
    if (hv.duration) meter.style.transform = 'scaleX(' + Math.min(1, hv.currentTime / hv.duration).toFixed(4) + ')';
    if (!hv.paused && !hv.ended) requestAnimationFrame(tick);
  }
  hv.addEventListener('play', function () { hero.classList.remove('is-ended'); requestAnimationFrame(tick); });
  hv.addEventListener('ended', function () { hero.classList.add('is-ended'); meter.style.transform = 'scaleX(1)'; });
  replay.addEventListener('click', function () {
    hv.currentTime = 0;
    var p = hv.play(); if (p && p.catch) p.catch(function () {});
  });
  if (reduce) {
    hero.classList.add('is-ended');
  } else {
    var p0 = hv.play(); if (p0 && p0.catch) p0.catch(function () { hero.classList.add('is-ended'); });
  }
  if (hasIO) {
    new IntersectionObserver(function (es) {
      heroVisible = es[0].isIntersecting;
      if (!heroVisible && !hv.paused) { hv.pause(); hv.dataset.resume = '1'; }
      else if (heroVisible && hv.dataset.resume) { delete hv.dataset.resume; var p = hv.play(); if (p && p.catch) p.catch(function () {}); }
    }).observe(hero);
  }

  /* ---------------- lazy section videos ---------------- */
  var lazy = $$('video[data-src]').filter(function (v) { return !v.closest('.proc-media'); });
  if (hasIO) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) play(v);
        else if (!v.paused) v.pause();
      });
    }, { rootMargin: '160px 0px' });
    lazy.forEach(function (v) { vio.observe(v); });
  } else {
    lazy.forEach(load);
  }

  /* ---------------- process: active step + sticky media ---------------- */
  var stage = $('.proc-media'), stageVids = $$('video', stage), steps = $$('.step'), procN = $('#proc-n');
  var cur = 0, stageVisible = false;
  function syncStage() {
    stageVids.forEach(function (v, i) {
      var on = i === cur;
      v.classList.toggle('is-on', on);
      if (on && stageVisible) play(v);
      else if (!v.paused) v.pause();
    });
  }
  function setStep(i) {
    if (i === cur) return;
    cur = i;
    steps.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
    procN.textContent = '0' + (i + 1);
    syncStage();
    // warm the next clip so the crossfade has frames
    if (stageVids[i + 1] && stageVisible) load(stageVids[i + 1]);
  }
  if (hasIO) {
    new IntersectionObserver(function (es) {
      stageVisible = es[0].isIntersecting;
      syncStage();
    }, { rootMargin: '120px 0px' }).observe(stage);
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setStep(+e.target.dataset.step); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(function (s) { sio.observe(s); });
  }

  /* ---------------- reveal ---------------- */
  var revealEls = $$('[data-reveal]');
  if (hasIO && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------------- brief → WhatsApp ---------------- */
  var form = $('#brief');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var en = root.lang === 'en', f = form.elements;
    var val = function (n) { return f[n].value.trim(); };
    if (!val('name')) { f.name.setAttribute('aria-invalid', 'true'); f.name.focus(); return; }
    f.name.removeAttribute('aria-invalid');
    var L = en
      ? { hi: 'Hello Flora & More,', name: 'Name', city: 'City', type: 'Type of space', area: 'Approx. area', m2: 'm²' }
      : { hi: 'مرحبًا فلورا آندمور،', name: 'الاسم', city: 'المدينة', type: 'نوع المساحة', area: 'المساحة التقريبية', m2: 'م²' };
    var lines = [L.hi, L.name + ': ' + val('name')];
    if (val('city')) lines.push(L.city + ': ' + val('city'));
    if (f.type.value) lines.push(L.type + ': ' + f.type.options[f.type.selectedIndex].text);
    if (val('area')) lines.push(L.area + ': ' + val('area') + ' ' + L.m2);
    if (val('msg')) lines.push('', val('msg'));
    window.open('https://wa.me/966538937990?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
  form.elements.name.addEventListener('input', function () { this.removeAttribute('aria-invalid'); });
})();
