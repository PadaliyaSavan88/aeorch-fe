---
title: "AI Share of Voice: How to Measure Competitors in AI Search"
description: "AI share of voice is the percentage of AI answers that mention your brand versus competitors. Here is the formula and a manual method for agencies."
publishedAt: "2027-01-05"
author: "Aeorch Team"
category: "GEO"
keywords:
  - "ai share of voice"
  - "share of voice in chatgpt"
  - "ai search competitor analysis"
  - "llm brand visibility"
  - "perplexity share of voice"
  - "generative engine optimization metrics"
  - "ai visibility benchmark"
faq:
  - question: "What is AI share of voice?"
    answer: "AI share of voice is the percentage of AI-generated answers to a fixed set of prompts that mention or cite a brand, compared with the competitors you track. It shows how often ChatGPT, Perplexity, Gemini or Google AI Overviews name a client instead of a rival."
  - question: "How do you calculate AI share of voice?"
    answer: "Run the same prompt set in each AI engine, count how many times each tracked brand is mentioned, then divide the client's mentions by the total mentions of all tracked brands and multiply by 100. Calculate it per engine as well as overall, because the engines often disagree."
  - question: "How many prompts do I need to measure AI share of voice?"
    answer: "Start with 15 to 25 prompts per client that reflect real buying questions, grouped by intent. Fewer than that and one odd answer swings the result. Keep the prompt set fixed between measurements so changes reflect the market, not the prompts."
  - question: "Is AI share of voice the same as an AEO score?"
    answer: "No. An AEO or GEO score measures whether a site is built so AI engines can read, trust and quote it. Share of voice measures whether engines actually mention the brand today. The score is a leading indicator; share of voice is the outcome."
---

AI share of voice is the percentage of AI answers to a fixed set of buyer prompts that mention your client, compared with the competitors you track. To measure it, run 15 to 25 prompts in ChatGPT, Perplexity, Gemini and Google AI Overviews, count brand mentions, and divide the client's count by the total for all tracked brands.

Clients have started asking a new question in reporting calls: "When someone asks ChatGPT for a provider like us, who does it name?" Ranking reports do not answer that. Share of voice does, and it is the clearest way to show a client where they stand against named competitors in AI search.

The catch is that AI answers vary from run to run, differ by engine, and change as models update. A share of voice number is only useful if the method behind it is consistent. This guide gives you that method, plus an honest view of what the metric can and cannot tell you.

## What Is AI Share of Voice?

AI share of voice measures how often a brand appears in AI-generated answers relative to its competitors, across a defined set of prompts and engines. It is the AI search version of the classic share of voice metric from advertising and organic search.

There are three common ways to count it. Pick one and keep it for every report:

| Variant | What you count | Best for |
|---|---|---|
| Mention share | Any time the brand is named in the answer text | Awareness: is the client in the conversation at all? |
| Citation share | Any time the brand's own domain is linked as a source | Traffic potential: engines that show sources (Perplexity, AI Overviews) |
| Weighted share | Mentions scored by position (first named counts more) | Recommendation prompts where order matters ("best X in Y") |

Most agencies start with mention share because it works on every engine, including answers that show no links.

## How Do You Calculate AI Share of Voice?

Divide the client's mentions by the total mentions of every tracked brand, then multiply by 100.

**Share of voice = (client mentions / total mentions of all tracked brands) x 100**

Here is a worked example with made-up numbers for one engine and 20 prompts. The client and three competitors are tracked:

| Brand | Mentions in 20 answers | Share of voice |
|---|---|---|
| Client | 6 | 6 / 40 = 15% |
| Competitor A | 18 | 45% |
| Competitor B | 11 | 27.5% |
| Competitor C | 5 | 12.5% |
| **Total** | **40** | **100%** |

Two details matter. First, only count the brands you chose to track, otherwise every directory and publisher the engine names dilutes the number. Second, calculate it per engine before you average. A client at 40% in Perplexity and 5% in ChatGPT has a different problem from a client at 22% in both.

## How Do You Measure It Manually Across AI Engines?

You do not need a paid tracker to get a first baseline. You need a fixed prompt set, a clean browser, and a spreadsheet.

### Step 1: Pick the competitors

Track 3 to 5 competitors per client. Include the business competitors the client names, and also the sites that AI engines actually cite for the client's topics, such as directories, review platforms and publishers. These "answer competitors" often take more of the share than direct rivals.

### Step 2: Build the prompt set

Write 15 to 25 prompts that a real buyer would type, grouped by intent:

- **Discovery:** "What are the best [service] providers in [city]?"
- **Comparison:** "[Client] vs [Competitor A]: which is better for [use case]?"
- **Problem:** "How do I fix [problem the client solves]?"
- **Validation:** "Is [Client] a good choice for [use case]?"

