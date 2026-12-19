# Vinay Shambuling Bichchali — AI Engineering Portfolio

An interactive, illustrated personal portfolio showcasing my journey in AI Engineering, software development, programming, and engineering simulations.

Built using **HTML5, CSS3, SVG, and Vanilla JavaScript** with no framework or build-step dependencies.

The homepage features an illustrated side-scrolling adventure, while dedicated pages showcase my background, technical skills, projects, learning journey, programming activity, and contact information.

---

## Overview

This portfolio is designed to combine creative storytelling with a practical technical showcase.

- **Interactive homepage:** A side-scrolling career adventure controlled by normal scrolling, keyboard shortcuts, and navigation controls.
- **Dedicated pages:** About, Skills, Projects, Journey, Programming, Contact, and Resume.
- **Live programming data:** Codeforces and CodeChef profile and activity information.
- **Accessible résumé:** A standalone, readable résumé with print-friendly styling and text download.
- **Responsive design:** Layouts adapt to desktop, tablet, and mobile screens.
- **Reduced-motion support:** Animations respect the visitor's motion preferences.

## Homepage Experience

The homepage transforms a traditional portfolio into an illustrated journey through four original SVG environments:

1. **Introduction:** Introduces me and establishes the portfolio's visual identity.
2. **Underwater Skills:** Represents my technical interests and growing skill set.
3. **Project City:** Showcases projects and engineering experiments through illustrated landmarks.
4. **Contact Finale:** Provides a destination for visitors to connect with me.

### Navigation and Interaction

- Normal vertical scrolling controls a clamped horizontal camera journey.
- Keyboard arrow keys navigate through the environment.
- Chapter shortcuts provide direct navigation between sections.
- Previous and Next controls adjust the same journey progress.
- Project details appear as their corresponding landmarks are encountered.
- The **Read Resume** link opens the standalone `resume.html` page.

The illustrated character, environments, and visual elements are implemented using original SVG artwork.

## Portfolio Pages

| Page | Description |
|---|---|
| Home | Illustrated side-scrolling career adventure. |
| About | Personal background, learning interests, and engineering approach. |
| Skills | Interactive skill constellation and categorized technical skills. |
| Projects | Projects, experiments, concepts, and their development status. |
| Journey | Verified milestones and future aspirations. |
| Programming | Codeforces and CodeChef profiles and activity dashboard. |
| Contact | Social profiles and contact information. |
| Resume | Standalone professional résumé with print and download support. |

## Projects and Engineering Work

The portfolio showcases the following projects and experiments.

### 1. AstraTrack

**Status:** Built

An AI-based virtual camera tracking simulation for coarse alignment of mobile Free Space Optical Communication (FSOC) terminals.

- Pure TypeScript simulation.
- Kalman filter-based tracking.
- Servo slew-rate modelling.
- Tracking status machine.
- Eight-phase stress testing.

A software simulation project; it does not represent a physical optical communication hardware implementation.

Public repository: Not currently available.

### 2. Momentum AI

**Status:** Built

An execution-focused productivity application based on the principle **"Execution Over Intention."**

- Execution engine.
- Vanilla JavaScript.
- LocalStorage-based persistence.
- Progressive Web App (PWA) functionality.

### 3. Suspension Dynamics

**Status:** Built

A mechanical engineering simulation focused on double-wishbone suspension dynamics.

**Technologies:**
- Python
- NumPy
- SciPy
- Plotly
- PyVista
- Streamlit

Includes a working interactive simulation dashboard.

### 4. OpenVerifiableLLM

**Status:** In Development

A model-verification pipeline exploring reliability and verification mechanisms for LLM-based systems.

Production and trust gates are still pending.

### 5. AI PDF Chatbot — RAG Study

**Status:** Study Project

A retrieval-augmented generation (RAG) learning project exploring PDF-based question answering.

**Technologies and references:**
- LangChain
- LangGraph
- Supabase

Based on a study/template reference and not actively maintained.

### Additional Experiments and Concepts

- **Life Simulator:** Early-stage experiment.
- **Vrudhashrama Trust:** Concept project.
- **Mini Google 1998:** Search-engine learning experiment.
- **Physics/Python Mini:** Physics and programming experiments.

These are presented separately from completed projects to distinguish concepts and experiments from established builds.

## Technical Skills

Skills are organized into five categories.

| Category | Technologies and Areas |
|---|---|
| Programming | Python, JavaScript, HTML/CSS |
| Frontend | HTML5, CSS3, Vanilla JavaScript, React, Vite, Tailwind CSS, Next.js, Expo/React Native |
| AI / ML | RAG Architecture, LLM Orchestration, Embeddings, Vector Search, Model Verification, Local LLMs |
| Tools | Git, GitHub, Python venv, Streamlit, Vite, Supabase, Ollama |
| Engineering | Multibody Dynamics, Numerical Simulation, Engineering Modelling |

Skill labels communicate current learning and practical experience through categories such as:

- Building
- Practicing
- Learning
- Exploring

These labels are intended to reflect current ability honestly rather than imply professional expertise.

## Programming Dashboard

