# STRIKEPOINT quality pipeline

## Local browser tests

Requirements: Node.js 20+ and Python 3.

```bash
npm install
npx playwright install chromium
npm run test:e2e
```

Playwright starts a local static HTTP server and runs Chromium smoke tests against the game.

## CI policy

GitHub Actions runs the browser smoke suite on pushes to `main` and `automation/**`, and on pull requests targeting `main`. Failed runs retain a Playwright report, trace, screenshot, and video where available.

**A green CI run is necessary but not sufficient for release.** It does not prove mobile-device compatibility, stable 60 FPS, accurate combat, or long-session stability. Manual review and a separate live-browser QA pass remain required. Deployment is intentionally not automated: no game release is published without the owner's final approval.
