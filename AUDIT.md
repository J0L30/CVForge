# CVForge audit (December 2026)

Scope: CVForge fork of Reactive Resume v6.1.3, `main` branch. Every finding below comes from the code in this
repository. Line numbers are for the commit before the fixes in this pass unless marked fixed.

Severity: **High** = exploit with real impact on users or data; **Medium** = meaningful risk or exposure that needs
conditions; **Low** = hardening, correctness or brand left-over; **Info** = checked and found safe, listed so the
coverage is clear.

## Summary of fixes in this pass

| ID  | Finding                                                                    | Severity | Status |
| --- | -------------------------------------------------------------------------- | -------- | ------ |
| F1  | Landing page and public resume pages still used the old green accent       | Low      | Fixed  |
| F2  | API keys still used the upstream `rr_` prefix                              | Low      | Fixed  |
| F3  | Docker image labels still described upstream Reactive Resume               | Low      | Fixed  |
| F4  | Package metadata and source links still pointed to the upstream repository | Low      | Fixed  |
| F5  | SECURITY.md named an unsupported version range and upstream email          | Low      | Fixed  |

## Findings

### F1. Old green accent still rendered on the landing page and public resume pages

- Files: `apps/web/src/features/homepage/landing.css:310-340,527-530`,
  `apps/web/src/features/homepage/sheet.tsx:41-45,140`, `prepare.tsx:166`, `tailor.tsx:94`,
  `share.tsx:22-25,126`, `footer.tsx:186-189`, `packages/pdf/src/html/document.ts:73-74`
- Why it is wrong: `packages/ui/src/styles/globals.css` was changed to the blue accent (`oklch(… 255)`), but the
  landing page has its own hard-coded green palette (`oklch(… 150)`), and the server-rendered public resume page
  (`TOKENS_CSS`) also kept green. A rebrand that shows green on the home page and on every shared resume page is
  inconsistent and makes the new logo and accent look broken.
- Severity: Low (visual/brand correctness; no security impact).
- Fix: Replaced the old green accent values with the blue accent values used in `globals.css` (same lightness and
  alpha roles). Done in this pass.

### F2. New API keys still used the upstream `rr_` prefix

- File: `packages/auth/src/config.ts:1252` (`defaultPrefix: "rr_"`)
- Why it is wrong: `rr_` is the old Reactive Resume prefix. Secret scanners and users cannot recognize CVForge keys,
  and the rebrand is incomplete. The internal OAuth claim `rr_grant_id` (`config.ts:151-152,1301`) was left unchanged
  on purpose: changing a signed claim name can break tokens already issued to connected apps.
- Severity: Low.
- Fix: Changed the new-key prefix to `cvf_`. Existing keys keep working because their prefix is stored with the key.
  Done in this pass.

### F3. Docker image labels still described upstream

- File: `Dockerfile:41-48`
- Why it is wrong: `maintainer="amruthpillai"`, `vendor="Amruth Pillai"`, `url="https://rxresu.me"`,
  `documentation="https://docs.rxresu.me"` and `source="https://github.com/reactive-resume/reactive-resume"` do not
  describe this fork. Tools and registries show the wrong maintainer and source. The MIT license label is preserved.
- Severity: Low.
- Fix: Updated labels to CVForge and `https://github.com/J0L30/CVForge`; kept `LICENSE` and the `MIT` label.
  Done in this pass.

### F4. Package metadata and in-app source links pointed to upstream

- Files: `package.json:11-14`, `apps/web/src/features/homepage/header.tsx:13`,
  `footer.tsx:13`, `sections.tsx:20`, `apps/web/src/features/settings/project-links.ts:7-8`,
  `apps/server/src/static/web.ts:155`, `apps/server/src/static/seo.ts:152`
- Why it is wrong: Bug reports and "Source code" links send CVForge users to a repository they cannot change or
  report against, and the `Organization` JSON-LD `sameAs` lists another project's GitHub.
