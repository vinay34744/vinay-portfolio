# Fonts — system-font approach

This portfolio uses **system fonts** (no external font download). The design system relies on size, weight, and spacing for typographic hierarchy rather than a custom display font.

**Stack used:**
- `--sans`: `-apple-system, "SF Pro Display", "Segoe UI", system-ui, sans-serif` — body, headings, nav.
- `--mono`: `"SF Mono", "Menlo", "Consolas", monospace` — kickers, tech labels, status notes, footer tagline.

**Why:** No build tooling or external font files are available offline, so the hierarchy is achieved via system-font stacks + weight/spacing/letter-spacing. A distinctive display font could be added later (e.g. a serif for the hero name, or a condensed sans for the headline), but for now the system stack is the honest, dependency-free choice.

**Hierarchy rules:**
- Hero name: largest, heaviest weight (700), tight letter-spacing (-0.02em).
- Hero headline: second-largest, 700 weight, cyan accent on key words.
- Section titles: clamp-sized, 700 weight, muted kicker above.
- Body/narrative: 16px, 1.6 line-height, muted color (#a8b0bc).
- Tech labels/status: mono, uppercase, letter-spacing, dim color (#6b7280).

No external fonts downloaded. System-font approach is documented here.