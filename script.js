/* =====================================================================
   ✏️  EDIT YOUR INFO HERE  (this is the only part you need to change)
   ===================================================================== */
const ME = {
  name: "YOUR NAME",
  role: "Frontend Developer",

  // 📸 PASTE YOUR PHOTO LINK BETWEEN THE QUOTES (leave "" to show a placeholder)
  photo: "",

  // Words that get typed under your name
  typed: ["a Frontend Developer", "a Spell Caster of CSS", "a Bug Squasher", "always learning magic"],

  about: [
    "Hello, I'm a young wizard of the web! I love turning ideas into websites that feel alive.",
    "This is my very first project, built to learn HTML, CSS and JavaScript. Every line of code is a new spell I've learned.",
  ],
  facts: [
    { icon: "📍", label: "Location", text: "Somewhere in the wizarding world" },
    { icon: "🎓", label: "Learning", text: "HTML, CSS, JavaScript, TypeScript" },
    { icon: "☕", label: "Fuel", text: "Tea and curiosity" },
    { icon: "🎯", label: "Goal", text: "Become a master web wizard" },
  ],

  stats: [
    { value: 6, label: "Projects built" },
    { value: 12, label: "Spells learned" },
    { value: 99, label: "Cups of tea" },
    { value: 365, label: "Days of magic" },
  ],

  skills: [
    { icon: "🧱", name: "HTML", level: 90 },
    { icon: "🎨", name: "CSS", level: 85 },
    { icon: "⚡", name: "JavaScript", level: 75 },
    { icon: "🔷", name: "TypeScript", level: 60 },
    { icon: "🌳", name: "Git & GitHub", level: 70 },
    { icon: "📱", name: "Responsive Design", level: 80 },
  ],

  // To add a project: copy one { ... }, paste it, change the text.
  // For a real picture add:  image: "https://your-link.jpg"
  projects: [
    { title: "Marauder's Map Tracker", type: "Web", emoji: "🗺️", colors: ["#7a1f2b", "#d4a94f"],
      text: "A map app that shows where everyone is. Mischief not included.", tags: ["HTML", "CSS", "JS"], code: "https://github.com/yourname", live: "" },
    { title: "Potion Master", type: "Game", emoji: "🧪", colors: ["#1f6b47", "#a6e3a1"],
      text: "A browser game where you mix ingredients to brew the perfect potion.", tags: ["JavaScript", "Canvas"], code: "https://github.com/yourname", live: "" },
    { title: "Spellbook Notes", type: "Tool", emoji: "📖", colors: ["#25489a", "#9ec5ff"],
      text: "A cozy notes app that saves everything in your browser.", tags: ["TypeScript", "localStorage"], code: "https://github.com/yourname", live: "" },
    { title: "Owl Mail Messenger", type: "Web", emoji: "🦉", colors: ["#5a3b1a", "#e0b878"],
      text: "A chat interface where every message is delivered by owl.", tags: ["HTML", "CSS", "JS"], code: "https://github.com/yourname", live: "" },
    { title: "Quidditch Scoreboard", type: "Tool", emoji: "🏆", colors: ["#9a6a00", "#ffe27a"],
      text: "A live scoreboard to track goals, catches and the golden snitch.", tags: ["JavaScript", "CSS"], code: "https://github.com/yourname", live: "" },
    { title: "Wizard Chess", type: "Game", emoji: "♟️", colors: ["#2a2a3d", "#a8a8d8"],
      text: "Play chess against the computer. The pieces are very dramatic.", tags: ["TypeScript", "Game Logic"], code: "https://github.com/yourname", live: "" },
  ],

  timeline: [
    { year: "2026 · Start", title: "Picked up my first wand", text: "Wrote my first line of HTML and made a page say hello." },
    { year: "2026 · Level up", title: "Learned the dark arts of CSS", text: "Flexbox, grid and animations finally started to make sense." },
    { year: "2026 · Magic", title: "Met JavaScript", text: "Buttons clicked, quizzes ran and pages came alive." },
    { year: "Now", title: "Built this portfolio", text: "My first big project, and I'm proud of it." },
  ],

  trophies: [
    { icon: "🏆", title: "First Website", text: "Published my very first page." },
    { icon: "🔥", title: "Coding Streak", text: "Coded many days in a row." },
    { icon: "⭐", title: "6 Projects", text: "Built six projects and counting." },
    { icon: "🧠", title: "TypeScript Learner", text: "Taming types, one error at a time." },
  ],

  email: "you@example.com",
  github: "https://github.com/yourname",
  linkedin: "https://linkedin.com/in/yourname",
};

