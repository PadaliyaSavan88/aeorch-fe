# Spec: highlighter redesign, foundations and shared pieces

Status: ready for implementation. Covers steps 1 and 2 of the redesign build guide. Steps 3 to 6 (pages, sign-in, app screens, client PDF) get their own specs.

Source designs: the Aeorch redesign canvas (handoff guide, brand rules, tokens and per-screen mockups). Vocabulary follows `CONTEXT.md`.

## Problem Statement

Aeorch looks like a generic SaaS dashboard: bright green accents, a deep green sidebar, Inter, and a different color for each of the five scores. The brand has been redrawn around one idea, a highlighter: black ink on paper, with a single yellow mark pointing at the few things that matter. Visitors and agency users currently see none of that.

The code makes the change hard. Colors live in a JavaScript object and reach the page through hundreds of inline styles, so hover, focus and phone layouts are awkward to express, and the theme is chosen only after the page has rendered, which can flash the wrong theme on load. There are no shared buttons, inputs, badges or score bars, so every page draws its own. The site also points social previews at an image that does not exist.

Until the foundations and shared pieces exist, none of the redesigned pages can be built consistently, and any page built first would have to be redone.

## Solution

Replace the visual foundation of the whole site in one step, then build the shared pieces every redesigned page will be assembled from.

After step 1, every page uses the new colors, type and logos in both light and dark, the old greens and Inter are gone, the theme is right from the first paint, and social previews work. Page layouts are still the old ones; that is expected until step 3.

After step 2, the public header, footer and app sidebar match the designs on every page, and a gallery page shows every shared piece in both themes for review. The pieces are built so that pages in later steps can only produce on-brand output: one filled button per view, status always spelled out in words, score bars never colored by value, and points shown only when they are real.

## User Stories

