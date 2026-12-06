# Project memory

## Product intent & audience

- "Tanzilya's Block World" — interactive personal portfolio for a Software Engineering university assignment.
- Audience: course assessors/instructors; content subject is Tanzilya Kayerzhan (Information Systems, KBTU Almaty, graduating June 2028).
- Static site only: vanilla HTML/CSS/JS in `src/` (index.html, styles.css, translations.js, app.js). No React, backend, database, auth, analytics, external APIs, or external image assets.
- All content comes from `docs/02_content_privacy.md`; repo docs (AGENTS.md, docs/*, requirements.csv) must be preserved unmodified.

## Brand personality & voice

- Playful voxel-adventure/quest framing: sections framed as Spawn Point, Academy, Skill Inventory, Adventure Log, Quest Chests, Next Quest, Contact, World Rules.
- Honest, factual tone — never invent links, achievements, or claims of unrun tests.

## Visual design & UX direction

- Original pixel-art block world aesthetic: grass greens, earthy browns, blue sky, wooden signs, blocky trees, pixel-style borders/shadows — all CSS/SVG, no copied game textures or commercial assets.
- Typography supports Kazakh and Russian Cyrillic characters; fonts, photos, illustrations are local assets referenced with relative paths.
- Projects presented as closed-chest-inspired cards; descriptions accessible without interaction in iteration 1.
- Accessibility: semantic HTML, visible keyboard focus, alt text, reduced-motion support, no horizontal overflow at 375px.
- Test IDs: `lang-kk`/`lang-ru`/`lang-en`, mobile menu button `data-testid="menu"`; eight sections with `data-section` = intro, education, subjects, activities, projects, plans, contact, privacy.

## Decisions, constraints & rationale

- Trilingual (Kazakh/Russian/English) via a single translation dictionary in `translations.js`; switching updates all visible text, nav, aria labels, document title, and `html lang`.
- Iteration 1 scope: full multilingual portfolio, nav, responsive layout, all eight sections, static chest cards. Deferred to iteration 2: interactive chest opening, exploration progress, language persistence on reload (storage helper written but restore-on-load intentionally deferred).
- No npm/package.json and no build step — deploy publishes `src/` as-is. Deployment misconfiguration (`netlify.toml` ran `npm run build`) caused publish failure; fixed by removing the build command, keeping `publish = "src"` (index.html and local assets use relative paths and work served directly).
- Privacy enforced: no grades, exam scores, student ID, course group, private email, or phone numbers; only public GitHub (https://github.com/t-kayerzhan) and approved project links.
- Existing checks done in iteration 1: JS syntax validation, translation key parity across languages, section/testid presence, key resolution scan, restricted-data scan. Browser-level checks (375px overflow, visuals) still need manual pass.

## Open questions & assumptions

- Exact visual fidelity (375px overflow, overall look) unverified in a real browser.
- How chest opening interaction and exploration progress will work in iteration 2 is not yet specified.
- Language restore-on-load mechanism exists (storage helper) but activation timing/behavior in iteration 2 is undecided.
- Deployment success after config fix is expected but should be confirmed on next publish.