/* =====================================================================
   🪄  MAGIC CODE BELOW (you don't need to change anything)
   ===================================================================== */
const html = document.documentElement;
const $ = (id) => document.getElementById(id);

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/* ----- Fill in name + photo ----- */
document.title = ME.name + " | Portfolio";
$("nav-name").textContent = ME.name;
$("hero-name").textContent = ME.name;
$("hero-role").textContent = ME.role;
$("footer-text").textContent = "© " + new Date().getFullYear() + " " + ME.name;

const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="375" viewBox="0 0 300 375">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1d52"/><stop offset="1" stop-color="#0d1330"/></linearGradient></defs>' +
      '<rect width="300" height="375" fill="url(#g)"/>' +
      '<circle cx="150" cy="140" r="52" fill="#d4a94f" opacity="0.85"/>' +
      '<ellipse cx="150" cy="300" rx="95" ry="85" fill="#d4a94f" opacity="0.85"/>' +
      '<text x="150" y="360" fill="#f1e5c8" font-size="16" text-anchor="middle" font-family="serif">YOUR PHOTO HERE</text>' +
      "</svg>"
  );
const photo = $("photo");
photo.alt = "Portrait of " + ME.name;
photo.addEventListener("error", () => { photo.src = PLACEHOLDER; });
photo.src = ME.photo || PLACEHOLDER;

/* ----- Typed text ----- */
let wordIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  const word = ME.typed[wordIndex];
  $("typed").textContent = word.slice(0, charIndex);
  if (!deleting) {
    charIndex++;
    if (charIndex > word.length) { deleting = true; setTimeout(typeLoop, 1500); return; }
  } else {
    charIndex--;
    if (charIndex < 0) { deleting = false; charIndex = 0; wordIndex = (wordIndex + 1) % ME.typed.length; }
  }
  setTimeout(typeLoop, deleting ? 40 : 85);
}
typeLoop();

/* ----- House colors + Lumos/Nox ----- */
const houseSelect = $("house");
houseSelect.addEventListener("change", () => { html.dataset.house = houseSelect.value; });

const modeButton = $("mode");
modeButton.addEventListener("click", () => {
  if (html.dataset.mode === "nox") { html.dataset.mode = "lumos"; modeButton.textContent = "Nox"; }
  else { html.dataset.mode = "nox"; modeButton.textContent = "Lumos"; }
});

$("burger").addEventListener("click", () => $("menu-links").classList.toggle("open"));
document.querySelectorAll("#menu-links a").forEach((a) =>
  a.addEventListener("click", () => $("menu-links").classList.remove("open"))
);

/* ----- Marquee ----- */
const words = ME.skills.map((s) => s.name).concat(["Magic", "Creativity", "Curiosity"]);
const marquee = $("marquee");
for (let round = 0; round < 4; round++) {
  words.forEach((w) => marquee.appendChild(el("span", "", "✦ " + w.toUpperCase())));
}

/* ----- Stats ----- */
ME.stats.forEach((s) => {
  const box = el("div", "stat");
  const num = el("b", "", "0");
  num.dataset.target = s.value;
  box.append(num, el("span", "", s.label));
  $("stats").appendChild(box);
});

/* ----- About ----- */
const aboutBox = $("about-box");
aboutBox.appendChild(el("h3", "", "Hello, wizard!"));
ME.about.forEach((t) => aboutBox.appendChild(el("p", "", t)));
ME.facts.forEach((f) => {
  const box = el("div", "fact");
  const text = el("div");
  text.append(el("small", "", f.label), el("span", "", f.text));
  box.append(el("span", "ico", f.icon), text);
  $("facts").appendChild(box);
});

/* ----- Skills ----- */
ME.skills.forEach((s) => {
  const card = el("div", "skill");
  const top = el("div", "skill-top");
  top.append(el("span", "", s.icon + "  " + s.name), el("span", "", s.level + "%"));
  const bar = el("div", "bar");
  const fill = el("span");
  fill.dataset.level = s.level;
  bar.appendChild(fill);
  card.append(top, bar);
  $("skills-grid").appendChild(card);
});

