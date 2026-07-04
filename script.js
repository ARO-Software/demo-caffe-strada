/* Caffè Strada — interactions. Motion respects prefers-reduced-motion. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Hero: flag loaded so figure image settles ---- */
  var hero = document.querySelector(".hero");
  if (hero) requestAnimationFrame(function(){ hero.classList.add("loaded"); });

  /* ---- Sticky header condense on scroll ---- */
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (!header) return;
    if (window.scrollY > 12) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Mobile nav toggle ---- */
  var toggle = document.querySelector(".nav-toggle");
  var mnav = document.getElementById("mobile-nav");
  if (toggle && mnav) {
    var setNav = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      if (open) { mnav.hidden = false; }
      else { mnav.hidden = true; }
    };
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    mnav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setNav(false);
    });
  }

  /* ---- Scroll reveal via IntersectionObserver ---- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---- Hero route line: draw-in on load ---- */
  var route = document.querySelector(".route-path");
  if (route && !reduce) {
    try {
      var len = route.getTotalLength();
      route.style.strokeDasharray = len + " " + len;
      route.style.strokeDashoffset = len;
      route.style.transition = "stroke-dashoffset 2.2s cubic-bezier(.22,.61,.36,1)";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { route.style.strokeDashoffset = "0"; });
      });
    } catch (e) { /* keep static dashes */ }
  }
})();
