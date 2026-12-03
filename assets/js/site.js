// Evopix — small site script. No trackers, no cookies.
(function () {
  "use strict";

  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var links = document.getElementById("nav-links");
  if (btn && links) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      links.classList.toggle("is-open", !open);
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        btn.setAttribute("aria-expanded", "false");
        links.classList.remove("is-open");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("is-open")) {
        btn.setAttribute("aria-expanded", "false");
        links.classList.remove("is-open");
        btn.focus();
      }
    });
  }

  // Header border once the page scrolls
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Colour looks on the hero editor — approximations of the in-app looks
  var LOOKS = {
    "Original":       { f: "none", t: "transparent", m: "normal", o: 0 },
    "Teal & Orange":  { f: "contrast(1.12) saturate(1.25)", t: "linear-gradient(180deg,#0f6f78 0%,#0f6f78 45%,#e0782a 100%)", m: "soft-light", o: .75 },
    "Cinematic":      { f: "contrast(1.18) saturate(.85) brightness(.92)", t: "#1d4d5a", m: "soft-light", o: .6 },
    "Warm Film":      { f: "sepia(.25) saturate(1.15) contrast(1.05)", t: "#f2a65a", m: "soft-light", o: .55 },
    "Cool Blue":      { f: "saturate(.9) brightness(1.03)", t: "#3b7dd8", m: "soft-light", o: .6 },
    "Faded Matte":    { f: "contrast(.82) saturate(.8) brightness(1.08)", t: "#d8d2c8", m: "lighten", o: .28 },
    "Vintage":        { f: "sepia(.55) contrast(.95) saturate(.9)", t: "#c8a26b", m: "multiply", o: .25 },
    "Bleach Bypass":  { f: "saturate(.35) contrast(1.35) brightness(1.04)", t: "transparent", m: "normal", o: 0 },
    "Golden Hour":    { f: "saturate(1.2) brightness(1.04)", t: "linear-gradient(200deg,#ffb347,#ff7e5f)", m: "soft-light", o: .7 },
    "Moody Green":    { f: "saturate(.8) contrast(1.12) brightness(.9)", t: "#2f5d3a", m: "soft-light", o: .7 },
    "Cyberpunk":      { f: "saturate(1.5) contrast(1.15) hue-rotate(-25deg)", t: "linear-gradient(135deg,#ff2bd6,#2b6bff)", m: "soft-light", o: .7 }
  };

  var scene = document.querySelector(".ed-canvas .scene");
  var tint = document.querySelector(".ed-canvas .tint");
  var badge = document.querySelector(".ed-canvas .badge");
  var buttons = document.querySelectorAll(".look");
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var name = b.getAttribute("data-look");
      var L = LOOKS[name];
      if (!L || !scene) return;
      scene.style.filter = L.f;
      tint.style.background = L.t;
      tint.style.mixBlendMode = L.m;
      tint.style.opacity = L.o;
      badge.textContent = name === "Original" ? "Original" : "Grade › " + name;
      buttons.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    });
  });


  // Hero layer stack
  var stack = document.getElementById("stack");
  if (stack) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var flat = document.querySelector(".flatten");
    var items = document.querySelectorAll(".layer-list button");
    var open = function (v) {
      stack.classList.toggle("is-open", v);
      if (flat) { flat.setAttribute("aria-pressed", String(!v)); flat.textContent = v ? "Flatten" : "Separate layers"; }
    };
    if (reduce) { open(true); } else { setTimeout(function () { open(true); }, 450); }
    if (flat) flat.addEventListener("click", function () { open(!stack.classList.contains("is-open")); });
    items.forEach(function (b) {
      b.addEventListener("click", function () {
        var on = b.getAttribute("aria-current") === "true";
        items.forEach(function (x) { x.removeAttribute("aria-current"); });
        stack.querySelectorAll(".plane").forEach(function (pl) { pl.classList.remove("is-lifted"); });
        if (!on) {
          b.setAttribute("aria-current", "true");
          var pl = stack.querySelector('[data-layer="' + b.getAttribute("data-target") + '"]');
          if (pl) pl.classList.add("is-lifted");
          if (!stack.classList.contains("is-open")) open(true);
        }
      });
    });
  }

  // Table of contents — highlight the section in view
  var toc = document.querySelector(".toc");
  if (toc && "IntersectionObserver" in window) {
    var map = {};
    toc.querySelectorAll("a[href^='#']").forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          Object.keys(map).forEach(function (k) { map[k].classList.remove("is-active"); });
          map[en.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }


  // APK link: suggest Google Play first (smaller download, no security warnings, automatic updates)
  var PLAY = "https://play.google.com/store/apps/details?id=com.evopix.photoeditor";
  var PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.6 2.3c-.4.3-.6.8-.6 1.4v16.6c0 .6.2 1.1.6 1.4l9.2-9.7-9.2-9.7Zm10.5 8.4 2.7-2.8L6.6 1.6c-.3-.2-.7-.2-1-.1l9.5 9.2Zm0 2.6-9.5 9.2c.3.1.7.1 1-.1l11.2-6.3-2.7-2.8Zm4.2-4.6-3 1.7 2.9 3 3-1.7c.9-.5.9-1.9 0-2.4l-2.9-.6Z"/></svg>';
  var apkModal = null, apkHref = "", lastFocus = null;
  function closeApk() {
    if (!apkModal) return;
    apkModal.classList.remove("is-open");
    document.documentElement.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }
  function openApk(href) {
    apkHref = href; lastFocus = document.activeElement;
    if (!apkModal) {
      apkModal = document.createElement("div");
      apkModal.className = "apk-modal";
      apkModal.innerHTML =
        '<div class="apk-backdrop" data-close></div>' +
        '<div class="apk-card" role="dialog" aria-modal="true" aria-labelledby="apk-title">' +
          '<button class="apk-x" type="button" aria-label="Close" data-close>&times;</button>' +
          '<div class="apk-icon">' + PLAY_ICON + '</div>' +
          '<h2 id="apk-title">Get Evopix from Google Play</h2>' +
          '<p>Evopix is on the Play Store. It\'s the easiest way to install it on your phone.</p>' +
          '<ul class="apk-why">' +
            '<li><strong>Smaller download</strong> – Play only sends what your phone needs</li>' +
            '<li><strong>No security warnings</strong> – no "Install unknown apps" setting</li>' +
            '<li><strong>Automatic updates</strong> – new features arrive on their own</li>' +
          '</ul>' +
          '<div class="apk-actions">' +
            '<a class="btn btn-primary" href="' + PLAY + '">' + PLAY_ICON + 'Open Google Play</a>' +
            '<a class="apk-anyway" href="#" data-apk>Download the APK anyway</a>' +
          '</div>' +
        '</div>';
      document.body.appendChild(apkModal);
      apkModal.addEventListener("click", function (e) {
        if (e.target.closest("[data-close]")) { e.preventDefault(); closeApk(); }
        else if (e.target.closest("[data-apk]")) { e.preventDefault(); closeApk(); window.location.href = apkHref; }
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && apkModal.classList.contains("is-open")) closeApk();
      });
    }
    document.documentElement.classList.add("no-scroll");
    apkModal.classList.add("is-open");
    var first = apkModal.querySelector(".btn-primary");
    if (first) setTimeout(function () { first.focus(); }, 50);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href$='.apk']");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    openApk(a.href);
  });

  // Footer year
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
