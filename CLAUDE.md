# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Aeorch frontend

Next.js 15 (App Router) + React 19 + TypeScript + Tailwind frontend for Aeorch, a SEO/AEO/GEO website audit tool. Backend lives in the sibling repo `../aeorch` (Express API on `:8000`).

## Commands

- `npm run dev` — Next dev server (port 3000; falls back to 3002 if 3000 is taken by another project — the backend's CORS allow-list already covers both).
- `npm run build` — runs `prebuild` (`scripts/generate-llms-txt.mjs`) then `next build`.
- `npm run lint` — `next lint`.
- `npm run e2e` — Puppeteer full-flow test (`scripts/e2e-full-flow.mjs`); see below.
- `npm run seo:check` - fetch-based indexing guard (`scripts/check-indexing.mjs`): every sitemap URL is crawlable, self-canonical and indexable; every App Page has noindex and no canonical. Needs only the frontend running; point it elsewhere with `BASE_URL`.
- No unit test suite exists in this repo.
- Requires the backend running at `NEXT_PUBLIC_API_URL` (defaults to `http://localhost:8000/api/v1`) for any page that calls the API.

## Architecture

**Data layer.** `lib/api.ts` is the single Axios client for all backend calls, grouped into `authApi`, `scanApi`, `adminApi`, `contactApi`. It attaches the JWT access token from `localStorage` on every request and transparently refreshes on a 401 (via `/auth/refresh`), redirecting to `/login` if the refresh token is also invalid. `lib/auth.ts` holds the plain `localStorage` get/set/clear helpers for `accessToken`/`refreshToken`. There is no client-side auth context/provider — pages check `isLoggedIn()` and fetch `authApi.me()` themselves (see `app/dashboard/page.tsx`). Auth is entirely client-side/token-based; there's no Next.js middleware gating routes server-side.

**Google OAuth callback** (`app/(auth)/callback/page.tsx`) — note the actual route is `/callback`, not `/auth/callback`: `app/(auth)` is a Next.js route group and doesn't appear in the URL (the backend used to redirect to the wrong path entirely; fixed). The backend never puts real tokens in this redirect — it sends a single-use opaque `?code=...`, and the callback page's `useEffect` calls `authApi.exchangeGoogleCode(code)` to trade it for the real `accessToken`/`refreshToken` before calling `saveTokens(...)`. Any change to this exchange contract is a two-repo change (backend: `auth.controller.ts`'s `googleCallback`/`googleExchange`).

**Routing (App Router).** Route groups: `app/(auth)/{login,signup,callback}` for auth pages. Core product flow is `app/scan` (submit a URL) → `app/report/[id]` (poll/display the scan report, split into a client component `ReportView.tsx`) → `app/dashboard` (scan history, credits, referral). `app/admin` is the admin panel (gated by `isAdmin` on the logged-in user, checked client-side against `adminApi`). Marketing/content pages (`app/page.tsx`, `app/about`, `app/features`, `app/contact`) compose components from `components/landing/*`; `components/layout/*` holds header/footer variants (`Header`/`AuthHeader` for logged-out vs marketing, `AppHeader` for logged-in app pages).

**Theme and design tokens.** Colors, radii and fonts are CSS variables in `app/globals.css` (from the redesign handoff); light is the default and dark applies under `<html data-theme="dark">`. An inline script in `app/layout.tsx` sets that attribute before first paint (saved `aeorch-theme` choice, then system preference, then light), and `SiteThemeProvider` flips it on toggle. Tailwind's theme maps the same tokens (`bg-surface`, `text-ink`, `bg-action`, `rounded-md`). `lib/siteTheme.ts` is a transitional shim: `useSiteTheme().theme` and the `SITE_*` constants return `var(--token)` strings so older inline-styled pages follow the theme; never append hex alpha to them, use `withAlpha()`. Spec: `docs/specs/redesign-foundations-and-shared-pieces.md`. `npm run design:check` (Puppeteer, `scripts/check-design.mjs`) guards theme flash, retired colors, contrast and focus against a running site. Public pages are built on the redesign mockups' own markup and stylesheet: `app/marketing.css` (scoped under `.mk`, rendered by `components/site/MarketingPage`). `npm run visual:check` (`scripts/visual/compare.mjs`) screenshots them at 1280 and 390 wide in both themes and diffs them against `visual/references/`, which `npm run visual:references` renders from the canvas mockups (download `project/*.dc.html` into a folder and set `MOCKUPS_DIR`). Spec: `docs/specs/redesign-public-pages.md`.

**Free scan.** `app/free-scan` scores one page without an account (`toolsApi.pageScan`, 5 an hour per visitor) and scans `?url=` on arrival. The home page form sends logged-out visitors there and signed-in ones to `/scan`. Its steps and questions live in `components/free-scan/freeScanContent.ts`, shared with the structured data.

**Blog/content.** Markdown files in `content/blog/*.md` (frontmatter via `gray-matter`) are the source of truth for blog posts — no CMS. `lib/blog.ts` reads and parses them at build/request time (`getAllPosts()`, plus a per-slug loader used by `app/blog/[slug]/page.tsx`) and rendered via `next-mdx-remote`. Adding a post is just adding a `.md` file with the expected frontmatter (`title`, `description`, `publishedAt`, `author`, `category`, `keywords`, `faq`).

**AEO/GEO self-dogfooding.** Because the product audits sites for AI-crawler readiness, the marketing site implements the same things it checks for: `scripts/generate-llms-txt.mjs` generates `public/llms.txt` (llmstxt.org convention) from the static pages + blog posts before every build (`prebuild` script — if you add a new static marketing page, add it to `STATIC_PAGES` in that script or it won't appear in `llms.txt`); `app/llm.txt/route.ts` and `app/.well-known/ai-plugin.json/route.ts` serve related AI-discovery endpoints; `app/robots.ts` and `app/sitemap.ts` are the standard Next.js metadata routes. JSON-LD (`WebSite` schema, FAQ schema on blog posts) is embedded directly in page components rather than via a shared helper.

## CI/CD

- `.github/workflows/deploy.yml`: push to `main` runs `build` (GitHub-hosted `ubuntu-latest`: `npm ci` + `npm run lint` + `npm run build`) → on success, `deploy` runs on a **self-hosted runner** (`aeorch-frontend-runner`, `/home/heisenberg/actions-runner-aeorch-fe`, systemd service `actions.runner.PadaliyaSavan88-aeorch-fe.aeorch-frontend-runner`) that does `git pull` + `npm ci` + `npm run build` + `pm2 restart aeorch-frontend` directly in the live `/home/heisenberg/project/aeoarch/aeorch-fe` checkout.
- Runner is self-hosted (not GitHub-hosted + SSH) because this machine has no public inbound port — only an outbound Cloudflare tunnel — so a runner polling GitHub was the only viable trigger without exposing anything new.
- `.eslintrc.json` (`{"extends": "next/core-web-vitals"}`) was added specifically because CI needs it — `next lint` had never been run before locally either, so nothing surfaced the missing config until a non-interactive environment couldn't answer its setup prompt and failed instead.
- PM2 (`../ecosystem.config.js`, shared with `aeorch`) runs this as `next start` against the `npm run build` output (production), not `next dev`. Same caveat as the backend: `pm2 restart aeorch-frontend` only reloads env from `ecosystem.config.js`, not `script`/`args` — a structural change there needs `pm2 delete aeorch-frontend && pm2 start ecosystem.config.js` once. Also: **never run `next dev` against this same `.next` directory while the PM2 prod instance is stopped-but-not-deleted** — the dev server rewrites `.next` into dev-mode shape, which then makes `next start` fail with "Could not find a production build" until the next `npm run build`.
- No GitHub Actions secrets are needed — the deploy job runs as the `heisenberg` user with the already-present `.env` (gitignored, along with `.env.local`).

## E2E testing

- `scripts/e2e-full-flow.mjs` (Puppeteer) drives a real signup → scan → report → contact form → admin panel flow through the actual UI, using real network crawls (currently configured against `savanpadaliya.com` and `susea.ai`). Requires both the backend (`:8000`) and this frontend dev server running, plus the backend's Mongo/Redis up.
- Screenshots and a `results.json` pass/fail summary land in `e2e-results/` (gitignored).

## Env vars

- `NEXT_PUBLIC_API_URL` — backend base URL, defaults to `http://localhost:8000/api/v1`.
- `NEXT_PUBLIC_SITE_URL` — canonical site URL used in metadata/JSON-LD/`llms.txt` generation, defaults to `https://aeorch.com`.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — optional; Google Analytics is only mounted (`app/layout.tsx`) if this is set.

## Git workflow

`.github/CODEOWNERS` names the default owner. Real GitHub branch protection on `main` needs a paid plan for a private repo (this repo is private on the free plan), so it's not actually enabled, this is policy-only. Follow it anyway: always work on a new, purpose-named branch; when asked to "push," push that branch and open a PR against `main` rather than merging it, unless separately, explicitly told to merge. No mandatory approval count is configured (GitHub blocks a PR author from approving their own PR), so merging the PR is itself the approval step. Full rule lives in the root `CLAUDE.md`.

## Style

Avoid emojis and em dashes in anything written for this project — code, comments, commit messages, blog content, docs. No exceptions.
