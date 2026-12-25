/* ==========================================================================
   decor.js — the decoration elements, one entry each
   --------------------------------------------------------------------------
   Every piece on the site is a single entry in ART (an SVG string) or MOUNT
   (a canvas / DOM builder). The HTML asks for one by name:

       <div class="decor" data-decor="marigold-garland" data-parallax="0.04"></div>

   TO SWAP A PIECE FOR A PINTEREST REFERENCE
   1. Find its name below (marigold-garland, chandelier, mandap-arch,
      string-lights, petals, gold-dust, valance).
   2. Replace what that function returns with the new artwork, in the same
      viewBox. Keep the name and the function signature.
   3. Tune size / opacity / parallax from CSS (section 13 of site.css) or the
      data-parallax attribute in index.html. Nothing else needs to change.
   Colours come from the site palette: gold #d4af37, light #f2e2b0, deep #9c7a24.
   ========================================================================== */
(function () {
  'use strict';

  var GOLD = '#d4af37', GOLD_L = '#f2e2b0', GOLD_D = '#9c7a24';
  var MARIGOLD = ['#e8b33a', '#d99a2b', '#f0c65a', '#c9852a'];
  var LEAF = '#4e6b3a';

  function svg(vb, inner, par) {
    return '<svg viewBox="' + vb + '" preserveAspectRatio="' + (par || 'xMidYMid slice') +
           '" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  /* ---------- a hanging garland of marigold beads -------------------------- */
  function marigoldGarland() {
    var W = 1200, H = 180, swags = 4, out = '';
    var beadCount = 0;
    for (var s = 0; s < swags; s++) {
      var x0 = (W / swags) * s, x1 = (W / swags) * (s + 1), cx = (x0 + x1) / 2;
      var y0 = 6, cy = 6 + (s % 2 ? 120 : 150);
      out += '<path d="M' + x0 + ' ' + y0 + ' Q' + cx + ' ' + cy + ' ' + x1 + ' ' + y0 +
             '" fill="none" stroke="' + GOLD_D + '" stroke-width="1.2" opacity=".55"/>';
      var n = 22;
      for (var i = 0; i <= n; i++) {
        var t = i / n;
        var px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
        var py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y0;
        var r = 3.4 + Math.sin(t * Math.PI) * 4.2;
        out += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + r.toFixed(1) +
               '" fill="' + MARIGOLD[beadCount++ % MARIGOLD.length] + '" opacity="' +
               (0.55 + Math.sin(t * Math.PI) * 0.4).toFixed(2) + '"/>';
        if (i % 4 === 2) {
          out += '<ellipse cx="' + (px + 2).toFixed(1) + '" cy="' + (py + r + 2).toFixed(1) +
                 '" rx="4" ry="1.8" fill="' + LEAF + '" opacity=".7" transform="rotate(' +
                 (rnd(-30, 30)).toFixed(0) + ' ' + px.toFixed(1) + ' ' + (py + r).toFixed(1) + ')"/>';
        }
        // a second, looser row of beads for depth
        if (i % 3 === 0) {
          out += '<circle cx="' + (px + rnd(-3, 3)).toFixed(1) + '" cy="' + (py + r + 6).toFixed(1) +
                 '" r="' + (2 + rnd(0, 2)).toFixed(1) + '" fill="' + MARIGOLD[beadCount++ % MARIGOLD.length] +
                 '" opacity=".5"/>';
        }
      }
    }
    return svg('0 0 ' + W + ' ' + H, out, 'xMidYMin slice');
  }

  /* ---------- line-art mandap arch, sits behind the philosophy ------------ */
  function mandapArch() {
    var W = 900, H = 700, o = '';
    var st = 'fill="none" stroke="' + GOLD + '" stroke-width="1.4"';
    o += '<g ' + st + ' opacity=".9">';
    o += '<path d="M120 700 L120 260 Q120 140 450 140 Q780 140 780 260 L780 700"/>';
    o += '<path d="M170 700 L170 268 Q170 186 450 186 Q730 186 730 268 L730 700"/>';
    o += '<path d="M450 140 L450 96"/>';
    o += '<circle cx="450" cy="84" r="12"/><circle cx="450" cy="84" r="4"/>';
    o += '<path d="M60 700 L840 700"/>';
    o += '</g>';
    // scalloped inner fringe
    for (var i = 0; i < 9; i++) {
      var cx = 250 + i * 50;
      o += '<path d="M' + (cx - 25) + ' 232 Q' + cx + ' 292 ' + (cx + 25) + ' 232" fill="none" stroke="' +
           GOLD + '" stroke-width="1" opacity=".5"/>';
    }
    // hanging strings with tiny drops
    for (var j = 0; j < 7; j++) {
      var x = 200 + j * 84;
      o += '<path d="M' + x + ' 190 L' + x + ' ' + (330 + (j % 2) * 40) + '" stroke="' + GOLD +
           '" stroke-width=".9" opacity=".4"/>';
      o += '<circle cx="' + x + '" cy="' + (336 + (j % 2) * 40) + '" r="3" fill="' + GOLD_L + '" opacity=".55"/>';
    }
    return svg('0 0 ' + W + ' ' + H, o, 'xMidYMid meet');
  }

  /* ---------- catenary of warm string lights ------------------------------- */
  function stringLights() {
    var W = 1200, H = 140, o = '', sw = 3;
    for (var s = 0; s < sw; s++) {
      var x0 = (W / sw) * s, x1 = (W / sw) * (s + 1), cx = (x0 + x1) / 2;
      o += '<path d="M' + x0 + ' 8 Q' + cx + ' 116 ' + x1 + ' 8" fill="none" stroke="' + GOLD_D +
           '" stroke-width=".9" opacity=".45"/>';
      for (var i = 1; i < 10; i++) {
        var t = i / 10, px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
        var py = (1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 116 + t * t * 8;
        o += '<circle cx="' + px.toFixed(1) + '" cy="' + (py + 4).toFixed(1) + '" r="7" fill="' + GOLD_L +
             '" opacity=".10"/>';
        o += '<circle cx="' + px.toFixed(1) + '" cy="' + (py + 4).toFixed(1) + '" r="1.9" fill="' + GOLD_L +
             '" opacity=".95"/>';
      }
    }
    return svg('0 0 ' + W + ' ' + H, o, 'xMidYMin slice');
  }

  /* ---------- crystal chandelier -------------------------------------------
     Drawn, not outlined: rings are profiled bands with a lit top edge and a
     shadowed underside, arms are curved, every candle sits in a cup with a
     flame and a tight bloom, and crystal prisms hang in chains off both rings.
     ---------------------------------------------------------------------- */
  function chandelier() {
    var W = 620, H = 380, CX = 300, o = '';
    var BRONZE = '#3a2410', DARK = '#1d1208';
    o += '<defs>' +
      '<radialGradient id="chg" cx="50%" cy="30%" r="62%">' +
        '<stop offset="0%" stop-color="' + GOLD_L + '" stop-opacity=".22"/>' +
        '<stop offset="60%" stop-color="' + GOLD + '" stop-opacity=".07"/>' +
        '<stop offset="100%" stop-color="' + GOLD_L + '" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="fl" cx="50%" cy="55%" r="50%">' +
        '<stop offset="0%" stop-color="#fff6d8" stop-opacity=".95"/>' +
        '<stop offset="35%" stop-color="' + GOLD_L + '" stop-opacity=".55"/>' +
        '<stop offset="100%" stop-color="' + GOLD + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="ringg" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="' + GOLD_L + '"/>' +
        '<stop offset="18%" stop-color="' + GOLD + '"/>' +
        '<stop offset="58%" stop-color="' + BRONZE + '"/>' +
        '<stop offset="100%" stop-color="' + DARK + '"/></linearGradient>' +
      '</defs>';
    o += '<ellipse cx="300" cy="150" rx="300" ry="200" fill="url(#chg)"/>';

    function ring(cy, rx, ry, w, op) {
      var g = '<g opacity="' + (op === undefined ? 1 : op) + '">';
      g += '<ellipse cx="' + CX + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry +
           '" fill="none" stroke="url(#ringg)" stroke-width="' + w + '"/>';
      g += '<ellipse cx="' + CX + '" cy="' + (cy - w * 0.34) + '" rx="' + (rx * 0.995) +
           '" ry="' + (ry * 0.94) + '" fill="none" stroke="' + GOLD_L +
           '" stroke-opacity=".7" stroke-width="' + (w * 0.26) + '"/>';
      g += '<ellipse cx="' + CX + '" cy="' + (cy + w * 0.42) + '" rx="' + (rx * 0.995) +
           '" ry="' + (ry * 0.97) + '" fill="none" stroke="' + DARK +
           '" stroke-opacity=".9" stroke-width="' + (w * 0.36) + '"/>';
      return g + '</g>';
    }

    function cup(x, y, s, dim) {
      var g = '<g opacity="' + (1 - dim * 0.55) + '">';
      g += '<path d="M' + (x - 7 * s) + ' ' + y + ' L' + (x + 7 * s) + ' ' + y +
           ' L' + (x + 4 * s) + ' ' + (y + 7 * s) + ' L' + (x - 4 * s) + ' ' + (y + 7 * s) +
           ' Z" fill="url(#ringg)"/>';
      g += '<rect x="' + (x - 2.1 * s) + '" y="' + (y - 11 * s) + '" width="' + (4.2 * s) +
           '" height="' + (11 * s) + '" fill="#f4e6c6" opacity=".92"/>';
      g += '<path d="M' + x + ' ' + (y - 19 * s) + ' q' + (2.6 * s) + ' ' + (4.4 * s) + ' 0 ' + (6.2 * s) +
           ' q-' + (2.6 * s) + ' -' + (1.8 * s) + ' 0 -' + (6.2 * s) + ' Z" fill="#ffe9b0"/>';
      g += '<circle cx="' + x + '" cy="' + (y - 16 * s) + '" r="' + (16 * s) + '" fill="url(#fl)" opacity=".9"/>';
      return g + '</g>';
    }

    function prism(x, y, len, s) {
      return '<path d="M' + x + ' ' + y + ' l' + (2.4 * s) + ' ' + (len * 0.34) + ' l-' + (2.4 * s) + ' ' + (len * 0.66) +
             ' l-' + (2.4 * s) + ' -' + (len * 0.66) + ' Z" fill="' + GOLD_L + '" opacity=".72"/>' +
             '<path d="M' + x + ' ' + y + ' l0 ' + (len * 0.34) + '" stroke="#fff6d8" stroke-opacity=".8" stroke-width="' + (0.8 * s) + '"/>';
    }

    o += '<path d="M' + CX + ' 0 L' + CX + ' 92" stroke="url(#ringg)" stroke-width="7"/>';
    o += '<ellipse cx="' + CX + '" cy="66" rx="15" ry="6" fill="url(#ringg)"/>';
    o += '<ellipse cx="' + CX + '" cy="84" rx="22" ry="8" fill="url(#ringg)"/>';
    o += '<path d="M' + (CX - 26) + ' 92 q26 -16 52 0" fill="none" stroke="' + GOLD + '" stroke-width="3" opacity=".85"/>';

    var armEnds = [[-196, 60], [-150, 86], [150, 86], [196, 60]];
    for (var a = 0; a < armEnds.length; a++) {
      var ex = armEnds[a][0], ey = armEnds[a][1];
      o += '<path d="M' + CX + ' 96 C' + (CX + ex * 0.35) + ' ' + (96 + ey * 0.55) + ' ' +
           (CX + ex * 0.78) + ' ' + (96 + ey * 0.95) + ' ' + (CX + ex) + ' ' + (96 + ey + 34) +
           '" fill="none" stroke="url(#ringg)" stroke-width="4.5"/>';
      o += '<path d="M' + (CX + ex) + ' ' + (96 + ey + 34) + ' q' + (ex > 0 ? 10 : -10) + ' 10 0 18" fill="none" stroke="' + GOLD + '" stroke-width="2.4" opacity=".9"/>';
    }

    o += ring(112, 74, 20, 6);
    o += ring(150, 132, 34, 8);
    o += ring(196, 198, 52, 11);

    for (var i = 0; i < 22; i++) {
      var t1 = i / 21, an1 = Math.PI * (0.06 + t1 * 0.88);
      var x1 = CX + Math.cos(an1) * 132, y1 = 150 + Math.sin(an1) * 34;
      var back1 = Math.sin(an1) < 0 ? 1 : 0;
      o += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' l0 ' + (5 + (i % 3) * 3) + '" stroke="' + GOLD + '" stroke-width="1" opacity=".6"/>';
      o += prism(x1, y1 + 5 + (i % 3) * 3, 11 + (i % 4) * 5, 1 - back1 * 0.25);
    }

    for (var k = 0; k < 24; k++) {
      var t2 = k / 23, an2 = Math.PI * (0.02 + t2 * 0.96);
      var x2 = CX + Math.cos(an2) * 198, y2 = 196 + Math.sin(an2) * 52;
      var back2 = Math.sin(an2) < 0 ? 1 : 0;
      o += '<path d="M' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' l0 ' + (6 + (k % 4) * 4) + '" stroke="' + GOLD + '" stroke-width="1" opacity=".55"/>';
      o += prism(x2, y2 + 6 + (k % 4) * 4, 10 + (k % 4) * 5, 1.1 - back2 * 0.3);
    }

    for (var c = 0; c < 9; c++) {
      var tc = c / 8, ang = Math.PI * (0.06 + tc * 0.88);
      var cx = CX + Math.cos(ang) * 198, cy = 196 + Math.sin(ang) * 52;
      var back = Math.sin(ang) < 0;
      o += cup(cx, cy - 4, back ? 0.78 : 1, back ? 1 : 0);
    }
    return svg('0 0 ' + W + ' ' + H, o, 'xMidYMin meet');
  }

  /* ---------- entry curtain: two strand fields that part (pin 01 + 02) -----
     Layer names: curtain-left, curtain-right. Each is a dense field of vertical
     marigold strands hanging from the top, with ragged bottoms so the parting
     gap shows through. The warm light behind the fabric is CSS (see
     .intro__panel in site.css), so swapping this for an ivory swag reference
     is: change this function's bead shapes + the panel gradient. Nothing else.
     ---------------------------------------------------------------------- */
  function mulberry(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function rosette(petals, outer, inner) {
    var d = '', i, a0, a1, am, p0, pm, p1;
    for (i = 0; i < petals; i++) {
      a0 = (i / petals) * 6.2832 - 1.5708;
      a1 = ((i + 1) / petals) * 6.2832 - 1.5708;
      am = (a0 + a1) / 2;
      p0 = [Math.cos(a0) * inner, Math.sin(a0) * inner];
      pm = [Math.cos(am) * outer, Math.sin(am) * outer];
      p1 = [Math.cos(a1) * inner, Math.sin(a1) * inner];
      if (i === 0) d = 'M' + p0[0].toFixed(3) + ' ' + p0[1].toFixed(3);
      d += 'Q' + pm[0].toFixed(3) + ' ' + pm[1].toFixed(3) + ' ' + p1[0].toFixed(3) + ' ' + p1[1].toFixed(3);
    }
    return d + 'Z';
  }

  function curtainStrands(seed) {
    var R = mulberry(seed);
    var W = 600, H = 900, cols = 12, out = '', defs = '';
    /* vivid marigold, yellow at the top of a garland to deep orange at the bottom */
    var PAL = [
      ['#ffe14d', '#e9a300', '#fff9c0', '#b06f00'],   // yellow
      ['#ffb42e', '#e06f06', '#ffe08a', '#a34a02'],   // orange
      ['#ffd24a', '#dc8f00', '#fff3b0', '#a86200'],   // amber
      ['#ff8a1e', '#c04f04', '#ffc46a', '#8a3502']    // deep orange
    ];
    var DEPTH = [0, 2, 1, 3];
    for (var i = 0; i < PAL.length; i++) {
      defs += '<radialGradient id="cg' + seed + i + '" cx="34%" cy="26%" r="78%">' +
        '<stop offset="0" stop-color="' + PAL[i][2] + '"/>' +
        '<stop offset="42%" stop-color="' + PAL[i][0] + '"/>' +
        '<stop offset="80%" stop-color="' + PAL[i][1] + '"/>' +
        '<stop offset="100%" stop-color="' + PAL[i][3] + '"/></radialGradient>';
    }
    defs += '<path id="mb' + seed + '" d="' + rosette(9, 1, 0.74) + '"/>' +
            '<path id="mb2' + seed + '" d="' + rosette(11, 1, 0.78) + '"/>';
    var step = W / cols;
    for (var c = 0; c < cols; c++) {
      var cx = step * (c + 0.5) + (R() - 0.5) * step * 0.18;
      var lanes = R() < 0.55 ? 3 : 2;
      var r = 10 + R() * 1.6;
      var gap = r * 1.02;
      var base = 30 + R() * 40;
      if (R() < 0.22) base += 20;
      var top = -r + R() * 10;
      var lean = (R() - 0.5) * 0.07;
      var col = Math.floor(R() * PAL.length) % PAL.length;
      for (var L = 0; L < lanes; L++) {
        var off = (L - (lanes - 1) / 2) * r * 0.92;
        var n = Math.round(base * (0.9 + R() * 0.2));
        var rr0 = r * (0.9 + R() * 0.18);
        out += '<path d="M' + (cx + off).toFixed(1) + ' ' + (top - 22).toFixed(1) + 'L' +
          (cx + off + lean * (n * gap)).toFixed(1) + ' ' + (top + n * gap).toFixed(1) +
          '" stroke="rgba(30,14,4,.45)" stroke-width="1" fill="none"/>';
        for (var k = 0; k < n; k++) {
          var y = top + k * gap;
          var xx = cx + off + lean * k * gap;
          var rr = rr0 * (0.9 + 0.1 * Math.sin(k * 1.9 + c));
          var d = DEPTH[Math.min(3, Math.floor((k / n) * 4))];
          var tint = (d + col) % PAL.length;
          out += '<use href="#mb' + (k % 2 ? '2' : '') + seed + '" fill="url(#cg' + seed + tint +
            ')" transform="translate(' + xx.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + rr.toFixed(2) +
            ') rotate(' + ((R() * 60) | 0) + ')" opacity="' + (0.92 + R() * 0.08).toFixed(2) + '"/>';
        }
      }
    }
    return svg('0 0 ' + W + ' ' + H, '<defs>' + defs + '</defs>' + out, 'xMidYMin slice');
  }

  /* ---------- swag valance across the top of the opening curtains ---------- */
  function valance() {
    var W = 1200, H = 160, o = '';
    o += '<path d="M0 0 L1200 0 L1200 42 Q900 150 600 42 Q300 150 0 42 Z" fill="#2a1206"/>';
    o += '<path d="M0 42 Q300 150 600 42 Q900 150 1200 42" fill="none" stroke="#f0a01a" stroke-width="3.4" opacity=".95"/>';
    o += '<path d="M0 52 Q300 160 600 52 Q900 160 1200 52" fill="none" stroke="' + GOLD_D +
         '" stroke-width="1" opacity=".6"/>';
    for (var i = 0; i <= 12; i++) {
      var x = (W / 12) * i;
      var y = 42 + Math.sin((i / 12) * Math.PI * 2) * 0 + (i % 2 ? 96 : 0);
      o += '<circle cx="' + x + '" cy="' + (y + 8) + '" r="4.2" fill="#ffd24a" opacity=".95"/>' +
           '<circle cx="' + (x + 5) + '" cy="' + (y + 22) + '" r="3.4" fill="#e8750a" opacity=".9"/>';
    }
    return svg('0 0 ' + W + ' ' + H, o, 'none');
  }

  /* ---------- drifting gold dust (canvas) ---------------------------------- */
  function mountDust(el) {
    var c = document.createElement('canvas');
    el.appendChild(c);
    var ctx = c.getContext('2d');
    var w = 0, h = 0, dpr = 1, parts = [], raf = 0, live = false, last = 0;

    function size() {
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      w = r.width; h = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }
    function build() {
      var n = Math.max(16, Math.min(44, Math.round(w / 30)));
      parts = [];
      for (var i = 0; i < n; i++) {
        parts.push({
          x: Math.random() * w, y: Math.random() * h,
          r: 0.5 + Math.random() * 1.6,
          vy: -(0.05 + Math.random() * 0.16),
          vx: (Math.random() - 0.5) * 0.10,
          a: 0.12 + Math.random() * 0.42,
          ph: Math.random() * 6.28
        });
      }
    }
    function frame(t) {
      if (!live) return;
      var dt = Math.min(32, t - last || 16); last = t;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx * dt * 0.06 + Math.sin((t * 0.0004) + p.ph) * 0.12;
        p.y += p.vy * dt * 0.06;
        if (p.y < -6) { p.y = h + 6; p.x = Math.random() * w; }
        if (p.x < -6) p.x = w + 6; else if (p.x > w + 6) p.x = -6;
        var tw = 0.6 + 0.4 * Math.sin(t * 0.0012 + p.ph);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fillStyle = 'rgba(242,226,176,' + (p.a * tw).toFixed(3) + ')';
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    function start() { if (live) return; live = true; last = 0; raf = requestAnimationFrame(frame); }
    function stop() { live = false; cancelAnimationFrame(raf); }

    size();
    window.addEventListener('resize', function () { size(); }, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { e.isIntersecting ? start() : stop(); });
      }, { rootMargin: '120px' }).observe(el);
    } else { start(); }
    document.addEventListener('visibilitychange', function () {
      document.hidden ? stop() : start();
    });
  }

  /* ---------- a few falling petals ----------------------------------------- */
  function mountPetals(el) {
    var n = 7;
    for (var i = 0; i < n; i++) {
      var p = document.createElement('i');
      p.style.left = rnd(4, 94).toFixed(1) + '%';
      p.style.animationDuration = rnd(11, 20).toFixed(1) + 's';
      p.style.animationDelay = (-rnd(0, 14)).toFixed(1) + 's';
      p.style.setProperty('--drift', rnd(-90, 90).toFixed(0) + 'px');
      p.style.width = rnd(7, 12).toFixed(0) + 'px';
      p.style.height = rnd(10, 16).toFixed(0) + 'px';
      p.style.opacity = '0';
      el.appendChild(p);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          for (var i = 0; i < el.children.length; i++) {
            el.children[i].style.animationPlayState = e.isIntersecting ? 'running' : 'paused';
          }
        });
      }, { rootMargin: '80px' }).observe(el);
    }
  }


  /* ---------- a royal frame: hairlines, corner diamonds, one crest -------- */
  function royalFrame() {
    return '<div class="rf">' +
      '<i class="rf__c rf__c--tl"></i><i class="rf__c rf__c--tr"></i>' +
      '<i class="rf__c rf__c--bl"></i><i class="rf__c rf__c--br"></i>' +
      '<span class="rf__crest"></span>' +
      '</div>';
  }

  var ART = {
    'curtain-left': function () { return curtainStrands(11); },
    'curtain-right': function () { return curtainStrands(29); },
    'marigold-garland': marigoldGarland,
    'mandap-arch': mandapArch,
    'string-lights': stringLights,
    'chandelier': chandelier,
    'valance': valance,
    'royal-frame': royalFrame
  };
  var MOUNT = {
    'gold-dust': mountDust,
    'petals': mountPetals
  };

  function init() {
    var nodes = document.querySelectorAll('[data-decor]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i], id = el.getAttribute('data-decor');
      if (MOUNT[id]) { MOUNT[id](el); }
      else if (ART[id]) { el.innerHTML = ART[id](el); }
    }
  }

  window.ShreeramDecor = { ART: ART, MOUNT: MOUNT, init: init };
  init();
})();