/* ----- Projects + filters ----- */
function showProjects(type) {
  const grid = $("projects-grid");
  grid.replaceChildren();
  ME.projects
    .filter((p) => type === "All" || p.type === type)
    .forEach((p, i) => {
      const card = el("article", "project");
      card.style.animationDelay = i * 0.07 + "s";

      const art = el("div", "art");
      art.style.background = "linear-gradient(135deg, " + p.colors[0] + ", " + p.colors[1] + ")";
      art.appendChild(el("span", "emoji", p.emoji));
      art.appendChild(el("span", "type-badge", p.type));
      if (p.image) {
        const img = el("img");
        img.alt = p.title;
        img.addEventListener("error", () => img.remove());
        img.src = p.image;
        art.appendChild(img);
      }

      const body = el("div", "project-body");
      const tags = el("div", "tags");
      p.tags.forEach((t) => tags.appendChild(el("span", "tag", t)));
      const links = el("div", "project-links");
      if (p.code) { const a = el("a", "", "Code →"); a.href = p.code; a.target = "_blank"; a.rel = "noopener"; links.appendChild(a); }
      if (p.live) { const a = el("a", "", "Live →"); a.href = p.live; a.target = "_blank"; a.rel = "noopener"; links.appendChild(a); }
      body.append(el("h3", "", p.title), el("p", "", p.text), tags, links);

      card.append(art, body);
      grid.appendChild(card);
    });
}
const types = ["All"];
ME.projects.forEach((p) => { if (!types.includes(p.type)) types.push(p.type); });
types.forEach((t) => {
  const btn = el("button", "filter" + (t === "All" ? " active" : ""), t);
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    showProjects(t);
  });
  $("filters").appendChild(btn);
});
showProjects("All");

/* ----- Timeline ----- */
ME.timeline.forEach((t) => {
  const li = el("li");
  li.append(el("span", "year", t.year), el("h3", "", t.title), el("p", "", t.text));
  $("timeline").appendChild(li);
});

/* ----- Trophies ----- */
ME.trophies.forEach((t) => {
  const box = el("div", "trophy");
  box.append(el("span", "big", t.icon), el("h3", "", t.title), el("p", "", t.text));
  $("trophy-grid").appendChild(box);
});

/* ----- Contact ----- */
const contact = $("contact-buttons");
const mail = el("a", "btn", "✉ Email me"); mail.href = "mailto:" + ME.email; contact.appendChild(mail);
const gh = el("a", "btn ghost", "GitHub"); gh.href = ME.github; gh.target = "_blank"; gh.rel = "noopener"; contact.appendChild(gh);
const li = el("a", "btn ghost", "LinkedIn"); li.href = ME.linkedin; li.target = "_blank"; li.rel = "noopener"; contact.appendChild(li);

/* =====================================================================
   🎩  SORTING QUIZ
   ===================================================================== */
const questions = [
  { q: "What do you value most?",
    a: [["Courage", "gryffindor"], ["Ambition", "slytherin"], ["Wisdom", "ravenclaw"], ["Loyalty", "hufflepuff"]] },
  { q: "Pick a place to spend a free afternoon:",
    a: [["Exploring somewhere new", "gryffindor"], ["Making big plans", "slytherin"], ["A quiet library", "ravenclaw"], ["Cooking with friends", "hufflepuff"]] },
  { q: "A friend is in trouble. What do you do?",
    a: [["Rush in and help right away", "gryffindor"], ["Find a clever way to fix it", "slytherin"], ["Think carefully, then act", "ravenclaw"], ["Stay by their side no matter what", "hufflepuff"]] },
  { q: "Which would you rather be known for?",
    a: [["Being brave", "gryffindor"], ["Being powerful", "slytherin"], ["Being brilliant", "ravenclaw"], ["Being kind", "hufflepuff"]] },
  { q: "Choose a magical creature:",
    a: [["Phoenix", "gryffindor"], ["Serpent", "slytherin"], ["Eagle", "ravenclaw"], ["Badger", "hufflepuff"]] },
];

const results = {
  gryffindor: ["🦁", "GRYFFINDOR", "Brave, bold and daring. You charge toward the adventure."],
  slytherin: ["🐍", "SLYTHERIN", "Ambitious, clever and determined. You always have a plan."],
  ravenclaw: ["🦅", "RAVENCLAW", "Wise, curious and creative. You love to learn."],
  hufflepuff: ["🦡", "HUFFLEPUFF", "Loyal, kind and hardworking. Everyone is glad you are here."],
};

