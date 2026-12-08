/*
 * Han Xin site: pick the language and theme before the first paint.
 * Loaded synchronously in <head> (it is tiny), so the page never flashes the wrong language.
 *
 * Every translatable piece of text is written three times in the HTML, as siblings marked
 * data-l="en" / data-l="zh-Hans" / data-l="zh-Hant". site.css shows only the ones that match
 * <html lang>. Without JavaScript the page stays English (lang="en" in the markup).
 *
 * Order of precedence: ?lang= in the URL, then the saved choice, then the browser's languages.
 * site.js does the rest (switcher, <title>, meta tags) once the page has loaded.
 */
(function () {
  'use strict';
  var LANGS = ['en', 'zh-Hans', 'zh-Hant'];
  var KEY = 'hanxin-lang';

  /* Map any language tag (zh-TW, zh_HK, en-AU, zh-Hans-CN...) to one of our three, or null. */
  function normalise(tag) {
    if (!tag) return null;
    var t = String(tag).toLowerCase().replace(/_/g, '-');
    if (t === 'en' || t.indexOf('en-') === 0) return 'en';
    if (t === 'zh' || t.indexOf('zh-') === 0) {
      return /hant|-tw\b|-hk\b|-mo\b/.test(t) ? 'zh-Hant' : 'zh-Hans';
    }
    return null;
  }

  function detect() {
    try {
      var q = normalise(new URLSearchParams(location.search).get('lang'));
      if (q) return q;
    } catch (e) {}
    try {
      var saved = localStorage.getItem(KEY);
      if (LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language];
    for (var i = 0; i < list.length; i++) {
      var n = normalise(list[i]);
      if (n) return n;
    }
    return 'en';
  }

  var root = document.documentElement;
  root.setAttribute('lang', detect());
  root.classList.add('js');

  // Theme: follow the system unless the visitor picked one with the toggle.
  try {
    var theme = localStorage.getItem('hanxin-theme');
    if (theme === 'paper' || theme === 'dark') root.setAttribute('data-theme', theme);
  } catch (e) {}

  window.HanXinLang = { LANGS: LANGS, KEY: KEY, normalise: normalise, detect: detect };
})();
