/*
 * Steps and questions on the free scan page. The visible lists and the HowTo and FAQPage
 * structured data both read from here, so they can't drift apart.
 */
export const FREE_SCAN_STEPS = [
  { title: '1. Paste a page address', text: 'Your home page is a good start. Any public page works.' },
  { title: '2. Aeorch reads the page', text: "It runs the same checks as a full scan, and looks at the site's robots.txt and llms.txt." },
  { title: '3. See what to fix first', text: 'You get five scores and the three fixes that matter most on that page.' },
];

export const FREE_SCAN_FAQ: { question: string; answer: string }[] = [
  {
    question: 'Is this scan really free?',
    answer: 'Yes. No signup, no card and no credits. You can scan five pages an hour.',
  },
  {
    question: 'What do the five scores mean?',
    answer:
      'SEO covers the basics search engines read. AEO (answer engine optimization) covers how easily an assistant can lift an answer from the page. GEO (generative engine optimization) covers depth, authorship and sources. AI compatibility covers whether AI bots can reach the site. Authority covers signs that a real organization is behind it.',
  },
  {
    question: 'Does it check my whole site?',
    answer:
      'No, it scores the one page you enter. A free account scans up to 20 pages a month and gives you the full list of fixes, your scan history and a PDF report.',
  },
  {
    question: 'Does it ask ChatGPT about my business?',
    answer:
      'No. It checks whether AI engines can reach, read and cite the page. It does not run live prompts, and a high score does not guarantee a citation.',
  },
  {
    question: 'Do you keep my results?',
    answer: 'No. Results are shown once and not saved. Create a free account to keep a history.',
  },
];