1. As a first-time visitor, I want the site to open in the theme my device prefers, so that it matches the rest of my screen.
2. As a first-time visitor with no device preference, I want the site to open in light, so that I see the brand as designed.
3. As a returning visitor, I want the theme I chose last time to be remembered, so that I do not have to switch it again.
4. As a returning visitor from before the redesign, I want my saved theme choice to still apply, so that the redesign does not reset my preference.
5. As any visitor, I want the page to appear in the right theme from the first frame, so that I never see a flash of the wrong colors.
6. As any visitor, I want to switch between light and dark from the header, so that I can read comfortably.
7. As a logged-in user, I want to switch theme from the app sidebar, so that I can change it without leaving the app.
8. As a visitor, I want headings and body text in the new typeface, so that the site reads as one coherent brand.
9. As a visitor reading code, file contents or URLs to copy, I want them in a monospace face, so that I can tell them apart from prose.
10. As a visitor, I want numbers that line up in columns to use tabular figures, so that scores are easy to compare.
11. As a visitor, I want to see the new Aeorch logo in the header and footer, in the version made for the current theme, so that the logo is always legible.
12. As a visitor, I want the browser tab to show the new Aeorch icon, so that I can find the tab.
13. As a mobile user who saves the site to my home screen, I want the new app icon, so that it matches the brand.
14. As someone sharing an Aeorch link in chat or on social media, I want a proper preview image to appear, so that the link looks trustworthy.
15. As a visitor on any page, I want the same header with Product, Pricing, Free tool and Blog, so that I can always find my way.
16. As a logged-out visitor, I want Log in and an outlined Sign up free button in the header, so that I can start without hunting.
17. As a logged-in user browsing the marketing site, I want the header to offer a single Dashboard link instead of Log in and Sign up, so that I am not asked to sign up again.
18. As a phone user, I want the header to collapse into a Menu button that opens the same links, so that the header fits a narrow screen.
19. As a visitor on any public page, I want the same footer with Product, Learn and Company columns, so that secondary pages are always one click away.
20. As a visitor, I want the footer to say the product is by Vebitix, with a link to Vebitix, so that I know who makes it.
21. As the owner, I want the Terms link kept out of the footer until the draft terms are complete and reviewed, so that no unfinished legal text is published.
22. As a logged-in user, I want the sidebar to list Dashboard, New scan, Client sites, Competitors, Client reports, Settings and Billing, so that the app matches the designs.
23. As a logged-in user, I want items whose screens still show sample data to carry a Preview badge, so that I never mistake sample data for my own.
24. As the owner, I want AI citation tracking removed from the sidebar until it is confirmed, so that the nav does not promise a feature that is not ready.
25. As a member of an Organization, I want the sidebar to show my Organization's name and its plan (Starter plan or Agency plan), so that I know which workspace I am in.
26. As a user with no Organization, I want the sidebar to show my name and my plan, so that I know what my account includes.
27. As a user on the legacy Pro plan, I want to see "Pro plan" rather than a guessed new plan name, so that the app does not misstate what I pay for.
28. As a logged-in user, I want Sign out in the sidebar, so that I can leave from any app page.
29. As a phone user in the app, I want the sidebar to collapse into a top bar with a Menu button, so that the app fits a narrow screen.
30. As a keyboard user, I want every link, button, input and switch to show a clear focus ring, so that I always know where I am.
31. As a keyboard user, I want everything in the header, footer, sidebar and menus to work by keyboard alone, so that I never need a mouse.
32. As a low-vision visitor, I want all text to meet at least 4.5:1 contrast on its background in both themes, so that I can read it.
33. As a visitor who prefers reduced motion, I want the heading highlight to appear without animating, so that nothing moves unexpectedly.
34. As a first-time visitor to Home, I want the highlight in the main heading to wipe in once per visit, so that the brand moment happens without repeating on every page view.
35. As a visitor, I want hover and focus changes to be short and calm, so that the interface feels responsive but not busy.
36. As a page builder in later steps, I want one Button component with filled, outlined and quiet variants, so that every button looks the same.
37. As a page builder, I want the Button to make it easy to use only one filled button per view, so that the primary action stays obvious.
38. As a page builder, I want Input and Label components with built-in focus, placeholder and error styles, so that every form looks and behaves the same.
39. As a user who mistypes a field, I want the error to say what went wrong and what to do next, so that I can fix it.
40. As a page builder, I want a Badge component for status that always takes a word, so that status is never shown by color alone.
41. As a page builder, I want Badge tones limited to good, warn, bad and neutral, so that status colors only mean severity or change.
42. As a page builder, I want a Highlight component for one phrase in a heading, so that the marker style is identical everywhere and always sits behind dark text.
43. As a page builder, I want a ScoreBar component that always fills with the score color on the score track, so that bars are never colored by value.
44. As a reader of a Report, I want each score bar labeled with the score's name and number, so that I do not need color to read it.
45. As any reader, I want the five scores always in the order SEO, AEO, GEO, AI compatibility, Authority, so that every page agrees.
46. As any reader, I want score names in sentence case, so that labels follow the brand voice.
47. As the owner, I want the display order and labels changed without touching stored data or the API, so that no Report breaks.
48. As a page builder, I want a FixList component that shows Fixes in rank order, so that the most valuable work is always first.
49. As a reader of a real Report, I want each Fix to show its severity in words when no point estimate exists, so that I am never shown a made-up number.
50. As a reader of a marketing example, I want sample Fixes to show the points they are worth, marked as an example, so that I understand the idea without being misled.
51. As a page builder, I want a Table component with tabular figures and a way to mark the reader's own row, so that comparison tables read the same everywhere.
52. As a page builder, I want an Endorsement component that shows "by" and the Vebitix wordmark at the right size and in the right file for the theme, so that the endorsement is never retyped or recolored.
53. As the owner, I want the Endorsement used only in the public footer, on sign-in screens and on Aeorch-marked reports, never in a White-label report, so that agencies' reports stay their own.
54. As the owner reviewing step 2, I want a gallery page that shows every shared piece in both themes and all its states, so that I can approve them before any page uses them.
55. As the owner, I want the gallery to exist only in development, so that it never reaches production or search engines.
56. As a search engine, I want every Public Page to keep its title, description, canonical URL and structured data through the redesign, so that rankings are not lost.
57. As an AI crawler, I want `llms.txt`, `robots.txt` and the AI discovery endpoints to keep working, so that the site stays readable to assistants.
58. As the owner, I want analytics to keep working after the redesign, so that I can measure its effect.
59. As an admin, I want the admin panel to pick up the new colors and type without its layout changing, so that it stays usable while it has no design.
60. As a new user going through onboarding, I want onboarding to pick up the new colors and type without breaking, so that it does not look like a different product.
61. As a developer, I want no trace of the old greens, Inter, the old blue palette or the mockup runtime left in the code, so that the old look cannot creep back.
62. As a developer, I want colors to come from one set of tokens that switch with the theme, so that a future color change is made in one place.
63. As a developer, I want existing pages to keep working on the new tokens without being rewritten in step 1, so that the foundation change is small and reviewable.
64. As the owner, I want each step delivered as its own reviewable pull request, so that I can approve foundations before shared pieces.
65. As the owner, I want a short report of what must change in billing and credits before the new pricing copy goes live, so that the site never promises plans the app does not enforce.

