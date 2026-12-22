'use client';

import Link from 'next/link';
import { useSiteTheme } from './SiteThemeProvider';
import Logo from '@/components/site/Logo';
import { Button } from '@/components/ui/Button';
import { Endorsement } from '@/components/ui/Endorsement';

/*
 * One footer for every Public Page. Terms is left out on purpose until the draft terms are
 * complete and reviewed; add it to Company when they are.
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
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1216px] flex-col gap-12 px-6 pb-10 pt-14 md:px-12">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-10">
          <div className="flex max-w-[280px] flex-col gap-[14px]">
            <Logo height={24} />
            <span className="text-ink-muted">Know what to fix first.</span>
          </div>
          <div className="flex flex-wrap gap-x-[72px] gap-y-8">
            {COLUMNS.map(col => (
              <div key={col.heading} className="flex flex-col gap-2">
                <p className="font-semibold">{col.heading}</p>
                {col.links.map(link => (
                  <Link key={link.href} href={link.href} className="text-ink-muted no-underline transition-colors duration-150 hover:text-ink">
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 text-small text-ink-muted">
          <span>&copy; {new Date().getFullYear()} Aeorch</span>
          <Button variant="quiet" size="sm" className="text-ink-muted md:hidden" onClick={toggleTheme}>
            {themeName === 'dark' ? 'Light mode' : 'Dark mode'}
          </Button>
          <Endorsement />
        </div>
      </div>
    </footer>
  );
}
