// Recommendations: move on their own, stop when someone takes over.
(function () {
  var box = document.querySelector("[data-quotes]");
  if (!box) return;
  var pause = document.querySelector("[data-pause]");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var playing = !still;
  var held = false;
  function step(dir) {
    var card = box.firstElementChild.getBoundingClientRect().width + 20;
    var end = box.scrollLeft + box.clientWidth >= box.scrollWidth - 8;
    var left =
      dir > 0 && end
        ? 0
        : dir < 0 && box.scrollLeft < 8
          ? box.scrollWidth
          : box.scrollLeft + dir * card;
    box.scrollTo({ left: left, behavior: still ? "auto" : "smooth" });
  }
  function set(on) {
    playing = on;
    pause.textContent = on ? "Pause" : "Play";
    pause.setAttribute("aria-pressed", !on);
  }
  set(playing);
  // With only a few cards that all fit on screen, there is nothing to move.
  var nav = document.querySelector(".quotes-nav");
  function fits() {
    var all = box.scrollWidth <= box.clientWidth + 8;
    if (nav) nav.hidden = all;
    return all;
  }
  fits();
  addEventListener("resize", fits);
  document.querySelector("[data-prev]").addEventListener("click", function () {
    set(false);
    step(-1);
  });
  document.querySelector("[data-next]").addEventListener("click", function () {
    set(false);
    step(1);
  });
  pause.addEventListener("click", function () {
    set(!playing);
  });
  box.addEventListener("pointerdown", function () {
    set(false);
  });
  box.addEventListener("mouseenter", function () {
    held = true;
  });
  box.addEventListener("mouseleave", function () {
    held = false;
  });
  setInterval(function () {
    if (playing && !held && !document.hidden && box.clientWidth && !fits()) step(1);
  }, 10000);
})();
