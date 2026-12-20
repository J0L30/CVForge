# CVForge

CVForge is a free and open-source resume builder for writing resumes and cover letters, checking your work, and
tracking job applications. It is a rebranded fork of [Reactive Resume](https://github.com/reactive-resume/reactive-resume)
by Amruth Pillai, kept under the MIT license. This fork is maintained by [Youssef (J0L30)](https://github.com/J0L30).

> Based on Reactive Resume by Amruth Pillai (MIT), rebranded as CVForge.

## What is different from upstream

- **Brand and theme:** new CVForge logo SVGs and a blue accent across the app, landing page, public resume pages and
  emails. The upstream MIT credit and license stay in place.
- **Package scope:** workspace packages use the `@cvforge/*` scope. Package names and the Docker image name use
  CVForge.
- **New public pages:** `/privacy` (privacy and data controls), `/self-hosting` (Docker quick start) and
  `/arabic-resume` (Arabic and RTL resumes). They are served without any paid API and appear in the sitemap and
  `llms.txt`.
- **API keys:** new keys use the `cvf_` prefix instead of the upstream `rr_` prefix. Older keys continue to work.
- **Cleaner metadata:** Docker labels, package repository metadata, source links and `SECURITY.md` now point to this
  fork.
- **Audit:** `AUDIT.md` lists the code review findings and what was fixed.

## Already in this codebase (verified, not added by the rebrand)

- Arabic interface (`ar-SA`) with right-to-left layout in the app and direction-aware templates and PDF output.
- A public template gallery at `/resume-templates` with sample PDF downloads.
- PDF, DOCX, Markdown and JSON export; PDF, JSON Resume, CVForge JSON and LinkedIn import without AI.
- Optional AI assistant with your own provider key, and optional web search. Neither is needed for the core app.

## Quick start with Docker

```bash
git clone https://github.com/J0L30/CVForge.git
cd CVForge
cp .env.example .env
# Set AUTH_SECRET and ENCRYPTION_SECRET in .env (and change the database password in production).
# Generate a secret with: openssl rand -hex 32
docker compose up -d --build
# Open http://localhost:3000
```

The stack starts PostgreSQL, Redis, SeaweedFS storage and CVForge. No paid API is required. Email, AI providers and
web search are optional.

## Self-hosting

CVForge needs PostgreSQL and upload storage. Redis is optional. In production, set `APP_URL`, `AUTH_SECRET`,
`DATABASE_URL`, and optionally `ENCRYPTION_SECRET` for saved AI providers. The app refuses to start in production with
the example secrets from `.env.example`.

| Option | Notes |
| --- | --- |
| Docker Compose | `compose.yml` runs PostgreSQL, Redis, SeaweedFS and the app. Good for a single server. |
| Local storage | Set `STORAGE_BACKEND=local` and mount `LOCAL_STORAGE_PATH` to a persistent volume to skip S3. |
| Database | PostgreSQL 19 for new volumes. Back up the database and uploads before upgrades. |
| Reverse proxy | Set `TRUSTED_PROXIES` so rate limits see real client addresses, and serve over HTTPS. |
| Sign-ups | Set `FLAG_DISABLE_SIGNUPS=true` to close public registration. |
| Optional services | SMTP for email, Redis for shared state, an AI provider or shared `AI_*` settings for AI, and a web access provider for job search. |

More detail: see the in-app guide at `/self-hosting`, the privacy and data controls page at `/privacy`, and the
upstream documentation at [docs.rxresu.me](https://docs.rxresu.me) (kept for upstream behavior). Environment variables
are documented in `.env.example`.

## Development

Requirements: Node 26 and pnpm 12.29.0 (declared in `package.json`). With another Node version, use a matching
runtime; corepack can activate the declared pnpm version.

```bash
corepack pnpm install
cp .env.example .env
corepack pnpm dev
```

Useful checks:

```bash
corepack pnpm typecheck
corepack pnpm lint
corepack pnpm test
corepack pnpm exec vp run web#bundle
```

PDF tests in `packages/pdf` need the `pdftotext` binary from `poppler-utils`.

## Support and license

CVForge is free and open source under the [MIT license](./LICENSE). The original project and credit belong to
Amruth Pillai and the Reactive Resume contributors. Report CVForge bugs at
[github.com/J0L30/CVForge/issues](https://github.com/J0L30/CVForge/issues).

The full upstream documentation at [docs.rxresu.me](https://docs.rxresu.me) is useful for features shared with
Reactive Resume.
