# Testing, security and quality

## Automated checks

JavaScript syntax, translation dictionary consistency and required
HTML section markers were checked during the AI-assisted development process.

The Bolt agent reported syntax validation and translation key comparison.
Claude reported browser checks at 375px, language switching,
theme persistence, project interactions and reduced-motion support.

During deployment configuration, Codex reported successful syntax
checks for all three JavaScript files and verified that Netlify Dev
served the website and its 31 site files.

Individual test results and evidence references are recorded in tests.csv.
Agent-reported checks are distinguished from manual verification.

## Manual user testing

Manual testing focused on:

- English, Russian and Kazakh language switching.
- Responsive layout and mobile navigation at 375px.
- Day and night modes.
- Project chest interactions.
- Knowledge Library and Skill Inventory.
- Adventure Memories and photo gallery.
- Adventure Map and exploration progress.
- Language persistence using local storage.
- Keyboard navigation and visible focus.
- Browser console inspection.
- External project links.
- Production deployment.

Evidence is stored in docs/evidence/T5, docs/evidence/T6
and docs/evidence/T7.

Peer testing evidence is stored in
docs/evidence/T6/t6_11_peer_testing.png.

## Defects and corrections

D-01: The first prototype did not match the intended visual identity.
The interface was redesigned using a darker forest palette,
layered scenery, textured panels and block-inspired controls.

D-02: Some Kazakh translations were unnatural or inaccurate.
The translation dictionary was manually reviewed and corrected.

D-03: Some interface text remained in English after changing
the selected language.
Localization was extended to the affected interface text.

D-04: The intermediate exploration progress implementation
could miss sections during fast navigation.
This limitation was identified during iteration 2 and required
additional verification of the final implementation.

D-05: Some extracurricular descriptions were too brief.
The descriptions were rewritten in all three languages
to better explain personal experience.

## HTTPS, input validation, secrets, authentication, failure handling, backup

The portfolio is a static website using HTML, CSS and JavaScript.
It does not require a backend, database, authentication system,
user accounts or analytics.

The website has no user-submitted forms requiring server-side
input validation.

The project is designed not to contain API keys, credentials,
grades or private contact details.

Browser local storage is used for interface preferences
and exploration progress.

The website is hosted through Netlify using HTTPS.
Public accessibility must be checked using a private browser session.

GitHub provides version history and a source-code backup.
Changes were separated into development iterations and reviewed
before merging into the main branch.

## Peer testing results

Date: 2026-12-06
Method: Independent user testing and WhatsApp feedback.

A fellow student tested the deployed portfolio and confirmed
that the following features worked correctly:

- Language switching.
- Day/night mode.
- Project chests.
- Interactive adventure map.
- Photo gallery.
- Mobile layout.

The tester reported no errors during the session and gave
positive feedback about the atmosphere, interactive elements
and block-inspired visual design.

No specific corrective changes were requested by the tester.

These results represent one peer testing session and do not
guarantee the absence of defects in all environments.

Evidence: docs/evidence/T6/t6_11_peer_testing.png

Tested deployment:
https://6b158542d86775935183fdc4--tsis01-24b032132.netlify.app/

## Final archive audit

The static build and JavaScript syntax checks were rerun successfully. Static HTML markers and asset references were checked. See docs/evidence/T6/final_static_checks.txt. The browser executable was unavailable for a fresh automated run. FAIL in tests.csv includes acceptance criteria not fully established by the available evidence; it does not necessarily indicate an observed functional defect.

## Additional InfinityFree deployment check

On 6 December 2026 the student reported that the uploaded site opened over mobile internet after an initial Wi-Fi timeout. The hosting file listing showed the HTML, CSS, JavaScript and assets directory. A complete InfinityFree-specific functional and HTTPS retest remains to be recorded.
