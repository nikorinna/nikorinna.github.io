// Photos appear little by little as the page is read.
(function () {
  if (
    !("IntersectionObserver" in window) ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  var photos = document.querySelectorAll(".shot, .shelf-guide");
  var seen = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("shown");
        seen.unobserve(e.target);
      });
    },
    { threshold: 0.15 },
  );
  [].forEach.call(photos, function (p) {
    var cell = p.closest(".guide") || p;
    var place = [].indexOf.call(cell.parentNode.children, cell) % 5;
    p.style.setProperty("--wait", place * 0.14 + "s");
    p.classList.add("reveal");
    seen.observe(p);
  });
})();
