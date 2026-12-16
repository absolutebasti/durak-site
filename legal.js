// Unterseiten: Sprache und Gerät vor dem ersten Bild, danach Sprachmenü.
// Sprache: ?lang= → #de/#en/#ru (alte Links) → letzte Wahl (localStorage "duraq-lang") → Browser → Englisch.
// Gespeichert wird nur die Sprachwahl, auf dem Gerät; es geht nichts an einen Server.
(function () {
  var d = document.documentElement, u = navigator.userAgent || "", K = "duraq-lang", ok = /^(de|en|ru)$/;
  d.dataset.os = /android/i.test(u) ? "android"
    : (/iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) ? "ios" : "desktop";
  function stored() { try { return localStorage.getItem(K); } catch (e) { return null; } }
  function remember(l) { try { localStorage.setItem(K, l); } catch (e) {} }
  var q = (location.search.match(/[?&]lang=(de|en|ru)(?:&|$)/) || [])[1];
  var h = location.hash.slice(1);
  var l = q || (ok.test(h) ? h : null) || (ok.test(stored() || "") ? stored() : null);
  if (!l) {
    var b = ((navigator.languages || [navigator.language || ""])[0] || "").toLowerCase();
    l = /^de\b/.test(b) ? "de" : /^(ru|be|kk|ky)\b/.test(b) ? "ru" : "en";
  }
  function setLang(x) {
    if (!ok.test(x)) return;
    d.dataset.lang = x; d.lang = x;
    var t = d.getAttribute("data-t-" + x); if (t) document.title = t;
    var links = document.querySelectorAll("[data-l]");
    for (var i = 0; i < links.length; i++) links[i].setAttribute("aria-current", links[i].getAttribute("data-l") === x ? "true" : "false");
  }
  setLang(l);
  document.addEventListener("DOMContentLoaded", function () {
    setLang(d.dataset.lang);
    var menu = document.querySelector(".lang");
    Array.prototype.forEach.call(document.querySelectorAll("[data-l]"), function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var x = a.getAttribute("data-l");
        setLang(x); remember(x);
        history.replaceState(null, "", location.pathname + "?lang=" + x);
        if (menu) menu.open = false;
        window.scrollTo(0, 0);
      });
    });
    if (!menu) return;
    document.addEventListener("click", function (ev) { if (menu.open && !menu.contains(ev.target)) menu.open = false; });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
    });
  });
})();
