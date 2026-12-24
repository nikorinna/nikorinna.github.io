(function () {
  var d = document,
    q = function (s) {
      return [].slice.call(d.querySelectorAll(s));
    };
  function on(e, f) {
    e.tabIndex = 0;
    e.addEventListener("click", function (v) {
      v.preventDefault();
      f();
    });
    e.addEventListener("keydown", function (v) {
      if (v.key === " " || (v.key === "Enter" && !e.getAttribute("href"))) {
        v.preventDefault();
        f();
      }
    });
  }
  var R = q("[data-row]"),
    F = q("[data-filter]"),
    H = q("[data-habit]");
  // On phones the preview opens right below the project that was tapped.
  var stage = d.querySelector(".pf-stage"),
    layout = d.querySelector(".pf-row-7"),
    phone = matchMedia("(max-width: 767px)"),
    current = R[0];
  function place(still) {
    if (phone.matches) {
      var top = current.getBoundingClientRect().top;
      current.after(stage);
      if (!still) scrollBy(0, current.getBoundingClientRect().top - top);
    } else layout.appendChild(stage);
  }
  phone.addEventListener("change", function () {
    place(true);
  });
  function pick(r, still) {
    current = r;
    place(still);
    R.forEach(function (x) {
      var s = x === r;
      x.style.backgroundColor = s ? x.dataset.tint : "#FFFFFF";
      x.setAttribute("aria-pressed", s);
    });
    q("[data-panel]").forEach(function (p) {
      p.style.display = p.dataset.panel === r.dataset.row ? "block" : "none";
    });
  }
  R.forEach(function (r) {
    on(r, function () {
      pick(r);
    });
    r.addEventListener("mouseenter", function () {
      if (!phone.matches) pick(r);
    });
    r.addEventListener("focus", function () {
      if (!phone.matches) pick(r);
    });
  });
  function paint(e, s, c) {
    e.style.backgroundColor = s ? c : "#FFFFFF";
    e.style.color = s ? "#FFFFFF" : c;
    e.setAttribute("aria-pressed", s);
  }
  F.forEach(function (f) {
    on(f, function () {
      F.forEach(function (x) {
        paint(x, x === f, "#1E1340");
      });
      var k = f.dataset.filter,
        v = R.filter(function (r) {
          var s = k === "All" || r.dataset.cat === k;
          r.style.display = s ? "flex" : "none";
          return s;
        });
      pick(v[0], true);
    });
  });
  var S = [1, 1, 0],
    T = [
      "0 of 3, sleeping",
      "1 of 3, ready to fish",
      "2 of 3, fishing",
      "Catch of the day!",
    ];
  H.forEach(function (h, i) {
    on(h, function () {
      S[i] = S[i] ? 0 : 1;
      paint(h, !!S[i], "#5B2A86");
      var n = S[0] + S[1] + S[2];
      q("[data-pen]").forEach(function (p) {
        p.style.display = +p.dataset.pen === n ? "block" : "none";
      });
      q("[data-igloo]").forEach(function (p) {
        p.style.display =
          +p.dataset.igloo === (n === 3 ? 1 : 0) ? "block" : "none";
      });
      q("[data-count]")[0].textContent = T[n];
    });
  });
  place();
})();
