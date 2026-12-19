(function () {
  "use strict";

  const portfolio = {
    profile: {
      name: "Vinay Shambuling Bichchali",
      firstLine: "Vinay Shambuling",
      lastLine: "Bichchali",
      role: "AI Engineering undergraduate · Newton School of Technology · Class of 2030",
      location: "Bengaluru, India · from Mundargi/Gadag, Karnataka",
      tagline: "I DON'T JUST LEARN. I BUILD.",
      intro: "I'm an AI/ML undergraduate who learns by building. My work spans RAG and LLM studies, optical tracking simulations, execution tooling, and mechanical dynamics. I am a student, not a claimed industry expert.",
      approach: "Build to learn. Simulate before commit. Verify with evidence. Iterate in versions.",
    },
    palette: {
      sky: "#77def4",
      grass: "#65bd62",
      soil: "#a95e3e",
      soilDeep: "#75452f",
      landscapeGrass: "#78c96f",
      shirt: "#278d91",
      hair: "#272a35",
      skin: "#bd7958",
      backpack: "#e77a52",
    },
    education: [
      "2026 — Enrolled in B.Tech AI Engineering at Newton School of Technology (S-VYASA Deemed University).",
      "From Mundargi/Gadag, Karnataka; studying and building in Bengaluru.",
    ],
    skills: [
      {
        category: "Programming",
        items: [
          ["Python", "building"], ["JavaScript", "building"], ["HTML/CSS", "building"],
        ],
      },
      {
        category: "Frontend",
        items: [
          ["HTML5 / CSS3", "building"], ["Vanilla JS", "building"],
          ["React + Vite + Tailwind", "building"], ["Next.js", "learning"],
          ["Expo / React Native", "learning"],
        ],
      },
      {
        category: "AI / ML",
        items: [
          ["RAG architecture", "exploring"], ["LLM orchestration", "learning"],
          ["Embeddings / vector search", "exploring"], ["Model verification", "building"],
          ["Local LLMs", "exploring"],
        ],
      },
      {
        category: "Tools",
        items: [
          ["Git / GitHub", "building"], ["Python venv", "building"],
          ["Streamlit", "building"], ["Vite", "building"],
          ["Supabase", "exploring"], ["Ollama", "exploring"],
        ],
      },
      {
        category: "Engineering / problem solving",
        items: [
          ["Multibody dynamics", "building"], ["Numerical solvers", "building"],
          ["Kinematics / geometry", "building"], ["Physics animations", "building"],
          ["Competitive programming", "practicing"],
        ],
      },
    ],
    projects: [
      {
        name: "AstraTrack",
        subtitle: "AI-driven virtual camera tracking simulation for FSOC terminals",
        summary: "A pure-TypeScript optical terminal simulation with a detect-predict-track loop, Kalman filter, servo limits, status machine, disturbance injection, and scripted stress test. I built the simulation engine and React/TypeScript UI.",
        tools: ["React 19", "Vite", "TypeScript", "Canvas 2D", "Kalman filter"],
        status: "Built — personal, hardware-independent simulation. Repository is local/private.",
      },
      {
        name: "Momentum AI",
        subtitle: "Execution Over Intention",
        summary: "A personal execution engine tracking planned, completed, and missed work through a Plan → Execute → Analyze → Adapt loop. I built its engine, state manager, migration logic, timetable, and PWA.",
        tools: ["HTML5", "CSS3", "Vanilla JS", "LocalStorage", "PWA"],
        status: "Built — actively iterated. Repository link not public.",
      },
      {
        name: "Suspension Dynamics Simulation",
        subtitle: "Double-wishbone suspension and spring-linkage simulation",
        summary: "A simplified simulator with road profiles, numerical dynamics, kinematics, 3D assembly visualization, response plots, and downloadable results. I built the simulation stack and Streamlit dashboard.",
        tools: ["Python", "NumPy", "SciPy", "Plotly", "PyVista", "Streamlit"],
        status: "Built — working dashboard. Repository link not public.",
      },
      {
        name: "OpenVerifiableLLM",
        subtitle: "Independent model-release verification",
        summary: "An AOSSIE project exploring independently checkable model releases through replay, artifact verification, and public trust gates. I am building the replay engine and artifact verifier.",
        tools: ["Artifact verification", "Two-phase replay", "RunPod"],
        status: "In development — public trust gates pending.",
      },
      {
        name: "AI PDF Chatbot",
        subtitle: "LangChain + LangGraph + Supabase vector search",
        summary: "A RAG study covering PDF ingestion, chunking, embeddings, retrieval, and grounded LLM answers. I studied and reproduced the RAG architecture.",
        tools: ["LangChain", "LangGraph", "Supabase", "Embeddings"],
        status: "Study build — not actively maintained.",
      },
    ],
    experiments: [
      ["Life Simulator", "Expo/React Native mobile experiment — starter scaffold. Early stage."],
      ["Vrudhashrama Trust", "Elder-care concept — idea stage."],
      ["Mini Google 1998", "Early-web search recreation — learning exercise."],
      ["Physics & Python", "Small physics and animation mini-experiments."],
    ],
    aspirations: "ICPC medal, open-source contributions, master's abroad, stronger AI/ML engineering capability by 2030, and financial independence. These are goals, not achievements.",
    contact: {
      email: "vinaybichali997@gmail.com",
      github: "https://github.com/vinay34744",
      socials: [
        ["X / Twitter", "https://x.com/BichaliVin47775"],
        ["Instagram", "https://www.instagram.com/vinay_bichchali/"],
        ["YouTube", "https://www.youtube.com/channel/UCt3blsUE2zEsXcUSb6umdjg"],
        ["LinkedIn", "https://www.linkedin.com/in/vinay-bichali-1550ba275"],
        ["Codeforces", "https://codeforces.com/profile/Vinay2120"],
        ["CodeChef", "https://www.codechef.com/users/vinay_elk_53"],
      ],
      invitation: "Open to collaboration, technical discussions, and project opportunities around AI, RAG, simulations, or execution tooling.",
    },
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const worldWidth = 5600;
  const stage = document.getElementById("world-stage");
  const track = document.getElementById("journey-track");
  const world = document.getElementById("world-art");
  const avatar = document.getElementById("avatar");
  const title = document.getElementById("intro-title");
  const startLabel = document.getElementById("start-here-label");
  const panel = document.getElementById("chapter-panel");
  const progressBar = document.getElementById("journey-progress");
  const chapterButtons = [...document.querySelectorAll("[data-chapter]")];
  let latestProgress = 0;
  let viewportWidth = 1600;
  let framePending = false;
  let idleTimer;
  let settleTimer;
  let turnTimer;
  let lastCameraX;
  let lastCameraAt = 0;
  let gaitSpeed = 0;
  let lastGaitDuration = 720;
  let currentCameraX = 0;
  let currentWorldX = 0;
  let currentScene = 0;
  let previousScene = -1;
  let currentLandmark = -1;
  let resumeBlobUrl = "";
  let currentPanelContent = "";

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[character]);
  }

  function applyPalette() {
    const root = document.documentElement;
    root.style.setProperty("--sky", portfolio.palette.sky);
    root.style.setProperty("--grass", portfolio.palette.grass);
    root.style.setProperty("--soil", portfolio.palette.soil);
    root.style.setProperty("--shirt-color", portfolio.palette.shirt);
    root.style.setProperty("--hair-color", portfolio.palette.hair);
    root.style.setProperty("--skin-color", portfolio.palette.skin);
    root.style.setProperty("--pack-color", portfolio.palette.backpack);
    document.getElementById("intro-sky-top").setAttribute("stop-color", portfolio.palette.sky);
    document.getElementById("grass-hills").setAttribute("fill", portfolio.palette.landscapeGrass);
    document.getElementById("soil-top").setAttribute("stop-color", portfolio.palette.soil);
    document.getElementById("soil-bottom").setAttribute("stop-color", portfolio.palette.soilDeep);
  }

  function renderPanel(scene, progress, worldX) {
    if (scene === 0) {
      if (progress < 0.1) return "";
      return `<p class="panel-kicker">01 · Introduction</p>
        <h2>A curious builder</h2>
        <p>${escapeHtml(portfolio.profile.role)}</p>
        <p>${escapeHtml(portfolio.profile.location)}</p>`;
    }
    if (scene === 1) {
      const categories = portfolio.skills.map((group) =>
        `<p class="panel-skill-category"><strong>${escapeHtml(group.category)}</strong></p>
        <ul>${group.items.map(([name, level]) => `<li>${escapeHtml(name)} · ${escapeHtml(level)}</li>`).join("")}</ul>`
      ).join("");
      return `<p class="panel-kicker">02 · Skills reef</p>
        <h2>Skills, honestly labeled</h2>
        <p>Qualitative levels reflect current practice; no numeric proficiency claims.</p>
        ${categories}`;
    }
    if (scene === 2) {
      const start = 2800;
      const projectIndex = Math.max(0, Math.min(portfolio.projects.length - 1, Math.floor((worldX - start) / 270)));
      const project = portfolio.projects[projectIndex];
      const statusClass = project.status.startsWith("Built")
        ? "built"
        : project.status.startsWith("In development")
          ? "developing"
          : "study";
      return `<p class="panel-kicker">03 · Project landmark ${projectIndex + 1} of ${portfolio.projects.length}</p>
        <h2>${escapeHtml(project.name)}</h2>
        <p class="panel-subtitle">${escapeHtml(project.subtitle)}</p>
        <p class="panel-summary">${escapeHtml(project.summary)}</p>
        <p class="panel-tools-label">Built with</p>
        <ul class="panel-tools">${project.tools.map((tool) => `<li>${escapeHtml(tool)}</li>`).join("")}</ul>
        <p class="panel-status panel-status-${statusClass}"><span class="status-mark" aria-hidden="true"></span>${escapeHtml(project.status)}</p>
        <p class="panel-link"><a href="projects.html">See all project details <span aria-hidden="true">↗</span></a></p>`;
    }
    return `<p class="panel-kicker">04 · Finale</p>
      <h2>Keep in touch</h2>
      <p>${escapeHtml(portfolio.profile.name)} · AI Engineering undergraduate</p>
      <p><a href="mailto:${escapeHtml(portfolio.contact.email)}">${escapeHtml(portfolio.contact.email)}</a></p>
      <p><a href="${escapeHtml(portfolio.contact.github)}" target="_blank" rel="noopener noreferrer">GitHub · vinay34744</a></p>
      <p><a href="codeforces.html">Live programming activity &amp; contests</a></p>
      <ul class="panel-socials">${portfolio.contact.socials.map(([label, url]) =>
        `<li><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a></li>`
      ).join("")}</ul>
      <p><a class="download-link" href="${escapeHtml(resumeBlobUrl)}" download="vinay-shambuling-bichchali-resume.txt">Download text résumé</a></p>
      <p>${escapeHtml(portfolio.contact.invitation)}</p>`;
  }

  function trackRange() {
    return Math.max(1, track.offsetHeight - window.innerHeight);
  }

  function groundHeightAt(worldX) {
    if (worldX < 1400) return 693;
    if (worldX < 2800) return 760;
    if (worldX < 4200) return 710;
    const path = [[4200, 750], [4470, 750], [4650, 710], [4810, 655], [4980, 595], [5140, 530], [5310, 490], [5600, 460]];
    const index = path.findIndex(([x]) => x >= worldX);
    if (index <= 0) return path[0][1];
    if (index === -1) return path[path.length - 1][1];
    const [leftX, leftY] = path[index - 1];
    const [rightX, rightY] = path[index];
    const progress = (worldX - leftX) / (rightX - leftX);
    return leftY + (rightY - leftY) * progress;
  }

  function measure() {
    viewportWidth = (stage.clientWidth / stage.clientHeight) * 900;
    viewportWidth = Math.max(320, Math.min(viewportWidth, 1900));
    world.setAttribute("viewBox", `0 0 ${viewportWidth} 900`);
    startLabel.setAttribute("x", stage.clientWidth <= 620 ? "10" : "140");
    lastCameraX = undefined;
    lastCameraAt = performance.now();
    gaitSpeed = 0;
    lastGaitDuration = 720;
    updateJourney();
  }

  function faceDirection(direction) {
    if (avatar.dataset.direction === direction) return;
    avatar.dataset.direction = direction;
    if (reducedMotion) return;
    window.clearTimeout(turnTimer);
    avatar.classList.remove("is-turning");
    void avatar.getBoundingClientRect();
    avatar.classList.add("is-turning");
    turnTimer = window.setTimeout(() => avatar.classList.remove("is-turning"), 240);
  }

  function updateGait(cameraX) {
    const now = performance.now();
    if (lastCameraX !== undefined && lastCameraAt > 0) {
      const elapsed = Math.max(16, now - lastCameraAt);
      const delta = cameraX - lastCameraX;
      if (Math.abs(delta) > 0.1) {
        const instantSpeed = Math.abs(delta) / elapsed;
        gaitSpeed += (instantSpeed - gaitSpeed) * 0.32;
        const duration = Math.round(Math.max(320, Math.min(850, 880 - gaitSpeed * 125)) / 25) * 25;
        if (Math.abs(duration - lastGaitDuration) >= 25) {
          avatar.style.setProperty("--gait-duration", `${duration}ms`);
          lastGaitDuration = duration;
        }
        avatar.classList.toggle("is-running", gaitSpeed > 1.75);
        faceDirection(delta < 0 ? "left" : "right");
      } else {
        gaitSpeed *= 0.72;
      }
    }
    lastCameraX = cameraX;
    lastCameraAt = now;
  }

  function updateJourney() {
    framePending = false;
    const rect = track.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, -rect.top / trackRange()));
    latestProgress = progress;
    const cameraX = progress * Math.max(0, worldWidth - viewportWidth);
    const worldX = cameraX + viewportWidth * 0.45;
    const scene = Math.min(3, Math.floor(worldX / 1400));
    const activeLandmark = scene === 2
      ? Math.max(0, Math.min(portfolio.projects.length - 1, Math.floor((worldX - 2800) / 270)))
      : -1;

    world.setAttribute("viewBox", `${cameraX.toFixed(1)} 0 ${viewportWidth.toFixed(1)} 900`);
    world.querySelectorAll("[data-parallax]").forEach((layer) => {
      const depth = Number(layer.dataset.parallax);
      layer.setAttribute("transform", `translate(${(cameraX * depth).toFixed(1)} 0)`);
    });
    if (activeLandmark !== currentLandmark) {
      world.querySelectorAll("[data-landmark]").forEach((landmark) => {
        landmark.classList.toggle("is-current", Number(landmark.dataset.landmark) === activeLandmark);
      });
      currentLandmark = activeLandmark;
    }
    panel.dataset.scene = String(scene);
    const panelContent = renderPanel(scene, progress, worldX);
    if (panelContent !== currentPanelContent) {
      panel.innerHTML = panelContent;
      panel.classList.remove("is-revealing");
      void panel.offsetWidth;
      panel.classList.add("is-revealing");
      currentPanelContent = panelContent;
    }
    progressBar.value = Math.round(progress * 100);
    progressBar.setAttribute("aria-valuetext", `${Math.round(progress * 100)} percent`);
    chapterButtons.forEach((button) => {
      if (Number(button.dataset.chapter) === scene) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });

    title.classList.toggle("is-hidden", progress > 0.07);
    avatar.classList.toggle("is-swimming", scene === 1);
    avatar.classList.toggle("is-climbing", scene === 3);
    avatar.style.bottom = scene === 1 ? "" : `${(900 - groundHeightAt(worldX)) / 9 - 1}%`;
    currentCameraX = cameraX;
    currentWorldX = worldX;
    currentScene = scene;
    updateGait(cameraX);

    if (scene !== previousScene && previousScene !== -1) {
      avatar.classList.remove("is-jumping");
      if (!reducedMotion) {
        void avatar.getBoundingClientRect();
        avatar.classList.add("is-jumping");
        window.setTimeout(() => avatar.classList.remove("is-jumping"), 520);
      }
    }
    previousScene = scene;
  }

  function requestJourneyUpdate() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(updateJourney);
  }

  function setJourneyProgress(progress) {
    const target = Math.max(0, Math.min(1, progress));
    const top = window.scrollY + track.getBoundingClientRect().top;
    window.scrollTo({
      top: top + target * trackRange(),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  function markMoving() {
    if (reducedMotion) return;
    window.clearTimeout(idleTimer);
    window.clearTimeout(settleTimer);
    avatar.classList.remove("is-idle", "is-interacting", "is-stopping");
    avatar.classList.add("is-walking");
    idleTimer = window.setTimeout(() => {
      avatar.classList.remove("is-walking", "is-running");
      avatar.classList.add("is-stopping");
      if (currentScene === 2 && currentLandmark >= 0) {
        const landmarkX = 2990 + currentLandmark * 270;
        const characterX = currentCameraX + viewportWidth * 0.47;
        faceDirection(landmarkX < characterX ? "left" : "right");
      }
      settleTimer = window.setTimeout(() => {
        avatar.classList.remove("is-stopping");
        avatar.classList.add("is-idle");
        if (currentScene === 2 && currentLandmark >= 0) avatar.classList.add("is-interacting");
      }, 240);
    }, 180);
  }

  function makeTextResume() {
    const skillsText = portfolio.skills.map((group) =>
      `${group.category}\n${group.items.map(([name, level]) => `- ${name}: ${level}`).join("\n")}`
    ).join("\n\n");
    const projectsText = portfolio.projects.map((project) =>
      `${project.name} — ${project.subtitle}\n${project.summary}\nTools: ${project.tools.join(", ")}\nStatus: ${project.status}`
    ).join("\n\n");
    const educationText = portfolio.education.map((fact) => `- ${fact}`).join("\n");
    const socialText = portfolio.contact.socials.map(([label, url]) => `${label}: ${url}`).join("\n");
    const experimentsText = portfolio.experiments.map(([name, description]) => `${name}: ${description}`).join("\n");
    const text = `${portfolio.profile.name}\n${portfolio.profile.role}\n${portfolio.profile.location}\n\n${portfolio.profile.intro}\n\nABOUT\n${portfolio.profile.approach}\n\nSKILLS\n${skillsText}\n\nPROJECTS\n${projectsText}\n\nEXPERIMENTS & CONCEPTS\n${experimentsText}\n\nEDUCATION & JOURNEY\n${educationText}\nOngoing practice: competitive programming, frontend projects, Python dynamics, and local LLM experiments.\n\nAspirations, not achievements: ${portfolio.aspirations}\n\nCONTACT\nEmail: ${portfolio.contact.email}\nGitHub: ${portfolio.contact.github}\n${socialText}\n`;
    resumeBlobUrl = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const download = document.getElementById("resume-download");
    download.href = resumeBlobUrl;
    download.download = "vinay-shambuling-bichchali-resume.txt";
    download.hidden = false;
  }

  function init() {
    applyPalette();
    document.getElementById("hero-name-line").textContent = portfolio.profile.firstLine;
    document.getElementById("hero-name-last").textContent = portfolio.profile.lastLine;
    document.querySelector(".hero-ribbon").textContent = "AI ENGINEERING · CLASS OF 2030";
    document.getElementById("footer-tagline").textContent = portfolio.profile.tagline;
    makeTextResume();
    measure();
    window.addEventListener("scroll", () => {
      markMoving();
      requestJourneyUpdate();
    }, { passive: true });
    window.addEventListener("resize", measure, { passive: true });

    document.getElementById("previous-button").addEventListener("click", () => setJourneyProgress(latestProgress - 0.12));
    document.getElementById("next-button").addEventListener("click", () => setJourneyProgress(latestProgress + 0.12));
    chapterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const chapter = Number(button.dataset.chapter);
        const worldTarget = chapter === 0 ? 0 : chapter * 1400 + 500;
        const target = (worldTarget - viewportWidth * 0.45) / Math.max(1, worldWidth - viewportWidth);
        setJourneyProgress(target);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const target = event.target;
        if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        setJourneyProgress(latestProgress + direction * 0.035);
      }
    });

    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    const stageObserver = new IntersectionObserver(([entry]) => {
      stage.classList.toggle("is-offscreen", !entry.isIntersecting);
    });
    stageObserver.observe(stage);
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("open", !expanded);
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("open");
      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("open");
        navToggle.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (!navToggle.contains(event.target) && !navLinks.contains(event.target)) {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("open");
      }
    });

  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
