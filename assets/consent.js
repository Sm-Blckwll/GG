(function () {
  var STORAGE_KEY = "gg-cookie-consent";
  var GA_ID = "G-W41XVDGN4B";
  var gaLoaded = false;
  var analyticsGranted = false;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });

  function readChoice() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return null;
    }
  }

  function writeChoice(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (err) {}
  }

  function loadGa() {
    if (gaLoaded) return;
    gaLoaded = true;
    analyticsGranted = true;
    gtag("consent", "update", { analytics_storage: "granted" });
    gtag("js", new Date());
    gtag("config", GA_ID);
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(script);
  }

  function denyAnalytics() {
    analyticsGranted = false;
    gtag("consent", "update", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
  }

  function closestEl(node, selector) {
    if (!node) return null;
    if (node.nodeType !== 1) node = node.parentElement;
    if (!node || !node.closest) return null;
    return node.closest(selector);
  }

  function placementOf(el) {
    if (closestEl(el, ".callbar")) return "sticky_bar";
    if (closestEl(el, "header.top, header")) return "header";
    if (closestEl(el, ".hero, .page-hero")) return "hero";
    if (closestEl(el, "#kontakt, .contact")) return "contact";
    if (closestEl(el, "footer, .site-footer")) return "footer";
    return "section";
  }

  function hrefOf(el) {
    return (el.getAttribute("href") || "").toLowerCase();
  }

  function isPhoneCta(el) {
    if (el.hasAttribute("data-call-cta") || el.hasAttribute("data-contact-phone")) return true;
    return hrefOf(el).indexOf("tel:") === 0;
  }

  function trackEvent(name, el) {
    if (!analyticsGranted || !gaLoaded) return;
    gtag("event", name, {
      page_path: window.location.pathname,
      placement: placementOf(el)
    });
  }

  function onLeadClick(event) {
    if (!analyticsGranted || !gaLoaded) return;
    var el = closestEl(event.target, "a, [data-call-cta], [data-contact-phone]");
    if (!el) return;

    if (isPhoneCta(el)) {
      trackEvent("phone_click", el);
      return;
    }

    var href = hrefOf(el);
    if (!href) return;
    if (href.indexOf("m.me/") !== -1) {
      trackEvent("messenger_click", el);
      return;
    }
    if (
      href.indexOf("maps.google") !== -1 ||
      href.indexOf("google.com/maps") !== -1 ||
      href.indexOf("maps.app.goo.gl") !== -1
    ) {
      trackEvent("directions_click", el);
      return;
    }
    if (href.indexOf("facebook.com") !== -1) {
      trackEvent("facebook_click", el);
    }
  }

  document.addEventListener("click", onLeadClick, true);

  function bannerEl() {
    return document.getElementById("cookie-banner");
  }

  function hideBanner() {
    var banner = bannerEl();
    if (banner) banner.hidden = true;
    document.body.classList.remove("cookie-banner-open");
  }

  function showBanner() {
    var banner = bannerEl();
    if (!banner) return;
    banner.hidden = false;
    document.body.classList.add("cookie-banner-open");
  }

  function ensureBanner() {
    if (bannerEl()) return bannerEl();

    var banner = document.createElement("div");
    banner.id = "cookie-banner";
    banner.className = "cookie-banner";
    banner.hidden = true;
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-modal", "false");
    banner.setAttribute("aria-labelledby", "cookie-banner-title");
    banner.setAttribute("aria-describedby", "cookie-banner-text");
    banner.innerHTML =
      '<div class="cookie-banner-inner">' +
      '<div class="cookie-banner-copy">' +
      '<p id="cookie-banner-title" class="cookie-banner-title">Pliki cookies</p>' +
      '<p id="cookie-banner-text">Używamy opcjonalnej analityki Google Analytics 4 tylko po kliknięciu „Akceptuję”. Bez zgody nie ustawiamy cookies analitycznych. Szczegóły: <a class="u" href="/polityka-prywatnosci/">Polityka prywatności</a>.</p>' +
      "</div>" +
      '<div class="cookie-banner-actions">' +
      '<button type="button" class="btn secondary" data-cookie-accept>Akceptuję</button>' +
      '<button type="button" class="btn secondary" data-cookie-reject>Odrzucam</button>' +
      "</div>" +
      "</div>";

    document.body.appendChild(banner);

    banner.querySelector("[data-cookie-accept]").addEventListener("click", function () {
      writeChoice("accepted");
      hideBanner();
      loadGa();
    });

    banner.querySelector("[data-cookie-reject]").addEventListener("click", function () {
      var previous = readChoice();
      writeChoice("rejected");
      hideBanner();
      denyAnalytics();
      if (previous === "accepted" || gaLoaded) {
        window.location.reload();
      }
    });

    return banner;
  }

  function bindSettings() {
    document.querySelectorAll("[data-cookie-settings]").forEach(function (el) {
      el.addEventListener("click", function () {
        ensureBanner();
        showBanner();
      });
    });
  }

  function initUi() {
    ensureBanner();
    bindSettings();
    if (!readChoice()) showBanner();
  }

  if (readChoice() === "accepted") {
    loadGa();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initUi);
  } else {
    initUi();
  }
})();
