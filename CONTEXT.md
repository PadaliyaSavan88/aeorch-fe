# Aeorch Frontend

Next.js frontend for Aeorch, an SEO/AEO/GEO website audit tool. This context covers the marketing site and the authenticated app (scan flow, user dashboard, agency workspace).

## Language

**User Dashboard**:
The individual user's personal overview at `/dashboard` — scan credits, referral program, recent scan history. Every logged-in user has one, regardless of plan or agency membership.
_Avoid_: "the dashboard" (ambiguous with Agency Dashboard)

**Agency Dashboard**:
The organization-level overview at `/agency` — tracked client sites, team members, rolled-up scores across an agency workspace. Only exists for users who belong to an Organization.
_Avoid_: "the dashboard", "multi-site view"

**Public Page**:
A page meant to be found through search and AI engines: marketing pages, blog posts, the free tool, the scan entry page, and signup. Declares itself as its own canonical and is listed in the sitemap.
_Avoid_: "marketing page" (blog and scan entry are Public Pages too)

**App Page**:
A page that belongs to one user or one session: login, dashboards, onboarding, admin, and every Report. Never meant to appear in search results.
_Avoid_: "private page" (login is an App Page yet is reachable without an account)

**Report**:
The result of one scan of one site, viewable only by its owner while logged in. Always an App Page.

**Site**:
A domain an Organization tracks over time. A Site has many Reports, one per scan. Paid plans are limited by the number of Sites, never by pages.
_Avoid_: "domain", "project", "URL" (a URL is one page within a Site)

**Client site**:
How the interface names a Site when an agency is looking at it. An alias for Site in copy only, never a separate thing.
_Avoid_: treating it as its own record or concept

**Page credit**:
What scanning one page costs. Free users get 20 every month; paid plans have no credit limit, only a Site limit.
_Avoid_: "scan credit" (one scan can cost many credits)

**Fix**:
One issue from a Report, ranked by impact and ease, with what to do about it.
_Avoid_: "issue" when the ranked, actionable form is meant

**White-label report**:
A client-facing report PDF that carries the agency's logo and colour and no trace of Aeorch. Agency plan only.
_Avoid_: "branded report" (ambiguous with the Aeorch-marked report)

**Aeorch-marked report**:
A client-facing report PDF that carries the Aeorch lockup and the "by vebitix" endorsement. Used on Starter, or on Agency with white-label off.

**Comparison Report**:
A PDF comparing one Site with its Competitors, by score only. Distinct from both client report PDFs.
_Avoid_: "competitor report"