The Programming page combines live profile and activity information from Codeforces and CodeChef.

### Codeforces

Displays:
- Profile information.
- Submission activity.
- Rating history.
- Upcoming contests.

### CodeChef

Displays:
- Profile information.
- Rating.
- Rated contest activity.
- Daily activity information.

### Data Updates

- Both programming profiles refresh every five minutes while the page is visible.
- API errors are handled independently.
- CodeChef information uses a public third-party API.
- The official CodeChef profile remains available as a fallback.

## Résumé

The standalone `resume.html` page provides a readable overview of my profile.

It includes:
- Personal profile.
- Education.
- Technical skills.
- Projects and their development statuses.
- Learning journey.
- Contact information.

### Download and Printing

Two résumé options are available:

1. **Download Text Résumé:** Downloads the plain-text résumé from `assets/vinay-shambuling-bichchali-resume.txt`.
2. **Print / Save as PDF:** Opens the browser's native print dialog using the résumé's print-optimized stylesheet.

No prebuilt PDF is included. Visitors can use the browser's native **Save as PDF** option to generate one.

## Project Structure

```text
portfolio/
│
├── index.html
├── resume.html
├── about.html
├── skills.html
├── projects.html
├── journey.html
├── contact.html
├── codeforces.html
│
├── assets/
│   ├── images/
│   │   ├── vinay-avatar.svg
│   │   └── project illustrations and other images
│   │
│   ├── icons/
│   │   ├── github
│   │   ├── email
│   │   └── arrow
│   │
│   └── vinay-shambuling-bichchali-resume.txt
│
├── css/
│   ├── adventure.css
│   ├── resume.css
│   └── style.css
│
├── js/
│   ├── adventure.js
│   ├── resume.js
│   ├── codeforces.js
│   └── script.js
│
├── README.md
│
└── assets/fonts/
    └── README.md
```

### Main Implementation Files

| File | Responsibility |
|---|---|
| `index.html` | Illustrated adventure homepage. |
| `css/adventure.css` | Adventure visuals, shared navigation, responsive layout, and reduced-motion styling. |
| `js/adventure.js` | Portfolio configuration, SVG camera, keyboard and touch controls. |
| `resume.html` | Standalone résumé. |
| `css/resume.css` | Résumé layout, responsive styling, dark theme, and print stylesheet. |
| `js/resume.js` | Résumé section tracking, reveal animations, and print actions. |
| `js/codeforces.js` | Codeforces and CodeChef profile and activity updates. |
| `css/style.css` | Styling for the existing inner pages. |
| `js/script.js` | Interactions for the existing inner pages. |

## Design and Accessibility

### Visual Design

- Original illustrated SVG environments.
- Consistent color palette and visual identity.
- Reusable character artwork.
- Responsive navigation and layouts.
- Lightweight animations and transitions.

### Accessibility

- Semantic HTML structure.
- Keyboard navigation support.
- Reduced-motion preferences.
- Readable standalone résumé.
- Responsive layouts.
- Accessible alternatives to animation-dependent content.

When reduced motion is enabled, walking, swimming, jumping, and smooth-scroll effects are disabled while the content and navigation remain available.

## Honest Representation

This portfolio is intended to represent my actual learning and engineering progress.

The following principles are maintained:

- No invented achievements or qualifications.
- No fabricated employment experience.
- No exaggerated technical proficiency.
- Completed projects are distinguished from ongoing projects and concepts.
- Project statuses are clearly identified.
- Unavailable public repositories are not presented as working links.
- Aspirations are distinguished from verified accomplishments.

The portfolio presents me as a student and aspiring AI Engineer who learns through experimentation, simulation, and practical project development.

## Running Locally

This is a static website and does not require a build process.

### Option 1: Open Directly

Open `index.html` in your browser.

### Option 2: Run a Local Python Server

Open a terminal inside the project directory:

```bash
cd portfolio
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

The website will be available locally.

## Technologies Used

- HTML5
- CSS3
- SVG
- Vanilla JavaScript
- Canvas
- Python (local development server)
- Codeforces API
- Public third-party CodeChef API

No frontend framework, package installation, or build pipeline is required.

## Future Improvements

Potential areas for further development:

- More detailed character animation.
- Additional illustrated environments.
- Enhanced project demonstrations.
- Further accessibility refinements.
- Additional interactive engineering visualizations.
- Improved programming activity visualizations.

## Connect With Me

I'm open to collaboration, technical discussions, learning opportunities, and project ideas involving AI, RAG systems, programming, simulations, and engineering.

- **GitHub:** [vinay34744](https://github.com/vinay34744)
- **Email:** vinaybichali997@gmail.com
- **X / Twitter:** Available through the portfolio Contact page.
- **Instagram:** Available through the portfolio Contact page.
- **YouTube:** Available through the portfolio Contact page.
- **LinkedIn:** Available through the portfolio Contact page.
- **Codeforces:** Available through the portfolio Programming page.
- **CodeChef:** Available through the portfolio Programming page.

---

**Built with curiosity, experimentation, and a focus on execution.**

© 2026 Vinay Shambuling Bichchali. All rights reserved.
