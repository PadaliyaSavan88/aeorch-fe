/*
 * Free tool questions. The visible list and the FAQPage structured data both read from here,
 * so they can't drift apart.
 */
export const FREE_TOOL_FAQ: { question: string; answer: string }[] = [
  {
    question: "Is the generator really free?",
    answer:
      "Yes. No login, no scan credits and no card. Every check is free.",
  },
  {
    question: "What does it check?",
    answer:
      "Whether the major AI bots can reach the site, and whether it already has llms.txt and ai-plugin.json files.",
  },
  {
    question: "What if my site already has these files?",
    answer:
      "You'll see that both are in place, and there is nothing to generate.",
  },
];
