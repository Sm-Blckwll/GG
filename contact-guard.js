(function () {
  function decode(codes) {
    var out = "";
    for (var i = 0; i < codes.length; i += 1) out += String.fromCharCode(codes[i]);
    return out;
  }

  var phoneDisplay = decode([43, 52, 56, 32, 55, 51, 54, 32, 54, 51, 54, 32, 51, 54, 48]);
  var phoneTel = decode([43, 52, 56, 55, 51, 54, 54, 51, 54, 51, 54, 48]);
  var hydrated = false;

  function hydrateCalls() {
    if (hydrated) return;
    hydrated = true;

    document.querySelectorAll("[data-call-cta]").forEach(function (el) {
      el.setAttribute("href", "tel:" + phoneTel);
      var mode = el.getAttribute("data-call-cta");
      if (mode === "hero") {
        el.textContent = "Zadzwoń: " + phoneDisplay;
      } else if (mode === "number") {
        el.textContent = phoneDisplay;
      } else if (mode === "bar") {
        var num = el.querySelector("[data-phone]");
        if (num) num.textContent = phoneDisplay;
      }
    });

    document.querySelectorAll("[data-phone]").forEach(function (el) {
      if (!el.textContent) el.textContent = phoneDisplay;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hydrateCalls);
  } else {
    hydrateCalls();
  }
})();
