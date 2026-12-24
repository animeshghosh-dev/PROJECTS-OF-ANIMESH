/* ==========================================================================
   site.js — one scroll engine for the whole page
   --------------------------------------------------------------------------
   Everything moves from a single requestAnimationFrame loop that reads the
   scroll position once per frame and writes transforms only. Nothing here
   animates layout properties, so a mid-range phone composites instead of
   re-laying out.

   ?rec=1 disables the damping so a captured frame matches the scroll position
   exactly (used for the screen recordings).
   ========================================================================== */
(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.remove('no-js');

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rec = /[?&]rec=1/.test(location.search);
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };

  /* ---------------- 1. opening: the aisle glide ----------------
     dark hall, chandeliers lighting one by one, drapes passing in
     perspective, then the marigold curtains part on the hero.
     3.6s total, skippable on any tap / scroll / key, once per session,
     skipped entirely for reduced motion.                                    */
  var intro = $('#intro');
  var forceIntro = /[?&]intro=1/.test(location.search);
  var seekMode = /[?&]seek=1/.test(location.search);
  var introSeen = false;
  try { introSeen = sessionStorage.getItem('sr_intro_seen') === '1'; } catch (e) {}
  var skipIntro = !intro || reduced || (introSeen && !forceIntro);
  var introTimers = [];
  var glIntro = false;

  function unlockPage() {
    document.body.classList.add('is-live');
    document.body.classList.remove('is-locked');
  }
  function dropSkipListeners() {
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (t) {
      window.removeEventListener(t, onIntroSkip, { passive: true });
    });
  }
  function stopGL() {
    try { if (glIntro && window.ShreeramIntro3D) window.ShreeramIntro3D.stop(); } catch (e) {}
  }
  function finishIntro(instant) {
    if (!intro || intro.classList.contains('is-gone')) return;
    introTimers.forEach(clearTimeout);
    dropSkipListeners();
    if (instant) { intro.classList.add('is-skip'); stopGL(); }
    intro.classList.add('is-open');
    unlockPage();
    try { sessionStorage.setItem('sr_intro_seen', '1'); } catch (e) {}
    setTimeout(function () { if (intro) intro.classList.add('is-gone'); }, instant ? 60 : 620);
  }
  function onIntroSkip() { finishIntro(true); }

  function beginIntro() {
    var wantsGL = window.ShreeramIntro3D && window.ShreeramIntro3D.supported();
    if (wantsGL) {
      try { glIntro = window.ShreeramIntro3D.mount(intro) !== false; } catch (e) { glIntro = false; }
    }
    document.body.classList.add('is-locked');
    setTimeout(function () {
      requestAnimationFrame(function () {
        intro.classList.add('is-play');
        if (glIntro && !seekMode) { try { window.ShreeramIntro3D.start(); } catch (e) {} }
        introTimers.push(setTimeout(function () { intro.classList.add('is-ready'); }, 900));
        ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (t) {
          window.addEventListener(t, onIntroSkip, { passive: true });
        });
        if (!seekMode) introTimers.push(setTimeout(function () { finishIntro(false); }, glIntro ? 4000 : 3150));
      });
    }, 240);
  }

  function whenIntroReady(cb) {
    var n = 0;
    (function poll() {
      if (window.ShreeramIntro3D || n++ > 15) return cb();
      setTimeout(poll, 40);
    })();
  }

  if (skipIntro) {
    if (intro) intro.classList.add('is-gone');
    unlockPage();
  } else {
    whenIntroReady(beginIntro);
  }

  /* ---------------- 2. hero slideshow ---------------- */
  var slides = $$('.slide');
  var slideOn = 0, slideTimer = 0, heroVisible = true;

  function nextSlide() {
    if (reduced || slides.length < 2) return;
    slides[slideOn].classList.remove('is-on');
    slideOn = (slideOn + 1) % slides.length;
    slides[slideOn].classList.add('is-on');
  }
  function startSlides() {
    if (slideTimer || reduced) return;
    slideTimer = setInterval(function () {
      if (heroVisible && !document.hidden) nextSlide();
    }, 5200);
  }
  startSlides();

  var hero = $('#hero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      heroVisible = es[0].isIntersecting;
    }, { threshold: 0.05 }).observe(hero);
  }

  /* ---------------- 3. reveal on enter ---------------- */
  function initReveals() {
    var items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });

    var phil = $('#philosophy');
    if (phil) {
      new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) phil.classList.add('is-in');
      }, { threshold: 0.25 }).observe(phil);
    }
  }
  setTimeout(initReveals, skipIntro ? 0 : 3900);

  /* ---------------- 4. top bar ---------------- */
  var topbar = $('#topbar');
  function stick() {
    if (!topbar) return;
    topbar.classList.toggle('is-stuck', window.scrollY > 60);
  }
  window.addEventListener('scroll', stick, { passive: true });
  stick();

  /* ---------------- 5. layout measurements ---------------- */
  var heroMedia = $('#heroMedia');
  var heroInner = $('#heroInner');
  var services = $$('.scard');
  var corridor = $('#corridor');
  var corridorCards = $$('.pcard');
  var railCount = $('#pcount');
  var railBar = $('#pbar');
  var marquee = $('.marquee');
  var parallaxEls = $$('[data-parallax]');

  var M = { vh: 0, stacked: false, heroH: 0, services: [], corridorTop: 0, corridorLen: 1, cards: [] };

  function measure() {
    M.vh = window.innerHeight;
    M.stacked = window.innerWidth < 900 || reduced;
    if (corridor) corridor.classList.toggle('is-stacked', M.stacked);

    M.heroH = hero ? hero.offsetHeight : M.vh;

    M.services = services.map(function (el) {
      var r = el.getBoundingClientRect();
      return { el: el, top: r.top + window.scrollY, h: r.height, dir: parseFloat(el.getAttribute('data-dir')) || 1 };
    });

    M.cards = corridorCards.map(function (el) {
      var r = el.getBoundingClientRect();
      return {
        el: el, top: r.top + window.scrollY, h: r.height,
        img: $('img', el), plate: $('.pcard__plate', el)
      };
    });

    if (corridor) {
      var cr = corridor.getBoundingClientRect();
      M.corridorTop = cr.top + window.scrollY;
      M.corridorLen = Math.max(1, corridor.offsetHeight - M.vh);
    }

    parallaxEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      el._top = r.top + window.scrollY;
      el._h = r.height;
    });
  }

  /* ---------------- 6. the frame ---------------- */
  var sy = window.scrollY;

  function frame() {
    var y = window.scrollY;

    if (rec) sy = y;
    else {
      sy += (y - sy) * 0.14;
      if (Math.abs(y - sy) < 0.12) sy = y;
    }
    var vh = M.vh;

    /* hero: photo drifts down and grows, copy lifts and fades */
    if (heroMedia && y < M.heroH + vh) {
      var hp = clamp(sy / M.heroH, 0, 1.2);
      heroMedia.style.transform = 'translate3d(0,' + (hp * M.heroH * 0.16).toFixed(1) + 'px,0) scale(' +
        (1 + hp * 0.07).toFixed(3) + ')';
      if (heroInner) {
        heroInner.style.transform = 'translate3d(0,' + (-hp * 84).toFixed(1) + 'px,0)';
        heroInner.style.opacity = (1 - clamp(hp * 1.45, 0, 1)).toFixed(3);
      }
    }

    /* service cards: each one turns into the page from its own side */
    for (var i = 0; i < M.services.length; i++) {
      var s = M.services[i];
      if (s.top > sy + vh * 1.4 || s.top + s.h < sy - vh * 0.4) continue;
      var t = clamp(((sy + vh * 0.5) - (s.top + s.h * 0.5)) / (vh * 0.95), -1.2, 1.2);
      s.el.style.transform = 'translate3d(' + (t * s.dir * -34).toFixed(1) + 'px,0,' +
        (-Math.abs(t) * 120).toFixed(1) + 'px) rotateY(' + (t * s.dir * -10).toFixed(2) + 'deg)';
      s.el.style.opacity = (0.78 + 0.22 * (1 - Math.min(1, Math.abs(t)))).toFixed(3);
    }

    /* portfolio */
    if (corridor) {
      if (M.stacked) {
        /* phones and reduced motion: one card at a time, gentle depth */
        for (var j = 0; j < M.cards.length; j++) {
          var c = M.cards[j];
          if (c.top > sy + vh * 1.25 || c.top + c.h < sy - vh * 0.25) continue;
          var p = clamp(((sy + vh * 0.5) - (c.top + c.h * 0.5)) / (vh * 0.9), -1.4, 1.4);
          c.el.style.setProperty('--tilt', (p * 4.6).toFixed(2));
          if (c.img && !reduced) {
            c.img.style.transform = 'translate3d(0,' + (-p * 26).toFixed(1) + 'px,0) scale(1.14)';
          }
        }
      } else {
        /* desktop: a corridor of cards travelling towards the viewer */
        var cp = clamp((sy - M.corridorTop) / M.corridorLen, 0, 1);
        var N = M.cards.length;
        var T = N + 0.15;
        for (var k = 0; k < N; k++) {
          var card = M.cards[k];
          var v = cp * T - k - 0.35;          /* 0 = front and centre */
          var dir = k % 2 ? 1 : -1;
          var out = v > 0;
          /* leaving: turns away like a page, edge-on and gone by v = 0.6
             arriving: sits behind, smaller, and grows as you scroll */
          var z = out ? v * 140 : v * 380;
          var rot = out ? dir * clamp(v - 0.08, 0, 0.45) * 240 : dir * v * 5;
          var x = out ? dir * v * 300 : dir * v * 22;
          var y = out ? -v * 30 : -v * 10;
          var op = out ? clamp(1 - (v - 0.10) / 0.20, 0, 1) : 1;
          card.el.style.opacity = op.toFixed(3);
          card.el.style.zIndex = String(Math.round(2000 + z));
          card.el.style.transform =
            'perspective(1300px) translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) +
            'px,' + z.toFixed(1) + 'px) rotateY(' + rot.toFixed(2) + 'deg)';
          if (card.img) {
            card.img.style.transform = 'translate3d(0,' + (v * 16).toFixed(1) + 'px,0) scale(1.10)';
          }
          if (card.plate) {
            card.plate.style.opacity = (out
              ? clamp(1 - (v - 0.02) / 0.18, 0, 1)
              : clamp((v + 0.80) / 0.25, 0, 1)).toFixed(3);
          }
        }
        if (railBar) railBar.style.height = (cp * 100).toFixed(1) + '%';
        if (railCount) {
          var near = clamp(Math.round(cp * T - 0.35), 0, N - 1);
          var label = (near + 1 < 10 ? '0' : '') + (near + 1);
          if (railCount.textContent !== label) railCount.textContent = label;
        }
      }
    }

    /* decor drift */
    for (var m = 0; m < parallaxEls.length; m++) {
      var el = parallaxEls[m];
      var f = parseFloat(el.getAttribute('data-parallax')) || 0;
      if (!f || el._top === undefined) continue;
      if (el._top > sy + vh * 1.5 || el._top + (el._h || 0) < sy - vh * 0.5) continue;
      var d = ((sy + vh * 0.5) - (el._top + (el._h || 0) * 0.5)) * f;
      el.style.setProperty('--py', (-d).toFixed(1) + 'px');
    }

    requestAnimationFrame(frame);
  }

  /* ---------------- 7. wiring ---------------- */
  measure();
  requestAnimationFrame(frame);

  var rt = 0;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(measure, 150);
  }, { passive: true });
  window.addEventListener('orientationchange', function () {
    setTimeout(measure, 320);
  });

  if ('IntersectionObserver' in window && marquee) {
    new IntersectionObserver(function (es) {
      marquee.classList.toggle('is-paused', !es[0].isIntersecting);
    }, { threshold: 0.02 }).observe(marquee);
  }

  /* mobile menu */
  var menuBtn = $('#menuBtn'), menu = $('#menuOverlay');
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    setTimeout(function () { if (menu && !menu.classList.contains('is-open')) menu.hidden = true; }, 420);
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var open = menu.hidden;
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

  /* smooth anchors, honouring reduced motion */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* handles for the screen recorder / console */
  window.__site = {
    measure: measure,
    get state() { return { sy: sy, stacked: M.stacked, corridorTop: M.corridorTop, corridorLen: M.corridorLen }; },
    scrollTo: function (y) { window.scrollTo(0, y); if (rec) sy = y; }
  };
})();
