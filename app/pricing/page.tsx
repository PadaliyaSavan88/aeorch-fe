import type { Metadata } from 'next';
import MarketingPage from '@/components/site/MarketingPage';
import PricingBody from '@/components/pricing/PricingBody';
import { PRICING_FAQ } from '@/components/pricing/pricingFaq';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeorch.com';

export const metadata: Metadata = {
  title: 'Pricing — Aeorch',
  description: 'Simple pricing for agencies. Starter for single-site freelancers, Agency for teams managing client portfolios. Founding pricing locked for your first 6 months.',
  alternates: { canonical: `${siteUrl}/pricing` },
  openGraph: {
    title: 'Pricing — Aeorch',
    description: 'Simple pricing for agencies reporting AI search visibility to clients.',
    url: `${siteUrl}/pricing`,
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Pricing', item: `${siteUrl}/pricing` },
  ],
};

const webPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Pricing — Aeorch',
  url: `${siteUrl}/pricing`,
  datePublished: '2026-08-18',
  dateModified: '2026-08-18',
};

// Generated from the visible questions so the structured data always matches the page.
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: PRICING_FAQ.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <MarketingPage active="pricing">
        <PricingBody />
      </MarketingPage>
    </>
  );
}
