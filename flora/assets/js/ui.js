/* Flora & More — page behaviour: language, menu, pinned process, time of day, brief form */
(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- language ---------------- */
  var EN = {
    'skip': 'Skip to content',
    'brand.label': 'Flora & More',
    'nav.label': 'Main menu',
    'nav.menu': 'Menu',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.process': 'How we work',
    'nav.gallery': 'Inspiration',
    'nav.contact': 'Contact',
    'cta.header': 'Let’s talk about your space',
    'hero.eyebrow': 'Planting · Afforestation · Landscape',
    'hero.title': 'Spaces that breathe, <span class="nowrap">and grow with you.</span>',
    'hero.sub': 'From the first seedling to the final detail, we craft green spaces closer to nature and more in tune with your day.',
    'hero.cta1': 'Start your space’s story',
    'hero.cta2': 'Watch your garden grow',
    'hint.drag': 'Drag to turn the garden',
    'hint.scroll': 'Scroll down',
    'about.eyebrow': 'About Flora & More',
    'about.title': 'We believe every space has a story worth blooming.',
    'about.body': 'Flora & More is a company specialised in planting, afforestation and landscaping. We care for every detail of a place from the very first idea, and shape it into outdoor spaces that bring together the beauty of nature and the needs of everyday life.',
    'about.quote': 'We plant beauty, and let nature tell the story.',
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
    'proc.hint': 'Keep scrolling and watch the space come together',
    'tod.eyebrow': 'Your space, all day long',
    'tod.title': 'Lovely by morning, magical by night.',
    'tod.body': 'Design that thinks about the place morning and evening: shade by day, warmth at sunset, and soft light to finish the evening.',
    'tod.group': 'Choose the time of day',
    'tod.day': 'Morning',
    'tod.dusk': 'Sunset',
    'tod.night': 'Night',
    'gal.eyebrow': 'Inspiring spaces',
    'gal.title': 'Ideas that grow and leave a mark.',
    'gal.body': 'Visual concepts to inspire the shape of your next space.',
    'gal.tag': '3D concept',
    'g1.t': 'Residential garden',
    'g1.d': 'Outdoor design & styling',
    'g1.alt': '3D concept of a residential garden with a pool and palms at sunset',
    'g2.t': 'Spaces that welcome everyone',
    'g2.d': 'Tree planting & entrance styling',
    'g2.alt': '3D concept of an entrance path between cypress trees and lawn',
    'g3.t': 'A courtyard with a natural feel',
    'g3.d': 'Planting & garden styling',
    'g3.alt': '3D concept of an outdoor seating area under a timber pergola at night',
    'gal.note': 'Illustrative 3D concepts, not documentation of completed projects.',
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
    ar: { title: 'فلورا آندمور | Flora & More — زراعة وتشجير ولاندسكيب', desc: $('meta[name="description"]').content },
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
    window.dispatchEvent(new Event('flora:lang'));
  }
  langBtn.addEventListener('click', function () { setLang(root.lang === 'en' ? 'ar' : 'en', true); });
  if (root.lang === 'en') setLang('en', false); else root.classList.remove('lang-pending');

  /* ---------------- header + menu ---------------- */
  var header = $('.site-header'), menu = $('#menu');
  function closeMenu() { root.classList.remove('nav-open'); menu.setAttribute('aria-expanded', 'false'); }
  menu.addEventListener('click', function () {
    var open = !root.classList.contains('nav-open');
    root.classList.toggle('nav-open', open);
    menu.setAttribute('aria-expanded', String(open));
  });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', function (e) { if (root.classList.contains('nav-open') && !e.target.closest('.site-header')) closeMenu(); });

  /* ---------------- pinned process steps ---------------- */
  var proc = $('#process'), steps = $$('.step', proc), bar = $('.progress-bar', proc), curStep = -1;
  var darkZones = $$('[data-header="dark"]'), todEl = $('#tod');
  function headerTheme() {
    var y = header.offsetHeight / 2, dark = false;
    darkZones.forEach(function (z) { var r = z.getBoundingClientRect(); if (r.top <= y && r.bottom >= y) dark = true; });
    if (todEl.dataset.tod === 'night') { var t = todEl.getBoundingClientRect(); if (t.top <= y && t.bottom >= y) dark = true; }
    header.classList.toggle('is-dark', dark);
  }
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
    headerTheme();
    var r = proc.getBoundingClientRect(), span = r.height - window.innerHeight;
    var p = Math.min(1, Math.max(0, -r.top / span));
    var step = Math.min(3, Math.floor(p * 4));
    if (step !== curStep) {
      curStep = step;
      proc.dataset.step = step;
      steps.forEach(function (s, i) { s.classList.toggle('is-active', i === step); s.classList.toggle('is-done', i < step); });
    }
    bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { ticking = false; onScroll(); });
  }, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* ---------------- time of day ---------------- */
  var tod = $('#tod'), todBtns = $$('[data-tod-btn]', tod), order = ['day', 'dusk', 'night'], picked = false, timer = null;
  function setTod(name) {
    tod.dataset.tod = name;
    todBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.todBtn === name)); });
    window.dispatchEvent(new CustomEvent('flora:tod', { detail: name }));
    headerTheme();
  }
  todBtns.forEach(function (b) {
    b.addEventListener('click', function () { picked = true; clearInterval(timer); setTod(b.dataset.todBtn); });
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      clearInterval(timer);
      if (es[0].isIntersecting && !picked && !reduce) {
        timer = setInterval(function () { setTod(order[(order.indexOf(tod.dataset.tod) + 1) % 3]); }, 4200);
      }
    }, { threshold: 0.3 }).observe(tod);
  }

  /* ---------------- drag hint ---------------- */
  $$('[data-drag]').forEach(function (z) {
    z.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && !e.target.closest('a,button')) setTimeout(function () { root.classList.add('dragged'); }, 600); });
  });

  /* ---------------- 3D status ---------------- */
  var fallbackTimer = setTimeout(function () { if (!root.classList.contains('garden-ready')) root.classList.add('no-webgl'); }, 7000);
  window.addEventListener('garden:ready', function () { clearTimeout(fallbackTimer); root.classList.remove('no-webgl'); });

  /* ---------------- reveal ---------------- */
  var revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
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
