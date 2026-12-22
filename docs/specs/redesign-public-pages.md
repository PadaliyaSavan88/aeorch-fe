# Spec: highlighter redesign, public pages (step 3)

Status: ready for implementation. Builds on step 1 (foundations) and step 2 (shared pieces). Vocabulary follows `CONTEXT.md`. Source designs: the "Public site" page of the Aeorch redesign canvas.

**Merge gate:** the pages use the designs' pricing copy exactly as drawn (owner decision, 2026-12-22). That copy promises unlimited page credits on paid plans, monthly re-scans and score-drop alerts, which the app does not do yet. This work must not merge to `main` until the backend changes listed in `pricing-and-credits-gap.md` are done, or until the owner explicitly approves shipping the copy ahead of them.

## Problem Statement

After steps 1 and 2 the public site has the new colors, type, logo, header and footer, but every page body still has the old layout and old copy. Visitors land on pages that look nothing like the approved designs: centered hero sections with glows, grids of icon cards, uppercase eyebrow labels, and copy that predates the agency positioning. The owner reviewed the result and found the public pages "not even close" to the canvas.

## Solution

Rebuild every public page body to match its design on the canvas pixel for pixel, at 1280 and 390 px wide, in light and dark: layout, spacing, type, and copy as drawn. Pages are assembled from the step 2 shared pieces. Each page keeps its search metadata, structured data and URLs unchanged, so the redesign costs nothing in search.

Where a design shows content the site generates for real (blog posts, article bodies), the real content is used and the layout around it matches the design.

## User Stories

1. As a first-time visitor, I want the home page to lead with "Prove your clients are visible in AI search.", so that I know in one line what Aeorch is for.
2. As a first-time visitor, I want one phrase of the main heading marked with the highlight, wiping in once per visit, so that my eye goes to the point.
3. As a visitor who prefers reduced motion, I want the heading highlight to simply be there, so that nothing moves.
4. As a visitor, I want to type a website address straight into the home page hero and start a free scan, so that I can try the product without hunting.
5. As a visitor, I want to see an example report panel in the first screen, labelled "Example report", so that I see the product rather than a promise.
6. As a visitor, I want the example "What to fix first" list to show the points each fix is worth, so that I understand how fixes are ranked.
7. As a visitor, I want a chart that places every issue by impact and ease, with the top three marked, so that I see how Aeorch picks the few that matter.
8. As a visitor, I want the five scores explained in order, each with what it checks and an example bar, so that I learn what SEO, AEO, GEO, AI compatibility and Authority mean.
9. As a visitor, I want acronyms explained the first time they appear on a page, so that I am not lost in jargon.
10. As an agency owner, I want an example competitor comparison table with my client's row highlighted, so that I see how I would show where a client stands.
11. As an agency owner, I want to see what a White-label report looks like with "Your logo" in place, so that I know the report can carry my brand.
12. As a visitor, I want a dark band introducing the free llms.txt generator with a sample file, so that I can try something useful without signing up.
13. As a price-conscious visitor, I want the three plans summarized on the home page with the Agency plan highlighted, so that I can see cost at a glance.
14. As a visitor, I want the home page questions (AEO, GEO, free plan, how Aeorch differs) in an expandable list, so that I get answers without leaving the page.
15. As a search engine, I want the home page FAQ structured data to keep matching the visible questions, so that rich results stay valid.
16. As a visitor on the Product page, I want the old Free and Premium pricing block gone, so that pricing is explained in one place only.
17. As a visitor on the Product page, I want the product shown through real report panels and lists rather than icon card grids, so that I see what I would get.
18. As a visitor on the Pricing page, I want Free, Starter and Agency laid out exactly as designed, with the recommended plan marked, so that I can compare and choose.
19. As a visitor on the Pricing page, I want plan details that agree with every other page, so that I trust the numbers.
20. As a visitor on the Pricing page, I want a link to the terms wherever limits are listed in full, once the terms are published, so that I know plan details can change.
21. As a visitor on the Pricing page on a phone, I want the plans stacked in a readable order, so that I can compare on a small screen.
22. As a visitor on the Free tool page, I want to enter a site and get its llms.txt check and generated file, as today, in the new layout, so that the tool still works.
23. As a visitor on the Free tool page, I want the generated file in a monospace block I can copy, so that I can use it straight away.
24. As a reader on the Blog page, I want every existing post listed in the new layout, so that nothing I could find before disappears.
25. As a reader, I want to filter posts by score, with labels in sentence case, so that I can find posts on the topic I care about.
26. As a reader of an Article, I want the new article layout with the post's own title, date, author, body and FAQ, so that reading is comfortable.
27. As a search engine, I want every blog URL, title, description, canonical and FAQ structured data to stay exactly as they are, so that rankings are kept.
28. As a visitor on the About page, I want the redesigned About page with the "Aeorch by Vebitix" endorsement, so that I know who makes it.
29. As a visitor on the Contact page, I want the redesigned contact form to send messages exactly as today, so that I can still reach the team.
30. As a visitor who makes a mistake in the contact form, I want errors that say what went wrong and what to do, so that I can fix it.
31. As a visitor on the Privacy page, I want the redesigned layout with the policy wording unchanged, so that the legal text stays as approved.
32. As a phone user, I want every public page to match its phone layout, so that the site is as clear on a phone as on a laptop.
33. As a dark-mode user, I want every public page to match its dark design, so that dark mode is a first-class theme.
34. As a keyboard user, I want every link, button, form field and FAQ toggle on these pages to be reachable and visibly focused, so that I can use the site without a mouse.
35. As a low-vision visitor, I want all text on these pages to meet 4.5:1 contrast, so that I can read it.
36. As the owner, I want sample data on marketing pages labelled "Example", so that nobody mistakes it for a real client's result.
37. As the owner, I want the removed Jordan Reyes testimonial to stay out, so that no unapproved quote is published.
38. As the owner, I want no Terms link on live pages until the draft is complete and reviewed, so that no unfinished legal text is published.
39. As the owner, I want the page titles, descriptions, Open Graph data and structured data of every public page to stay as they are, so that the redesign costs nothing in search.
40. As the owner, I want `llms.txt`, `robots.txt`, the sitemap and analytics to keep working, so that AI crawlers and measurement are unaffected.
41. As the owner, I want one commit per page, so that I can review each page against its design on its own.
42. As the owner, I want a visual comparison against each design that fails when a page drifts, so that "pixel perfect" is checked, not claimed.
43. As a developer, I want pages built from the shared components rather than inline styles, so that the shim from step 1 can be removed from these pages.
44. As a developer, I want the old landing, features and pricing body components removed once their pages are rebuilt, so that no dead code is left.
45. As the owner, I want this work held from `main` until the pricing promises are true or I approve them, so that the site never promises what the app does not do without my say-so.