- Severity: Low.
- Fix: Pointed package metadata, structured data, footer, header, settings links and `llms.txt` at
  `https://github.com/J0L30/CVForge`. Upstream documentation links and the MIT credit remain.
- Residual: Footer community links (Discord, Reddit, Crowdin, LinkedIn, X, contact email) still name upstream
  accounts. They were not changed because the fork owner must decide which community links to keep.

### F5. SECURITY.md contained the wrong supported range and contact

- File: `SECURITY.md:5-15,20`
- Why it is wrong: The project version is `6.1.3` (`package.json`), but the policy said `5.0.x` and listed 4.x.
  The fallback email is an upstream address (`amruth@cvforge.app`), so reports can go to the wrong person.
- Severity: Low.
- Fix: Changed the supported range to `>= 6.1` and removed the upstream email from the fallback path; GitHub private
  vulnerability reporting remains the preferred channel. Done in this pass.

### F6. Compose images use floating tags and default database credentials

- Files: `compose.yml:5-45,48-75,78-96`
- Why it is wrong: `redis:latest`, `chrislusf/seaweedfs:latest` and `amazon/aws-cli:latest` are not pinned, so a
  rebuild can pull a changed or compromised image. PostgreSQL and SeaweedFS use the public example credentials
  (`postgres:postgres`, `seaweedfs:seaweedfs`). The ports are not published to the host (good), and production refuses
  the example `AUTH_SECRET`/`ENCRYPTION_SECRET` (`packages/env/src/server.ts:249-257`), but a host reachable on the
  Docker network still has weak service passwords.
- Severity: Medium (needs network access to the internal Docker network; becomes serious if an operator publishes
  ports or runs untrusted containers beside it).
- Fix: Not changed in this pass because pinning versions and requiring a DB password changes the quick start. The
  self-hosting page now tells operators to change the database password and prompts for `TRUSTED_PROXIES`. Pin image
  tags or digests and require `POSTGRES_PASSWORD` in a follow-up.

### F7. Default `.env.example` S3 credentials are public values

- Files: `.env.example:154-159`, `compose.yml:38-40,54-55,86-87`
- Why it is wrong: SeaweedFS keys `seaweedfs`/`seaweedfs` are public defaults and compose passes `.env.example` as
  the base `env_file`. They only reach the internal storage network and are documented, but an operator who exposes
  port 8333 exposes all uploads.
- Severity: Low (configuration hardening).
- Fix: No secret was ever committed; production secret guard exists. Documented in self-hosting page; keep ports
  unpublished as compose already comments.

### F8. Legacy OAuth bearer tokens without `api:` scopes get full account permissions

- File: `packages/api/src/context.ts:57-63`
- Why it is wrong: When a bearer token has no explicit `api:` scopes, the code grants `read`, `write` and `delete`.
  This is intentional for older grants (comment on lines 55-56), but it means an OAuth client that only asked for
  identity scopes can still edit and delete every resume.
- Severity: Medium (least-privilege gap; requires a token issued to a client with only identity scopes).
- Fix: Not changed: removing the compatibility path would break existing connected apps and older mobile builds.
  Recommendation: require explicit `api:*` scopes for newly created grants and add a migration/sunset date.

### F9. Rate limits depend on Redis and correct `TRUSTED_PROXIES` for multi-instance or proxied deployments

- Files: `apps/server/src/http/app.ts:48-67,74-82`, `packages/api/src/redis.ts`, `packages/api/src/middleware/rate-limit/index.ts:11`
- Why it is wrong: Rate limiting is enabled only when `NODE_ENV === "production"` and `FLAG_DISABLE_API_RATE_LIMIT`
  is false. With no `TRUSTED_PROXIES`, a reverse proxy becomes the client address, so all users share one bucket
  (one visitor can trigger 429 for everyone). Without Redis the limiter is per-process, so several app replicas have
  separate budgets.
- Severity: Low (availability/abuse control, not a data leak).
- Fix: Not changed; both are documented settings (`.env.example:8-10`, comment on `REDIS_URL`). The new self-hosting
  page calls out `TRUSTED_PROXIES` for reverse proxies.

