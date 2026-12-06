# T3 — Software design

Date: 2026-12-03

## Architecture

Tanzilya's Block World is a single-page static portfolio. The browser loads HTML, CSS and JavaScript from the HTTPS host. Translation data is separated from interaction logic. No server-side application, account or database is required.

Planned deployable files:
- src/index.html: semantic page structure and eight sections.
- src/styles.css: responsive original block-inspired design.
- src/translations.js: KK, RU and EN text dictionary.
- src/app.js: language switching, navigation, project chests and exploration progress.
- src/assets/: original local illustrations, if needed.

Browser localStorage holds only the selected language and visited section IDs. If storage fails, the site remains usable in memory.

## Navigation and interaction

Navigation anchors lead to intro, education, subjects, activities, projects, plans, contact and privacy. Language buttons remain available on all viewport sizes. In iteration 2, project chests open and close with native accessible controls. Exploration progress counts distinct visited sections out of eight, without locking content. The mobile layout stacks sections vertically.

## Design decisions

| ID | Decision | Alternative | Benefits | Trade-offs |
|---|---|---|---|---|
| ADR-01 | Static HTML/CSS/JS | React and backend | Easy hosting, fewer dependencies and lower token usage | Manual DOM updates and translation handling |
| ADR-02 | Single-page anchor navigation | Separate pages | Consistent language controls and simple navigation | Longer page; clear headings needed |
| ADR-03 | localStorage for preferences | Accounts and database | No personal data collection or server setup | Progress is device-specific and can be cleared |
| ADR-04 | Original CSS/SVG block illustrations | Commercial game textures or 3D engine | Lightweight, distinct design and simpler licensing | Less detailed than a full 3D world |

## Traceability

FR-01 and FR-10: language controller and localStorage.
FR-02–FR-05, FR-07–FR-08: HTML section structure and navigation.
FR-06: project disclosure controls.
FR-09: exploration controller.
NFR-01–NFR-07: responsive layout, accessibility, HTTPS, privacy, modular code and translation consistency.

## Diagram sources

- diagrams/sitemap.mmd
- diagrams/sequence.mmd
- diagrams/components.mmd
- diagrams/wireframe-desktop.mmd
- diagrams/wireframe-mobile.mmd

These are planned designs, not evidence of completed implementation. Update the architecture if implementation changes.

## Final implementation

The implemented portfolio extends the original static architecture
without introducing a framework or backend.

### Implemented components

| File | Responsibility |
|---|---|
| src/index.html | Semantic structure, mandatory sections and interface elements |
| src/styles.css | Responsive design, forest environment, themes and animations |
| src/translations.js | Kazakh, Russian and English content |
| src/app.js | Core interface behavior and language management |
| src/adventure.js | Additional adventure-related interactive components |
| src/assets/ | Local photographs, project screenshots, fonts and illustrations |
| netlify.toml | Static deployment configuration |

### Additional design decisions

| ID | Decision | Reason |
|---|---|---|
| ADR-05 | Separate advanced interactions into adventure.js | Keep core behavior and extended interactions separate |
| ADR-06 | Add day and night themes | Improve visual exploration and personalization |
| ADR-07 | Use locally stored photographs and fonts | Avoid unnecessary external resource requests |
| ADR-08 | Deploy directly from src using Netlify | No framework or compilation step is required |

The final interface includes interactive project chests, a knowledge
library, a skill inventory, a photo gallery, an adventure map and
achievement notifications.

The portfolio preserves the eight mandatory sections and three
supported languages.

The original diagrams describe the initial design. Additional
features introduced during iteration 2 extend that design.

## Diagram reconstruction

The original design diagrams were created in draw.io.
Their screenshots are preserved in docs/evidence/T3/.

Editable Mermaid diagrams were reconstructed to reflect
the final implementation. The original screenshots remain
evidence of the initial design stage.

## Build compatibility update

The current build.cjs copies src/ into dist/ and netlify.toml publishes dist/ using npm run build. The deployable website remains vanilla HTML/CSS/JS.