Avoid putting the client's name in discovery and problem prompts. Those prompts test whether the engine names the client unprompted, which is the point.

### Step 3: Run each prompt in each engine

Run the full set in ChatGPT, Perplexity, Gemini and Google (for AI Overviews). Use a logged-out or fresh session where you can, so past chats and personalization do not skew answers. Record the date, engine, prompt, every tracked brand mentioned, their order, and any cited URLs.

### Step 4: Repeat to smooth out variance

AI answers are not deterministic. Run each prompt at least twice per measurement, or on two different days in the same week, and count a brand as present if it appears in either run. Write this rule down so the next measurement uses the same one.

### Step 5: Calculate and compare

Work out share of voice per engine and overall, then compare with the previous period. A useful client view is one row per engine and one column per brand.

| Engine | Client | Competitor A | Competitor B | Competitor C |
|---|---|---|---|---|
| ChatGPT | | | | |
| Perplexity | | | | |
| Gemini | | | | |
| Google AI Overviews | | | | |

## What Are the Limits of AI Share of Voice?

Share of voice tells you whether a brand is being mentioned. It does not tell you why, and it has real measurement limits you should explain to clients up front:

- **Sampling noise:** 20 prompts is a small sample. A move from 15% to 20% may be noise, not progress.
- **Personalization and location:** answers vary by account history, location and device. Your sample is one view, not the whole market.
- **Model updates:** an engine update can move every brand's share overnight with no change on the client's site.
- **Prompt bias:** whoever writes the prompts shapes the result. Fix the set and only change it deliberately, with a note in the report.
- **No cause:** a low share does not show which part of the site or brand is the problem.

That last limit is why share of voice works best next to a site audit.

## How Does Share of Voice Relate to AEO and GEO Scores?

Audit scores predict whether a site can be cited. Share of voice measures whether it is.

An [AEO score](/blog/what-is-aeo-score) or [GEO score](/blog/what-is-geo-score) checks the things an engine needs before it can quote a page: crawler access, structured data, clear answers, authorship, dates and authority signals. Share of voice is the outcome that those inputs feed into, along with things outside the site, such as reviews and third-party mentions.

Used together, they answer the two questions clients actually ask:

| Situation | What it usually means | What to do |
|---|---|---|
| Low score, low share | The site is hard for engines to read or trust | Fix the audit issues first, starting with [crawler access](/blog/check-ai-crawler-access) |
| High score, low share | The site is ready, but the brand lacks outside mentions | Work on third-party coverage and [citation-friendly content](/blog/optimize-content-for-ai-citations) |
| Low score, high share | The brand is strong despite the site | Fix the site to protect the position |
| High score, high share | Healthy | Keep the prompt set and keep measuring |

If a competitor wins the share, scan them too. Comparing their five scores against your client's usually shows the structural gaps behind the result. Our guide to [comparing client AI visibility against competitors](/blog/compare-client-ai-visibility-against-competitors) walks through that process, and [why ChatGPT is not citing a client's site](/blog/chatgpt-not-citing-client-site) covers the most common causes.

## How to Do This With Aeorch

Aeorch does not run prompts against AI engines, so measure share of voice with the manual method above or a prompt tracker. Aeorch covers the other half: why the client is or is not being cited.

1. Scan the client's site to get SEO, AEO, GEO, AI Compatibility and Authority scores plus a ranked fix list.
2. Scan the competitors that took the most share in your prompt run.
3. Put them side by side in the competitor comparison view to see which categories the client trails in.
4. Fix the highest-impact items first, then re-measure share of voice with the same prompt set.
5. Report both numbers together: the score shows the work done, the share shows the result. See [how to explain AEO and GEO scores to clients](/blog/explaining-aeo-geo-scores-to-clients).

Run a free scan to see your AEO, GEO and competitor gaps. Every account starts with 20 free page credits. [Start a free scan](/scan).

## Key Takeaways

- AI share of voice is a client's share of brand mentions across a fixed prompt set, compared with tracked competitors
- Calculate it per engine first; ChatGPT, Perplexity, Gemini and AI Overviews often disagree
- Use 15 to 25 buyer prompts, run each at least twice, and keep the set fixed between reports
- Share of voice shows the outcome; AEO and GEO scores show the causes you can fix

## Further Reading

- [How to Compare a Client's AI Visibility Against Competitors](/blog/compare-client-ai-visibility-against-competitors)
- [How Agencies Report AI Search Visibility to Clients](/blog/agency-ai-visibility-reporting)
- [What Is an AEO Score and How Is It Calculated?](/blog/what-is-aeo-score)
- [What to Tell a Client When ChatGPT Doesn't Cite Their Site](/blog/chatgpt-not-citing-client-site)
- [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [OpenAI: Overview of OpenAI crawlers](https://platform.openai.com/docs/bots)