### F10. Public render and password limits fall back to per-instance memory when Redis is down

- Files: `packages/auth/src/rate-limit.ts:12-63`, `packages/api/src/redis.ts`
- Why it is wrong: When Redis errors, auth rate limiting logs and continues with per-instance memory counters. This
  keeps sign-in available (good) but a multi-instance deployment temporarily multiplies the allowed attempts.
- Severity: Low.
- Fix: No code change needed; behavior is explicit and bounded to 10,000 local keys. Keep Redis on multi-instance
  deployments.

## Areas checked with no defect found

### Authentication and sessions

- `packages/auth/src/config.ts`: Better Auth configured with `secret: env.AUTH_SECRET`, `useSecureCookies` tied to
  HTTPS `APP_URL` (`:1089`), `disableSignUp` flags, `session: { freshAge: 0 }`, account deletion and passkey/2FA
  plugins. `apps/server/src/http/auth.ts` sanitizes OAuth authorize parameters, validates redirect URIs
  (`isAllowedOAuthRedirectUri`), restricts client metadata paths, and checks the provider response against allowed
  schemes before redirecting. `assertRecentSignIn` guards API-key creation, password setting and account deletion.
- No session-cookie CSRF bypass found: `context.ts:106-118` rejects cookie requests with an untrusted `Origin` or
  `sec-fetch-site: cross-site`, and API-key/OAuth headers are stripped before session lookup.

### API keys and rate limits

- `context.ts` verifies keys through Better Auth, checks the user is not banned, and maps permissions to
  `read/write/delete`. `protectedProcedure` enforces the needed permission per HTTP method/operation, and API keys
  cannot create keys or delete the account (session only).
- `router.ts` `createApiKey` limits to read-only or full permissions and requires a recent browser session.
- RPC/OpenAPI/MCP rate limiters exist per route; PDF export has per-document and per-account limits
  (`middleware/rate-limit/index.ts:88-116`); password attempts share a per-resume, per-client budget
  (`service.ts:1074`).

### Public resume links and access control

- `access-policy.ts` redacts owner-only fields (`name`, notes, check metadata, fileName, hidden sections/items,
  hidden picture, optional contact details) for non-owners. `assertCanView` returns 404 for private resumes.
- `slugs.ts` `findResume` always requires `isLive` (not trashed or archived) and filters banned owners.
- `web-page.ts` and `public-download.ts` re-check visibility, password cookie (`access.ts`, HMAC with purpose
  separation and password-hash binding), download opt-ins per format, and bot/view dedup before serving.
- Password verification uses bcrypt compare with a dummy hash on misses for uniform timing (`service.ts:1076-1079`).

### Uploads and storage

- `storage/router.ts` limits uploads to 10 MB, validates image magic bytes, decodes with Sharp and a 25 MP pixel cap
  when image processing is on, and blocks `..`/`.` path segments and keys outside the user prefix on delete.
- `apps/server/src/static/uploads.ts` only serves inline raster images (`gif/jpeg/png/webp`) from `pictures/`; all
  other files require owner authentication, are sent as `application/octet-stream` with `Content-Disposition:
  attachment` and `nosniff`, and public pictures stop serving when the owner is banned or gone.
- Staged Vercel uploads (`storage/transport.ts`) cap size, check ownership and target path, consume the Redis marker
  atomically, and re-validate the body size.

### PDF export

- `resume/export.ts` signs download links with HMAC derived from `AUTH_SECRET` and a dedicated purpose string
  (`pdf-download-url.ts`), verifies expiry/signature/resume id, and enforces rate limits at the render boundary.
- `http/resume-pdf.ts` and `public-resume-download.ts` set `no-store`/`private` caching, `nosniff`, and only allow
  `target=resume`.
- No user-controlled shell command or file path reaches the PDF renderer.

### DOCX/ODT and other imports

