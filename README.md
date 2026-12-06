# Tanzilya's Block World

TSIS #01 — Software Engineering

Author: Tanzilya Kayerzhan
University: Kazakh-British Technical University
Programme: Information Systems

## Project overview

A multilingual personal portfolio with an original block-inspired
adventure theme. The website presents my education, academic
subjects, technical skills, projects, interests, work experience
and future career plans.

## Features

- Kazakh, Russian and English language switching
- Responsive desktop and mobile layouts
- Day and night themes
- Interactive project chests
- Knowledge Library
- Skill Inventory
- Adventure Memories photo gallery
- Interactive Adventure Map
- Exploration progress and achievement notifications
- Browser preference persistence using localStorage

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Node.js for static build preparation
- Git and GitHub
- Netlify, Bolt and InfinityFree hosting

The website does not require a backend, database or authentication.

## Local preview

Run from the repository root:

    python3 -m http.server 8000 --directory src

Open http://localhost:8000

## Build

    npm run build

The build script copies the static website from src/ into dist/.

## Deployment

Production:
https://tsis01-24b032132.netlify.app/

Course hosting (InfinityFree):
https://tsis01-24b032132.infinityfree.io/

Alternative deployment:
https://t-kayerzhan-tsis01-2-vxrj.bolt.host/

Bolt development project:
https://bolt.new/~/github-gaz7ghnp

The Bolt editor link may require authorization.

## Project structure

- src/: website source files and local assets
- docs/: requirements, architecture, testing and documentation
- docs/diagrams/: design diagrams
- docs/evidence/: development and testing evidence
- ai/: AI interaction records
- submission/: final submission materials
- build.cjs: static build script
- netlify.toml: deployment configuration
- LICENSES.md: asset licensing information
- submission.json: submission metadata

## Development process

Iteration 1 was implemented using Bolt.new.

Iteration 2 introduced an improved visual identity, additional
interactive features and localization corrections with assistance
from Claude and ChatGPT.

Codex assisted with deployment configuration. The student
reviewed the generated output, corrected content and performed
manual testing.

## Testing

Requirements and acceptance criteria are recorded in
docs/requirements.csv.

Testing results are recorded in docs/tests.csv.
Development, peer testing and deployment evidence is stored
in docs/evidence/.

## Privacy

The website does not implement accounts, analytics or
personal data collection forms. Language, theme and exploration
preferences are stored locally in the visitor's browser.

## License

Asset sources and licensing information are recorded in LICENSES.md.
