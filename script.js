// Portfolio content configuration. Add real screenshots and links as you upload projects.
const profile = {
  github: "https://github.com/Kavinduvasuka",
  email: "kavinduvasuka@gmail.com",
  linkedin: "",
  resume: ""
};

const projects = [
  {
    title: "FixFlow",
    category: ["development"],
    label: "SOFTWARE / ACADEMIC GROUP PROJECT",
    symbol: "FF.",
    tint: "#315b3d",
    image: "",
    summary: "A garage and auto care management system for customers, vehicles and service bookings.",
    role: "Project Manager & Full-Stack Developer",
    description: "An academic group project focused on organizing garage operations. The system covers customer management, vehicle registration, service bookings and appointments. My contribution included project coordination and full-stack development.",
    tech: "C# · ASP.NET Core Web API · SQL Server · JavaScript · HTML · CSS · Git",
    link: "",
    source: ""
  },
  {
    title: "CS Connect",
    category: ["development"],
    label: "WEB PLATFORM / SOCIETY MANAGEMENT",
    symbol: "CS.",
    tint: "#344e68",
    image: "",
    summary: "A digital platform concept for the ICBT Computing Society and its member activities.",
    role: "Developer & Digital Creator",
    description: "A society website and role-based portal project covering public information, membership workflows, events, attendance, creative approvals and finance-related features. Add a detailed breakdown of your implementation and responsibilities when preparing the case study.",
    tech: "HTML · CSS · JavaScript · Supabase · Git · GitHub",
    link: "",
    source: ""
  },
  {
    title: "Nadanu Live Voting",
    category: ["development", "interactive"],
    label: "WEB APPLICATION / EVENT TECHNOLOGY",
    symbol: "VOTE.",
    tint: "#694a26",
    image: "",
    summary: "A web-based event voting experience with organizer controls.",
    role: "Web development and interface design",
    description: "A responsive event voting platform created for Nadanu, with category-based voting and an organizer control experience. The public voting experience is available at the project link.",
    tech: "JavaScript · HTML · CSS · Vite · Supabase · Cloudflare Turnstile · Git",
    link: "https://voting.nadanu.csoficbt.lk/",
    source: "https://github.com/Kavinduvasuka/nadanu-voting"
  },
  {
    title: "Nadanu 3.0 Branding",
    category: ["design"],
    label: "GRAPHIC DESIGN / EVENT IDENTITY",
    symbol: "N3.",
    tint: "#783c47",
    image: "",
    summary: "Event visuals and promotional assets created for Nadanu 3.0.",
    role: "Graphic Designer & Digital Creator",
    description: "Creative work for event communications, including posters, invitations, certificates, countdown graphics and other digital promotional content. Add selected original artwork to the creative gallery when ready.",
    tech: "Graphic design · Visual communication · Digital branding",
    link: "",
    source: ""
  },
  {
    title: "Nadanu AR Experience",
    category: ["development", "interactive"],
    label: "INTERACTIVE EXPERIENCE / EVENT PROMOTION",
    symbol: "AR.",
    tint: "#43427a",
    image: "",
    summary: "A QR-linked web augmented reality experience for event promotion.",
    role: "AR Experience Developer",
    description: "A web-based augmented reality promotional experience connecting printed event materials with interactive digital content.",
    tech: "MindAR · HTML · CSS · JavaScript · QR integration",
    link: "https://kavinduvasuka.github.io/nadanu-ar/",
    source: "https://github.com/Kavinduvasuka/nadanu-ar"
  },
  {
    title: "Print Xpress",
    category: ["development"],
    label: "MOBILE APPLICATION",
    symbol: "PX.",
    tint: "#5a4931",
    image: "",
    summary: "A mobile application project.",
    role: "Project contributor",
    description: "A mobile app project. Add the application purpose, your exact responsibilities, technologies and screenshots when you upload the project materials.",
    tech: "Technology details to be added",
    link: "",
    source: ""
  },
  {
    title: "Shift Dynamics",
    category: ["development"],
    label: "MOBILE APPLICATION / DIGITAL PRODUCT",
    symbol: "SD.",
    tint: "#31535a",
    image: "",
    summary: "A digital product project with a mobile application.",
    role: "Project contributor",
    description: "A project with a mobile application. Add the product overview, your contribution, technical stack and visual evidence when the project files are ready.",
    tech: "Technology details to be added",
    link: "",
    source: ""
  }
];