- `packages/import/src/zip.ts` inflates only selected entries, caps entry count (2,000), per-entry bytes and total
  bytes, and stops when real inflated size exceeds the limit (declared ZIP sizes are not trusted).
- `docx-text.ts` reads only `word/document.xml`, relationships, headers and footers with 20 MB/40 MB caps, drops
  tracked deletions and hidden runs, and extracts text with regexes (no XML entity expansion / XXE surface).
- LinkedIn import caps each CSV at 5 MB and validates with Zod. ODT support in this tree is export-only.
- PDF import validates the `%PDF` header, caps at 25 MB, runs in PDF.js with a 45 s timeout and cancellation, and
  reports partial coverage instead of guessing.

### AI endpoints: prompt injection, SSRF, key handling

- `ai/url-policy.ts` requires HTTPS, rejects credentials and private/loopback hosts, uses `fetchPublic` for
  user-chosen endpoints (`utils/src/url-security.node.ts`: DNS lookup checks every address, no redirects, 64 MiB
  response cap, 64 MiB body cap in `web-access/builtin.ts`), and the unsafe flag is off by default with a warning.
- `ai/credentials.ts` encrypts saved keys with AES-256-GCM and a random IV/salt; the plaintext key is never returned.
  Provider errors redact the key (`ai/service.ts`). Server AI keys stay in environment variables.
- Prompt injection is mitigated by handing untrusted resume/job text to the model as data, validating model JSON
  against Zod (`generate-json.ts`, `sanitize.ts`) and requiring user approval for proposed edits; tool contracts in
  `packages/ai/src/tools/` limit what the assistant can call. Residual risk stays with any AI provider (a model can
  still be tricked by text inside a resume); no tool can run arbitrary code.
- Web reading/search in `web-access/builtin.ts` allows only HTTPS public hosts and checks DNS before connecting.

### Data export and account deletion

- `auth/service.ts` `exportData` selects explicit columns (no password hashes, tokens or API keys). Upload export
  only includes live attachments the account references, inside the account prefix, with count/byte limits and
  explicit skip reasons (`export-uploads.ts`).
- `deleteAccount` requires a session and recent sign-in (`router.ts`), revokes Apple tokens when possible, deletes the
  user row (cascades account data) and relies on a database trigger to enqueue durable storage cleanup, then runs
  cleanup once and warns so a later retry can finish (`service.ts`).

### Secrets in `.env.example` and compose files

- No real secret is committed. `.env.example` contains placeholder auth/encryption secrets that are rejected in
  production (`packages/env/src/server.ts:249-257`) and public default S3 credentials for the bundled internal
  SeaweedFS service (documented, ports unpublished by default). See F6/F7.

### Docker hardening

- `Dockerfile` uses a multi-stage build, copies only server/web artifacts and migrations into the runtime image,
  runs as the unprivileged `node` user (root only in the entrypoint to drop to `node` with `setpriv`, or to fix a
  Cloudron data mount), includes a healthcheck, and `.dockerignore` excludes `.env*` and `data`. Labels are fixed in
  F3. Remaining hardening (pinned tags, `no-new-privileges`, read-only root filesystem) is recommended but was not
  forced here to avoid breaking the supported entrypoint and Cloudron flow.

### Dependency risk

- `pnpm-lock.yaml` is committed and Docker/CI install with `--frozen-lockfile`. No untrusted postinstall scripts are
  added by this pass. Run `pnpm audit` on a schedule; this pass did not add dependencies. (See the check log in the
  final reply for the audit attempt if run.)

## New pages added in this pass

- `/privacy`: plain-language privacy and data controls page, linked from the footer.
- `/self-hosting`: Docker Compose quick start and configuration guide, linked from the footer.
- `/arabic-resume`: Arabic and right-to-left resume page, linked from the footer, showing existing Arabic UI, RTL
  templates and Arabic PDF font support. Arabic UI (`ar-SA`) and RTL templates were verified, not rebuilt. The
  public template gallery already existed at `/resume-templates` and was left as is.
