// Photos appear little by little as the page is read.
(function () {
  if (
    !("IntersectionObserver" in window) ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  var photos = document.querySelectorAll(
    ".pf-stack-7 .story-image, .shot, .shelf-guide, .pf-grid-11 > figure",
  );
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
    var place = [].indexOf.call(p.parentNode.children, p) % 5;
    p.style.setProperty("--wait", place * 0.14 + "s");
    p.classList.add("reveal");
    seen.observe(p);
  });
})();
