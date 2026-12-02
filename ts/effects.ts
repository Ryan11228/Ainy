const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Floating candles in the background */
export function initCandles(count = 14): void {
  const wrap = document.getElementById("candles");
  if (!wrap || reducedMotion) return;

  for (let i = 0; i < count; i++) {
    const c = document.createElement("div");
    c.className = "candle";
    c.style.left = `${Math.random() * 100}%`;
    c.style.animationDuration = `${14 + Math.random() * 14}s`;
    c.style.animationDelay = `${-Math.random() * 20}s`;
    wrap.append(c);
  }
}

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  life: number;
  size: number;
}

/** Sparkle trail that follows the mouse */
export function initSparkles(): void {
  const canvas = document.getElementById("sparkles") as HTMLCanvasElement | null;
  if (!canvas || reducedMotion) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const resize = (): void => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const particles: Particle[] = [];

  window.addEventListener("pointermove", (e) => {
    for (let i = 0; i < 2; i++) {
      particles.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 1.5,
        vy: Math.random() * 1.5 + 0.3,
        life: 1,
        size: Math.random() * 3 + 1,
      });
    }
  });

  const loop = (): void => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.02;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.life;
      ctx.fillStyle = "#ffd978";
      ctx.shadowColor = "#ffb52e";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  };
  loop();
}

/** Fade-in sections as you scroll */
export function initReveal(): void {
  const items = document.querySelectorAll<HTMLElement>(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => observer.observe(el));
}