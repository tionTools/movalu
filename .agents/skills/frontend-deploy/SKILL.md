---
name: frontend-deploy
description: Use when changing movalu's .github/workflows (deploy.yml, ci.yml, purge-cache.yml), purging the Cloudflare cache or the CI checks, adding a frontend environment variable, or anything about how the frontend runs in production (the ENV secret, PACKAGES_TOKEN, the build on the server).
---

`.github/workflows/deploy.yml` runs on every push to `main` and on manual dispatch, and copies the
build to the server over SSH (repo variables `SSH_HOST`, `SSH_USERNAME`, `SSH_PORT`; secret
`SSH_PRIVATE_KEY`). **A push to `main` is a production deploy.**

- `.env` is written from the `ENV` secret before the build, so `VITE_WS_URL` (typed in
  `env.d.ts`) is baked in at build time. A new variable goes into the secret: keep the full production file as the git-ignored
  `.env.production` and upload it with `pnpm env:push` (replaces the whole secret). A local
  `pnpm build` reads that file too.
- Installing `@movalution/contracts` from GitHub Packages uses the `PACKAGES_TOKEN` secret.
- The built `dist` replaces `~/tion.tools/movalu` on the server.
- **Cloudflare caches `public/` files for 30 days** (`cache-control: max-age=2592000`): they keep
  their names, so a replaced one is served stale until it is purged (below). Built assets are
  hashed and unaffected.
- **Purging:** `.github/workflows/purge-cache.yml`, run by hand (Actions → Purge Cloudflare cache).
  Input: space-separated paths, or empty for every file in `public/`. It purges only those URLs
  on `https://movalu.tion.tools`, in batches of 30, never `purge_everything`: the `tion.tools`
  zone serves other sites too. Needs the secret `CLOUDFLARE_API_TOKEN` (a token with only Zone →
  Cache Purge on `tion.tools`) and the variable `CLOUDFLARE_ZONE_ID`. Browsers keep their own
  copy for the same 30 days, which a purge doesn't reach.

## Checks gate the deploy

`deploy.yml`'s `deploy` job `needs` the `checks` job, which calls `.github/workflows/ci.yml`
(`workflow_call`; it also runs on pull requests). A failing check means no deploy.

- `checks`: `pnpm format` and `pnpm lint` must leave no `git diff` (both rewrite files, so commit
  their output), then `pnpm type-check`. `storybook`: `pnpm build-storybook`.
- `.github/actions/setup` (used by both `ci.yml` and `deploy.yml`) sets up Node 25, pnpm 12 and installs with `--frozen-lockfile`. It writes
  the GitHub Packages token to the user-level `~/.npmrc`: the project `.npmrc` would show up in the
  checks' `git diff`.
- A new check goes into `ci.yml`, runnable locally with the same command.