## Implementation Decisions

### Scope and order

- Pages, in build order, one commit each: Home (with its dark and phone designs), Product, Pricing (with its phone design), Free tool, Blog, Article, About, Contact, Privacy.
- Sign up, Log in, Not found, Terms and password reset are step 4 and are not part of this spec.

### Fidelity

- Pixel perfect means: layout, spacing, type sizes and weights, line heights, colors, radii, borders and copy match the design at 1280 px and 390 px wide, in light and dark.
- Copy is taken from the designs as drawn, including the pricing and plan copy (option b).
- Exceptions, where the design yields:
  - Real generated content beats sample content: the Blog list shows the real posts and the Article page shows the real post. The layout around them matches the design.
  - Privacy keeps its current wording; only its layout and type follow the design.
  - Anything the design links to that is not live (Terms) is left out until it is.
  - Sample data stays labelled "Example" as in the designs.
- Mockup-only artifacts are not copied: the mockups' runtime, template tags, sample-data generators and image placeholders. The impact-and-ease chart's scattered points are drawn from a fixed, deterministic set so the page renders the same every time.

### Structure

- Each page body is rebuilt from the step 2 shared pieces (Button, Field, Badge, Highlight, ScoreBar, FixList, Table, Endorsement) and token-backed utility classes. Page-specific sections live alongside the page; anything used by two or more pages moves to the shared pieces.
- The content width, gutters and section spacing follow the designs (1216 px wide with 48 px gutters on desktop, 24 px on phones; 96 px between sections on desktop, 64 px on phones).
- The marketing-page FAQ uses native disclosure elements, matching the design, and its structured data is generated from the same question list so the two cannot drift.
- Rebuilt pages stop using the step 1 shim. The old landing, features, pricing, free tool, about, contact, privacy and blog body components are replaced and deleted.
- The home page hero form sends the entered address into the existing scan flow: to sign up for logged-out visitors, carrying the address through, and to the scan page for signed-in visitors.

### Decisions made during the build

