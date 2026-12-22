'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSiteTheme } from './SiteThemeProvider';
import Logo from '@/components/site/Logo';
import { isLoggedIn } from '@/lib/auth';

export type MarketingNavKey = 'free-tool' | 'product' | 'pricing' | 'blog';

const NAV: { key: MarketingNavKey; href: string; label: string }[] = [
  { key: 'product', href: '/features', label: 'Product' },
  { key: 'pricing', href: '/pricing', label: 'Pricing' },
  { key: 'free-tool', href: '/free-tool', label: 'Free tool' },
  { key: 'blog', href: '/blog', label: 'Blog' },
];

const CURRENT = { textDecoration: 'underline', textDecorationThickness: '2px', textUnderlineOffset: '6px' } as const;

/**
 * Public header, built on the mockup markup and the .mk styles (app/marketing.css).
 * Sign up free is outlined so the page's own primary action can be the one filled button.
 * A signed-in visitor gets a single Dashboard link instead of Log in and Sign up.
 */
export default function MarketingHeader({ active }: { active?: MarketingNavKey }) {
  const { themeName, toggleTheme } = useSiteTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  // Read after mount: tokens live in localStorage, which the server can't see.
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => setSignedIn(isLoggedIn()), []);

  return (
    <>
      <header className="w" style={{ height: 80, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
        <Link href="/" aria-label="Aeorch home" style={{ display: 'flex' }}>
          <Logo height={28} label="" />
        </Link>
        <nav className="dn" aria-label="Main" style={{ display: 'flex', alignItems: 'center', gap: 28, fontWeight: 500 }}>
          {NAV.map(item =>
            item.key === active ? (
              <Link key={item.key} href={item.href} aria-current="page" style={CURRENT}>
                {item.label}
              </Link>
            ) : (
              <Link key={item.key} href={item.href}>
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="dn" style={{ display: 'flex', alignItems: 'center', gap: 20, fontWeight: 500 }}>
          <button className="b" type="button" style={{ border: 0, padding: '0 4px', fontWeight: 500 }} onClick={toggleTheme}>
            {themeName === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
          {signedIn ? (
            <Link className="b" href="/dashboard" style={{ height: 44 }}>
              Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" style={{ textDecoration: 'none' }}>
                Log in
              </Link>
              <Link className="b" href="/signup" style={{ height: 44 }}>
                Sign up free
              </Link>
            </>
          )}
        </div>
        <button className="b mb" type="button" style={{ height: 44 }} aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen(o => !o)}>
          Menu
        </button>
      </header>
      {menuOpen && (
        <nav id="site-menu" className="w" aria-label="Menu" style={{ display: 'flex', flexDirection: 'column', paddingBottom: 24, fontSize: 20, lineHeight: '48px', fontWeight: 600 }}>
          {NAV.map(item => (
            <Link key={item.key} href={item.href} aria-current={item.key === active ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
          {signedIn ? (
            <Link href="/dashboard">Dashboard</Link>
          ) : (
            <>
              <Link href="/login">Log in</Link>
              <Link href="/signup">Sign up free</Link>
            </>
          )}
        </nav>
      )}
    </>
  );
}
