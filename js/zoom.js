// Any photo or project opens larger. Arrows move through its group.
(function () {
  if (!window.HTMLDialogElement) return;
  var groups = ".stage, .vw-work, .shelf";
  var photos = document.querySelectorAll(
    ".stage img, .vw-work .shot img, .shelf-guide",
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
      title = figure && figure.querySelector("h3, strong");
    picture.src = img.currentSrc || img.src;
    picture.alt = img.alt;
    picture.classList.toggle("pixel", img.classList.contains("story-pixel"));
    text.textContent = img.dataset.note
      ? img.dataset.note
      : title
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

// Small photos change the large one: on hover, tap or keyboard.
// While you read, the photos also change slowly by themselves.
(function () {
  var themes = [].slice.call(document.querySelectorAll(".theme")),
    calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
    wait = 6000,
    playing = !calm,
    visible = false,
    held = false,
    timer;
  if (!themes.length) return;
  function active() {
    return document.querySelector(".theme.on");
  }
  function choose(theme, at, slow) {
    var stage = theme.querySelector(".stage"),
      large = stage.querySelectorAll("img"),
      small = theme.querySelectorAll(".thumbs button");
    stage.classList.toggle("slow", Boolean(slow));
    [].forEach.call(large, function (img, i) {
      img.hidden = i !== at;
      small[i].setAttribute("aria-pressed", String(i === at));
    });
    stage.querySelector(".shot-note").textContent = large[at].dataset.note;
  }
  function step() {
    var small = active().querySelectorAll(".thumbs button"),
      at = [].findIndex.call(small, function (b) {
        return b.getAttribute("aria-pressed") === "true";
      });
    if (playing && visible && !held && !document.querySelector("dialog[open]"))
      choose(active(), (at + 1) % small.length, true);
  }
  function restart() {
    clearInterval(timer);
    if (playing) timer = setInterval(step, wait);
    [].forEach.call(document.querySelectorAll(".stage-pause"), function (b) {
      b.hidden = calm;
      b.textContent = playing ? "Pause" : "Play";
      b.setAttribute(
        "aria-label",
        playing ? "Pause the photos" : "Play the photos",
      );
    });
  }
  function open(theme) {
    var top = theme.getBoundingClientRect().top;
    themes.forEach(function (t) {
      t.classList.toggle("on", t === theme);
      t.querySelector("h3 button").setAttribute(
        "aria-expanded",
        String(t === theme),
      );
    });
    // On phones the row that was tapped stays where it was.
    if (matchMedia("(max-width: 860px)").matches)
      scrollBy(0, theme.getBoundingClientRect().top - top);
    restart();
  }
  themes.forEach(function (theme) {
    var photos = theme.querySelector(".theme-photos");
    theme.querySelector(".theme-row").addEventListener("click", function () {
      open(theme);
    });
    [].forEach.call(
      theme.querySelectorAll(".thumbs button"),
      function (button, i) {
        button.addEventListener("pointerenter", function (e) {
          if (e.pointerType === "mouse") choose(theme, i);
        });
        button.addEventListener("click", function () {
          choose(theme, i);
          restart();
        });
      },
    );
    theme.querySelector(".stage-pause").addEventListener("click", function () {
      playing = !playing;
      restart();
    });
    photos.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "mouse") held = true;
    });
    photos.addEventListener("pointerleave", function () {
      held = false;
      restart();
    });
  });
  if ("IntersectionObserver" in window)
    new IntersectionObserver(function (e) {
      visible = e[0].isIntersecting;
    }).observe(document.querySelector(".themes"));
  else visible = true;
  restart();
})();
