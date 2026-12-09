/*
 * Han Xin site: everything that runs after the page has loaded.
 *   - language switcher (EN / 简 / 繁): shows the matching data-l text, rewrites <title> and meta
 *     tags from the page's #hx-meta JSON, and remembers the choice
 *   - "Copy" buttons for terminal commands
 *   - light / dark toggle
 *   - with prefers-reduced-motion, the demo video does not autoplay
 * All of it is enhancement: without JavaScript the page is complete, in English.
 */
(function () {
  'use strict';
  var root = document.documentElement;
  var L = window.HanXinLang;
  var meta = {};
  try { meta = JSON.parse(document.getElementById('hx-meta').textContent); } catch (e) {}

  function setAttr(sel, attr, value) {
    var el = document.querySelector(sel);
    if (el && value) el.setAttribute(attr, value);
  }

  function apply(lang) {
    root.setAttribute('lang', lang);
    var m = meta[lang] || meta.en;
    if (m) {
      document.title = m.title;
      setAttr('meta[name="description"]', 'content', m.desc);
      setAttr('meta[property="og:title"]', 'content', m.title);
      setAttr('meta[property="og:description"]', 'content', m.desc);
      setAttr('meta[name="twitter:title"]', 'content', m.title);
      setAttr('meta[name="twitter:description"]', 'content', m.desc);
      setAttr('meta[property="og:locale"]', 'content', { 'en': 'en_US', 'zh-Hans': 'zh_CN', 'zh-Hant': 'zh_TW' }[lang]);
    }
    // A page opened with ?lang= is its own canonical (it is one of the hreflang alternates).
    try {
      var url = new URL(location.href);
      if (url.searchParams.get('lang') && meta.url) {
        setAttr('link[rel="canonical"]', 'href', meta.url + '?lang=' + lang);
        setAttr('meta[property="og:url"]', 'content', meta.url + '?lang=' + lang);
      }
    } catch (e) {}
    document.querySelectorAll('.hx-lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
  }

  function choose(lang) {
    apply(lang);
    try { localStorage.setItem(L.KEY, lang); } catch (e) {}
    // Keep a ?lang= link honest: if the visitor arrived on one, point it at the new choice.
    try {
      var url = new URL(location.href);
      if (url.searchParams.get('lang')) {
        url.searchParams.set('lang', lang);
        history.replaceState(null, '', url);
      }
    } catch (e) {}
  }

  document.querySelectorAll('.hx-lang button').forEach(function (b) {
    b.addEventListener('click', function () { choose(b.getAttribute('data-lang')); });
  });
  apply(L ? L.detect() : 'en');

  // Copy buttons: copy the command and show "Copied" for 1.6 s. Where the Clipboard API is
  // missing (plain http, old browsers) the command is selected instead, one keystroke away.
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var timer;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      function done() {
        btn.classList.add('is-done');
        clearTimeout(timer);
        timer = setTimeout(function () { btn.classList.remove('is-done'); }, 1600);
      }
      function select() {
        var code = btn.parentNode.querySelector('code');
        if (!code) return;
        var r = document.createRange(); r.selectNodeContents(code);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, select);
      else select();
    });
  });

  // Theme toggle: paper <-> dark, saved per browser.
  var toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) toggle.addEventListener('click', function () {
    var dark = root.getAttribute('data-theme') === 'dark' ||
      (!root.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
    var next = dark ? 'paper' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('hanxin-theme', next); } catch (e) {}
  });

  // Reduced motion: the demo video waits for a tap instead of playing by itself.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('video[autoplay]').forEach(function (v) {
      v.removeAttribute('autoplay'); v.pause();
    });
  }

  // Feature showcase: each clip/screenshot exists once per language
  // (assets/showcase/<name>-<lang>.mp4|webp). Clips load only when scrolled near, play only while
  // visible, and with reduced motion show the still poster instead of playing.
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clips = Array.prototype.slice.call(document.querySelectorAll('video[data-clip]'));
  function showcaseSrc(lang) {
    var base = '/hanxin/assets/showcase/';
    clips.forEach(function (v) {
      var name = v.getAttribute('data-clip') + '-' + lang;
      v.poster = base + name + '.webp';
      if (v.dataset.loaded) { v.src = base + name + '.mp4'; if (v.dataset.visible && !still) v.play().catch(function () {}); }
      v.dataset.lang = lang;
    });
    document.querySelectorAll('img[data-shot]').forEach(function (img) {
      // data-langs lists the languages a shot exists in (e.g. "en zh-Hans"); otherwise fall back:
      // zh-Hant reads zh-Hans, anything else reads en.
      var have = (img.getAttribute('data-langs') || 'en zh-Hans zh-Hant').split(' ');
      var l = have.indexOf(lang) >= 0 ? lang : (lang === 'zh-Hant' && have.indexOf('zh-Hans') >= 0 ? 'zh-Hans' : 'en');
      img.src = base + img.getAttribute('data-shot') + '-' + l + '.webp';
    });
  }
  showcaseSrc(root.getAttribute('lang'));
  new MutationObserver(function () { showcaseSrc(root.getAttribute('lang')); })
    .observe(root, { attributes: true, attributeFilter: ['lang'] });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          v.dataset.visible = '1';
          if (!v.dataset.loaded && !still) { v.dataset.loaded = '1'; v.src = '/hanxin/assets/showcase/' + v.getAttribute('data-clip') + '-' + v.dataset.lang + '.mp4'; }
          if (!still) v.play().catch(function () {});
        } else {
          delete v.dataset.visible;
          v.pause();
        }
      });
    }, { rootMargin: '200px 0px' });
    clips.forEach(function (v) { io.observe(v); });
  }

  // Docs terminal: type the install command, then reveal the installer's lines one by one,
  // the first time it scrolls into view. Reduced motion: everything is shown at once.
  document.querySelectorAll('.hx-term').forEach(function (term) {
    if (still || !('IntersectionObserver' in window)) return;
    var cmd = term.querySelector('.t-cmd');
    var lines = term.querySelectorAll('.t-line');
    var text = cmd.getAttribute('data-type');
    term.classList.add('is-armed');
    cmd.textContent = '';
    cmd.classList.add('t-caret');
    var seen = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      seen.disconnect();
      var i = 0;
      (function type() {
        if (i <= text.length) { cmd.textContent = text.slice(0, i++); return setTimeout(type, 28); }
        cmd.classList.remove('t-caret');
        lines.forEach(function (l, n) { setTimeout(function () { l.classList.add('is-on'); }, 450 + n * 380); });
      })();
    }, { threshold: 0.4 });
    seen.observe(term);
  });

  document.querySelectorAll('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });
})();
