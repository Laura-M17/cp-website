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
  var formUrl = String(config.googleFormUrl || "").trim();
  var email = String(config.contactEmail || "").trim();
  var inquiryLink = document.getElementById("inquiry-link");
  var status = document.getElementById("contact-status");
  function isGoogleResponderLink(value) {
    try {
      var url = new URL(value);
      if (url.protocol !== "https:" || url.username || url.password) return false;
      if (url.hostname === "forms.gle") return url.pathname.length > 1;
      return url.hostname === "docs.google.com" &&
        /^\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?[A-Za-z0-9_-]+\/viewform\/?$/.test(url.pathname);
    } catch (_) { return false; }
  }
  if (inquiryLink && isGoogleResponderLink(formUrl)) {
    inquiryLink.href = formUrl;
    inquiryLink.target = "_blank";
    inquiryLink.rel = "noopener noreferrer";
    inquiryLink.textContent = "Discuss your practice";
    inquiryLink.setAttribute("aria-label", "Discuss your practice, opens a Google Form in a new tab");
    inquiryLink.removeAttribute("aria-disabled");
    inquiryLink.classList.remove("unavailable");
    status.textContent = "Opens a short Google Form in a new tab.";
  }
  if (/^[A-Za-z0-9.!#$%&'*+/=?^_\x60{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) {
    var emailLink = document.getElementById("contact-email");
    emailLink.href = "mailto:" + email;
    emailLink.textContent = email;
    document.getElementById("contact-email-wrap").hidden = false;
  }
  document.getElementById("year").textContent = String(new Date().getFullYear());
}());
