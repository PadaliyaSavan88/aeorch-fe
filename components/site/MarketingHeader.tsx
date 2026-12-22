'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSiteTheme } from './SiteThemeProvider';
import Logo from '@/components/site/Logo';
import { Button, ButtonLink } from '@/components/ui/Button';
import { isLoggedIn } from '@/lib/auth';

export type MarketingNavKey = 'free-tool' | 'product' | 'pricing' | 'blog';

const NAV: { key: MarketingNavKey; href: string; label: string }[] = [
  { key: 'product', href: '/features', label: 'Product' },
  { key: 'pricing', href: '/pricing', label: 'Pricing' },
  { key: 'free-tool', href: '/free-tool', label: 'Free tool' },
  { key: 'blog', href: '/blog', label: 'Blog' },
];

const navLink = 'no-underline transition-colors duration-150 hover:text-ink-muted aria-[current=page]:underline aria-[current=page]:underline-offset-[6px]';

/**
 * Public header. Sign up free is outlined so the page's own primary action can be the one
 * filled button. A signed-in visitor gets a single Dashboard link instead of Log in and Sign up.
 */
export default function MarketingHeader({ active }: { active?: MarketingNavKey }) {
  const { themeName, toggleTheme } = useSiteTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  // Read after mount: tokens live in localStorage, which the server can't see.
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => setSignedIn(isLoggedIn()), []);

  const themeLabel = themeName === 'dark' ? 'Light mode' : 'Dark mode';

  return (
    <>
      <header className="mx-auto flex h-20 max-w-[1216px] items-center justify-between gap-6 px-6 md:px-12">
        <Link href="/" aria-label="Aeorch home" className="flex">
          <Logo height={28} label="" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 font-medium md:flex">
          {NAV.map(item => (
            <Link key={item.key} href={item.href} aria-current={item.key === active ? 'page' : undefined} className={navLink}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 font-medium md:flex">
          <Button variant="quiet" size="sm" className="px-1" onClick={toggleTheme}>
            {themeLabel}
          </Button>
          {signedIn ? (
            <ButtonLink href="/dashboard" size="sm">
              Dashboard
            </ButtonLink>
          ) : (
            <>
              <Link href="/login" className={navLink}>
                Log in
              </Link>
              <ButtonLink href="/signup" size="sm">
                Sign up free
              </ButtonLink>
            </>
          )}
        </div>

        <Button size="sm" className="md:hidden" aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen(o => !o)}>
          Menu
        </Button>
      </header>

      {menuOpen && (
        <nav id="site-menu" aria-label="Menu" className="mx-auto flex max-w-[1216px] flex-col px-6 pb-6 text-[20px] font-semibold leading-[48px] md:hidden">
          {NAV.map(item => (
            <Link key={item.key} href={item.href} aria-current={item.key === active ? 'page' : undefined} className={navLink}>
              {item.label}
            </Link>
          ))}
          {signedIn ? (
            <Link href="/dashboard" className={navLink}>
              Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className={navLink}>
                Log in
              </Link>
              <Link href="/signup" className={navLink}>
                Sign up free
              </Link>
            </>
          )}
        </nav>
      )}
    </>
  );
}
