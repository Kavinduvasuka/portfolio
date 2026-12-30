(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  // Theme switch
  const btn = document.createElement("button");
  btn.className = "theme-btn";
  btn.type = "button";
  const setTheme = light => {
    root.toggleAttribute("data-light", light);
    btn.textContent = light ? "Dark mode" : "Light mode";
    try { localStorage.setItem("light", light ? "1" : ""); } catch {}
  };
  let saved = false;
  try { saved = !!localStorage.getItem("light"); } catch {}
  setTheme(saved);
  btn.onclick = () => setTheme(!root.hasAttribute("data-light"));
  document.querySelector("#menu").before(btn);

  // Typing roles under the name
  const roles = ["Software developer", "UI/UX designer", "Digital creator"];
  const typed = document.createElement("p");
  typed.className = "typed";
  typed.textContent = roles[0];
  document.querySelector(".hero h1").after(typed);
  if (!still) {
    let r = 0, n = roles[0].length, step = -1;
    const type = () => {
      n += step;
      typed.textContent = roles[r].slice(0, n);
      let wait = step > 0 ? 80 : 40;
      if (n === 0) { step = 1; r = (r + 1) % roles.length; }
      if (step > 0 && n === roles[r].length) { step = -1; wait = 1700; }
      setTimeout(type, wait);
    };
    setTimeout(type, 2500);
  }

  // Scrolling tech strip
  const tech = ["C#", "Java", "JavaScript", "React", "ASP.NET Core", "SQL Server", "Supabase", "Git", "Photoshop", "MindAR","Figma"];
  const strip = document.createElement("div");
  strip.className = "marquee";
  strip.setAttribute("aria-hidden", "true");
  const row = tech.map(t => `<span>${t}</span>`).join("");
  strip.innerHTML = `<div>${row + row}</div>`;
  document.querySelector("#home").after(strip);

  // Highlight the section being read
  const spy = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) document.querySelectorAll(".navlinks a").forEach(a =>
      a.classList.toggle("current", a.hash === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

  if (still) return;

  // 3D tilt and spotlight on cards (mouse only)
  const cards = ".project-card,.skill-card,.education-card,.experience-card,.design-placeholder";
  let last;
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const c = e.target.closest?.(cards);
    if (last && last !== c) last.classList.remove("hot");
    last = c;
    if (!c) return;
    const b = c.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    c.classList.add("tilt", "hot");
    c.style.setProperty("--mx", x + "px");
    c.style.setProperty("--my", y + "px");
    c.style.setProperty("--rx", (0.5 - y / b.height) * 6 + "deg");
    c.style.setProperty("--ry", (x / b.width - 0.5) * 6 + "deg");
  });

  // Network background that reacts to the mouse
  const cv = document.createElement("canvas");
  cv.id = "tech-bg";
  cv.setAttribute("aria-hidden", "true");
  document.body.prepend(cv);
  const g = cv.getContext("2d");
  let w, h, dots, mouse = { x: -999, y: -999 };
  const size = () => {
    w = cv.width = innerWidth; h = cv.height = innerHeight;
    dots = Array.from({ length: Math.min(90, w * h / 16000 | 0) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      dx: (Math.random() - .5) * .4, dy: (Math.random() - .5) * .4
    }));
  };
  const line = (a, b, max) => {
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > max) return;
    g.strokeStyle = `rgba(120,130,255,${(1 - d / max) * .35})`;
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
  };
  const draw = () => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = "#38bdf8aa";
    dots.forEach((p, i) => {
      p.x = (p.x + p.dx + w) % w; p.y = (p.y + p.dy + h) % h;
      g.fillRect(p.x, p.y, 2, 2);
      for (let j = i + 1; j < dots.length; j++) line(p, dots[j], 120);
      line(p, mouse, 180);
    });
    requestAnimationFrame(draw);
  };
  addEventListener("resize", size);
  addEventListener("pointermove", e => mouse = { x: e.clientX, y: e.clientY });
  size(); draw();
})();
