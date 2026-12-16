---
name: frontend-deploy
description: Use when changing movalu's .github/workflows/deploy.yml, adding a frontend environment variable, or anything about how the frontend runs in production (the ENV secret, PACKAGES_TOKEN, the build on the server).
---

`.github/workflows/deploy.yml` runs on every push to `main` and on manual dispatch, and copies the
build to the server over SSH (repo variables `SSH_HOST`, `SSH_USERNAME`, `SSH_PORT`; secret
`SSH_PRIVATE_KEY`). **A push to `main` is a production deploy.**

- `.env` is written from the `ENV` secret before the build, so `VITE_WS_URL` is baked in at build
  time. A new variable goes into the secret (`gh secret set ENV < file`).
- Installing `@movalution/contracts` from GitHub Packages uses the `PACKAGES_TOKEN` secret.
- The built `dist` replaces `~/tion.tools/movalu` on the server. Lint steps in the workflow are
  commented out.
