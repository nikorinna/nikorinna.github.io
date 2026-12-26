// Each correct word lights a lantern.
(function () {
  var $ = function (s) {
    return document.querySelector(s);
  };
  var words = $("[data-words]");
  if (!words) return;
  // One sentence for each step of the method, then the motto of Écris avec Lueur.
  var list = [
    [
      "Small pieces",
      "Little by little, I learn new words.",
      ["Petit \u00e0 petit,", "j\u2019apprends", "de nouveaux", "mots."],
      [2, 0, 3, 1],
    ],
    [
      "Write it twice",
      "Before typing, I always write by hand.",
      ["Avant de taper,", "j\u2019\u00e9cris", "toujours", "\u00e0 la main."],
      [2, 0, 3, 1],
    ],
    [
      "Say it out loud",
      "When I hear a sentence, I repeat it out loud.",
      [
        "Quand j\u2019entends",
        "une phrase,",
        "je la r\u00e9p\u00e8te",
        "\u00e0 voix haute.",
      ],
      [3, 1, 0, 2],
    ],
    [
      "Learn from errors",
      "Every mistake I correct becomes an exercise.",
      ["Chaque erreur", "que je corrige", "devient", "un exercice."],
      [2, 0, 3, 1],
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
    listen = $("[data-listen]");
  var scene = $("[data-scene]"),
    lanterns = $("[data-lanterns]"),
    goal = $("[data-goal]");
  var answer = $("[data-answer]"),
    message = $("[data-message]"),
    next = $("[data-next-sentence]");
  var poses = document.querySelectorAll("[data-pose]");
  var turn = 0,
    done = 0;
  function light() {
    var part = done / list[turn][2].length;
    scene.style.setProperty("--glow", 0.08 + part * 0.5);
    var pose = Math.round(part * 4);
    [].forEach.call(poses, function (p, i) {
      p.classList.toggle("on", i === pose);
    });
    scene.style.setProperty("--moth", 0.7 + part * 0.3);
    [].forEach.call(lanterns.children, function (l, i) {
      l.classList.toggle("on", i < done);
    });
  }
  function start() {
    var s = list[turn];
    done = 0;
    step.textContent = turn < 4 ? s[0] + " \u00b7 " + (turn + 1) + " of 4" : s[0];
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
          : "Bravo ! It is also the motto of Écris avec Lueur, the tool I built for writing.";
      if (steps[turn]) steps[turn].classList.add("lit");
      next.textContent = turn < 4 ? "Next sentence" : "Start again";
      listen.classList.add("show");
      next.classList.add("show");
    } else message.textContent = "Yes! What comes next?";
  }
  var voice = new Audio();
  voice.preload = "none";
  ["play", "ended", "pause"].forEach(function (e) {
    voice.addEventListener(e, function () {
      listen.classList.toggle("playing", e === "play");
    });
  });
  listen.addEventListener("click", function () {
    voice.src = "audio/sentence-" + turn + ".mp3";
    voice.play();
  });
  next.addEventListener("click", function () {
    voice.pause();
    turn = (turn + 1) % list.length;
    start();
  });
  start();
})();