## Implementation Decisions

### Delivery

- Two stacked branches and pull requests: foundations first, shared pieces built on top of it. Nothing is pushed or merged without the owner's say-so, per the repo's git workflow.
- Work stops after step 2 for review.

### Tokens and theme

- The handoff token set (colors for light and dark, type, spacing, radii, shadows, focus ring) becomes the single source of color, as CSS custom properties. Light values are the default; dark values apply when the root element carries the dark theme attribute.
- The Tailwind theme is extended to read those tokens by name (surface, surface-raised, surface-sunken, line, line-strong, ink, ink-muted, highlight, on-highlight, highlight-soft, action, on-action, score, score-track, good, warn, bad and their soft tints), plus the token radii and spacing.
- The unused blue, navy and cyan palettes, the gradient utilities, and the unused old button and input classes are deleted.
- Theme resolution order: saved choice under the existing storage key, then the device color-scheme preference, then light. A small inline script in the document head applies it before first paint.
- The theme provider keeps its current interface (theme name, theme values, toggle) so no page has to change in step 1. Toggling writes the storage key and flips the root attribute.
- Shim: the theme values object and the exported accent and call-to-action constants now return references to the CSS variables rather than hex values. Every inline style in every page therefore follows the active theme and the new palette with no per-page edits. The shim is temporary and is removed page by page in steps 3 to 5.
- Per-score category colors are removed. Anything that used them falls back to ink and the score color.
- The five scores are displayed in the order SEO, AEO, GEO, AI compatibility, Authority, with sentence-case labels. Backend keys and stored data are unchanged; this is a display mapping only.

### Type, logos and icons

- Schibsted Grotesk (regular through bold) and Spline Sans Mono (regular and medium) are loaded through the framework's font loader, which self-hosts them at build time. Inter is removed.
- The handoff SVG logos replace the old PNG logos. Theme-appropriate files are chosen per ground (ink lockup on light, paper lockup on dark; small cut at 24px and below).
- The favicon becomes the small-cut SVG. The home-screen icon is rendered from the app icon.
- A new 1200 by 630 social preview image is added: the ink lockup and the primary tagline on paper. The existing metadata already points at that path.

### Shared pieces

All new components are styled with token-backed utility classes, work in server components where they have no interaction, and carry visible focus styles. Hover and focus transitions are 150ms ease-out.

- **Button**: variants filled, outlined and quiet; sizes default and small; renders as a link or a button. Medium radius, never pill-shaped. Filled uses action on on-action.
- **Input and Label**: medium radius, raised surface, strong line border, muted placeholder, an error state that pairs the bad tone with a message.
- **Badge**: tones good, warn, bad, neutral. Requires text content; a color-only badge is not possible through its interface.
- **Highlight**: wraps one phrase; square-cornered yellow marker behind on-highlight text in both themes. Optional once-per-visit wipe-in (400ms from the left), off by default, remembered per session, skipped under reduced motion.
- **ScoreBar**: takes a score label and a 0 to 100 value; always score on score-track; shows the label and the number.
- **FixList**: an ordered list of Fixes in rank order. Each Fix has a title and optionally either a points value or a severity. Points render as the highlighted points badge; severity renders as a Badge with its word. Real Reports pass severity only, because the backend ranks Fixes but does not estimate points. Marketing examples may pass points and must sit under an "Example report" label.
- **Table**: tabular figures, row header cells, an option to mark the reader's own row with the soft highlight, horizontal scroll on narrow screens.
- **Endorsement**: "by" in ink-muted plus the Vebitix wordmark file for the current theme, 16px tall, linking to the Vebitix site.

