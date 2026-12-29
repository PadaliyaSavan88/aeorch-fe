/*
 * Home page questions. The visible list and the FAQPage structured data both read from here,
 * so they can't drift apart.
 */
export const HOME_FAQ: { question: string; answer: string }[] = [
  {
    question: 'What is AEO?',
    answer:
      "Answer engine optimization: structuring content so assistants like ChatGPT, Perplexity and Google's AI Overviews can lift out an answer and cite the page it came from.",
  },
  {
    question: 'What is GEO?',
    answer:
      'Generative engine optimization: giving AI models reasons to trust and cite a page, such as depth, named authors, dates and sources.',
  },
  {
    question: 'Is there a free plan?',
    answer:
      'Yes. Every account gets 20 free page credits each month, and one credit scores one page on all five scores. Paid plans have no credit limit, only a limit on sites. The llms.txt generator is free too, with no login.',
  },
  {
    question: 'How is Aeorch different from other SEO audit tools?',
    answer:
      'Most SEO tools check Google signals. Aeorch also checks AEO, GEO and AI compatibility, including whether bots such as GPTBot, ClaudeBot, Google-Extended and PerplexityBot can reach the site.',
  },
];
