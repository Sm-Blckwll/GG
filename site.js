(function () {
  var menuBtn = document.getElementById("mobile-menu-btn");
  var menu = document.getElementById("mobile-menu");
  function setMenu(open) {
    if (!menu || !menuBtn) return;
    menu.classList.toggle("open", open);
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      setMenu(!menu.classList.contains("open"));
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
  }

  document.querySelectorAll("[data-ba]").forEach(function (wrap) {
    var afterImg = wrap.querySelector(".ba-img-after");
    var handle = wrap.querySelector(".ba-handle");
    var dragging = false;
    function setPos(clientX) {
      var rect = wrap.getBoundingClientRect();
      var pct = Math.max(1, Math.min(99, ((clientX - rect.left) / rect.width) * 100));
      afterImg.style.clipPath = "inset(0 0 0 " + pct + "%)";
      handle.style.left = pct + "%";
    }
    wrap.addEventListener("mousedown", function (e) { dragging = true; setPos(e.clientX); e.preventDefault(); });
    window.addEventListener("mousemove", function (e) { if (dragging) setPos(e.clientX); });
    window.addEventListener("mouseup", function () { dragging = false; });
    wrap.addEventListener("touchstart", function (e) { dragging = true; setPos(e.touches[0].clientX); }, { passive: true });
    window.addEventListener("touchmove", function (e) { if (dragging) setPos(e.touches[0].clientX); }, { passive: true });
    window.addEventListener("touchend", function () { dragging = false; });
  });
})();
