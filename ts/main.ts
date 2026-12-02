import { siteConfig } from "../config/site.config.js";
import { renderSite, renderProjects } from "./render.js";
import { initCandles, initSparkles, initReveal } from "./effects.js";

const root = document.documentElement;
const HOUSES = ["gryffindor", "slytherin", "ravenclaw", "hufflepuff"] as const;
const SORT_TEXT: Record<(typeof HOUSES)[number], string> = {
  gryffindor: "GRYFFINDOR! Brave and bold.",
  slytherin: "SLYTHERIN! Ambitious and cunning.",
  ravenclaw: "RAVENCLAW! Wise and curious.",
  hufflepuff: "HUFFLEPUFF! Loyal and hardworking.",
};

function save(key: string, value: string): void {
  try { localStorage.setItem(key, value); } catch { /* storage may be blocked */ }
}
function load(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}

function setHouse(house: string): void {
  root.dataset.house = house;
  save("house", house);
  const select = document.getElementById("house-select") as HTMLSelectElement;
  select.value = house;
}

function setMode(mode: "lumos" | "nox"): void {
  root.dataset.mode = mode;
  save("mode", mode);
  const btn = document.getElementById("mode-toggle") as HTMLButtonElement;
  btn.textContent = mode === "nox" ? "Lumos" : "Nox"; // button shows the spell that switches it
}

function init(): void {
  renderSite(siteConfig);
  initCandles();
  initSparkles();
  initReveal();

  // Restore saved theme
  const savedHouse = load("house");
  if (savedHouse && (HOUSES as readonly string[]).includes(savedHouse)) setHouse(savedHouse);
  const savedMode = load("mode");
  setMode(savedMode === "lumos" ? "lumos" : "nox");

  // House dropdown
  (document.getElementById("house-select") as HTMLSelectElement).addEventListener("change", (e) => {
    setHouse((e.target as HTMLSelectElement).value);
  });

  // Lumos / Nox
  document.getElementById("mode-toggle")!.addEventListener("click", () => {
    setMode(root.dataset.mode === "nox" ? "lumos" : "nox");
  });

  // Sorting Hat
  document.getElementById("sort-btn")!.addEventListener("click", () => {
    const house = HOUSES[Math.floor(Math.random() * HOUSES.length)];
    setHouse(house);
    document.getElementById("sort-result")!.textContent = SORT_TEXT[house];
  });

  // Accio: search projects
  (document.getElementById("project-search") as HTMLInputElement).addEventListener("input", (e) => {
    const q = (e.target as HTMLInputElement).value.trim().toLowerCase();
    const filtered = siteConfig.projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
    renderProjects(filtered);
  });
}

init();