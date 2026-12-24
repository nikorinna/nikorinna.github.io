// Each correct word lights a lantern.
(function () {
  var $ = function (s) {
    return document.querySelector(s);
  };
  var words = $("[data-words]");
  if (!words) return;
  // One sentence for each step of the method, then FrenchType's motto.
  var list = [
    [
      "Small pieces",
      "I learn better in small steps.",
      ["J\u2019apprends", "mieux", "par petites", "\u00e9tapes."],
      [2, 0, 3, 1],
    ],
    [
      "Write it twice",
      "First, I write by hand.",
      ["D\u2019abord,", "j\u2019\u00e9cris", "\u00e0 la main."],
      [2, 0, 1],
    ],
    [
      "Say it out loud",
      "I listen, then I repeat out loud.",
      [
        "J\u2019\u00e9coute,",
        "puis",
        "je r\u00e9p\u00e8te",
        "\u00e0 voix haute.",
      ],
      [3, 1, 0, 2],
    ],
    [
      "Learn from errors",
      "My mistakes become exercises.",
      ["Mes erreurs", "deviennent", "des exercices."],
      [1, 2, 0],
    ],
    [
      "One last light",
      "A light for every word.",
      ["Une", "lumi\u00e8re", "pour", "chaque", "mot."],
      [3, 1, 4, 0, 2],
    ],
  ];
  var steps = document.querySelectorAll("[data-method]"),
    step = $("[data-step]"),
    listen = $("[data-listen]"),
    voice = window.speechSynthesis;
  var scene = $("[data-scene]"),
    lanterns = $("[data-lanterns]"),
    goal = $("[data-goal]");
  var answer = $("[data-answer]"),
    message = $("[data-message]"),
    next = $("[data-next-sentence]");
  var turn = 0,
    done = 0;
  function light() {
    var part = done / list[turn][2].length;
    scene.style.setProperty("--glow", 0.08 + part * 0.5);
    scene.classList.toggle("happy", part === 1);
    scene.style.setProperty("--moth", 0.55 + part * 0.5);
    [].forEach.call(lanterns.children, function (l, i) {
      l.classList.toggle("on", i < done);
    });
  }
  function start() {
    var s = list[turn];
    done = 0;
    step.textContent = s[0];
    goal.textContent = s[1];
    listen.classList.remove("show");
    answer.textContent = "\u2026";
    message.textContent = "Which word comes first?";
    next.classList.remove("show");
    lanterns.textContent = "";
    words.textContent = "";
    s[2].forEach(function () {
      lanterns.appendChild(document.createElement("span")).className =
        "lantern";
    });
    s[3].forEach(function (i) {
      var b = document.createElement("button");
      b.type = "button";
      b.dataset.word = i;
      b.textContent = s[2][i];
      b.addEventListener("click", function () {
        choose(b, i);
      });
      words.appendChild(b);
    });
    light();
  }
  function choose(b, i) {
    var s = list[turn][2];
    if (i !== done) {
      b.classList.remove("wrong");
      void b.offsetWidth;
      b.classList.add("wrong");
      message.textContent = "Not yet. Try another word.";
      return;
    }
    done += 1;
    b.disabled = true;
    answer.textContent = s.slice(0, done).join(" ");
    light();
    if (done === s.length) {
      message.textContent =
        turn < 4
          ? "Bravo ! That is one more step of my method lit."
          : "Bravo ! It is also the motto of FrenchType, the tool I built for writing.";
      if (steps[turn]) steps[turn].classList.add("lit");
      next.textContent = turn < 4 ? "Next sentence" : "Start again";
      if (voice) listen.classList.add("show");
      next.classList.add("show");
    } else message.textContent = "Yes! What comes next?";
  }
  listen.addEventListener("click", function () {
    var u = new SpeechSynthesisUtterance(list[turn][2].join(" "));
    u.lang = "fr-FR";
    u.rate = 0.85;
    voice.cancel();
    voice.speak(u);
  });
  next.addEventListener("click", function () {
    turn = (turn + 1) % list.length;
    start();
  });
  start();
})();
