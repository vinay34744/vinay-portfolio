/* =========================================================================
   Vinay Shambuling Bichchali — AI Engineering Portfolio
   Vanilla JS · reusable functions · reduced-motion aware
   ========================================================================= */

(function () {
  "use strict";

  // ---------- Reduced motion ----------
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Utility functions ----------
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
  const rand = (min, max) => min + Math.random() * (max - min);

  function canvasSize(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    return { ctx, w: canvas.clientWidth, h: canvas.clientHeight };
  }

  // ---------- Hero particle / orbital field ----------
  function initHeroField() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    let { ctx, w, h } = canvasSize(canvas);

    // central core node
    const core = { x: w / 2, y: h / 2, r: 16, pulse: 0 };

    // particles orbiting the core
    const particles = [];
    const N = 46;
    for (let i = 0; i < N; i++) {
      const angle = rand(0, Math.PI * 2);
      const radius = rand(core.r + 30, Math.min(w, h) * 0.42);
      particles.push({
        x: core.x + Math.cos(angle) * radius,
        y: core.y + Math.sin(angle) * radius,
        vx: rand(-0.3, 0.3),
        vy: rand(-0.3, 0.3),
        r: rand(1.5, 3.5),
        orbit: radius,
        phase: rand(0, Math.PI * 2),
      });
    }

    // connection threshold
    const linkDist = 90;

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // core pulse
      core.pulse += 0.02;
      const coreGlow = 16 + Math.sin(core.pulse) * 4;

      // connection lines between nearby particles
      ctx.strokeStyle = "rgba(62,193,208,0.18)";
      ctx.lineWidth = 1;
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // particles
      ctx.fillStyle = "rgba(62,193,208,0.85)";
      for (let i = 0; i < N; i++) {
        const p = particles[i];
        // gentle orbital drift + mouse perturbation
        p.phase += 0.004;
        p.x += p.vx + Math.cos(p.phase) * 0.2;
        p.y += p.vy + Math.sin(p.phase) * 0.2;
        // keep within bounds
        p.x = clamp(p.x, 0, w);
        p.y = clamp(p.y, 0, h);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // core node
      ctx.fillStyle = "rgba(62,193,208,0.9)";
      ctx.beginPath();
      ctx.arc(core.x, core.y, coreGlow, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(110,168,254,0.5)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(core.x, core.y, coreGlow + 6, 0, Math.PI * 2);
      ctx.stroke();
    }

    function loop() {
      draw();
      requestAnimationFrame(loop);
    }

    if (prefersReduced) {
      // static single draw, no animation
      draw();
    } else {
      loop();
    }

    // mouse perturbation: gently nudge particles toward/away from cursor
    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      for (let i = 0; i < N; i++) {
        const p = particles[i];
        const dx = mx - p.x;
        const dy = my - p.y;
        const d = Math.hypot(dx, dy);
        // subtle attraction within 120px
        if (d < 120) {
          p.vx += dx / d * 0.04;
          p.vy += dy / d * 0.04;
        }
      }
    });

    window.addEventListener("resize", () => {
      ({ ctx, w, h } = canvasSize(canvas));
      core.x = w / 2;
      core.y = h / 2;
    });
  }

  // ---------- Skill data and interactive skill universe ----------
  const skillData = [
    {
      id: "programming", name: "Programming", color: "#b65335", pale: "#fff1d2",
      summary: "Languages used across computational experiments, simulations, and web projects.",
      skills: [
        { id: "python", name: "Python", level: "building", note: "NumPy, SciPy, Plotly, PyVista, Streamlit" },
        { id: "javascript", name: "JavaScript", level: "building", note: "Momentum AI and PWA" },
        { id: "html-css", name: "HTML/CSS", level: "building", note: "Semantic and accessible markup" },
      ],
    },
    {
      id: "frontend", name: "Frontend", color: "#23777c", pale: "#e5f7f5",
      summary: "Web interfaces and early mobile experiments, from accessible markup to starter projects.",
      skills: [
        { id: "html5-css3", name: "HTML5 / CSS3", level: "building", note: "Portfolio and Momentum AI" },
        { id: "vanilla-js", name: "Vanilla JavaScript", level: "building", note: "ES6, localStorage, PWA" },
        { id: "react-vite-tailwind", name: "React + Vite + Tailwind", level: "building", note: "AstraTrack UI" },
        { id: "next-js", name: "Next.js", level: "learning", note: "Starter projects" },
        { id: "expo-react-native", name: "Expo / React Native", level: "learning", note: "Early-stage mobile experiment" },
      ],
    },
    {
      id: "ai-ml", name: "AI / ML", color: "#286ca3", pale: "#eaf1f8",
      summary: "RAG, language-model orchestration, embeddings, and verification methods I am learning and testing.",
      skills: [
        { id: "rag-architecture", name: "RAG architecture", level: "exploring", note: "LangChain, LangGraph, Supabase" },
        { id: "llm-orchestration", name: "LLM orchestration", level: "learning", note: "Agent and graph orchestration" },
        { id: "embeddings-vector-search", name: "Embeddings / vector search", level: "exploring", note: "Embeddings and vector search" },
        { id: "model-verification", name: "Model verification", level: "building", note: "OpenVerifiableLLM verifier" },
        { id: "local-llms", name: "Local LLMs", level: "exploring", note: "Ollama experiments" },
      ],
    },
    {
      id: "tools", name: "Tools", color: "#43815f", pale: "#eff8d9",
      summary: "Development workflow, dashboards, storage, and local model experiments.",
      skills: [
        { id: "git-github", name: "Git / GitHub", level: "building", note: "Git CLI and GitHub" },
        { id: "python-venv", name: "Python venv", level: "building", note: "Project virtual environments" },
        { id: "streamlit", name: "Streamlit", level: "building", note: "Interactive dashboards" },
        { id: "vite", name: "Vite", level: "building", note: "Development and builds" },
        { id: "supabase", name: "Supabase", level: "exploring", note: "Vector storage" },
        { id: "ollama", name: "Ollama", level: "exploring", note: "Local model experiments" },
      ],
    },
    {
      id: "engineering", name: "Engineering / Problem Solving", mapName: "Engineering", color: "#9b6843", pale: "#f7ead7",
      summary: "Mechanical modeling, numerical methods, geometry, and problem-solving practice.",
      skills: [
        { id: "multibody-dynamics", name: "Multibody dynamics", level: "building", note: "Double-wishbone suspension" },
        { id: "numerical-solvers", name: "Numerical solvers", level: "building", note: "Python numerical solvers" },
        { id: "kinematics-geometry", name: "Kinematics / geometry", level: "building", note: "Geometry and kinematics" },
        { id: "physics-animations", name: "Physics animations", level: "building", note: "Python animation experiments" },
        { id: "competitive-programming", name: "Competitive programming", level: "practicing", note: "Competitive programming practice" },
      ],
    },
  ];

  const skillLevelLabels = {
    building: "Building with it",
    learning: "Actively learning",
    exploring: "Exploring",
    practicing: "Practicing",
  };
  const skillColors = {
    building: "#b65335",
    learning: "#23777c",
    exploring: "#6d7757",
    practicing: "#536a73",
  };

  function initSkillConstellation() {
    const map = document.getElementById("skills-map");
    const cards = document.getElementById("skill-categories");
    const detailName = document.getElementById("skill-detail-name");
    const detailCategory = document.getElementById("skill-detail-category");
    const detailDescription = document.getElementById("skill-detail-description");
    const detailLevel = document.getElementById("skill-detail-level");
    const detailPanel = document.getElementById("skill-detail");
    if (!map || !cards || !detailName || !detailCategory || !detailDescription || !detailLevel || !detailPanel) return;

    const svgNS = "http://www.w3.org/2000/svg";
    const itemsById = new Map();
    let detailTimer;
    let selectedSkillId = "";
    let selectedCategoryId = "";
    skillData.forEach((category) => category.skills.forEach((skill) => {
      itemsById.set(skill.id, { category, skill });
    }));

    function svgElement(tag, attributes = {}, parent) {
      const element = document.createElementNS(svgNS, tag);
      Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, String(value)));
      if (parent) parent.appendChild(element);
      return element;
    }

    function svgText(parent, x, y, value, attributes = {}) {
      const element = svgElement("text", { x, y, ...attributes }, parent);
      element.textContent = value;
      return element;
    }

    function showSkill(skillId) {
      const item = itemsById.get(skillId);
      if (!item) return;
      detailCategory.textContent = item.category.name.toUpperCase();
      detailName.textContent = item.skill.name;
      detailDescription.textContent = item.skill.note;
      detailLevel.textContent = skillLevelLabels[item.skill.level];
      detailLevel.dataset.level = item.skill.level;
      pulseDetail();
      markSelected(skillId, item.category.id);
    }

    function showCategory(categoryId) {
      const category = skillData.find((entry) => entry.id === categoryId);
      if (!category) return;
      detailCategory.textContent = `${category.skills.length} SKILLS · ${category.name.toUpperCase()}`;
      detailName.textContent = category.name;
      detailDescription.textContent = category.summary;
      detailLevel.textContent = "Select a skill for its current stage";
      delete detailLevel.dataset.level;
      pulseDetail();
      markSelected("", category.id);
    }

    function pulseDetail() {
      detailPanel.classList.add("is-updating");
      window.clearTimeout(detailTimer);
      detailTimer = window.setTimeout(() => detailPanel.classList.remove("is-updating"), 220);
    }

    function markSelected(skillId, categoryId) {
      selectedSkillId = skillId;
      selectedCategoryId = categoryId;
      map.querySelectorAll("[data-skill-id]").forEach((node) => {
        const selected = node.getAttribute("data-skill-id") === skillId;
        node.classList.toggle("is-selected", selected);
        node.setAttribute("aria-pressed", String(selected));
      });
      map.querySelectorAll("[data-category-card]").forEach((node) => {
        const selected = node.getAttribute("data-category-card") === categoryId;
        node.classList.toggle("is-active", selected);
        if (node.hasAttribute("aria-pressed")) node.setAttribute("aria-pressed", String(selected));
      });
      map.querySelectorAll(".skill-map-category").forEach((node) => {
        node.setAttribute("aria-pressed", String(node.getAttribute("data-category-id") === categoryId));
      });
      map.querySelectorAll("[data-link-category]").forEach((node) => {
        node.classList.toggle("is-active", node.getAttribute("data-link-category") === categoryId);
      });
      cards.querySelectorAll("[data-skill-id]").forEach((node) => {
        const selected = node.getAttribute("data-skill-id") === skillId;
        node.classList.toggle("is-selected", selected);
        node.setAttribute("aria-pressed", String(selected));
      });
      cards.querySelectorAll("[data-category-select]").forEach((node) => {
        const selected = node.getAttribute("data-category-select") === categoryId;
        node.classList.toggle("is-selected", selected);
        node.setAttribute("aria-pressed", String(selected));
      });
    }

    function makeSkillNode(parent, skill, category, x, y) {
      const node = svgElement("g", {
        class: "skill-map-node",
        role: "button",
        tabindex: 0,
        "data-skill-id": skill.id,
        "data-category-id": category.id,
        "aria-pressed": "false",
        "aria-label": `${skill.name}, ${category.name}, ${skillLevelLabels[skill.level]}. ${skill.note}`,
      }, parent);
      svgElement("circle", {
        cx: x, cy: y, r: 12,
        fill: "#fffdf6", stroke: category.color, "stroke-width": 2,
        class: "skill-map-node-bg",
      }, node);
      svgElement("circle", {
        cx: x, cy: y, r: 5, fill: skillColors[skill.level],
        class: "skill-map-node-dot",
      }, node);
      const title = svgElement("title", {}, node);
      title.textContent = `${skill.name} · ${skillLevelLabels[skill.level]} — ${skill.note}`;
      return node;
    }

    function makeCategoryHeader(parent, category, x, y, width) {
      const header = svgElement("g", {
        class: "skill-map-category",
        role: "button",
        tabindex: 0,
        "data-category-id": category.id,
        "aria-label": `${category.name}, ${category.skills.length} mapped skills. ${category.summary}`,
        "aria-pressed": "false",
      }, parent);
      svgElement("circle", { cx: x + 13, cy: y - 4, r: 7, fill: category.color }, header);
      svgText(header, x + 28, y, category.mapName || category.name, {
        class: "skill-map-category-title",
        "font-size": 14,
        "font-weight": 900,
      });
      svgText(header, x + width - 10, y, `${category.skills.length} SKILLS`, {
        class: "skill-map-count",
        "font-size": 9,
        "font-weight": 800,
        "text-anchor": "end",
      });
      return header;
    }

    function addCore(parent, x, y, compact = false) {
      const group = svgElement("g", { class: "skill-map-core" }, parent);
      const radius = compact ? 39 : 65;
      svgElement("circle", { cx: x, cy: y, r: radius + (compact ? 8 : 13), fill: "#fffdf6", opacity: ".56", class: "skill-map-halo" }, group);
      svgElement("circle", { cx: x, cy: y, r: radius, fill: "#23777c", stroke: "#704b42", "stroke-width": compact ? 3 : 4 }, group);
      svgElement("circle", { cx: x, cy: y - (compact ? 8 : 14), r: compact ? 13 : 20, fill: "#fff1d2", opacity: ".97" }, group);
      svgText(group, x, y - (compact ? 4 : 9), "AI", {
        "text-anchor": "middle",
        "font-size": compact ? 13 : 19,
        "font-weight": 950,
        fill: "#20394c",
      });
      svgText(group, x, y + (compact ? 17 : 30), compact ? "ENGINEERING" : "AI ENGINEERING", {
        "text-anchor": "middle",
        class: "skill-map-core-label",
        "font-size": compact ? 8 : 11,
        "font-weight": 900,
        "letter-spacing": "1.1",
      });
    }

    function addConnector(parent, startX, startY, endX, endY, category) {
      const middleX = (startX + endX) / 2;
      const middleY = (startY + endY) / 2;
      svgElement("path", {
        d: `M${startX} ${startY} Q${middleX} ${middleY - 18} ${endX} ${endY}`,
        class: "skill-map-connector",
        "data-link-category": category.id,
        stroke: category.color,
      }, parent);
      svgElement("circle", {
        cx: middleX, cy: middleY, r: 4, fill: category.color, opacity: ".66",
        class: "skill-map-satellite",
        "data-link-category": category.id,
      }, parent);
    }

    function renderDesktopMap() {
      const viewWidth = 1200;
      const viewHeight = 740;
      map.setAttribute("viewBox", `0 0 ${viewWidth} ${viewHeight}`);
      map.setAttribute("class", "skills-svg-map is-desktop-map");
      const generated = document.createDocumentFragment();
      const scene = svgElement("g", { "data-generated": "true" }, generated);
      const backdropGroup = svgElement("g", {}, scene);
      svgElement("rect", { x: 0, y: 0, width: viewWidth, height: viewHeight, rx: 26, fill: "#eaf7ed" }, backdropGroup);
      svgElement("circle", { cx: 1080, cy: 68, r: 37, fill: "#ffe89a", opacity: ".88" }, backdropGroup);
      svgElement("path", { d: "M0 620Q175 515 360 608T720 610T1200 595V740H0Z", fill: "#b9e2a4", opacity: ".74" }, backdropGroup);
      svgElement("path", { d: "M0 682Q255 595 475 678T895 661T1200 676V740H0Z", fill: "#82c783", opacity: ".47" }, backdropGroup);
      for (let i = 0; i < 20; i += 1) {
        const x = (i * 197 + 31) % viewWidth;
        const y = (i * 83 + 29) % 575;
        svgElement("circle", { cx: x, cy: y, r: i % 4 === 0 ? 2.5 : 1.5, fill: i % 2 ? "#fffdf6" : "#f3c35f", opacity: ".72" }, backdropGroup);
      }

      const layout = {
        programming: { x: 36, y: 42, width: 310 },
        frontend: { x: 36, y: 398, width: 310 },
        "ai-ml": { x: 854, y: 42, width: 310 },
        tools: { x: 854, y: 398, width: 310 },
        engineering: { x: 410, y: 550, width: 380 },
      };
      const connectors = svgElement("g", { class: "skill-map-connectors" }, scene);
      skillData.forEach((category) => {
        const box = layout[category.id];
        const height = 130;
        let startX = 600;
        let startY = 310;
        let endX = box.x + box.width / 2;
        let endY = box.y + height / 2;
        if (category.id === "programming" || category.id === "frontend") {
          startX = 535;
          endX = box.x + box.width;
        } else if (category.id === "ai-ml" || category.id === "tools") {
          startX = 665;
          endX = box.x;
        } else {
          startY = 380;
          endY = box.y;
        }
        addConnector(connectors, startX, startY, endX, endY, category);
      });

      skillData.forEach((category) => {
        const box = layout[category.id];
        const height = 130;
        const group = svgElement("g", {
          class: "skill-map-card",
          "data-category-card": category.id,
          style: `--category-color:${category.color};--category-pale:${category.pale};`,
          transform: `translate(${box.x} ${box.y})`,
        }, scene);
        svgElement("rect", {
          x: 0, y: 0, width: box.width, height, rx: 18,
          fill: "#fffdf6", stroke: "#704b42", "stroke-width": 2.5,
          class: "skill-map-card-bg",
        }, group);
        svgElement("rect", { x: 0, y: 0, width: 8, height, rx: 4, fill: category.color }, group);
        makeCategoryHeader(group, category, 20, 29, box.width - 26);
        const columns = box.width >= 360 ? 5 : 4;
        const rows = Math.ceil(category.skills.length / columns);
        const firstNodeY = rows > 1 ? 76 : 88;
        const columnGap = (box.width - 76) / (columns - 1);
        category.skills.forEach((skill, index) => {
          const row = Math.floor(index / columns);
          const column = index % columns;
          const rowItems = Math.min(columns, category.skills.length - row * columns);
          const rowOffset = ((columns - rowItems) * columnGap) / 2;
          makeSkillNode(group, skill, category, 38 + rowOffset + column * columnGap, firstNodeY + row * 30);
        });
      });

      addCore(scene, 600, 310);
      map.querySelectorAll("[data-generated]").forEach((node) => node.remove());
      map.appendChild(generated);
      map.querySelectorAll(".skill-map-category").forEach((node) => {
        node.setAttribute("aria-pressed", "false");
      });
    }

    function renderCompactMap(isMobile) {
      const viewWidth = isMobile ? 360 : 720;
      const viewHeight = isMobile ? 670 : 510;
      map.setAttribute("viewBox", `0 0 ${viewWidth} ${viewHeight}`);
      map.setAttribute("class", `skills-svg-map ${isMobile ? "is-mobile-map" : "is-tablet-map"}`);
      const generated = document.createDocumentFragment();
      const scene = svgElement("g", { "data-generated": "true" }, generated);
      const backdropGroup = svgElement("g", {}, scene);
      svgElement("rect", { x: 0, y: 0, width: viewWidth, height: viewHeight, rx: 22, fill: "#eaf7ed" }, backdropGroup);
      svgElement("circle", { cx: viewWidth - (isMobile ? 33 : 68), cy: 35, r: isMobile ? 19 : 26, fill: "#ffe89a", opacity: ".86" }, backdropGroup);
      svgElement("path", {
        d: `M0 ${viewHeight - 50}Q${viewWidth * 0.3} ${viewHeight - 105} ${viewWidth * 0.56} ${viewHeight - 49}T${viewWidth} ${viewHeight - 46}V${viewHeight}H0Z`,
        fill: "#a8d985",
        opacity: ".5",
      }, backdropGroup);
      const boxWidth = isMobile ? 296 : 310;
      const boxHeight = isMobile ? 78 : 92;
      const gapY = isMobile ? 20 : 17;
      const firstY = isMobile ? 145 : 150;
      const positions = skillData.map((category, index) => {
        if (isMobile) return { x: 32, y: firstY + index * (boxHeight + gapY), width: boxWidth, height: boxHeight };
        const col = index < 4 ? index % 2 : 0;
        const row = index < 4 ? Math.floor(index / 2) : 2;
        return {
          x: index === 4 ? (viewWidth - boxWidth) / 2 : 25 + col * 360,
          y: firstY + row * 123,
          width: boxWidth,
          height: boxHeight,
        };
      });
      const coreX = viewWidth / 2;
      const coreY = isMobile ? 65 : 67;
      const connectors = svgElement("g", { class: "skill-map-connectors" }, scene);
      if (isMobile) {
        const lastY = positions[positions.length - 1].y + boxHeight / 2;
        svgElement("path", {
          d: `M${coreX} ${coreY + 40}V${lastY}`,
          class: "skill-map-connector-vertical",
        }, connectors);
      } else {
        positions.forEach((position, index) => {
          const endX = position.x + position.width / 2;
          const endY = position.y;
          svgElement("path", {
            d: `M${coreX} ${coreY + 39}Q${coreX} ${endY - 30} ${endX} ${endY}`,
            class: "skill-map-connector-vertical",
            "data-link-category": skillData[index].id,
            stroke: skillData[index].color,
          }, connectors);
        });
      }
      skillData.forEach((category, index) => {
        const box = positions[index];
        const group = svgElement("g", {
          class: "skill-map-card skill-map-hub",
          role: "button",
          tabindex: 0,
          "data-category-id": category.id,
          "data-category-card": category.id,
          "aria-label": `${category.name}, ${category.skills.length} skills. ${category.summary}`,
          "aria-pressed": "false",
          style: `--category-color:${category.color};--category-pale:${category.pale};`,
        }, scene);
        svgElement("rect", {
          x: box.x, y: box.y, width: box.width, height: box.height, rx: 16,
          fill: "#fffdf6", stroke: "#704b42", "stroke-width": 2.4,
          class: "skill-map-card-bg",
        }, group);
        svgElement("rect", { x: box.x, y: box.y, width: 7, height: box.height, rx: 3.5, fill: category.color }, group);
        svgElement("circle", { cx: box.x + 30, cy: box.y + box.height / 2, r: 15, fill: category.pale, stroke: category.color, "stroke-width": 2 }, group);
        svgText(group, box.x + 30, box.y + box.height / 2 + 4, String(index + 1).padStart(2, "0"), {
          "text-anchor": "middle", fill: category.color, "font-size": 9, "font-weight": 900,
        });
        svgText(group, box.x + 56, box.y + (isMobile ? 34 : 37), category.mapName || category.name, {
          class: "skill-map-hub-title", "font-size": isMobile ? 13 : 14, "font-weight": 900,
        });
        svgText(group, box.x + 56, box.y + (isMobile ? 54 : 61), `${category.skills.length} connected skills · select to explore`, {
          class: "skill-map-count", "font-size": isMobile ? 8 : 9, "font-weight": 700,
        });
        for (let dot = 0; dot < Math.min(category.skills.length, 5); dot += 1) {
          svgElement("circle", {
            cx: box.x + box.width - 20 - dot * 12,
            cy: box.y + box.height / 2,
            r: 3.3,
            fill: category.color,
            opacity: 0.32 + dot * 0.12,
          }, group);
        }
      });
      addCore(scene, coreX, coreY, true);
      map.querySelectorAll("[data-generated]").forEach((node) => node.remove());
      map.appendChild(generated);
    }

    function renderMap() {
      const width = map.parentElement.clientWidth;
      if (width <= 640) renderCompactMap(true);
      else if (width <= 980) renderCompactMap(false);
      else renderDesktopMap();
      if (selectedSkillId || selectedCategoryId) markSelected(selectedSkillId, selectedCategoryId);
    }

    function createCategoryIcon(category) {
      const icon = document.createElementNS(svgNS, "svg");
      icon.setAttribute("viewBox", "0 0 44 44");
      icon.setAttribute("class", "category-icon");
      icon.setAttribute("aria-hidden", "true");
      const background = document.createElementNS(svgNS, "circle");
      background.setAttribute("cx", "22");
      background.setAttribute("cy", "22");
      background.setAttribute("r", "20");
      background.setAttribute("fill", category.pale);
      icon.appendChild(background);
      const labelMap = {
        programming: "</>",
        frontend: "UI",
        "ai-ml": "AI",
        tools: "⌘",
        engineering: "∑",
      };
      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", "22");
      label.setAttribute("y", "27");
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("fill", category.color);
      label.setAttribute("font-size", category.id === "programming" ? "11" : "14");
      label.setAttribute("font-family", "ui-monospace, monospace");
      label.setAttribute("font-weight", "900");
      label.textContent = labelMap[category.id];
      icon.appendChild(label);
      return icon;
    }

    function renderCategoryCards() {
      const fragment = document.createDocumentFragment();
      skillData.forEach((category, index) => {
        const article = document.createElement("article");
        article.className = `skill-category skill-category-${category.id} reveal`;
        article.style.setProperty("--category-color", category.color);
        article.style.setProperty("--category-pale", category.pale);
        const heading = document.createElement("header");
        heading.className = "skill-category-head";
        heading.appendChild(createCategoryIcon(category));
        const categorySelect = document.createElement("button");
        categorySelect.type = "button";
        categorySelect.className = "skill-category-select";
        categorySelect.setAttribute("data-category-select", category.id);
        categorySelect.setAttribute("aria-pressed", "false");
        const kicker = document.createElement("p");
        kicker.className = "skill-category-number";
        kicker.textContent = `STATION 0${index + 1}`;
        const title = document.createElement("h3");
        title.textContent = category.name;
        categorySelect.append(kicker, title);
        heading.appendChild(categorySelect);
        const count = document.createElement("span");
        count.className = "skill-category-count";
        count.textContent = `${category.skills.length} skills`;
        heading.appendChild(count);
        article.appendChild(heading);

        const summary = document.createElement("p");
        summary.className = "skill-category-summary";
        summary.textContent = category.summary;
        article.appendChild(summary);

        const list = document.createElement("ul");
        list.className = "skill-chip-list";
        category.skills.forEach((skill) => {
          const listItem = document.createElement("li");
          const button = document.createElement("button");
          button.type = "button";
          button.className = `skill-badge level-${skill.level}`;
          button.setAttribute("data-skill-id", skill.id);
          button.setAttribute("aria-pressed", "false");
          button.setAttribute("aria-label", `${skill.name}, ${skillLevelLabels[skill.level]}. ${skill.note}`);
          const dot = document.createElement("span");
          dot.className = "skill-badge-dot";
          dot.setAttribute("aria-hidden", "true");
          const name = document.createElement("span");
          name.className = "skill-badge-name";
          name.textContent = skill.name;
          const stage = document.createElement("span");
          stage.className = "skill-badge-stage";
          stage.textContent = skillLevelLabels[skill.level];
          button.append(dot, name, stage);
          listItem.appendChild(button);
          list.appendChild(listItem);
        });
        article.appendChild(list);
        fragment.appendChild(article);
      });
      cards.replaceChildren(fragment);
    }

    function activateElement(node) {
      if (node.hasAttribute("data-skill-id")) showSkill(node.getAttribute("data-skill-id"));
      else if (node.hasAttribute("data-category-id")) showCategory(node.getAttribute("data-category-id"));
    }

    map.addEventListener("pointerover", (event) => {
      const target = event.target.closest("[data-skill-id], [data-category-id]");
      if (target) activateElement(target);
    });
    map.addEventListener("focusin", (event) => {
      const target = event.target.closest("[data-skill-id], [data-category-id]");
      if (target) activateElement(target);
    });
    map.addEventListener("click", (event) => {
      const target = event.target.closest("[data-skill-id], [data-category-id]");
      if (target) activateElement(target);
    });
    map.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const target = event.target.closest("[data-skill-id], [data-category-id]");
      if (!target) return;
      event.preventDefault();
      activateElement(target);
    });
    cards.addEventListener("pointerover", (event) => {
      const target = event.target.closest("[data-skill-id], [data-category-select]");
      if (target?.hasAttribute("data-skill-id")) showSkill(target.getAttribute("data-skill-id"));
      else if (target) showCategory(target.getAttribute("data-category-select"));
    });
    cards.addEventListener("focusin", (event) => {
      const target = event.target.closest("[data-skill-id], [data-category-select]");
      if (target?.hasAttribute("data-skill-id")) showSkill(target.getAttribute("data-skill-id"));
      else if (target) showCategory(target.getAttribute("data-category-select"));
    });
    cards.addEventListener("click", (event) => {
      const target = event.target.closest("[data-skill-id], [data-category-select]");
      if (target?.hasAttribute("data-skill-id")) showSkill(target.getAttribute("data-skill-id"));
      else if (target) showCategory(target.getAttribute("data-category-select"));
    });

    renderCategoryCards();
    renderMap();
    let resizeTimer;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(renderMap, 120);
    }, { passive: true });
  }

  // ---------- Scroll reveal ----------
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal, .project-card, .timeline-item, .focus-block, .experiment-card");
    if (!els.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const isProjectCard = entry.target.classList.contains("project-card");
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          if (isProjectCard) {
            entry.target.classList.add("is-visible");
          } else {
            observer.unobserve(entry.target);
          }
        } else if (isProjectCard) {
          entry.target.classList.remove("is-visible");
        }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => observer.observe(el));
  }

  // ---------- Smooth scroll ----------
  function initSmoothScroll() {
    const links = document.querySelectorAll("a[href^='#']");
    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        const target = link.getAttribute("href");
        if (target.startsWith("#")) {
          e.preventDefault();
          const el = document.querySelector(target);
          if (el) {
            el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
          }
        }
      });
    });
  }

  // ---------- Custom cursor (subtle) ----------
  function initCustomCursor() {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    // a small trailing dot that follows the cursor with lag
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    dot.style.position = "fixed";
    dot.style.width = "6px";
    dot.style.height = "6px";
    dot.style.borderRadius = "999px";
    dot.style.background = "var(--accent)";
    dot.style.pointerEvents = "none";
    dot.style.opacity = "0.6";
    dot.style.zIndex = "300";
    document.body.appendChild(dot);

    let x = 0, y = 0;
    document.addEventListener("mousemove", (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
    });
    // hide on reduced motion (no trailing effect needed)
    if (prefersReduced) dot.style.display = "none";
  }

  // ---------- Subtle parallax ----------
  function initParallax() {
    const heroVisual = document.querySelector(".hero-visual");
    if (!heroVisual || prefersReduced) return;
    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY;
      // subtle translate on hero visual as you scroll
      heroVisual.style.transform = `translateY(${clamp(scrollY * 0.04, -20, 20)}px)`;
    });
  }

  // ---------- Journey map ----------
  function initJourneyExperience() {
    const world = document.getElementById("journey-world");
    if (!world) return;
    const map = world.querySelector(".journey-map");
    const road = world.querySelector(".journey-road");
    const stops = Array.from(world.querySelectorAll(".journey-stop"));
    const roadPaths = road ? road.querySelectorAll("path") : [];
    const progress = document.getElementById("journey-progress");
    const progressFill = document.getElementById("journey-progress-fill");
    const progressLabel = document.getElementById("journey-progress-label");
    if (!map || !road || !stops.length || !progress || !progressFill || !progressLabel) return;

    const narrowScreen = window.matchMedia("(max-width: 760px)");
    const compactScreen = window.matchMedia("(max-width: 480px)");
    let updateFrame = 0;
    let lastProgress = -1;

    function updateRoad() {
      const worldRect = world.getBoundingClientRect();
      const mapRect = map.getBoundingClientRect();
      const worldWidth = Math.max(worldRect.width, 1);
      const worldHeight = Math.max(worldRect.height, 1);
      const mobile = narrowScreen.matches;
      const pinInset = compactScreen.matches ? 16 : 20;
      const anchorX = mobile
        ? ((mapRect.left - worldRect.left + pinInset) / worldWidth) * 1000
        : ((mapRect.left - worldRect.left + mapRect.width / 2) / worldWidth) * 1000;
      const swing = mobile ? (12 / worldWidth) * 1000 : 270;
      let previousY = 0;
      let pathData = `M ${anchorX} -32`;

      road.setAttribute("viewBox", `0 0 1000 ${worldHeight}`);
      stops.forEach((stop, index) => {
        const stopRect = stop.getBoundingClientRect();
        const y = clamp(stopRect.top - worldRect.top + stopRect.height / 2, previousY + 1, worldHeight);
        const segment = y - previousY;
        const direction = index % 2 === 0 ? 1 : -1;
        const controlX = anchorX + direction * swing;
        pathData += ` C ${controlX} ${previousY + segment * 0.34}, ${controlX} ${y - segment * 0.34}, ${anchorX} ${y}`;
        previousY = y;
      });

      const routeEndY = Math.max(previousY, worldHeight - 32);
      const remainder = Math.max(routeEndY - previousY, 1);
      const finalControlX = anchorX + (stops.length % 2 === 0 ? 1 : -1) * swing;
      pathData += ` C ${finalControlX} ${previousY + remainder * 0.34}, ${finalControlX} ${routeEndY - remainder * 0.34}, ${anchorX} ${routeEndY}`;
      roadPaths.forEach((path) => path.setAttribute("d", pathData));
    }

    function updateProgressAndParallax() {
      updateFrame = 0;
      const rect = world.getBoundingClientRect();
      const worldTop = rect.top + window.scrollY;
      const start = worldTop - window.innerHeight * 0.25;
      const pageEnd = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
      const journeyEnd = worldTop + rect.height - window.innerHeight * 0.6;
      const end = Math.min(journeyEnd, pageEnd);
      const atPageEnd = pageEnd > 0 && window.scrollY >= pageEnd - 1;
      const percentage = atPageEnd
        ? 100
        : Math.round(clamp((window.scrollY - start) / Math.max(end - start, 1), 0, 1) * 100);
      if (percentage !== lastProgress) {
        progress.setAttribute("aria-valuenow", String(percentage));
        progress.setAttribute("aria-valuetext", `${percentage}% explored`);
        progressFill.style.transform = `scaleX(${percentage / 100})`;
        progressLabel.textContent = `${percentage}% explored`;
        lastProgress = percentage;
      }

      if (prefersReduced) return;
      world.querySelectorAll(".journey-stop.is-visible .journey-art img").forEach((image) => {
        const imageRect = image.getBoundingClientRect();
        const offset = clamp((window.innerHeight / 2 - imageRect.top - imageRect.height / 2) * 0.018, -8, 8);
        image.style.setProperty("--journey-parallax", `${offset.toFixed(1)}px`);
      });
    }

    function scheduleProgressUpdate() {
      if (updateFrame) return;
      updateFrame = window.requestAnimationFrame(updateProgressAndParallax);
    }

    const stopObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
        if (entry.isIntersecting) entry.target.classList.add("has-entered");
      });
    }, { threshold: 0.08, rootMargin: "70px 0px" });
    stops.forEach((stop) => stopObserver.observe(stop));

    const worldObserver = new IntersectionObserver(([entry]) => {
      world.classList.toggle("is-visible", entry.isIntersecting);
    }, { threshold: 0 });
    worldObserver.observe(world);

    updateRoad();
    scheduleProgressUpdate();
    window.addEventListener("scroll", scheduleProgressUpdate, { passive: true });
    window.addEventListener("resize", () => {
      updateRoad();
      scheduleProgressUpdate();
    }, { passive: true });
    if ("ResizeObserver" in window) {
      new ResizeObserver(updateRoad).observe(world);
    }
  }

  // ---------- Mobile nav ----------
  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const links = document.getElementById("nav-links");
    if (!toggle || !links) return;
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      links.classList.toggle("open", !expanded);
    });
    links.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        links.classList.remove("open");
      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        toggle.setAttribute("aria-expanded", "false");
        links.classList.remove("open");
        toggle.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (!toggle.contains(event.target) && !links.contains(event.target)) {
        toggle.setAttribute("aria-expanded", "false");
        links.classList.remove("open");
      }
    });
  }

  // ---------- Copy contact email ----------
  function initEmailCopy() {
    const button = document.querySelector("[data-copy-email]");
    const status = document.getElementById("copy-email-status");
    if (!button || !status) return;

    async function copyText(value) {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(value);
          return;
        } catch {
          // Fall through to the legacy clipboard path when permissions deny the modern API.
        }
      }

      const field = document.createElement("textarea");
      field.value = value;
      field.setAttribute("readonly", "");
      field.setAttribute("aria-hidden", "true");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } finally {
        field.remove();
      }
      if (!copied) throw new Error("The browser did not allow clipboard access.");
    }

    button.addEventListener("click", async () => {
      button.disabled = true;
      status.dataset.state = "loading";
      status.textContent = "Copying email address…";
      try {
        await copyText(button.dataset.copyEmail);
        status.dataset.state = "success";
        status.textContent = "Email address copied to clipboard.";
      } catch (error) {
        status.dataset.state = "error";
        status.textContent = "Could not copy the address. Select the email above to copy it manually.";
        console.error("Email copy failed.", error);
      } finally {
        button.disabled = false;
      }
    });
  }

  // ---------- Back to top ----------
  function initBackToTop() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;
    window.addEventListener("scroll", () => {
      const visible = window.scrollY > 400;
      btn.classList.toggle("visible", visible);
    });
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    });
  }

  // ---------- Section transitions ----------
  function initSectionTransitions() {
    // animate section heads fading in as you reach them
    const heads = document.querySelectorAll(".section-head");
    if (!heads.length || prefersReduced) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transition = "opacity 0.6s ease";
        }
      });
    }, { threshold: 0.2 });
    heads.forEach((h) => observer.observe(h));
  }

  // ---------- Active navigation ----------
  function initActiveNav() {
    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav-links a");
    if (!sections.length || !links.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
      });
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.1, 0.4] });
    sections.forEach((section) => observer.observe(section));
  }

  // ---------- Init all ----------
  function init() {
    initHeroField();
    initSkillConstellation();
    initScrollReveal();
    initSmoothScroll();
    initCustomCursor();
    initParallax();
    initJourneyExperience();
    initMobileNav();
    initEmailCopy();
    initBackToTop();
    initSectionTransitions();
    initActiveNav();
  }

  // run after DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();