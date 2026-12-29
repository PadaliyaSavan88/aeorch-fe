import type { Metadata } from 'next';
import Link from 'next/link';
import MarketingPage from '@/components/site/MarketingPage';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <MarketingPage>
      <section className="w" style={{ paddingTop: 96, paddingBottom: 128, display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start' }}>
        <h1 className="s">This page is <span className="hl">missing</span></h1>
        <p className="ld" style={{ maxWidth: 560 }}>The address may have changed, or the link was mistyped. The error code is 404.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <Link className="b p" href="/">Go to the home page</Link>
          <Link className="b" href="/blog">Read the blog</Link>
        </div>
      </section>
    </MarketingPage>
  );
}