const quizBox = $("quiz-box");
let step = 0;
let score = {};

function startQuiz() {
  step = 0;
  score = { gryffindor: 0, slytherin: 0, ravenclaw: 0, hufflepuff: 0 };
  quizBox.replaceChildren(
    el("p", "", "Answer " + questions.length + " questions and the Sorting Hat will choose your house."),
  );
  const btn = el("button", "btn", "Begin");
  btn.style.marginTop = "1rem";
  btn.addEventListener("click", showQuestion);
  quizBox.appendChild(btn);
}

function showQuestion() {
  const item = questions[step];
  quizBox.replaceChildren();

  const dots = el("div", "progress-dots");
  questions.forEach((_, i) => dots.appendChild(el("span", "dot" + (i <= step ? " done" : ""))));
  quizBox.append(dots, el("p", "question", item.q));

  item.a.forEach((choice) => {
    const btn = el("button", "answer", choice[0]);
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
  const best = Math.max(...Object.values(score));
  const winners = Object.keys(score).filter((h) => score[h] === best);
  const house = winners[Math.floor(Math.random() * winners.length)];

  // the whole website changes to your house colors
  html.dataset.house = house;
  houseSelect.value = house;

  quizBox.replaceChildren(
    el("p", "", "The Sorting Hat says..."),
    el("div", "result-emoji", results[house][0]),
    el("p", "result-house", results[house][1] + "!"),
    el("p", "", results[house][2]),
  );
  const btn = el("button", "btn small", "Take the quiz again");
  btn.style.marginTop = "1rem";
  btn.addEventListener("click", startQuiz);
  quizBox.appendChild(btn);
}
startQuiz();

/* =====================================================================
   ✨  EFFECTS
   ===================================================================== */
// Twinkling stars
const starBox = $("stars");
for (let i = 0; i < 110; i++) {
  const s = el("div", "star");
  const size = Math.random() * 2.2 + 0.6;
  s.style.width = s.style.height = size + "px";
  s.style.left = Math.random() * 100 + "%";
  s.style.top = Math.random() * 100 + "%";
  s.style.animationDelay = -Math.random() * 3 + "s";
  s.style.animationDuration = 2 + Math.random() * 3 + "s";
  starBox.appendChild(s);
}

// Floating candles
const candleBox = $("candles");
for (let i = 0; i < 12; i++) {
  const c = el("div", "candle");
  c.style.left = Math.random() * 100 + "%";
  c.style.animationDuration = 16 + Math.random() * 14 + "s";
  c.style.animationDelay = -Math.random() * 22 + "s";
  candleBox.appendChild(c);
}

// Sparkle mouse trail
const canvas = $("sparkles");
const ctx = canvas.getContext("2d");
let sparks = [];
function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resize();
window.addEventListener("resize", resize);
window.addEventListener("mousemove", (e) => {
  for (let i = 0; i < 2; i++) {
    sparks.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 1.6, vy: Math.random() * 1.4 + 0.3, life: 1, size: Math.random() * 3 + 1 });
  }
});
function animateSparks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  sparks = sparks.filter((s) => s.life > 0);
  sparks.forEach((s) => {
    s.x += s.vx; s.y += s.vy; s.life -= 0.03;
    ctx.globalAlpha = Math.max(s.life, 0);
    ctx.fillStyle = "#ffd978";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(animateSparks);
}
animateSparks();

// Count-up numbers + skill bars + scroll reveal
function countUp(node) {
  const target = Number(node.dataset.target);
  const start = performance.now();
  function tick(now) {
    const t = Math.min((now - start) / 1500, 1);
    node.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function onVisible(nodes, callback) {
  if (!("IntersectionObserver" in window)) { nodes.forEach(callback); return; }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { callback(entry.target); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.2 });
  nodes.forEach((n) => observer.observe(n));
}
onVisible(document.querySelectorAll(".reveal"), (n) => n.classList.add("visible"));
onVisible(document.querySelectorAll("[data-target]"), countUp);
onVisible(document.querySelectorAll("[data-level]"), (n) => { n.style.width = n.dataset.level + "%"; });

// Scroll progress bar + back-to-top button
const toTop = $("to-top");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  $("progress").style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  toTop.classList.toggle("show", window.scrollY > 600);
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));