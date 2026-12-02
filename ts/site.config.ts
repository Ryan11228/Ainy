import type { SiteConfig } from "../ts/types.js";

export const siteConfig: SiteConfig = {
  name: "Your Name",
  title: "Frontend Developer",
  tagline: "Turning ideas into magic, one line of code at a time.",
  about:
    "Write your story here. Who you are, what you are learning, and what you love building.",

  // PASTE YOUR IMAGE LINKS HERE (direct links ending in .jpg / .png / .webp)
  images: {
    profile: "https://example.com/your-photo.jpg",
    heroBackground: "https://example.com/castle-background.jpg",
    crest: "https://example.com/crest.png",
  },

  skills: [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 75 },
    { name: "TypeScript", level: 65 },
  ],

  projects: [
    {
      title: "My First Project",
      description: "A short description of what this project does.",
      image: "https://example.com/project1.jpg",
      tags: ["HTML", "CSS"],
      repo: "https://github.com/yourname/project1",
      demo: "https://yourname.github.io/project1",
    },
    {
      title: "Second Project",
      description: "Another spell from my spellbook.",
      image: "https://example.com/project2.jpg",
      tags: ["TypeScript", "JavaScript"],
      repo: "https://github.com/yourname/project2",
    },
  ],

  timeline: [
    { year: "2026", title: "Started coding", text: "Began my journey with HTML, CSS and JavaScript." },
    { year: "2026", title: "Built this portfolio", text: "My first big project." },
  ],

  socials: [
    { label: "GitHub", url: "https://github.com/yourname" },
    { label: "LinkedIn", url: "https://linkedin.com/in/yourname" },
  ],
  email: "you@example.com",
};