# Deployment and launch

## Hosting platforms (all must use HTTPS)

Netlify was selected for production hosting.
GitHub is used for source control and version history.
Bolt.new was used for initial prototype development.

Deployment configuration:
- Production branch: main
- Publish directory: dist (initially src)
- Build command: npm run build (added for hosting compatibility)
- Framework: None
- HTTPS: Enabled
- Automatic publishing: Enabled
- Public access: Enabled

The deployment configuration is stored in netlify.toml.

## Public URL

https://tsis01-24b032132.netlify.app/

Repository:
https://github.com/t-kayerzhan/tsis01-24B032132

## Release tag

Planned final release: v1.0.
The tag will be created after submission materials are completed.

## Launch date

6 December 2026.

## Screenshots

- docs/evidence/T7/t7_01_deploy_config.png
- docs/evidence/T7/t7_02_pull_request.png
- docs/evidence/T7/t7_03_deploy_success.png
- docs/evidence/T7/t7_04_live_website.png
- docs/evidence/T7/t7_05_live_mobile.png

## Checks on hosted site

The initial production deployment was completed successfully
from commit 8b027f8.

Subsequent content and localization changes were pushed to
GitHub. Netlify published updated versions automatically.

Public access was enabled in the hosting settings.

A fellow student independently tested language switching,
day/night mode, project chests, the adventure map, the photo
gallery and the mobile layout. No errors were reported
during that testing session.

## Hosting limitations

- The portfolio depends on Netlify hosting availability.
- Hosting is subject to the limits of the selected plan.
- Browser preferences and exploration progress are device-specific.
- External project availability depends on external hosting providers.
- The website has no backend, database or authentication system.

## Secondary deployment: Bolt hosting

Public URL:
https://t-kayerzhan-tsis01-2-vxrj.bolt.host/

The final portfolio was also published through Bolt hosting.

The initial Bolt deployment failed because npm run build
was required but package.json did not exist.

The issue was resolved by adding a minimal package.json
and build.cjs. The build script copies the static website
from src/ into dist/ without modifying application code.

The hosting configuration was updated to publish dist/.

The local build completed successfully and Bolt hosting
provided a public HTTPS URL.

Relevant commits:
- 2e921e7: Add package.json
- 9ced6ba: Update package-lock.json
- 0dcd049: Add build.cjs
- d694d36: Update netlify.toml

Netlify remains the primary production URL.

## Course hosting requirement

InfinityFree deployment is required by the Lesson 14 task. No InfinityFree deployment evidence was supplied. The Netlify and Bolt public URLs are recorded above; the InfinityFree upload, HTTPS confirmation and final hosted retest remain outstanding.
