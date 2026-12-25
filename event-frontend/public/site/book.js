/* ==========================================================================
   book.js — the booking page's own runtime.
   Small on purpose: topbar state, mobile menu, reveal, and the form.
   The form posts to Web3Forms exactly as the existing /book page does:
   same endpoint, same access key, same field names, same subject line.
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- topbar + menu ---------- */
  var topbar = $('#topbar');
  var onScroll = function () {
    if (!topbar) return;
    if (window.scrollY > 10) topbar.classList.add('is-stuck');
    else topbar.classList.remove('is-stuck');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var menuBtn = $('#menuBtn'), menu = $('#menuOverlay');
  function closeMenu() {
    if (!menu || !menuBtn) return;
    menu.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    setTimeout(function () { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 380);
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var open = !menu.classList.contains('is-open');
      if (open) {
        menu.hidden = false;
        requestAnimationFrame(function () { menu.classList.add('is-open'); });
        document.body.classList.add('menu-open');
        menuBtn.setAttribute('aria-expanded', 'true');
      } else { closeMenu(); }
    });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  }

  /* ---------- reveal on scroll ---------- */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('rv-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('rv-in'); });
  }

  /* ---------- the form ---------- */
  var form = $('#bookForm');
  if (!form) return;

  var btn = $('#submitBtn');
  var hint = $('#submitHint');
  var errBox = $('#formError');
  var done = $('#bookDone');
  var again = $('#againBtn');
  var reqs = $$('input[name="requirements"]', form);
  var same = $('#sameMobile');
  var mobile = $('#mobile');
  var whatsapp = $('#whatsapp');

  /* no past dates */
  var dateEl = $('#date');
  if (dateEl) {
    var t = new Date();
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    dateEl.min = t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate());
  }

  /* WhatsApp defaults to the mobile number unless he types a different one */
  if (same && mobile && whatsapp) {
    same.addEventListener('change', function () {
      if (same.checked) { whatsapp.value = mobile.value; whatsapp.readOnly = true; }
      else { whatsapp.readOnly = false; whatsapp.focus(); }
    });
    mobile.addEventListener('input', function () {
      if (same.checked) whatsapp.value = mobile.value;
    });
  }

  function chosen() { return reqs.filter(function (c) { return c.checked; }).map(function (c) { return c.value; }); }

  function syncGate() {
    var none = chosen().length === 0;
    btn.disabled = none;
    hint.textContent = none ? 'Select at least one requirement to continue.' : '';
  }
  reqs.forEach(function (c) { c.addEventListener('change', syncGate); });
  syncGate();

  function showError(msg) {
    if (msg) errBox.textContent = msg;
    errBox.hidden = false;
    errBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errBox.hidden = true;

    var required = $$('[required]', form);
    for (var i = 0; i < required.length; i++) {
      if (!required[i].value.trim()) {
        required[i].focus();
        required[i].reportValidity && required[i].reportValidity();
        return;
      }
    }
    if (chosen().length === 0) { showError('Please select at least one requirement.'); return; }

    var data = {
      name: $('#name').value.trim(),
      mobile: mobile.value.trim(),
      whatsapp: whatsapp.value.trim(),
      eventType: $('#eventType').value,
      requirements: chosen().join(', '),
      venue: $('#venue').value.trim(),
      date: dateEl.value,
      time: $('#time').value
    };

    var payload = {
      access_key: '00799dea-5602-4248-ba2a-c025cf166a1b',
      subject: 'New Booking Request from ' + data.name + ' - ' + data.eventType,
      from_name: 'Shreeram Events Booking System',
      name: data.name,
      mobile: data.mobile,
      whatsapp: data.whatsapp,
      eventType: data.eventType,
      requirements: data.requirements,
      venue: data.venue,
      date: data.date,
      time: data.time
    };

    btn.disabled = true;
    var label = btn.textContent;
    btn.textContent = 'Sending Request...';

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); }).then(function (result) {
      if (result && result.success) {
        form.hidden = true;
        done.hidden = false;
        done.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        showError('Something went wrong. Please check your internet connection and try again.');
      }
    }).catch(function () {
      showError('Something went wrong. Please check your internet connection and try again.');
    }).then(function () {
      btn.disabled = false;
      btn.textContent = label;
      syncGate();
    });
  });

  if (again) {
    again.addEventListener('click', function () {
      form.reset();
      if (same) { same.checked = false; whatsapp.readOnly = false; }
      done.hidden = true;
      form.hidden = false;
      syncGate();
      $('#name').focus();
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
})();

/* ---------------------------------------------------------------------------
   /book header slideshow. Six frames, seven seconds each, the same crossfade
   as the landing page (opacity, 1.6s, in book.css). Slides two to six carry
   loading="lazy" in the markup; the first is eager so the header never sits on
   a blank field. Starts on a different frame from the landing page.
   --------------------------------------------------------------------------- */
(function () {
  var slides = [].slice.call(document.querySelectorAll('.bhero__media .slide'));
  if (slides.length < 2) return;
  var i = 0, timer = 0, visible = true;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  function next() {
    slides[i].classList.remove('is-on');
    i = (i + 1) % slides.length;
    slides[i].classList.add('is-on');
  }
  var hero = document.querySelector('.bhero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.05 }).observe(hero);
  }
  timer = setInterval(function () {
    if (visible && !document.hidden) next();
  }, 7000);
})();
