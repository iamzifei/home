/* ===========================================================================
   mac/share.js — "Share on X" and the share poster, for /mac/ and /mac/u/.

   Two halves:
     1. Pure helpers (fill, xUrl, topNames) with no DOM access, so they can be
        unit-tested in Node (tests/test_mac_share.mjs).
     2. The poster: drawn on a 1080 × 1440 canvas (3:4, fits X, WeChat Moments
        and Xiaohongshu without cropping), then shown in a sheet with
        Save / Share / Copy link. The image is a PNG data URL so that
        "press and hold to save" also works inside in-app browsers.

   The QR library (vendor/qrcode.js, MIT, Kazuhiko Arase) is loaded only when
   someone actually asks for a poster.
   =========================================================================== */
(function (root) {
  'use strict';

  /* ---------- 1. pure helpers ---------- */

  /* Replace {name} tokens. Values go through a function so "$&" in a user's
     name is never read as a replacement pattern. Unknown tokens stay as-is. */
  function fill(tpl, vars) {
    return String(tpl).replace(/\{(\w+)\}/g, function (m, k) {
      return Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : m;
    });
  }

  /* X's web intent. x.com/intent/post is the current form of the old
     twitter.com/intent/tweet and accepts the same parameters. */
  function xUrl(text, url, via) {
    var q = 'text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url);
    if (via) q += '&via=' + encodeURIComponent(via);
    return 'https://x.com/intent/post?' + q;
  }

  /* "WeChat, Ghostty, Dia" — the first n names joined in the reader's language. */
  function topNames(names, n, lang) {
    return names.slice(0, n).join(lang === 'en' ? ', ' : '、');
  }

  var Share = { fill: fill, xUrl: xUrl, topNames: topNames };

  if (typeof module === 'object' && module.exports) { module.exports = Share; return; }

  /* ---------- 2. the poster (browser only) ---------- */

  var W = 1080, H = 1440, PAD = 72;
  /* Same palette as mac.css (paper + cobalt + terracotta). The poster is
     always the light "day" version: it is an image that travels. */
  var C = {
    paper: '#F5F1E8', paper2: '#EDE8DC', card: '#FFFDF8',
    ink: '#12255E', ink2: '#3D4C7B', ink3: '#616C8E', rule: '#D5D8E2',
    accent: '#C65F38', accentLight: '#F0A07A'
  };
  var SERIF = '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Songti SC", "STSong", "Noto Serif SC", serif';
  var SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", Arial, sans-serif';
  var MONO = 'ui-monospace, "SF Mono", Menlo, monospace';

  function loadImage(src, cors) {
    return new Promise(function (res) {
      if (!src) return res(null);
      var img = new Image();
      if (cors) img.crossOrigin = 'anonymous';
      img.onload = function () { res(img); };
      img.onerror = function () { res(null); };   // caller draws a letter tile instead
      img.src = src;
    });
  }

  var qrReady = null;
  function loadQR(base) {
    if (root.qrcode) return Promise.resolve(root.qrcode);
    if (!qrReady) qrReady = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = base + 'vendor/qrcode.js';
      s.onload = function () { res(root.qrcode); };
      s.onerror = function (e) { qrReady = null; s.remove(); rej(e); };
      document.head.appendChild(s);
    });
    return qrReady;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* Shorten text with "…" until it fits maxW at the current ctx.font. */
  function fit(ctx, text, maxW) {
    text = String(text);
    if (ctx.measureText(text).width <= maxW) return text;
    /* Work on code points, not UTF-16 units, so an emoji is never cut in half. */
    var chars = Array.from(text);
    while (chars.length > 1 && ctx.measureText(chars.join('') + '…').width > maxW) chars.pop();
    return chars.join('') + '…';
  }

  /* App icon (or avatar) clipped to a rounded square / circle; falls back to
     a letter tile when the image is missing or failed to load. */
  function drawIcon(ctx, img, letter, x, y, size, radius) {
    ctx.save();
    roundRect(ctx, x, y, size, size, radius);
    ctx.clip();
    if (img) ctx.drawImage(img, x, y, size, size);
    else {
      ctx.fillStyle = C.paper2; ctx.fillRect(x, y, size, size);
      ctx.fillStyle = C.ink2; ctx.font = '600 ' + Math.round(size * 0.44) + 'px ' + SERIF;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText((Array.from(String(letter || '?'))[0] || '?').toUpperCase(), x + size / 2, y + size / 2 + 2);
    }
    ctx.restore();
  }

  /* Draw `parts` ([{t, color}]) left to right on one baseline. */
  function runs(ctx, parts, x, y) {
    parts.forEach(function (p) { ctx.fillStyle = p.color; ctx.fillText(p.t, x, y); x += ctx.measureText(p.t).width; });
  }

  /* spec = {
       kicker, date,                       small line at the very top
       who: { name, sub, avatar } | null,  person row (profile only)
       title: [line1, [a, b, c]],         headline; on line 2, b is highlighted
       listHead,                           caption above the list
       rows: [{ icon, name, value, label, pct }],   up to 8
       stats: [[number, label], ...],      up to 3, bottom left
       url, scan                           QR target and its caption
     } */
  function draw(spec, base) {
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d');
    var rows = spec.rows.slice(0, 8);

    return Promise.all([
      loadImage(spec.who && spec.who.avatar, true),
      Promise.all(rows.map(function (r) { return loadImage(r.icon ? base + 'icons/' + r.icon + '.png' : null); })),
      loadQR(base).catch(function () { return null; })
    ]).then(function (got) {
      var avatar = got[0], icons = got[1], qrcode = got[2];
      ctx.textBaseline = 'alphabetic';

      /* --- paper, and the cobalt header block --- */
      ctx.fillStyle = C.paper; ctx.fillRect(0, 0, W, H);
      var headH = spec.who ? 540 : 420;
      ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, headH);
      /* terracotta disc, half off the top-right corner, plus a thin ring:
         the one decorative gesture, echoing the "live" dot on the page */
      ctx.fillStyle = C.accent;
      ctx.beginPath(); ctx.arc(W - 40, 70, 190, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(245,241,232,.22)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(W - 40, 70, 260, 0, Math.PI * 2); ctx.stroke();

      /* kicker + date */
      var y = 104;
      ctx.fillStyle = C.accentLight;
      ctx.beginPath(); ctx.arc(PAD + 8, y - 9, 8, 0, Math.PI * 2); ctx.fill();
      ctx.font = '600 24px ' + SANS; ctx.letterSpacing = '3px'; ctx.fillStyle = 'rgba(245,241,232,.86)';
      ctx.fillText(spec.kicker, PAD + 30, y);
      ctx.letterSpacing = '0px';
      if (spec.date) {
        ctx.font = '400 24px ' + SANS; ctx.fillStyle = 'rgba(245,241,232,.6)';
        ctx.fillText(spec.date, PAD + 30, y + 36);
      }

      /* person */
      y = 184;
      if (spec.who) {
        ctx.fillStyle = C.paper;
        ctx.beginPath(); ctx.arc(PAD + 52, y + 52, 56, 0, Math.PI * 2); ctx.fill();
        drawIcon(ctx, avatar, spec.who.name, PAD, y, 104, 52);
        ctx.fillStyle = C.paper; ctx.font = '700 42px ' + SANS;
        ctx.fillText(fit(ctx, spec.who.name, 600), PAD + 132, y + 48);
        ctx.fillStyle = 'rgba(245,241,232,.62)'; ctx.font = '400 26px ' + SANS;
        ctx.fillText(fit(ctx, spec.who.sub, 640), PAD + 132, y + 88);
        y += 140;
      }

      /* headline: two lines of serif, the second may carry a highlighted number */
      ctx.font = '600 74px ' + SERIF;
      ctx.fillStyle = C.paper;
      ctx.fillText(fit(ctx, spec.title[0], W - PAD * 2), PAD, y + 76);
      runs(ctx, spec.title[1].map(function (t, i) { return { t: t, color: i === 1 ? C.accentLight : C.paper }; }), PAD, y + 164);

      /* --- the list --- */
      y = headH + 58;
      ctx.font = '600 22px ' + SANS; ctx.letterSpacing = '2px'; ctx.fillStyle = C.ink3;
      ctx.fillText(spec.listHead, PAD, y);
      ctx.letterSpacing = '0px';
      y += 18;
      var rowH = spec.who ? 72 : 84, iconS = spec.who ? 52 : 60;
      var barX = PAD + 64 + iconS + 22, valueR = W - PAD;
      rows.forEach(function (r, i) {
        var top = y + i * rowH, mid = top + rowH / 2;
        if (i) { ctx.fillStyle = C.rule; ctx.fillRect(PAD, top, W - PAD * 2, 1); }
        /* rank */
        ctx.font = '600 34px ' + SERIF; ctx.textAlign = 'right';
        ctx.fillStyle = i < 3 ? C.accent : C.ink3;
        ctx.fillText(String(i + 1), PAD + 42, mid + 12);
        ctx.textAlign = 'left';
        drawIcon(ctx, icons[i], r.name, PAD + 64, mid - iconS / 2, iconS, Math.round(iconS * 0.23));
        /* value, right-aligned: number in serif, label in small sans */
        ctx.textAlign = 'right';
        ctx.font = '400 22px ' + SANS; ctx.fillStyle = C.ink3;
        var labW = ctx.measureText(r.label).width;
        ctx.fillText(r.label, valueR, mid + 4);
        ctx.font = '600 38px ' + SERIF; ctx.fillStyle = C.ink;
        var valW = ctx.measureText(r.value).width;
        ctx.fillText(r.value, valueR - labW - 10, mid + 4);
        ctx.textAlign = 'left';
        /* name, then a usage bar under it */
        var nameMax = valueR - labW - valW - 40 - barX;
        ctx.font = '600 32px ' + SANS; ctx.fillStyle = C.ink;
        ctx.fillText(fit(ctx, r.name, nameMax), barX, mid - 2);
        var barMax = Math.min(nameMax, 360);
        ctx.fillStyle = C.paper2; roundRect(ctx, barX, mid + 14, barMax, 7, 3.5); ctx.fill();
        ctx.fillStyle = i < 3 ? C.accent : C.ink2;
        roundRect(ctx, barX, mid + 14, Math.max(10, barMax * (r.pct || 0) / 100), 7, 3.5); ctx.fill();
      });

      /* --- footer: stats on the left, QR on the right --- */
      var fy = H - 214;
      ctx.strokeStyle = C.ink3; ctx.lineWidth = 2; ctx.setLineDash([2, 8]);
      ctx.beginPath(); ctx.moveTo(PAD, fy); ctx.lineTo(W - PAD, fy); ctx.stroke();
      ctx.setLineDash([]);

      var sx = PAD;
      (spec.stats || []).slice(0, 3).forEach(function (s) {
        ctx.font = '600 56px ' + SERIF; ctx.fillStyle = C.ink;
        ctx.fillText(s[0], sx, fy + 86);
        var w1 = ctx.measureText(s[0]).width;
        ctx.font = '400 22px ' + SANS; ctx.fillStyle = C.ink3;
        ctx.fillText(s[1], sx, fy + 120);
        sx += Math.max(w1, ctx.measureText(s[1]).width) + 52;
      });
      ctx.font = '600 24px ' + MONO; ctx.fillStyle = C.accent;
      ctx.fillText('jamesai.dev/mac', PAD, H - 46);

      /* QR (skipped entirely, box and caption too, if the library failed to load) */
      var q = 156, qx = W - PAD - q, qy = fy + 26;
      if (qrcode) {
        ctx.fillStyle = C.card; roundRect(ctx, qx - 12, qy - 12, q + 24, q + 24, 16); ctx.fill();
        ctx.strokeStyle = C.rule; ctx.lineWidth = 2; ctx.stroke();
        var qr = qrcode(0, 'M'); qr.addData(spec.url); qr.make();
        var n = qr.getModuleCount(), cell = q / n;
        ctx.fillStyle = C.ink;
        for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
          /* +0.5 px overlap hides hairline seams between modules */
          if (qr.isDark(r, c)) ctx.fillRect(qx + c * cell, qy + r * cell, cell + 0.5, cell + 0.5);
        }
        ctx.font = '400 20px ' + SANS; ctx.fillStyle = C.ink3; ctx.textAlign = 'right';
        ctx.fillText(spec.scan, qx - 28, qy + q - 4);
        ctx.textAlign = 'left';
      }
      return cv;
    });
  }

  /* ---------- the sheet that shows the poster ---------- */

  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstChild; }
  var X_LOGO = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';

  /* opts = { s (UI strings), spec (poster), base, file, text, url } */
  function openPoster(opts) {
    if (document.querySelector('.sheet')) return;   // one sheet at a time
    var s = opts.s;
    var sheet = el('<div class="sheet" role="dialog" aria-modal="true" aria-label="' + s.poster + '">'
      + '<div class="sheet-card"><button type="button" class="sheet-x" aria-label="' + s.close + '">'
        // A drawn cross: the "×" glyph sits off-centre because of font metrics.
        + '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>'
      + '<div class="sheet-img"><span class="sheet-wait">' + s.posterMaking + '</span></div>'
      + '<p class="sheet-hint">' + s.posterHint + '</p>'
      + '<div class="sheet-act"></div></div></div>');
    /* Everything behind the sheet goes inert, so Tab stays inside it. */
    var behind = Array.prototype.filter.call(document.body.children, function (n) { return n.tagName !== 'SCRIPT'; });
    behind.forEach(function (n) { n.inert = true; });
    document.body.appendChild(sheet);
    document.documentElement.classList.add('sheet-open');
    var last = document.activeElement;
    function close() {
      behind.forEach(function (n) { n.inert = false; });
      sheet.remove(); document.documentElement.classList.remove('sheet-open');
      document.removeEventListener('keydown', onKey);
      if (last && last.focus) last.focus();
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    sheet.addEventListener('click', function (e) { if (e.target === sheet || e.target.closest('.sheet-x')) close(); });
    sheet.querySelector('.sheet-x').focus();

    draw(opts.spec, opts.base).then(function (cv) {
      var data = cv.toDataURL('image/png');
      sheet.querySelector('.sheet-img').innerHTML = '<img alt="" src="' + data + '">';
      var act = sheet.querySelector('.sheet-act');
      act.innerHTML = '<a class="btn primary" download="' + opts.file + '" href="' + data + '">' + s.posterSave + '</a>'
        + '<button type="button" class="btn" data-a="share">' + s.posterShare + '</button>'
        + '<a class="btn" target="_blank" rel="noopener" href="' + xUrl(opts.text, opts.url, 'JamesAI') + '">' + X_LOGO + s.shareX + '</a>';
      /* Native share sheet with the image attached (iOS / Android). Hidden
         where the browser can't share files, e.g. most desktops. */
      var shareBtn = act.querySelector('[data-a="share"]');
      cv.toBlob(function (blob) {
        var file = blob && new File([blob], opts.file, { type: 'image/png' });
        if (!file || !navigator.canShare || !navigator.canShare({ files: [file] })) { shareBtn.remove(); return; }
        shareBtn.onclick = function () {
          navigator.share({ files: [file], text: opts.text + ' ' + opts.url }).catch(function () {});
        };
      }, 'image/png');
    }).catch(function () {
      sheet.querySelector('.sheet-img').innerHTML = '<span class="sheet-wait">' + s.posterFail + '</span>';
    });
  }

  /* The row of share buttons under a page's hero. */
  function bar(s) {
    return '<div class="share">'
      + '<button type="button" class="btn primary" data-share="poster">' + s.poster + '</button>'
      + '<button type="button" class="btn" data-share="x">' + X_LOGO + s.shareX + '</button>'
      + '<button type="button" class="btn" data-share="copy">' + s.copyLink + '</button></div>';
  }

  /* Wire a page's share buttons once. get() returns the current
     { spec, text, url, file } so language switches are picked up. */
  function wire(base, S, get) {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-share]');
      if (!b) return;
      var s = S(), d = get();
      if (!d) return;
      var k = b.dataset.share;
      if (k === 'poster') openPoster({ s: s, spec: d.spec, base: base, file: d.file, text: d.text, url: d.url });
      else if (k === 'x') window.open(xUrl(d.text, d.url, 'JamesAI'), '_blank', 'noopener');
      else if (k === 'copy') {
        var done = function () { b.textContent = s.copied; setTimeout(function () { b.textContent = S().copyLink; }, 1500); };
        /* writeText rejects in some in-app browsers (e.g. WeChat): then show
           the URL in a prompt so it can still be copied by hand. */
        var manual = function () { window.prompt(s.copyLink, d.url); };
        try { navigator.clipboard.writeText(d.url).then(done, manual); } catch (err) { manual(); }
      }
    });
  }

  Share.draw = draw;
  Share.bar = bar;
  Share.wire = wire;
  root.MacShare = Share;
})(typeof window !== 'undefined' ? window : this);
