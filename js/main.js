/**
 * Spice Delight — client-side behavior
 * - Mobile navigation
 * - Smooth scroll offset for sticky header
 * - Scroll reveal
 * - Contact form (demo: validate + success message; no backend)
 */

(function () {
  "use strict";

  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = siteNav ? siteNav.querySelectorAll('a[href^="#"]') : [];

  /** Sticky header gains depth after scroll (subtle premium cue) */
  function updateHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 16) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  updateHeaderScroll();
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });

  /** Close mobile menu when a link is clicked */
  function closeNav() {
    if (!header || !navToggle) return;
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  /** Toggle hamburger menu */
  if (navToggle && header) {
    navToggle.addEventListener("click", function () {
      const open = header.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  /** Offset in-page anchor jumps so content is not hidden under sticky header */
  const headerHeight = function () {
    return header ? header.offsetHeight : 0;
  };

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    const id = anchor.getAttribute("href");
    if (!id || id === "#") return;
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - headerHeight() - 8;
      window.scrollTo({ top: y, behavior: "smooth" });
      if (history.replaceState) {
        history.replaceState(null, "", id);
      }
    });
  });

  /** Scroll reveal: add .is-visible when elements enter viewport */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /** Footer year */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /** Contact form: basic validation + demo success (portfolio: no server) */
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  if (form && statusEl) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      statusEl.textContent = "";
      statusEl.classList.remove("success", "error");

      const name = form.querySelector("#name");
      const email = form.querySelector("#email");
      const message = form.querySelector("#message");

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        statusEl.textContent = "Please fill in all fields.";
        statusEl.classList.add("error");
        return;
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!emailOk) {
        statusEl.textContent = "Please enter a valid email address.";
        statusEl.classList.add("error");
        return;
      }

      statusEl.textContent = "Thank you! We will get back to you shortly.";
      statusEl.classList.add("success");
      form.reset();
    });
  }
})();
