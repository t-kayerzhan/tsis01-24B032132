# Reflection (400-600 words)

## From first prompt to launch

For this project, I wanted to create a personal portfolio that
would be different from a traditional CV website. I chose an
interactive block-inspired world because I wanted visitors to
explore my education, skills, projects and personal experiences
in a more interesting way.

Before implementation, I prepared functional and non-functional
requirements, user stories, acceptance criteria and an initial
design. This helped me understand what the website needed to
include before asking AI tools to generate code.

I used Bolt to create the first prototype. It provided a working
website with three languages and the required content sections.
However, I was not satisfied with its visual design. The colors
were too bright, the illustrations were too simple and the
interface did not represent the atmosphere I imagined.

For the second iteration, I used Claude and ChatGPT to improve
the design and functionality. I provided visual references and
more detailed instructions about the forest environment,
typography, colors and interactive elements. The final design
included day and night modes, project chests, a knowledge
library, a skill inventory, a photo gallery and an adventure map.

One challenge was that AI tools did not always implement all
requested features in a single response. Usage limits and
incomplete redesigns required me to divide the work into
smaller development steps. I also learned that detailed prompts
do not replace reviewing the generated output.

## What I verified

I reviewed the website locally and compared the implementation
with the original requirements. I checked the language
switching, responsive layout and interactive components.
I also reviewed the personal information and corrected
translations that sounded unnatural or contained incorrect
spelling.

Separating translations into a dedicated JavaScript file made
these corrections easier. I could update the content without
changing the visual design or interaction logic.

I used Git and GitHub to preserve development history.
The first prototype and second iteration were recorded
separately. This made it easier to understand how the project
changed over time.

For deployment, I used Netlify. Codex assisted with creating
a small configuration file that publishes the static website
directly from the src directory. I reviewed the configuration
and merged it through a pull request.

I also asked a fellow student to test the deployed portfolio.
The feedback confirmed that the language switching, themes,
project chests, map, gallery and mobile layout worked well.
The tester reported no errors during the session.

## Remaining limitations

The portfolio is a static website, so it does not provide
accounts, a database or synchronization between devices.
Language preferences and exploration progress depend on
browser storage.

Some external project links depend on other hosting services.
The testing process also cannot guarantee that the website
works perfectly on every browser and device.

## Next improvement

In the future, I would like to expand automated testing,
improve accessibility coverage and add new projects as I
gain more experience. I would also continue improving the
translations and checking how the website behaves on
different devices.

This project taught me that AI can accelerate implementation,
but the developer remains responsible for planning, reviewing,
testing and maintaining the final software.
