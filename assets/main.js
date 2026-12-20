/* 알아두면 쏠쏠함 — theme toggle + category filter (no dependencies) */
(function () {
  "use strict";

  var root = document.documentElement;
  var STORE_KEY = "ab-theme";

  /* ---------- Theme ---------- */
  function currentTheme() {
    var explicit = root.getAttribute("data-theme");
    if (explicit === "dark" || explicit === "light") return explicit;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function syncToggleLabel() {
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    var next = currentTheme() === "dark" ? "라이트" : "다크";
    btn.setAttribute("aria-label", next + " 모드로 전환");
    btn.setAttribute("title", next + " 모드로 전환");
  }

  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    syncToggleLabel();
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem(STORE_KEY, next);
      } catch (e) {}
      syncToggleLabel();
    });
  }

  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function () {
      syncToggleLabel();
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  /* ---------- Category filter (home) ---------- */
  var grid = document.getElementById("postGrid");
  if (!grid) return;

  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter"));
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".post-card"));
  var empty = document.getElementById("emptyState");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav .nav-link"));

  function applyFilter(cat, push) {
    var known = buttons.some(function (b) {
      return b.getAttribute("data-filter") === cat;
    });
    if (!known) cat = "all";

    buttons.forEach(function (b) {
      var active = b.getAttribute("data-filter") === cat;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });

    var shown = 0;
    cards.forEach(function (card) {
      var match = cat === "all" || card.getAttribute("data-cat") === cat;
      card.hidden = !match;
      if (match) shown += 1;
    });

    if (empty) empty.hidden = shown !== 0;

    navLinks.forEach(function (a) {
      var linkCat = a.getAttribute("data-nav") || "all";
      if (cat === "all") {
        if (linkCat === "all") a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      } else if (linkCat === cat) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });

    if (push !== false && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      if (cat === "all") url.searchParams.delete("cat");
      else url.searchParams.set("cat", cat);
      url.hash = "";
      window.history.replaceState(null, "", url.toString());
    }
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      applyFilter(b.getAttribute("data-filter"), true);
    });
  });

  var params = new URLSearchParams(window.location.search);
  applyFilter(params.get("cat") || "all", false);
})();
