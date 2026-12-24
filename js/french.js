(function () {
  var d = document,
    q = function (s) {
      return [].slice.call(d.querySelectorAll(s));
    };
  var W = q("[data-word]"),
    A = q("[data-answer]")[0],
    M = q("[data-message]")[0],
    R = q("[data-reset]")[0],
    P = [];
  if (!A) return;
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
  function draw() {
    var t = P.map(function (i) {
        return W[i].textContent.trim();
      }).join(" "),
      z = P.length === W.length,
      k = z && P.join() === "3,1,0,2",
      c = k ? "#1F6B45" : "#5B21B6";
    A.textContent = t ? t + (k ? "." : "") : "\u2026";
    A.style.borderBottomColor = c;
    M.style.color = c;
    M.textContent = k
      ? "Bravo !"
      : z
        ? "Almost. Try another order."
        : "Your turn";
    W.forEach(function (w, i) {
      var u = P.indexOf(i) > -1;
      w.style.opacity = u ? 0.35 : 1;
      w.setAttribute("aria-disabled", u);
    });
  }
  W.forEach(function (w, i) {
    on(w, function () {
      if (P.indexOf(i) < 0) {
        P.push(i);
        draw();
      }
    });
  });
  on(R, function () {
    P = [];
    draw();
  });
})();
