'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogOut, Sun, Moon } from 'lucide-react';
import { useSiteTheme } from './SiteThemeProvider';
import { authApi } from '@/lib/api';
import { clearTokens } from '@/lib/auth';
import Logo from '@/components/site/Logo';

export type AppNavKey = 'dashboard' | 'agency' | 'competitors' | 'citations' | 'export' | 'settings' | 'billing';

const NAV: { key: AppNavKey; href: string; label: string; badge?: string }[] = [
  { key: 'dashboard', href: '/dashboard', label: 'Dashboard' },
  { key: 'agency', href: '/agency', label: 'Multi-site' },
  { key: 'competitors', href: '/agency/competitors', label: 'Competitors' },
  { key: 'citations', href: '/agency/citations', label: 'AI Citations' },
  { key: 'export', href: '/agency/export', label: 'Export' },
  { key: 'settings', href: '/agency/settings', label: 'Settings' },
  { key: 'billing', href: '/agency/billing', label: 'Billing' },
];

function Badge({ text }: { text: string }) {
  return (
    <span
      style={{
        fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em',
        color: 'var(--warn)', background: 'var(--warn-soft)', padding: '2px 6px', borderRadius: 4, marginLeft: 8,
      }}
    >
      {text}
    </span>
  );
}

/**
 * Logged-in "portal" shell. Sits on the sunken surface and follows the active theme.
 * Restyled in full in redesign step 2.
 *
 * `active` is optional: drill-down flows (e.g. /scan, /report/[id]) intentionally render
 * with no nav item highlighted, since they're not themselves a top-level section.
 */
export default function AppSidebar({ active }: { active?: AppNavKey }) {
  const { themeName, toggleTheme } = useSiteTheme();
  const router = useRouter();

  async function handleSignOut() {
    try {
      const refresh = localStorage.getItem('refreshToken') || undefined;
      await authApi.logout(refresh);
    } catch {}
    clearTokens();
    router.push('/');
  }

  return (
    <aside
      style={{
        width: 220, flexShrink: 0, background: 'var(--surface-sunken)', color: 'var(--ink)', borderRight: '1px solid var(--line)',
        padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: 4,
        position: 'sticky', top: 0, height: '100vh', overflowY: 'auto',
      }}
    >
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 8px 24px' }}>
        <Logo height={24} />
      </Link>

      {NAV.map(item =>
        item.key === active ? (
          <div
            key={item.key}
            style={{ display: 'flex', alignItems: 'center', padding: '10px 12px', borderRadius: 6, fontSize: 13.5, fontWeight: 600, color: 'var(--ink)', background: 'var(--surface-raised)', boxShadow: 'inset 0 0 0 1px var(--line)' }}
          >
            {item.label}
            {item.badge && <Badge text={item.badge} />}
          </div>
        ) : (
          <Link
            key={item.key}
            href={item.href}
            className="flex items-center transition-colors hover:!bg-surface-raised hover:!text-ink"
            style={{ padding: '10px 12px', borderRadius: 6, fontSize: 13.5, fontWeight: 500, color: 'var(--ink-muted)' }}
          >
            {item.label}
            {item.badge && <Badge text={item.badge} />}
          </Link>
        ),
      )}

      <button
        onClick={handleSignOut}
        className="flex items-center gap-2 transition-colors hover:!text-ink"
        style={{
          marginTop: 'auto', background: 'none', border: 'none', color: 'var(--ink-muted)',
          padding: '8px 12px', fontSize: 12.5, fontWeight: 500, cursor: 'pointer', textAlign: 'left',
        }}
      >
        <LogOut className="w-3.5 h-3.5" /> Sign out
      </button>

      <button
        onClick={toggleTheme}
        className="flex items-center gap-2 transition-colors hover:!border-ink hover:!text-ink"
        style={{
          background: 'none', border: '1px solid var(--line-strong)', color: 'var(--ink-muted)',
          padding: '8px 12px', borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: 'pointer',
        }}
      >
        {themeName === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
        {themeName === 'dark' ? 'Light mode' : 'Dark mode'}
      </button>
    </aside>
  );
}
