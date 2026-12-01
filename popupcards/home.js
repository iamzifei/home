// Fade-ups on scroll, and videos that load only near the screen and play only
// while visible (the 1280 file on phones / slow connections, the 1920 one on
// tablets and computers). Reduce Motion or Save-Data: posters only.
(function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var c = navigator.connection, saveData = c && c.saveData, slow = c && /(^|-)2g|3g/.test(c.effectiveType || "");
  var io = "IntersectionObserver" in window;
  document.querySelectorAll(".rise").forEach(function (el) {
    if (!io) { el.classList.add("in"); return; }
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add("in"); }); },
      { threshold: 0.15 }).observe(el);
  });
  // Posters below the fold load when they come near (only the hero's is in the HTML).
  document.querySelectorAll("video[data-poster]").forEach(function (v) {
    if (!io) { v.poster = v.dataset.poster; return; }
    var o = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { v.poster = v.dataset.poster; o.disconnect(); }
    }, { rootMargin: "800px 0px" });
    o.observe(v);
  });
  if (reduce || saveData || !io) return;
  document.querySelectorAll("video[data-src]").forEach(function (v) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          if (!v.src) {
            // Phones always get the standard file (1280, already sharp on a phone);
            // tablets and computers get the 1920 one.
            var wide = window.innerWidth >= 900 && !slow;
            v.src = wide && v.dataset.srcHd ? v.dataset.srcHd : v.dataset.src;
          }
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else if (v.src) { v.pause(); }
      });
    }, { threshold: 0.2, rootMargin: "200px 0px" }).observe(v);
  });
})();

// Language menu: close it when tapping anywhere else or pressing Escape.
document.addEventListener("click", function (e) {
  document.querySelectorAll("details.lang[open]").forEach(function (d) { if (!d.contains(e.target)) d.removeAttribute("open"); });
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") document.querySelectorAll("details.lang[open]").forEach(function (d) { d.removeAttribute("open"); });
});