- The mockups' shared stylesheet is ported once, scoped to the public pages and aliased to the design tokens, and each page is built from the mockup's own markup, so spacing and type come from the design rather than being re-derived. Header and footer are rebuilt on the same markup.
- The mockups' responsive rules are container queries (the canvas embeds pages in frames); on the site they are media queries, because the public pages always span the window.
- Reduced motion now turns transitions off instead of shortening them to 0.01ms. Because transition-property defaults to all, the shortened duration turned every style change into a transition, and Chrome could leave a stale frame painted (seen as highlighted heading text drawn too small).
- Tailwind's base reset changes box sizing and margins; the public-page scope restores the browser defaults the mockups were drawn with.
- The Pricing note keeps its sentence but leaves out the "Read the terms" link, like the footer's Terms link, until the terms are published.
- Free tool: the design's labelled example result shows until a check runs; a real check replaces it with that site's results and generated files. A bot that robots.txt doesn't mention is shown as Allowed.
- Article: the post's own Markdown fills the design. "Key Takeaways" moves into the highlighted box, "Further Reading" becomes "Read next", the "Answer Box:" heading label is not shown, and the post FAQ stays visible under "Questions" because its FAQPage structured data must match visible content. Post headings stay as written (Title Case); rewriting posts is out of scope.
- Contact: the subject "Premium plan enquiry" becomes "Agency plan question", as designed; the backend accepts any subject.
- The home hero form sends the address to sign-up (which forwards to the scan page with it) or straight to the scan page when signed in.
- HowTo and FAQPage structured data on Home, Pricing, Free tool and Contact is generated from the same lists the page shows.

### What must not change

- Every page's metadata: title, description, keywords, canonical, Open Graph and Twitter data.
- Every page's structured data, except where the visible FAQ questions change, in which case the FAQ structured data follows the visible questions exactly.
- Every URL, including all blog post URLs, and the sitemap and `llms.txt` contents for these pages.
- The free tool's and the contact form's behavior and API calls.

## Testing Decisions

- Good tests here observe the site from outside, as a visitor or crawler would: screenshots, HTTP responses, computed styles. They do not inspect components.
- **Visual comparison (new, one seam):**
  - Reference images are produced from the design mockups themselves by a small local renderer that runs each mockup's own script and expands its templates, then captures it in headless Chrome at 1280 and 390 px wide, in light and dark. References are committed so changes to them are reviewed.
  - A comparison script captures each running page at the same sizes and themes, compares it pixel by pixel with its reference, fails above a small mismatch threshold, and writes a diff image for review.
  - Pixel match applies to the fixed-copy pages: Home, Product, Pricing, Free tool, About, Contact, Privacy (its wording matches the design word for word).
  - Rows are aligned with a diff before comparing, so an intended change costs only its own height instead of shifting every row below it. The left-out Terms link (one 34px footer row) is allowed for in rows, and the threshold is 1% of the page beyond that.
  - Blog and Article are compared on their frame only (header band, and footer band aligned the same way), because their content is real rather than the mockups' sample content. Their bodies were reviewed side by side against the design.
  - A page that fails is captured once more before it counts, since a dev server can serve a page mid-compile.
- **Existing guards, unchanged:** the indexing check (titles, canonicals, indexability, App Pages noindex) and the design check (theme before first paint, retired colors, contrast, focus) must pass after every page.
- Lint, type check and production build pass on every commit.
- Prior art: the indexing check script and the Puppeteer design check and full-flow scripts.

## Out of Scope

- Step 4 pages: Sign up, Log in, Not found, Terms, password reset.
- App screens (step 5) and the client PDF (step 6).
- Any backend change, including the pricing and credit changes the merge gate depends on.
- Publishing or linking the Terms page.
- Rewriting blog post content or changing any post's frontmatter.
- Changing Privacy wording.

## Step 4: sign-in screens and the missing page

Log in, Sign up and the missing page (404) follow the same method: the mockups' markup on the ported stylesheet, compared pixel for pixel by the visual check.

- Log in and Sign up keep their behaviour: email and password, Google sign-in, the referral code from `?ref=` (shown as a notice, since the design has no state for it) and the scan address from `?url=`. Errors show next to each field, and a failed request shows one message above the form.
- Sign up says "you agree to our privacy policy" without the terms, and Log in has no "Forgot password?" link: password reset needs a backend that can send email, which does not exist yet. The Forgot password and New password screens wait for that decision.
- The missing page uses the public header and footer and is not indexed.
- Agreed departures from the design are removed from the reference screenshots themselves (the Terms links, the reset link), so the visual check allows no rows by default and short pages compare exactly. Reference pages fill the window, as the site's pages do.

## Further Notes

- The designs' "Example" panels use sample sites (clientsite.com, competitor-a.com). They stay sample data, clearly labelled, never presented as a real client.
- If a design and the brand rules disagree, raise it with the owner rather than choosing silently.
- Decisions behind this spec were agreed with the owner on 2026-12-22.
