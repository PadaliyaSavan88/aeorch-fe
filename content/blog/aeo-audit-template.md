---
title: "Free AEO Audit Checklist and Template (47 Checks)"
description: "A free AEO audit checklist with 47 checks across SEO, AEO, GEO, Authority and AI Compatibility. Download the template for Google Sheets or Excel."
publishedAt: "2027-01-05"
author: "Aeorch Team"
category: "AEO"
keywords:
  - "aeo audit checklist"
  - "aeo audit template"
  - "ai search audit spreadsheet"
  - "geo audit template"
  - "llms.txt audit"
  - "ai crawler robots.txt check"
  - "agency aeo audit"
faq:
  - question: "What is an AEO audit template?"
    answer: "An AEO audit template is a spreadsheet of checks that shows whether a website is ready to be read, trusted and quoted by AI answer engines such as ChatGPT, Perplexity and Google AI Overviews. This one has 47 checks grouped into SEO, AEO, GEO, Authority and AI Compatibility, with a column for each result."
  - question: "Is the AEO audit template free?"
    answer: "Yes. It is a free CSV download with no login or email required. Import it into Google Sheets or open it in Excel, then make a copy for each client."
  - question: "How long does a manual AEO audit take with this template?"
    answer: "It depends on the site and on how many page types you sample. Most of the time goes into checking structured data and robots.txt rules page by page. An Aeorch scan fills in the 41 automated checks for you, which leaves the 6 manual checks."
  - question: "Which checks should I fix first?"
    answer: "Start with the High priority rows: AI crawler access in robots.txt, HTTPS, llms.txt, FAQPage structured data, thin pages, and whether key content renders without JavaScript. A blocked crawler or missing page content stops everything else from mattering."
---

This free AEO audit checklist is a 47-check spreadsheet template that shows whether a client's site is ready to be found, read and quoted by AI answer engines. The checks are grouped into the same five categories Aeorch scores: SEO, AEO, GEO, Authority and AI Compatibility. Each check has a manual verification step, a priority and a result column.

**[Download the AEO audit template (CSV, 47 checks)](/templates/aeo-audit-template.csv)**

No login or email needed. To use it in Google Sheets, open a blank sheet and choose File, Import, Upload. It also opens directly in Excel or Numbers.

Agencies adding AEO to their services need a repeatable audit before they can price the work or show progress. A shared template means every client gets the same checks, every team member records results the same way, and the first audit becomes the baseline you report against.

## What Does the AEO Audit Template Include?

The template has one row per check and these columns:

| Column | What it holds |
|---|---|
| Category | SEO, AEO, GEO, Authority or AI Compatibility |
| Check | The pass condition, written so a yes or no answer is clear |
| How to verify manually | Where to look and what to look for |
| Why it matters | One line you can reuse in the client report |
| Priority | High, Medium or Low, based on how much the issue blocks AI visibility |
| Checked automatically by an Aeorch scan | Yes for 41 checks, No (manual) for 6 |
| Result | Pass, Fail or N/A |
| Notes | URLs, screenshots or follow-up tasks |

The checks break down like this:

| Category | Checks | Examples |
|---|---|---|
| SEO | 9 | Title tags, meta descriptions, one H1, canonicals, indexing in Google and Bing |
| AEO | 7 | FAQPage, HowTo, Article and BreadcrumbList schema, question headings, answer-first openings |
| GEO | 7 | Content depth, definition-first sentences, author, date, statistics, outside citations |
| Authority | 8 | About, Contact, Privacy and Terms pages, HTTPS, social links, Organization schema |
| AI Compatibility | 16 | llms.txt, llms-full.txt, ai-plugin.json, 10 AI crawlers in robots.txt, JavaScript rendering |

For the background behind each category, see the [complete website audit checklist](/blog/complete-website-audit-checklist).

## How Do You Run an AEO Audit With the Template?

Run the audit on a sample of page types, not every page. Most problems repeat across a template, so one fix on a template fixes every page that uses it.

1. **Make a copy per client.** Name it with the client and the date so later audits can be compared.
2. **Pick the sample.** Choose the homepage, one service or product page, one blog post, one location page if the client has them, and the About and Contact pages.
3. **Check robots.txt first.** Open `/robots.txt` and work through the 10 crawler rows. If a crawler is blocked, nothing else on the site reaches that engine.
4. **Validate structured data.** Run each sampled page through a schema validator and fill in the AEO and Authority schema rows.
5. **Read the content.** Fill in the GEO rows and the answer-first row by reading each sampled page as a buyer would.
6. **Sort by priority.** Filter for Fail plus High priority. That list is the first month of work.

