import type { Metadata } from 'next';
import MarketingPage from '@/components/site/MarketingPage';
import FreeScanBody from '@/components/free-scan/FreeScanBody';
import { FREE_SCAN_FAQ, FREE_SCAN_STEPS } from '@/components/free-scan/freeScanContent';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeorch.com';
const pageUrl = `${siteUrl}/free-scan`;
const title = 'Free AEO and GEO Checker, No Signup';
const description =
  'Check any page for AI search in seconds. Get SEO, AEO, GEO, AI compatibility and authority scores, plus the three fixes to make first. No signup.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl },
  openGraph: { title, description, url: pageUrl },
};

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Free scan', item: pageUrl },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Aeorch free AEO and GEO checker',
    url: pageUrl,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to check a page for AI search',
    step: FREE_SCAN_STEPS.map(step => ({
      '@type': 'HowToStep',
      name: step.title.replace(/^\d+\.\s*/, ''),
      text: step.text,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FREE_SCAN_FAQ.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  },
];

export default function FreeScanPage() {
  return (
    <>
      {jsonLd.map(data => (
        <script key={data['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
      <MarketingPage>
        <FreeScanBody />
      </MarketingPage>
    </>
  );
}
