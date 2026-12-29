import type { Metadata } from 'next';
import MarketingPage from '@/components/site/MarketingPage';
import FreeToolBody from '@/components/free-tool/FreeToolBody';
import { FREE_TOOL_FAQ } from '@/components/free-tool/freeToolFaq';
import { FREE_TOOL_STEPS } from '@/components/free-tool/freeToolSteps';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeorch.com';

export const metadata: Metadata = {
  title: 'Free llms.txt Generator — Aeorch',
  description: 'Generate an llms.txt and ai-plugin.json starter template for any domain, free, no login required.',
  alternates: { canonical: `${siteUrl}/free-tool` },
  openGraph: {
    title: 'Free llms.txt Generator — Aeorch',
    description: 'Generate an llms.txt and ai-plugin.json starter template for any domain, free, no login required.',
    url: `${siteUrl}/free-tool`,
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Free Tool', item: `${siteUrl}/free-tool` },
  ],
};

const webPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Free llms.txt Generator — Aeorch',
  url: `${siteUrl}/free-tool`,
  datePublished: '2026-08-18',
  dateModified: '2026-08-18',
};

// Generated from the visible steps so the structured data always matches the page.
const howToJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to generate an llms.txt file for your site',
  step: FREE_TOOL_STEPS.map(step => ({
    '@type': 'HowToStep',
    name: step.title.replace(/^\d+\.\s*/, ''),
    text: step.text,
  })),
};

// Generated from the visible questions so the structured data always matches the page.
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FREE_TOOL_FAQ.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export default function FreeToolPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <MarketingPage active="free-tool">
        <FreeToolBody />
      </MarketingPage>
    </>
  );
}
