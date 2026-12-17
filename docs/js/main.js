/* Socium Plus — interactions. No dependencies. */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CFG = window.SP_CONFIG || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  function track(event, data) {
    try {
      window.dataLayer = window.dataLayer || [];
      var o = { event: event }; for (var k in data) o[k] = data[k];
      window.dataLayer.push(o);
      if (typeof window.gtag === 'function') window.gtag('event', event, data || {});
      if (typeof window.fbq === 'function' && event === 'lead_submit') window.fbq('track', 'Lead');
    } catch (e) { /* noop */ }
  }

  /* ---------- Header state ---------- */
  var header = $('.header');
  var actionbar = $('.actionbar');
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (actionbar) actionbar.classList.toggle('is-visible', y > 320);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mega menu ---------- */
  $$('.nav__item--mega').forEach(function (item) {
    var btn = $('.nav__link', item);
    var timer;
    function open() { clearTimeout(timer); item.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); }
    function close() { item.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }
    item.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', function () { timer = setTimeout(close, 160); });
    btn.addEventListener('click', function (e) {
      if (btn.tagName === 'BUTTON') { e.preventDefault(); item.classList.contains('is-open') ? close() : open(); }
    });
    item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && item.classList.contains('is-open')) { close(); btn.focus(); } });
    document.addEventListener('click', function (e) { if (!item.contains(e.target)) close(); });
  });

  /* ---------- Mobile drawer ---------- */
  var drawer = $('.drawer');
  var burger = $('.burger');
  var lastFocus;
  function openDrawer() {
    lastFocus = document.activeElement;
    drawer.classList.add('is-open'); drawer.removeAttribute('inert'); drawer.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true'); document.body.classList.add('no-scroll');
    setTimeout(function () { var f = $('.drawer__close', drawer); f && f.focus(); }, 60);
  }
  function closeDrawer() {
    drawer.classList.remove('is-open'); drawer.setAttribute('inert', ''); drawer.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('no-scroll');
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  if (drawer && burger) {
    burger.addEventListener('click', openDrawer);
    $$('[data-close-drawer]', drawer).forEach(function (el) { el.addEventListener('click', closeDrawer); });
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', function () { if (a.getAttribute('href').indexOf('#') > -1) closeDrawer(); }); });
    document.addEventListener('keydown', function (e) {
      if (!drawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeDrawer();
      if (e.key === 'Tab') { // focus trap
        var f = $$('a[href], button, summary', drawer).filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  /* ---------- Reveal on scroll + print-on-view ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('[data-reveal]').forEach(function (el) { io.observe(el); });

    var canHover = window.matchMedia('(hover: hover)').matches;
    var pio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target; pio.unobserve(el);
        var delay = parseFloat(el.getAttribute('data-print-delay') || '0');
        setTimeout(function () { printIt(el); }, delay);
      });
    }, { threshold: 0.45 });
    $$('.print[data-autoprint]').forEach(function (el) {
      if (el.getAttribute('data-autoprint') === 'touch' && canHover) return;
      pio.observe(el);
    });
  } else {
    $$('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });
    $$('.print[data-autoprint]').forEach(function (el) { el.classList.add('is-printed'); });
  }
  function printIt(el) {
    el.style.setProperty('--ph', el.offsetHeight + 'px');
    el.classList.add('is-printing');
    requestAnimationFrame(function () { el.classList.add('is-printed'); });
    setTimeout(function () { el.classList.remove('is-printing'); }, 1900);
  }
  $$('.print').forEach(function (el) {
    el.addEventListener('mouseenter', function () { el.style.setProperty('--ph', el.offsetHeight + 'px'); });
  });

  /* ---------- Price calculator ---------- */
  var TIERS = [[300, 3.2], [200, 4], [100, 5], [10, 6], [5, 7], [0, 9]];
  function tierFor(q) { for (var i = 0; i < TIERS.length; i++) if (q >= TIERS[i][0]) return i; return TIERS.length - 1; }
  function money(v) { return '$' + (Math.round(v * 100) / 100).toLocaleString('uk-UA', { maximumFractionDigits: 2 }).replace(/\u00a0/g, ' '); }
  $$('[data-calc]').forEach(function (calc) {
    var input = $('[data-calc-input]', calc), range = $('[data-calc-range]', calc);
    var outPrice = $('[data-calc-price]', calc), outTotal = $('[data-calc-total]', calc), hint = $('[data-calc-hint]', calc);
    var rows = $$('[data-tier-row]');
    var cta = $('[data-calc-cta]', calc);
    var max = +range.max;
    function fromRange(v) { var t = v / max; return Math.max(1, Math.round(t * t * max)); } // sqrt scale: precise for small orders
    function toRange(q) { return Math.round(Math.sqrt(Math.min(q, max) / max) * max); }
    function update(q, src) {
      q = Math.max(1, Math.min(10000, Math.round(q * 10) / 10 || 1));
      if (src !== 'input') input.value = q;
      if (src !== 'range') range.value = toRange(q);
      range.style.setProperty('--p', (range.value / max * 100) + '%');
      var i = tierFor(q), price = TIERS[i][1], total = q * price;
      outPrice.textContent = money(price);
      outTotal.textContent = money(total);
      rows.forEach(function (r) { r.classList.toggle('is-active', +r.getAttribute('data-tier-row') === i); });
      var msg = '';
      if (i > 0) {
        var next = TIERS[i - 1], need = Math.round((next[0] - q) * 10) / 10;
        var newTotal = next[0] * next[1];
        msg = 'Ще <b>' + need + '&nbsp;м²</b> — і ціна знизиться до <b>' + money(next[1]) + ' за м²</b>.';
        if (newTotal <= total) msg += ' ' + next[0] + '&nbsp;м² коштуватимуть <b>' + money(newTotal) + '</b> — не дорожче, ніж зараз.';
      } else { msg = 'Ви на найвигіднішому тарифі — <b>' + money(price) + ' за м²</b>.'; }
      if (q >= 5) msg += ' Стокове фото для друку — <b>безкоштовно</b>.';
      hint.innerHTML = msg;
      if (cta) cta.setAttribute('data-area', q);
    }
    range.addEventListener('input', function () { update(fromRange(+range.value), 'range'); });
    input.addEventListener('input', function () { var q = parseFloat(String(input.value).replace(',', '.')); if (q > 0) update(q, 'input'); });
    input.addEventListener('blur', function () { update(parseFloat(String(input.value).replace(',', '.')) || 1); });
    $$('[data-calc-step]', calc).forEach(function (b) {
      b.addEventListener('click', function () {
        var q = parseFloat(input.value) || 1, s = +b.getAttribute('data-calc-step');
        update(Math.max(1, q + (q >= 50 ? s * 10 : s)));
      });
    });
    update(+input.value || 10);
    if (cta) cta.addEventListener('click', function () {
      var area = cta.getAttribute('data-area');
      $$('form[data-lead] [name="area"]').forEach(function (f) { f.value = area; });
      $$('form[data-lead] [name="service"]').forEach(function (s) { s.value = 'Сублімація на синтетиці'; });
      track('calc_to_form', { area: area });
    });
  });

  /* ---------- Phone mask (+38 (0XX) XXX-XX-XX) ---------- */
  function formatPhone(v) {
    var d = v.replace(/\D/g, '');
    if (d.indexOf('380') === 0) d = d.slice(2); else if (d.indexOf('38') === 0 && d.length > 10) d = d.slice(2);
    if (d && d[0] !== '0') d = '0' + d;
    d = d.slice(0, 10);
    var out = '+38';
    if (d.length) out += ' (' + d.slice(0, 3);
    if (d.length >= 3) out += ')';
    if (d.length > 3) out += ' ' + d.slice(3, 6);
    if (d.length > 6) out += '-' + d.slice(6, 8);
    if (d.length > 8) out += '-' + d.slice(8, 10);
    return { text: out, digits: d };
  }
  $$('input[type="tel"]').forEach(function (inp) {
    inp.addEventListener('focus', function () { if (!inp.value) inp.value = '+38 (0'; });
    inp.addEventListener('blur', function () { if (formatPhone(inp.value).digits.length <= 1) inp.value = ''; });
    inp.addEventListener('input', function () { var p = formatPhone(inp.value); inp.value = p.text; });
  });

  /* ---------- File input ---------- */
  $$('.file').forEach(function (box) {
    var input = $('input[type="file"]', box), text = $('.file__text', box), def = text.innerHTML;
    input.addEventListener('change', function () {
      var f = input.files && input.files[0];
      if (!f) { text.innerHTML = def; return; }
      if (f.size > 25 * 1024 * 1024) { text.innerHTML = '<b>Файл завеликий (макс. 25 МБ).</b> Надішліть його у Viber чи Telegram.'; input.value = ''; return; }
      text.innerHTML = '<b>' + f.name.replace(/[<>&]/g, '') + '</b> · ' + (f.size / 1048576).toFixed(1) + ' МБ';
    });
    ['dragenter', 'dragover'].forEach(function (ev) { box.addEventListener(ev, function () { box.classList.add('is-drag'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { box.addEventListener(ev, function () { box.classList.remove('is-drag'); }); });
  });

  /* ---------- Lead forms ---------- */
  $$('form[data-lead]').forEach(function (form) {
    var card = form.closest('.form-card');
    form.setAttribute('novalidate', '');
    function setErr(field, on) { var w = field.closest('.field'); if (w) w.classList.toggle('has-error', on); field.setAttribute('aria-invalid', on ? 'true' : 'false'); }
    $$('input, textarea', form).forEach(function (f) { f.addEventListener('input', function () { setErr(f, false); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, first;
      var phone = form.elements.phone, name = form.elements.name;
      if (name && !name.value.trim()) { setErr(name, true); ok = false; first = first || name; }
      if (phone && formatPhone(phone.value).digits.length !== 10) { setErr(phone, true); ok = false; first = first || phone; }
      if (!ok) { first.focus(); return; }
      if (form.elements.website && form.elements.website.value) return; // honeypot
      var btn = $('button[type="submit"]', form);
      btn.classList.add('is-loading');
      var data = new FormData(form);
      data.append('page', location.href);
      var done = function () {
        btn.classList.remove('is-loading');
        card && card.classList.add('is-sent');
        track('lead_submit', { form: form.getAttribute('data-lead'), service: data.get('service') || '' });
        card && card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      };
      if (CFG.formEndpoint) {
        fetch(CFG.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
          .then(function (r) { if (!r.ok) throw new Error(r.status); done(); })
          .catch(function () { mailFallback(data); done(); });
      } else { mailFallback(data); done(); }
    });
  });
  function mailFallback(data) {
    // No backend configured: compose an email so the request is never lost.
    var lines = ['Заявка з сайту Socium Plus', ''];
    var labels = { name: 'Ім’я', phone: 'Телефон', service: 'Послуга', area: 'Метраж, м²', contact: 'Зручний зв’язок', message: 'Коментар', page: 'Сторінка' };
    Object.keys(labels).forEach(function (k) { var v = data.get(k); if (v) lines.push(labels[k] + ': ' + v); });
    var f = data.get('file'); if (f && f.name) lines.push('Файл: ' + f.name + ' (надішлю окремо)');
    var href = 'mailto:' + (CFG.email || 'salessociumplus@gmail.com') + '?subject=' + encodeURIComponent('Заявка на друк — ' + (data.get('name') || '')) + '&body=' + encodeURIComponent(lines.join('\n'));
    var a = document.createElement('a'); a.href = href; a.style.display = 'none'; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- Click tracking for contacts ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href');
    if (h.indexOf('tel:') === 0) track('click_phone', { href: h });
    else if (h.indexOf('viber:') === 0) track('click_viber', {});
    else if (h.indexOf('t.me') > -1) track('click_telegram', {});
    else if (h.indexOf('mailto:') === 0) track('click_email', {});
  });

  /* ---------- Rails (reviews on mobile) ---------- */
  $$('[data-rail]').forEach(function (wrap) {
    var rail = $('[data-rail-track]', wrap);
    $$('[data-rail-dir]', wrap).forEach(function (b) {
      b.addEventListener('click', function () { rail.scrollBy({ left: +b.getAttribute('data-rail-dir') * rail.clientWidth * 0.85, behavior: 'smooth' }); });
    });
  });

  /* ---------- FAQ: one open at a time ---------- */
  $$('.faq').forEach(function (faq) {
    var items = $$('details', faq);
    items.forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) items.forEach(function (o) { if (o !== d) o.open = false; }); }); });
  });

  /* ---------- Map facade ---------- */
  $$('[data-map]').forEach(function (m) {
    var btn = $('[data-map-load]', m);
    btn && btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = m.getAttribute('data-map'); f.title = 'Socium Plus на карті'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
      m.innerHTML = ''; m.appendChild(f);
    });
  });

  /* ---------- Year ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