### Header, footer and sidebar

- **Public header**: logo; Product, Pricing, Free tool, Blog; theme toggle as a text button; Log in and an outlined Sign up free button that goes to signup. When the visitor is logged in, those two are replaced by a Dashboard link. Below the phone breakpoint, a Menu button reveals the same links.
- **Public footer**: one fixed footer on every public page. Product: Features, Pricing, llms.txt generator. Learn: Blog, and the existing post on explaining scores to clients. Company: About, Contact, Privacy. Terms is omitted until the draft is complete. Bottom row: copyright and the Endorsement. The per-page footer link configuration is removed.
- **App sidebar**: Dashboard, New scan, Client sites, Competitors, Client reports, Settings, Billing. The five agency items carry a Preview badge while their screens show sample data. AI citations is removed from the nav; its route stays. Account block: Organization name and plan when the user belongs to one, otherwise the user's name and plan, with "Pro plan" shown as is for legacy Pro users. Theme toggle and Sign out sit under the account block. Below the phone breakpoint, the sidebar becomes a top bar with a Menu button.

### Review gallery

- A gallery route shows every shared piece in both themes and every state. It is marked noindex, excluded from the sitemap and `llms.txt`, and returns not found in production builds.

### Pricing and credits report

- Delivered with step 2 as a written note, with no backend changes: how credits are enforced today, what Free, Starter and Agency need from the backend (Site limits instead of credit limits on paid plans), what the legacy Pro plan maps to, and the missing point estimate per Fix.

## Testing Decisions

- Good tests here check what a visitor or crawler can observe from outside the app: the HTTP response, the rendered page, the computed styles. They do not check component internals, class names or the shim.
- The one test seam is the running site. No unit test suite exists and none is added.
- **SEO guard (existing, unchanged)**: the fetch-based indexing check must still pass after each step. Every sitemap URL stays crawlable, self-canonical and indexable; every App Page, including the gallery in development, has noindex and no canonical.
- **Design guard (new, one script)**: a Puppeteer script in the style of the existing full-flow script. For each public route and each app route, at 1280 and 390 px wide, in light and dark, it checks that:
  - the theme attribute is present before first paint (no flash of the wrong theme),
  - no computed style uses the old greens or Inter,
  - keyboard focus shows a visible ring on interactive elements,
  - text contrast is at least 4.5:1,
  - the gallery returns not found in a production build,
  - no mockup runtime markers appear in the served markup.
- **Existing full-flow test**: signup, scan, report, contact and admin must still pass after each step, since the shim changes every page's colors.
- Lint, type check and production build must pass on every commit, as CI already requires.
- Each new component is reviewed visually through the gallery in both themes rather than tested on its own.
- Prior art: the indexing check script and the Puppeteer full-flow script, both run against a local frontend.

## Out of Scope

- Page layouts and copy for every screen (steps 3 to 5): Home, Features, Pricing, Free tool, Blog, Article, About, Contact, Privacy, Terms, Signup, Login, password reset, 404, Dashboard, Scan, Report and all agency screens.
- The client PDF in either form (step 6).
- Any backend change, including billing, plan enforcement, Site limits, point estimates per Fix and password reset endpoints.
- Publishing the Terms page or linking to it.
- Making Billing look as though it takes payments.
- AI citation tracking beyond removing it from the nav.
- The removed testimonial.
- Admin and onboarding layout changes beyond fixing anything the new tokens break.

## Further Notes

- The handoff guide was written without the code. Where it disagrees with the repo about structure, the repo wins; where it disagrees about look or copy, the designs win.
- The default agency brand color in the backend is a green. That belongs to the PDF step, but it should be revisited there, since the old greens are retired.
- The first redesign (green, Inter) is fully replaced by this one. Records of it describe the previous look, not the target.
- Decisions behind this spec were agreed with the owner on 2026-12-22 before any code was written.
