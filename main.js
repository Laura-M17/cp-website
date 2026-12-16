(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  function closeMenu(restoreFocus) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
    if (restoreFocus) toggle.focus();
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { closeMenu(false); });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") closeMenu(true);
    });
    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu(false);
    });
    window.matchMedia("(min-width: 761px)").addEventListener("change", function (event) {
      if (event.matches) closeMenu(false);
    });
  }

  var config = window.CHARTINGPOINT_CONFIG || {};
  var email = typeof config.contactEmail === "string" ? config.contactEmail.trim() : "";
  var hasPublicEmail = /^[A-Za-z0-9.!#$%&'*+/=?^_\x60{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
  if (hasPublicEmail) {
    var emailLink = document.getElementById("contact-email");
    emailLink.href = "mailto:" + encodeURIComponent(email).replace(/%40/gi, "@");
    emailLink.textContent = email;
    document.getElementById("contact-email-wrap").hidden = false;
  }
  document.getElementById("year").textContent = String(new Date().getFullYear());

  var holder = document.getElementById("inquiry-form");
  var frame = document.getElementById("website-inquiry-frame");
  var notice = document.getElementById("form-availability");
  if (!holder || !frame || !notice) return;

  function getAppsScriptUrl(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      var url = new URL(value.trim());
      if (url.origin !== "https://script.google.com" || url.username || url.password ||
          !/^\/macros\/s\/[A-Za-z0-9_-]{20,}\/exec$/.test(url.pathname) || url.search || url.hash) return "";
      return url.origin + url.pathname;
    } catch (_) { return ""; }
  }

  var url = getAppsScriptUrl(config.appsScriptUrl);
  if (!url) return;
  holder.setAttribute("aria-busy", "true");
  notice.textContent = "Loading the inquiry form…";
  frame.hidden = false;

  // Google nests its HTML-service frame. Use an explicit responsive height and
  // allow internal scrolling instead of trusting unverified postMessage senders.
  function sizeFrame() {
    var width = frame.getBoundingClientRect().width;
    frame.style.height = (width < 340 ? 1870 : width <= 640 ? 1700 : 1180) + "px";
  }
  sizeFrame();
  if (window.ResizeObserver) {
    var observer = new ResizeObserver(sizeFrame);
    observer.observe(holder);
  } else {
    window.addEventListener("resize", sizeFrame);
  }
  var timer = window.setTimeout(function () {
    notice.textContent = "The form is taking a little longer to load. Please wait a moment.";
  }, 20000);
  frame.addEventListener("load", function () {
    window.clearTimeout(timer);
    notice.hidden = true;
    holder.setAttribute("aria-busy", "false");
  });
  frame.src = url;
}());