## Which AEO Checks Matter Most?

AI crawler access matters most, because a blocked crawler cannot read anything else you fix. After that, focus on whether engines can find a clear, quotable answer.

A typical robots.txt rule that blocks OpenAI's main crawler looks like this:

```text
User-agent: GPTBot
Disallow: /
```

These two lines stop GPTBot from crawling any page on the site. A rule under `User-agent: *` blocks every crawler that has no group of its own, so check both kinds of rule. Our guide to [unblocking AI bots in robots.txt](/blog/unblock-ai-bots-robots-txt) covers the safe way to change them.

The High priority rows in the template are:

- Every AI crawler allowed in robots.txt (10 rows)
- Whole site served over HTTPS
- llms.txt present at the site root (see [how to write llms.txt](/blog/how-to-write-llms-txt))
- FAQPage structured data on FAQ content (see the [FAQ schema guide](/blog/faq-schema-markup-guide))
- Key pages indexed, with enough text to cite
- Main questions answered in the first 40 to 60 words
- Key content in the HTML without JavaScript
- Brand mentioned on the third-party sites that AI engines cite in the client's industry

## Why Are 6 Checks Manual?

Some checks need judgment or data from outside the site, so no crawler can mark them pass or fail on its own:

| Manual check | Why it needs a person |
|---|---|
| XML sitemap submitted to Google and Bing | Needs access to the client's webmaster tool accounts |
| Key pages indexed in Google and Bing | Needs site searches in both engines |
| Answer in the first 40 to 60 words | Needs a reader to judge whether the opening answers the question |
| Consistent brand description across profiles | Needs a comparison of the site, LinkedIn, directories and review sites |
| Brand mentioned on sites AI engines cite | Needs prompts run in AI engines to see which domains get cited |
| Key content renders without JavaScript | Needs a view-source check on each page template |

The prompt-based check overlaps with [AI share of voice](/blog/ai-share-of-voice). If you already measure share of voice, use the same prompt run to fill it in.

## How Do You Turn the Audit Into a Client Report?

Lead with the result, not the spreadsheet. Clients want to know where they stand and what happens next.

- **Summarize by category.** Count passes per category and show the five totals.
- **Show the top five fixes.** Pick the five High priority failures with the least effort.
- **Add a competitor view.** Run the same template on two competitors and show where the client trails.
- **Set the baseline.** Save this copy. The next audit uses the same checks, so the change is easy to show.

For a full reporting format, see [agency AI visibility reporting](/blog/agency-ai-visibility-reporting) and [how to explain AEO and GEO scores to clients](/blog/explaining-aeo-geo-scores-to-clients).

## How to Fill the Template Automatically With Aeorch

Aeorch fills in the 41 automated checks for you. Each scan scores the site on SEO, AEO, GEO, AI Compatibility and Authority, then lists the failures ranked by impact and effort.

1. Scan the client's site (1 credit per page scored).
2. Copy each reported issue into the matching template row, or work straight from the ranked fix list.
3. Complete the 6 manual rows yourself.
4. Scan two competitors and compare the five scores side by side.
5. On the Agency plan, export a white-label PDF to send with the template.

Download the template above, then fill it automatically with an Aeorch scan. Every account starts with 20 free page credits. [Start a free scan](/scan).

## Key Takeaways

- The template covers 47 checks across SEO, AEO, GEO, Authority and AI Compatibility
- Check AI crawler access in robots.txt first; a blocked crawler makes other fixes pointless
- Audit a sample of page types, because most issues repeat across a page template
- An Aeorch scan fills in 41 of the 47 checks; 6 still need a person

## Further Reading

- [The Complete SEO, AEO, GEO Audit Checklist](/blog/complete-website-audit-checklist)
- [Is Your Site Blocked From GPTBot or ClaudeBot?](/blog/check-ai-crawler-access)
- [10 Common AEO Mistakes Hurting Your AI Visibility](/blog/common-aeo-mistakes)
- [llmstxt.org: The llms.txt proposal](https://llmstxt.org/)
- [Schema.org validator](https://validator.schema.org/)
