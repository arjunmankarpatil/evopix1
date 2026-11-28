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

  // Footer year
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
