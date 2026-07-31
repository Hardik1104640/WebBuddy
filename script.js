/* ===========================================================
   SwiftWeb Studio — vanilla JS only, no dependencies, no build step
   =========================================================== */
(function () {
  "use strict";

  var WHATSAPP_NUMBER = "917399643761"; // country code + number, no + or spaces

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");
  var navActions = document.querySelector(".nav-actions");
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      navActions.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navActions.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Hero typing effect (cycles starting prices) ---------- */
  var typeLine = document.getElementById("typeLine");
  var phrases = ["$10", "$12", "$18", "$10"];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typeLine) {
    if (reduceMotion) {
      typeLine.textContent = "$10";
    } else {
      (function typeLoop(phraseIndex, charIndex, deleting) {
        var current = phrases[phraseIndex];
        typeLine.textContent = current.slice(0, charIndex);

        var delay = deleting ? 60 : 90;
        if (!deleting && charIndex === current.length) {
          delay = 1500;
          deleting = true;
        } else if (deleting && charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          delay = 300;
        }
        charIndex += deleting ? -1 : 1;
        setTimeout(function () {
          typeLoop(phraseIndex, charIndex, deleting);
        }, delay);
      })(0, 0, false);
    }
  }

  /* ---------- Template categories (shared by gallery + calculator) ---------- */
  var categories = [
    { name: "Business", icon: "💼", price: 10, pages: "1–5 Pages" },
    { name: "Startup", icon: "🚀", price: 15, pages: "3–8 Pages" },
    { name: "Portfolio", icon: "🎨", price: 10, pages: "1–3 Pages" },
    { name: "Restaurant", icon: "🍽️", price: 12, pages: "3–6 Pages" },
    { name: "Cafe", icon: "☕", price: 10, pages: "2–4 Pages" },
    { name: "Bakery", icon: "🥐", price: 10, pages: "2–4 Pages" },
    { name: "Doctor", icon: "🩺", price: 12, pages: "3–5 Pages" },
    { name: "Dentist", icon: "🦷", price: 12, pages: "3–5 Pages" },
    { name: "Hospital", icon: "🏥", price: 20, pages: "6–12 Pages" },
    { name: "Lawyer", icon: "⚖️", price: 12, pages: "3–5 Pages" },
    { name: "Chartered Accountant", icon: "📊", price: 12, pages: "3–5 Pages" },
    { name: "School", icon: "🎓", price: 15, pages: "5–10 Pages" },
    { name: "Coaching", icon: "📚", price: 12, pages: "3–6 Pages" },
    { name: "Real Estate", icon: "🏠", price: 15, pages: "4–8 Pages" },
    { name: "Construction", icon: "🏗️", price: 15, pages: "4–8 Pages" },
    { name: "Gym", icon: "🏋️", price: 12, pages: "3–5 Pages" },
    { name: "Yoga", icon: "🧘", price: 10, pages: "2–4 Pages" },
    { name: "Salon", icon: "💇", price: 12, pages: "3–5 Pages" },
    { name: "Spa", icon: "💆", price: 12, pages: "3–5 Pages" },
    { name: "Hotel", icon: "🛎️", price: 18, pages: "5–10 Pages" },
    { name: "Travel", icon: "🧭", price: 15, pages: "4–8 Pages" },
    { name: "Photographer", icon: "📷", price: 10, pages: "2–5 Pages" },
    { name: "Interior Designer", icon: "🛋️", price: 14, pages: "3–6 Pages" },
    { name: "NGO", icon: "🤝", price: 12, pages: "3–6 Pages" },
    { name: "Car Service", icon: "🚗", price: 12, pages: "3–5 Pages" },
    { name: "Electrician", icon: "🔌", price: 9, pages: "1–3 Pages" },
    { name: "Plumber", icon: "🔧", price: 9, pages: "1–3 Pages" },
    { name: "Event Planner", icon: "🎉", price: 14, pages: "3–6 Pages" },
    { name: "Music Band", icon: "🎸", price: 10, pages: "2–4 Pages" },
    { name: "Custom", icon: "✨", price: 20, pages: "Tell us" }
  ];
  var gradients = [
    "linear-gradient(135deg, rgba(37,99,235,.55), rgba(6,182,212,.35))",
    "linear-gradient(135deg, rgba(6,182,212,.5), rgba(34,197,94,.3))",
    "linear-gradient(135deg, rgba(37,99,235,.4), rgba(34,197,94,.35))",
    "linear-gradient(135deg, rgba(6,182,212,.4), rgba(37,99,235,.4))"
  ];

  /* ---------- Render gallery ---------- */
  var galleryGrid = document.getElementById("galleryGrid");
  if (galleryGrid) {
    galleryGrid.innerHTML = categories
      .map(function (cat, i) {
        return (
          '<div class="g-card reveal">' +
            '<div class="g-thumb" style="background:' + gradients[i % gradients.length] + '">' + cat.icon + "</div>" +
            '<div class="g-body">' +
              "<h3>" + cat.name + " Website</h3>" +
              '<div class="g-rating">★★★★★</div>' +
              '<p class="g-price-label">Starting at</p>' +
              '<p class="g-price">$' + cat.price + "</p>" +
              '<div class="g-tags"><span class="g-tag">Responsive</span><span class="g-tag">' + cat.pages + "</span></div>" +
              '<div class="g-stack"><span>HTML</span><span>CSS</span><span>JS</span></div>' +
              '<div class="g-actions">' +
                '<a href="#calculator" class="btn btn-ghost">View Demo</a>' +
                '<a href="#calculator" class="btn btn-primary">Customize</a>' +
              "</div>" +
            "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  /* ---------- Populate calculator category select ---------- */
  var siteType = document.getElementById("siteType");
  if (siteType) {
    siteType.innerHTML = categories
      .map(function (cat) {
        return '<option value="' + cat.name + '" data-base="' + cat.price + '">' + cat.name + "</option>";
      })
      .join("");
  }

  /* ---------- Live price calculator ---------- */
  var pagesInput = document.getElementById("pages");
  var pagesValue = document.getElementById("pagesValue");
  var colorTheme = document.getElementById("colorTheme");
  var darkMode = document.getElementById("darkMode");
  var priceValue = document.getElementById("priceValue");
  var deliveryValue = document.getElementById("deliveryValue");
  var calcBreakdown = document.getElementById("calcBreakdown");
  var waLink = document.getElementById("waLink");

  var addonBoxes = Array.prototype.slice.call(
    document.querySelectorAll('.field-group input[type="checkbox"]')
  );

  function currentTypeLabel() {
    return siteType.options[siteType.selectedIndex].text;
  }

  function calculate() {
    var base = Number(siteType.options[siteType.selectedIndex].dataset.base || 10);
    var pages = Number(pagesInput.value);
    var extraPages = Math.max(0, pages - 1);
    var pagesCost = extraPages * 3;

    var addonsCost = 0;
    var addonLines = [];
    addonBoxes.forEach(function (box) {
      if (box.checked) {
        var cost = Number(box.dataset.cost);
        addonsCost += cost;
        var labelNode = box.closest(".checkbox-row").querySelector("span:first-of-type");
        var label = labelNode ? labelNode.textContent.trim() : box.closest(".checkbox-row").textContent.trim();
        addonLines.push({ label: label, cost: cost });
      }
    });

    var darkCost = darkMode.checked ? Number(darkMode.dataset.cost) : 0;
    var total = base + pagesCost + addonsCost + darkCost;

    // delivery estimate
    var delivery = "3–4 Days";
    var complexity = pages + addonLines.length + (darkMode.checked ? 1 : 0);
    if (pages > 12 || complexity > 12) {
      delivery = "6–8 Days";
    } else if (pages > 7 || complexity > 8) {
      delivery = "5–7 Days";
    } else if (pages > 3 || complexity > 4) {
      delivery = "4–5 Days";
    }

    // update UI
    pagesValue.textContent = pages;
    priceValue.textContent = total;
    deliveryValue.textContent = "Delivery: " + delivery;

    var lines = [{ label: currentTypeLabel() + " base", cost: base }];
    if (extraPages > 0) lines.push({ label: extraPages + " extra page" + (extraPages > 1 ? "s" : ""), cost: pagesCost });
    if (darkMode.checked) lines.push({ label: "Dark mode", cost: darkCost });
    lines = lines.concat(addonLines);

    calcBreakdown.innerHTML = lines
      .map(function (l) {
        return "<li><span>" + l.label + "</span><span>+$" + l.cost + "</span></li>";
      })
      .join("");

    // build WhatsApp message
    var addonNames = addonLines.map(function (l) { return l.label; });
    if (darkMode.checked) addonNames.push("Dark mode");
    addonNames.push("WhatsApp button (included)");

    var msg =
      "Hi! I'd like a quote for a website.\n" +
      "Category: " + currentTypeLabel() + "\n" +
      "Pages: " + pages + "\n" +
      "Color theme: " + colorTheme.value + "\n" +
      "Add-ons: " + addonNames.join(", ") + "\n" +
      "Estimated price: $" + total + "\n" +
      "Estimated delivery: " + delivery;

    waLink.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  [siteType, pagesInput, colorTheme, darkMode].concat(addonBoxes).forEach(function (el) {
    if (el) el.addEventListener("input", calculate);
  });

  if (siteType) calculate();

  /* ---------- FAQ accordion ---------- */
  var accItems = document.querySelectorAll(".acc-item");
  accItems.forEach(function (item) {
    var trigger = item.querySelector(".acc-trigger");
    var panel = item.querySelector(".acc-panel");
    trigger.addEventListener("click", function () {
      var isOpen = trigger.getAttribute("aria-expanded") === "true";

      accItems.forEach(function (other) {
        other.querySelector(".acc-trigger").setAttribute("aria-expanded", "false");
        other.querySelector(".acc-panel").style.maxHeight = null;
      });

      if (!isOpen) {
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealTargets = document.querySelectorAll(
    ".why-card, .price-card, .g-card, .timeline li, .tech-item, .check-item, .ba-card"
  );
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window && !reduceMotion) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }
})();