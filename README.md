# Vinay Shambuling Bichchali — AI Engineering Portfolio

A static, no-dependency portfolio built with **HTML, CSS, SVG, and vanilla JavaScript**. The home page is an illustrated side-scrolling career adventure; the About, Skills, Projects, Journey, Programming, and Contact pages are available.

## Home page interaction

- Normal vertical scrolling maps to one clamped horizontal camera journey through four original SVG environments: introduction, underwater skills, project city, and contact finale.
- Keyboard arrows, chapter shortcuts, and large Previous / Next controls change the same journey progress.
- Project details appear as the project landmarks are encountered. **Read resume** opens the standalone, accessible [`resume.html`](resume.html) page with the profile, qualitative skills, project statuses, education, learning journey, and real contact links. Its print stylesheet supports the browser's native **Print / Save as PDF** workflow; the text résumé remains available as a direct download.
- The **Programming** page combines live Codeforces profile, submission, rating-history, and upcoming-contest data with CodeChef profile, rating, rated-contest, and daily-activity data. Both refresh every five minutes while visible and report API errors independently. CodeChef data comes from a public third-party API; its official profile remains linked as a fallback.
- **Download text résumé** provides a plain-text version. No prebuilt PDF is supplied; **Print / Save as PDF** opens the browser's native print dialog so visitors can save the print-optimized résumé as a PDF.
- The illustrated character and colors are original defaults in `js/adventure.js`; no portrait photo was supplied. Content and visual values live together in the `portfolio` configuration object.
- Reduced-motion preferences disable the walk, swim, jump, and smooth-scroll effects. The readable version and all sections remain available.

## Structure

```
portfolio/
├── index.html          # Illustrated adventure
├── resume.html         # Interactive, print-ready standalone résumé
├── about.html          # About page
├── skills.html         # Skills page
├── projects.html       # Projects and experiments page
├── journey.html        # Journey and aspirations page
├── contact.html        # Contact page
├── codeforces.html     # Combined Programming activity page (Codeforces + CodeChef)
├── assets/vinay-shambuling-bichchali-resume.txt # Downloadable text résumé
├── assets/images/vinay-avatar.svg # Reused portfolio character illustration
├── css/adventure.css   # Adventure, shared navigation, responsive layout, reduced-motion
├── css/resume.css      # Résumé layout, responsive design, dark theme, print styling
├── js/adventure.js     # Portfolio configuration, SVG camera, keyboard/touch controls
├── js/resume.js        # Résumé section tracking, reveal, and print action
├── js/codeforces.js    # Live programming profiles and activity updates
├── css/style.css       # Styles for the existing inner pages
├── js/script.js        # Interactions for the existing inner pages
├── assets/
│   ├── images/         # Project illustrations and the supplied CodeChef profile icon
│   ├── icons/          # 3 icons (github, email, arrow)
│   └── fonts/README.md # system-font approach note
└── README.md           # this file
```

## Existing portfolio content

1. **Home adventure** — illustrated nameplate, character, four connected environments, progress controls, project milestones, and a link to the standalone résumé.
2. **About** — narrative + three focus blocks (Learning / Building / Approach).
3. **Skills** — constellation canvas + five categories (Programming / Frontend / AI-ML / Tools / Engineering), each chip honestly labeled by level (building / practicing / learning / exploring).
4. **Projects** — five real builds with honest status:
   - **AstraTrack** (built) — pure-TS FSOC optical tracking sim, Kalman filter, servo slew-rate, status machine, 8-phase stress test. No public repo yet.
   - **Momentum AI** (built) — execution engine, "Execution Over Intention", vanilla JS + localStorage + PWA.
   - **Suspension Dynamics** (built) — double-wishbone sim, Python/NumPy/SciPy/Plotly/PyVista/Streamlit, working dashboard.
   - **OpenVerifiableLLM** (in development) — verification pipeline, production/trust gates pending.
   - **AI PDF Chatbot (RAG study)** (study) — LangChain/LangGraph/Supabase template reference, not actively maintained.
   - Plus experiments/concepts (Life Simulator early, Vrudhashrama Trust concept, Mini Google 1998 learning, Physics/Python mini).
5. **Journey** — verified milestones (2026 enrollment, ongoing builds, practicing) + aspirations (marked as goals, not verified achievements).
6. **Contact** — GitHub, email, X/Twitter, Instagram, YouTube, LinkedIn, Codeforces, and CodeChef links supplied by Vinay.
7. **Programming** — live Codeforces and CodeChef profile/activity dashboard.
8. **Resume** — full readable profile and downloadable text résumé.
9. **Footer** — tagline + copyright.

## Honest constraints honored

- No invented achievements, qualifications, experience, statistics, or skills.
- Completed vs. ongoing vs. ideas clearly distinguished (status labels on every project/experiment).
- No exaggeration of technical abilities — labeled as student/aspiring AI engineer.
- No unsupported achievements, qualifications, project results, or experience claims.
- Project repository links that are not public are clearly identified as unavailable.
- Presented as an ambitious student, not an experienced professional.

## Running it

Open `index.html` directly in a browser, or serve locally:

```
cd portfolio
python -m http.server 8000
# → http://localhost:8000
```

No build step or external runtime dependencies.