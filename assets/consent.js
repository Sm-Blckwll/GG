(function () {
  var STORAGE_KEY = "gg-cookie-consent";
  var GTM_ID = "GTM-5KS7B54Q";
  var gtmLoaded = false;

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

  function loadGtm() {
    if (gtmLoaded) return;
    gtmLoaded = true;
    gtag("consent", "update", { analytics_storage: "granted" });
    gtag("js", new Date());
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    document.head.appendChild(script);
  }

  function denyAnalytics() {
    gtag("consent", "update", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
  }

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
    var accept = banner.querySelector("[data-cookie-accept]");
    if (accept) accept.focus();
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
      '<p id="cookie-banner-text">Używamy opcjonalnej analityki Google Tag Manager i Google Analytics tylko po kliknięciu „Akceptuję”. Bez zgody nie ustawiamy cookies analitycznych. Szczegóły: <a class="u" href="/polityka-prywatnosci/">Polityka prywatności</a>.</p>' +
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
      loadGtm();
    });

    banner.querySelector("[data-cookie-reject]").addEventListener("click", function () {
      var previous = readChoice();
      writeChoice("rejected");
      hideBanner();
      denyAnalytics();
      if (previous === "accepted" || gtmLoaded) {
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
    loadGtm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initUi);
  } else {
    initUi();
  }
})();