const grid = document.querySelector("#projects");
const dialog = document.querySelector("#detail");
const detailContent = document.querySelector("#detailcontent");

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderProjects(filter = "all") {
  grid.replaceChildren();
  const visible = projects.filter(project => filter === "all" || project.category.includes(filter));
  if (!visible.length) {
    grid.append(element("p", "empty-projects", "More projects in this category will be added soon."));
    return;
  }
  visible.forEach(project => {
    const card = element("article", "project-card");
    const cover = element("div", "project-cover");
    cover.style.setProperty("--tint", project.tint || "#35432e");
    if (project.image) {
      const image = element("img");
      image.src = project.image;
      image.alt = project.title + " project preview";
      image.loading = "lazy";
      cover.append(image);
    } else {
      cover.append(element("span", "cover-mark", project.symbol || "KV."));
      cover.append(element("span", "cover-type", "PROJECT PREVIEW / IMAGE TO BE ADDED"));
    }
    const content = element("div", "project-content");
    content.append(element("span", "project-type", project.label));
    content.append(element("h3", "", project.title));
    content.append(element("p", "", project.summary));
    const button = element("button", "text-link", "Explore case study ↗");
    button.type = "button";
    button.addEventListener("click", () => openProject(project));
    content.append(button);
    card.append(cover, content);
    grid.append(card);
  });
}

function addExternalLink(container, label, url, primary = false) {
  if (!url) return;
  const link = element("a", "button" + (primary ? " button-primary" : ""), label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  container.append(link);
}

function openProject(project) {
  detailContent.replaceChildren();
  detailContent.append(element("span", "dialog-tag", project.label));
  detailContent.append(element("h2", "", project.title));
  detailContent.append(element("h3", "", project.role));
  detailContent.append(element("p", "", project.description));
  detailContent.append(element("h3", "", "Technology & tools"));
  detailContent.append(element("p", "dialog-tech", project.tech));
  const actions = element("div", "dialog-actions");
  addExternalLink(actions, "Visit project ↗", project.link, true);
  addExternalLink(actions, "Source code ↗", project.source);
  if (actions.childElementCount) detailContent.append(actions);
  dialog.showModal();
}

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderProjects(button.dataset.filter);
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

const menu = document.querySelector("#menu");
const navLinks = document.querySelector("#navlinks");
menu.addEventListener("click", () => {
  const expanded = navLinks.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(expanded));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}));

const contactLinks = document.querySelector("#contactlinks");
if (profile.email) {
  const email = element("a", "button button-primary", "Email me ↗");
  email.href = "mailto:" + profile.email;
  contactLinks.prepend(email);
}
if (profile.linkedin) addExternalLink(contactLinks, "LinkedIn ↗", profile.linkedin);
if (profile.github) addExternalLink(contactLinks, "GitHub ↗", profile.github);
if (profile.resume) {
  const resume = element("a", "button", "Download CV ↓");
  resume.href = profile.resume;
  resume.setAttribute("download", "");
  contactLinks.append(resume);
}

document.querySelector("#year").textContent = new Date().getFullYear();
renderProjects();

// Progressive entrance animations, loading screen and scroll feedback.
(function initPortfolioMotion(){
  const loader = document.querySelector("#page-loader");
  const counter = document.querySelector("#loader-count");
  const progress = document.querySelector("#scroll-progress");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (loader && !reducedMotion) {
    let value = 0;
    const started = performance.now();
    const duration = 1450;
    const tick = now => {
      const ratio = Math.min((now - started) / duration, 1);
      value = Math.round((1 - Math.pow(1 - ratio, 3)) * 100);
      if (counter) counter.textContent = String(value).padStart(2, "0");
      if (ratio < 1) requestAnimationFrame(tick);
      else {
        window.setTimeout(() => {
          loader.classList.add("is-done");
          document.body.classList.remove("is-loading");
          window.setTimeout(() => loader.remove(), 800);
        }, 120);
      }
    };
    requestAnimationFrame(tick);
  } else {
    loader?.remove();
    document.body.classList.remove("is-loading");
  }

  const revealTargets = document.querySelectorAll(
    ".section-label, .section h2, .about-copy, .education-card, .section-aside, .project-card, .design-placeholder, .design-categories, .skill-card, .experience-card, .contact-kicker, .contact-copy, .contact-actions"
  );
  revealTargets.forEach((node, index) => {
    node.classList.add("reveal");
    node.style.setProperty("--reveal-delay", (index % 4) * 75 + "ms");
  });

  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach(node => observer.observe(node));
  } else {
    revealTargets.forEach(node => node.classList.add("is-visible"));
  }

  let scheduled = false;
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (progress) progress.style.width = (ratio * 100) + "%";
    scheduled = false;
  };
  window.addEventListener("scroll", () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  updateProgress();

  // Stagger cards as projects are filtered or rendered dynamically.
  const projectObserver = new MutationObserver(() => {
    document.querySelectorAll(".project-card:not([data-motion-ready])").forEach((card, index) => {
      card.dataset.motionReady = "true";
      card.classList.add("reveal");
      card.style.setProperty("--reveal-delay", (index * 85) + "ms");
      requestAnimationFrame(() => card.classList.add("is-visible"));
    });
  });
  const projectGrid = document.querySelector("#projects");
  if (projectGrid) projectObserver.observe(projectGrid, { childList: true });
})();