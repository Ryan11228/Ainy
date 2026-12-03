const html = document.documentElement;

// ----- 1. House colors -----
const houseSelect = document.getElementById("house");
houseSelect.addEventListener("change", () => {
  html.dataset.house = houseSelect.value;
});

// ----- 2. Lumos / Nox (light and dark) -----
const modeButton = document.getElementById("mode");
modeButton.addEventListener("click", () => {
  if (html.dataset.mode === "nox") {
    html.dataset.mode = "lumos";
    modeButton.textContent = "Nox";
  } else {
    html.dataset.mode = "nox";
    modeButton.textContent = "Lumos";
  }
});

// ----- 3. Sorting Quiz -----
const questions = [
  {
    q: "What do you value most?",
    a: [["Courage", "gryffindor"], ["Ambition", "slytherin"], ["Wisdom", "ravenclaw"], ["Loyalty", "hufflepuff"]],
  },
  {
    q: "Pick a place to spend a free afternoon:",
    a: [["Exploring somewhere new", "gryffindor"], ["Making big plans", "slytherin"], ["A quiet library", "ravenclaw"], ["Cooking with friends", "hufflepuff"]],
  },
  {
    q: "A friend is in trouble. What do you do?",
    a: [["Rush in and help right away", "gryffindor"], ["Find a clever way to fix it", "slytherin"], ["Think carefully, then act", "ravenclaw"], ["Stay by their side no matter what", "hufflepuff"]],
  },
  {
    q: "Which would you rather be known for?",
    a: [["Being brave", "gryffindor"], ["Being powerful", "slytherin"], ["Being brilliant", "ravenclaw"], ["Being kind", "hufflepuff"]],
  },
  {
    q: "Choose a magical creature:",
    a: [["Phoenix", "gryffindor"], ["Serpent", "slytherin"], ["Eagle", "ravenclaw"], ["Badger", "hufflepuff"]],
  },
];

const results = {
  gryffindor: ["GRYFFINDOR", "Brave, bold and daring. You charge toward the adventure."],
  slytherin: ["SLYTHERIN", "Ambitious, clever and determined. You always have a plan."],
  ravenclaw: ["RAVENCLAW", "Wise, curious and creative. You love to learn."],
  hufflepuff: ["HUFFLEPUFF", "Loyal, kind and hardworking. Everyone is glad you are here."],
};

const quizBox = document.getElementById("quiz-box");
let step = 0;
let score = {};

function startQuiz() {
  step = 0;
  score = { gryffindor: 0, slytherin: 0, ravenclaw: 0, hufflepuff: 0 };
  quizBox.innerHTML =
    "<p>Answer 5 questions and the Sorting Hat will choose your house.</p>";
  const btn = document.createElement("button");
  btn.className = "btn";
  btn.textContent = "Begin";
  btn.addEventListener("click", showQuestion);
  quizBox.appendChild(btn);
}

function showQuestion() {
  const item = questions[step];
  quizBox.innerHTML =
    '<p class="progress">Question ' + (step + 1) + " of " + questions.length + "</p>" +
    '<p class="question">' + item.q + "</p>";

  item.a.forEach((choice) => {
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.textContent = choice[0];
    btn.addEventListener("click", () => {
      score[choice[1]]++;
      step++;
      if (step < questions.length) showQuestion();
      else showResult();
    });
    quizBox.appendChild(btn);
  });
}

function showResult() {
  // find the highest score (random pick if there is a tie)
  const best = Math.max(...Object.values(score));
  const winners = Object.keys(score).filter((h) => score[h] === best);
  const house = winners[Math.floor(Math.random() * winners.length)];

  // change the whole website to the house colors
  html.dataset.house = house;
  houseSelect.value = house;

  quizBox.innerHTML =
    "<p>The Sorting Hat says...</p>" +
    '<p class="result-house">' + results[house][0] + "!</p>" +
    "<p>" + results[house][1] + "</p>";

  const btn = document.createElement("button");
  btn.className = "btn small";
  btn.textContent = "Take the quiz again";
  btn.addEventListener("click", startQuiz);
  quizBox.appendChild(btn);
}

startQuiz();

// ----- 4. Broken image fallback -----
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", () => {
    img.alt = "Image not found";
    img.style.background = "#1b1030";
    img.style.minHeight = "120px";
  });
});

// ----- 5. Floating candles -----
const candles = document.getElementById("candles");
for (let i = 0; i < 12; i++) {
  const c = document.createElement("div");
  c.className = "candle";
  c.style.left = Math.random() * 100 + "%";
  c.style.animationDuration = 14 + Math.random() * 14 + "s";
  c.style.animationDelay = -Math.random() * 20 + "s";
  candles.appendChild(c);
}

// ----- 6. Sparkle mouse trail -----
const canvas = document.getElementById("sparkles");
const ctx = canvas.getContext("2d");
let sparks = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

window.addEventListener("mousemove", (e) => {
  sparks.push({ x: e.clientX, y: e.clientY, life: 1, size: Math.random() * 3 + 1 });
});

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  sparks = sparks.filter((s) => s.life > 0);
  sparks.forEach((s) => {
    s.y += 0.8;
    s.life -= 0.03;
    ctx.globalAlpha = s.life;
    ctx.fillStyle = "#ffd978";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(animate);
}
animate();