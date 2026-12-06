# AI workflow and agentic review

## Context given to the agent

The AI tools received the portfolio requirements, repository
instructions, verified personal content, privacy restrictions,
design requirements and technical constraints.

The project was required to use vanilla HTML, CSS and JavaScript,
support three languages and preserve eight mandatory sections.

Bolt was used to create the first functional prototype.
Claude was used to improve the visual identity and implement
additional interactive features.
ChatGPT assisted with further implementation, localization,
manual testing guidance and content improvements.
Codex assisted with Netlify deployment configuration.

The generated output was reviewed by the student rather than
accepted without inspection.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Use a static website without a backend | accepted | Satisfies the requirements without unnecessary complexity | src/, 7872f2f |
| R-02 | Use the first Bolt visual design as the final design | rejected | The prototype was functional but visually too basic | docs/evidence/T4/t4_first_output.png |
| R-03 | Redesign the hero using original forest-inspired visuals | accepted | Better matches the intended visual identity | docs/evidence/T5/t5_11_redesigned_hero_day.png |
| R-04 | Include day/night mode, interactive chests and exploration progress | accepted | Improves interaction and supports the second iteration | 754cf55 |
| R-05 | Use local storage for preferences and progress | accepted | Allows persistence without a backend or user account | src/app.js |
| R-06 | Accept generated translations without further review | rejected | Several translations required manual correction | src/translations.js, 754cf55 |
| R-07 | Use original illustrations and locally hosted fonts | accepted | Supports the visual concept without copying proprietary game assets | src/assets/ |
| R-08 | Publish the static website directly from src/ | corrected | Bolt required a build command; a dependency-free copy script now publishes dist/ | netlify.toml, 8b027f8 |
| R-09 | Improve extracurricular descriptions in three languages | accepted | Makes the portfolio more informative and personal | d0bdf26, src/translations.js |

AI-generated code and suggestions were reviewed against
the requirements. Test claims were not treated as confirmed
manual results without supporting verification.
