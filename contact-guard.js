(function () {
  function decode(codes) {
    var out = "";
    for (var i = 0; i < codes.length; i += 1) out += String.fromCharCode(codes[i]);
    return out;
  }

  var phoneDisplay = decode([43, 52, 56, 32, 55, 51, 54, 32, 54, 51, 54, 32, 51, 54, 48]);
  var phoneTel = decode([43, 52, 56, 55, 51, 54, 54, 51, 54, 51, 54, 48]);
  var emailValue = decode([66, 111, 103, 100, 97, 110, 119, 97, 108, 107, 117, 115, 107, 105, 64, 103, 109, 97, 105, 108, 46, 99, 111, 109]);
  var hydrated = false;

  function hydrateCalls() {
    if (hydrated) return;
    hydrated = true;
    document.querySelectorAll("[data-call-cta]").forEach(function (el) {
      el.setAttribute("href", "tel:" + phoneTel);
      var mode = el.getAttribute("data-call-cta");
      if (mode === "number") el.textContent = phoneDisplay;
      else if (mode === "full") el.textContent = "Zadzwoń " + phoneDisplay;
      else el.textContent = "Zadzwoń";
    });
  }

  function bindHydration() {
    var start = function () { hydrateCalls(); };
    ["pointerdown", "keydown", "focusin", "scroll", "touchstart"].forEach(function (evt) {
      window.addEventListener(evt, start, { once: true, passive: true });
    });
    window.setTimeout(start, 700);
  }

  function bindEmail() {
    document.querySelectorAll("[data-email-cta]").forEach(function (el) {
      el.addEventListener("click", function (event) {
        event.preventDefault();
        var revealed = el.getAttribute("data-email-ready") === "1";
        if (!revealed) {
          el.setAttribute("data-email-ready", "1");
          el.textContent = emailValue;
        }
        window.location.href = "mailto:" + emailValue + "?subject=" + encodeURIComponent("Zapytanie — Gladiator Garage");
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      bindHydration();
      bindEmail();
    });
  } else {
    bindHydration();
    bindEmail();
  }
})();
