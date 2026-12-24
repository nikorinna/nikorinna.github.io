// Any photo or project opens larger. Arrows move through its group.
(function () {
  if (!window.HTMLDialogElement) return;
  var groups =
    ".pf-stack-7 article, .pf-grid-11, .pf-grid-12, .pf-row-21, .pf-grid-4, .pf-stack-3, .pf-section-8";
  var photos = document.querySelectorAll(
    ".shot img, .shelf-guide img, .story-card, .panel-photo, .pf-image-32",
  );
  var box = document.createElement("dialog");
  box.className = "zoom";
  box.setAttribute("aria-label", "Larger image");
  box.innerHTML =
    '<img alt=""><p></p><div><button type="button" data-go="-1" aria-label="Previous image">\u2190</button>' +
    '<button type="button" data-close>Close</button>' +
    '<button type="button" data-go="1" aria-label="Next image">\u2192</button></div>';
  document.body.appendChild(box);
  var picture = box.querySelector("img"),
    text = box.querySelector("p"),
    arrows = box.querySelectorAll("[data-go]"),
    set = [],
    at = 0;
  function show(i) {
    at = (i + set.length) % set.length;
    var img = set[at],
      note = img.nextElementSibling,
      figure = img.closest("figure"),
      title = figure && figure.querySelector("h3");
    picture.src = img.currentSrc || img.src;
    picture.alt = img.alt;
    picture.classList.toggle("pixel", img.classList.contains("story-pixel"));
    text.textContent = title
      ? title.textContent
      : note && note.classList.contains("shot-note")
        ? note.textContent
        : img.alt;
  }
  [].forEach.call(photos, function (img) {
    img.classList.add("can-zoom");
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    function open() {
      var group = img.closest(groups) || document;
      set = [].filter.call(photos, function (p) {
        return group.contains(p);
      });
      [].forEach.call(arrows, function (a) {
        a.hidden = set.length < 2;
      });
      show(set.indexOf(img));
      box.showModal();
    }
    img.addEventListener("click", open);
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
  box.addEventListener("click", function (e) {
    var go = e.target.dataset.go;
    if (go) show(at + Number(go));
    else if (e.target !== picture && e.target !== text) box.close();
  });
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
})();
