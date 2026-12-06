# T1 — Requirements and agile plan

Date: 2026-12-03

## Audience and goals
The target audience includes instructors, students and potential internship employers. The goal is to present my education, selected subjects, skills, interests, projects and future plans in a memorable and accessible personal portfolio. The original pixel-art block-world theme connects these sections through game-inspired navigation and project chests.

## Scope
A static multilingual website in Kazakh, Russian and English, with eight required content sections, project descriptions, GitHub links, responsive navigation and a privacy statement. The second iteration adds interactive project chests, local exploration progress and language persistence. Authentication, databases, analytics, real game mechanics and paid services are out of scope.

## Risks
| Risk | Mitigation |
|---|---|
| Limited Bolt tokens | Plan outside Bolt; use focused prompts and manual edits |
| Incomplete translation | Maintain a shared translation dictionary and check every language |
| Mobile overflow | Responsive grid and tests at 375px |
| Public disclosure | Exclude grades, credentials and private data before committing |
| Broken project links | Verify HTTPS links before release; omit unavailable demos |
| Asset licensing | Use original CSS/SVG visuals and document reused assets |
| Git synchronization conflicts | Finish and sync changes before editing from another tool |

## Backlog
Iteration 1: FR-01–FR-05, FR-07–FR-08; build the core portfolio, navigation, content and three languages. Establish responsive, accessible, privacy-safe static architecture.
Iteration 2: FR-06, FR-09–FR-10; implement chests, exploration progress and language persistence; improve accessibility, test, fix defects and deploy.

The detailed prioritized backlog and acceptance criteria are in requirements.csv. All requirements are planned, not claims of completed implementation. Checkpoints and tests will be recorded only when they occur.


## Final scope update

During iteration 2, the portfolio was extended with day/night
themes, a Knowledge Library, an interactive Skill Inventory,
a photo gallery, an Adventure Map, achievement notifications
and additional personal content.

These enhancements complement the original requirements.
The eight mandatory content sections, three supported languages
and static architecture were preserved.

Bolt was used for the initial prototype, followed by Claude
and ChatGPT for further development. Netlify was selected
for production deployment.
