import type { Project, SiteConfig } from "./types.js";

// Shown if an image link is broken
const FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500">
       <rect width="100%" height="100%" fill="#1b1030"/>
       <text x="50%" y="50%" fill="#c9a24d" font-size="22" text-anchor="middle" font-family="serif">Image not found</text>
     </svg>`
  );

function $(id: string): HTMLElement {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing element #${id}`);
  return node;
}

function setImage(img: HTMLImageElement, src: string, alt: string): void {
  img.alt = alt;
  img.onerror = () => {
    img.onerror = null; // prevent infinite loop
    img.src = FALLBACK;
  };
  img.src = src;
}

function make<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function renderProjects(projects: Project[]): void {
  const grid = $("projects-grid");
  grid.replaceChildren();

  if (projects.length === 0) {
    grid.append(make("p", "empty", "No projects found in the room... yet."));
    return;
  }

  for (const p of projects) {
    const card = make("article", "card project");

    const img = make("img");
    img.loading = "lazy";
    setImage(img, p.image, p.title);

    const tags = make("div", "tags");
    p.tags.forEach((t) => tags.append(make("span", "tag", t)));

    const links = make("div", "links");
    if (p.repo) {
      const a = make("a", undefined, "Code");
      a.href = p.repo;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      links.append(a);
    }
    if (p.demo) {
      const a = make("a", undefined, "Live");
      a.href = p.demo;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      links.append(a);
    }

    card.append(img, make("h3", undefined, p.title), make("p", undefined, p.description), tags, links);
    grid.append(card);
  }
}

export function renderSite(cfg: SiteConfig): void {
  document.title = `${cfg.name} | Portfolio`;

  $("nav-name").textContent = cfg.name;
  $("hero-name").textContent = cfg.name;
  $("hero-title").textContent = cfg.title;
  $("hero-tagline").textContent = cfg.tagline;
  $("about-text").textContent = cfg.about;
  $("footer-text").textContent = `© ${new Date().getFullYear()} ${cfg.name}. Mischief managed.`;

  // Images
  setImage($("profile-img") as HTMLImageElement, cfg.images.profile, `Portrait of ${cfg.name}`);
  setImage($("crest-nav") as HTMLImageElement, cfg.images.crest, "Crest");
  setImage($("crest-footer") as HTMLImageElement, cfg.images.crest, "Crest");
  $("hall").style.setProperty("--hero-bg", `url("${cfg.images.heroBackground}")`);

  // Skills
  const skills = $("skills-grid");
  skills.replaceChildren();
  for (const s of cfg.skills) {
    const card = make("div", "card");
    const bar = make("div", "bar");
    const fill = make("span");
    fill.style.width = `${Math.min(100, Math.max(0, s.level))}%`;
    bar.append(fill);
    card.append(make("h3", undefined, s.name), bar);
    skills.append(card);
  }

  // Projects
  renderProjects(cfg.projects);

  // Timeline
  const timeline = $("timeline-list");
  timeline.replaceChildren();
  for (const t of cfg.timeline) {
    const li = make("li");
    li.append(make("span", "year", t.year), make("h3", undefined, t.title), make("p", undefined, t.text));
    timeline.append(li);
  }

  // Contact
  const contact = $("contact-links");
  contact.replaceChildren();
  const mail = make("a", "btn", "Email me");
  mail.href = `mailto:${cfg.email}`;
  contact.append(mail);
  for (const s of cfg.socials) {
    const a = make("a", "btn btn--small", s.label);
    a.href = s.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    contact.append(a);
  }
}