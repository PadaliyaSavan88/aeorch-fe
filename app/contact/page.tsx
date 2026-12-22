import type { Metadata } from 'next';
import MarketingPage from '@/components/site/MarketingPage';
import ContactBody from '@/components/contact/ContactBody';
import { CONTACT_FAQ } from '@/components/contact/contactFaq';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeorch.com';

export const metadata: Metadata = {
  title: 'Contact Aeorch',
  description: 'Get in touch with Aeorch for general enquiries, premium plans, bug reports or partnerships.',
  alternates: { canonical: `${siteUrl}/contact` },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Contact', item: `${siteUrl}/contact` },
  ],
};

const webPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Contact Aeorch',
  url: `${siteUrl}/contact`,
  datePublished: '2026-08-18',
  dateModified: '2026-08-18',
};

// Generated from the visible questions so the structured data always matches the page.
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: CONTACT_FAQ.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <MarketingPage>
        <ContactBody />
      </MarketingPage>
    </>
  );
}
