import type { Metadata } from 'next';
import MarketingPage from '@/components/site/MarketingPage';
import HomeBody from '@/components/landing/HomeBody';
import { HOME_FAQ } from '@/components/landing/homeFaq';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeorch.com';

export const metadata: Metadata = {
  title: 'Aeorch — Free SEO, AEO & GEO Audit Tool | Make Your Website AI-Ready',
  description:
    "Free SEO audit tool that scores your website across SEO, AEO, GEO, AI Compatibility and Authority. Find out why your site isn't showing in ChatGPT or Perplexity — and fix it.",
  alternates: { canonical: siteUrl },
};

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Aeorch',
  url: siteUrl,
  description: 'Free SEO audit tool for SEO, AEO, GEO, AI Compatibility and Authority scoring.',
};

const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Aeorch SEO Audit Tool',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  description: 'Free SEO audit tool that scores websites across SEO, AEO, GEO, AI Compatibility and Authority.',
  url: siteUrl,
};

const howToJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to audit your website for SEO, AEO and GEO',
  description: 'Get a comprehensive SEO, AEO, GEO, AI Compatibility and Authority score for your website in under 2 minutes.',
  totalTime: 'PT2M',
  tool: [{ '@type': 'HowToTool', name: 'Aeorch free audit tool' }],
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Enter your URL',
      text: 'Paste your website address into Aeorch. It discovers all your pages via sitemap and crawls up to your credit limit.',
      url: `${siteUrl}/#how-it-works`,
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Get your five scores',
      text: 'Within minutes, receive scores for SEO, AEO, GEO, AI Compatibility and Authority — each with detailed issue breakdowns and prioritised recommendations.',
      url: `${siteUrl}/#how-it-works`,
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Fix issues and download AI files',
      text: 'Apply the actionable recommendations and download auto-generated llms.txt and ai-plugin.json files to boost AI discoverability instantly.',
      url: `${siteUrl}/#how-it-works`,
    },
  ],
};

// Generated from the visible questions so the structured data always matches the page.
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={softwareJsonLd} />
      <JsonLd data={howToJsonLd} />
      <JsonLd data={faqJsonLd} />

      <MarketingPage>
        <HomeBody />
      </MarketingPage>
    </>
  );
}
