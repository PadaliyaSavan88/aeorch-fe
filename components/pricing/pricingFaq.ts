/*
 * Pricing page questions. The visible list and the FAQPage structured data both read from here,
 * so they can't drift apart.
 */
export const PRICING_FAQ: { question: string; answer: string }[] = [
  {
    question: "Can I switch plans later?",
    answer:
      "Yes. Upgrade or downgrade anytime, and billing prorates automatically.",
  },
  {
    question: "What counts as a site?",
    answer:
      "One root domain. Subdomains you monitor separately count as additional sites.",
  },
  {
    question: "What is a page credit?",
    answer:
      "One credit scores one page across all five scores. Free accounts get 20 every month. Starter and Agency have no credit limit, only a limit on the number of sites.",
  },
  {
    question: "Can Starter reports carry my logo?",
    answer:
      "White-label PDFs are part of the Agency plan. Starter reports carry the Aeorch mark.",
  },
];
