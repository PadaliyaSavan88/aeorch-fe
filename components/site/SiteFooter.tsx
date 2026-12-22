'use client';

import Link from 'next/link';
import { useSiteTheme } from './SiteThemeProvider';
import Logo from '@/components/site/Logo';

/*
 * One footer for every Public Page, built on the mockup markup and the .mk styles.
 * Terms is left out on purpose until the draft terms are complete and reviewed; add it to
 * Company when they are.
 */
const COLUMNS: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: 'Product',
    links: [
      { href: '/features', label: 'Features' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/free-tool', label: 'llms.txt generator' },
    ],
  },
  {
    heading: 'Learn',
    links: [
      { href: '/blog', label: 'Blog' },
      { href: '/blog/explaining-aeo-geo-scores-to-clients', label: 'Explaining scores to clients' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
      { href: '/privacy', label: 'Privacy' },
    ],
  },
];

export default function SiteFooter() {
  const { themeName, toggleTheme } = useSiteTheme();
  return (
    <footer style={{ borderTop: '1px solid var(--ln)' }}>
      <div className="w" style={{ paddingTop: 56, paddingBottom: 40, display: 'flex', flexDirection: 'column', gap: 48 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '40px 64px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 280 }}>
            <Logo height={24} width={133} />
            <span className="mu">Know what to fix first.</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px 72px' }}>
            {COLUMNS.map(col => (
              <div key={col.heading} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <b style={{ fontWeight: 600 }}>{col.heading}</b>
                {col.links.map(link => (
                  <Link key={link.href} className="mu" href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mu sm" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <span>&copy; {new Date().getFullYear()} Aeorch</span>
          <button className="b mb" type="button" style={{ border: 0, padding: 0, height: 44, fontWeight: 500 }} onClick={toggleTheme}>
            {themeName === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
          <a href="https://vebitix.com" style={{ display: 'inline-flex', alignItems: 'baseline', gap: 5, fontSize: 15 }}>
            by
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="vl" src="/logo/vebitix-wordmark.svg" alt="vebitix" style={{ height: 16 }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="vd" src="/logo/vebitix-wordmark-reversed.svg" alt="vebitix" style={{ height: 16 }} />
          </a>
        </div>
      </div>
    </footer>
  );
}
