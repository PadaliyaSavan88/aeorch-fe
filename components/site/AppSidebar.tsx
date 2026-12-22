'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSiteTheme } from './SiteThemeProvider';
import { authApi, organizationApi } from '@/lib/api';
import { clearTokens, isLoggedIn } from '@/lib/auth';
import Logo from '@/components/site/Logo';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/components/ui/cn';

/** `citations` stays a valid key for its route, but AI citation tracking is out of the nav until confirmed. */
export type AppNavKey = 'dashboard' | 'scan' | 'agency' | 'competitors' | 'export' | 'settings' | 'billing' | 'citations';

/*
 * `preview` marks screens that are not connected to real data or services yet, so nobody
 * mistakes them for their own. Billing is not connected to payments.
 */
const NAV: { key: AppNavKey; href: string; label: string; preview?: boolean }[] = [
  { key: 'dashboard', href: '/dashboard', label: 'Dashboard' },
  { key: 'scan', href: '/scan', label: 'New scan' },
  { key: 'agency', href: '/agency', label: 'Client sites' },
  { key: 'competitors', href: '/agency/competitors', label: 'Competitors' },
  { key: 'export', href: '/agency/export', label: 'Client reports' },
  { key: 'settings', href: '/agency/settings', label: 'Settings' },
  { key: 'billing', href: '/agency/billing', label: 'Billing', preview: true },
];

const PLAN_LABEL: Record<string, string> = {
  free: 'Free plan',
  pro: 'Pro plan',
  starter: 'Starter plan',
  agency: 'Agency plan',
};

type Account = { name: string; plan: string };

/** Organization name and plan if the user belongs to one; otherwise the user's own name and plan. */
function useAccount(): Account | null {
  const [account, setAccount] = useState<Account | null>(null);
  useEffect(() => {
    if (!isLoggedIn()) return;
    let cancelled = false;
    (async () => {
      try {
        const org = await organizationApi.getMine();
        const o = org.data.data.organization;
        if (!cancelled) setAccount({ name: o.name, plan: PLAN_LABEL[o.plan] ?? o.plan });
        return;
      } catch {
        // 404 means no Organization: fall back to the user.
      }
      try {
        const me = await authApi.me();
        const u = me.data.data;
        if (!cancelled) setAccount({ name: u.name, plan: PLAN_LABEL[u.plan] ?? u.plan });
      } catch {
        // Signed out or offline: show no account block rather than a wrong one.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  return account;
}

const item = 'flex items-center gap-2 rounded-md px-3 py-[10px] font-medium leading-6 no-underline transition-colors duration-150 hover:bg-surface-raised';
const itemOn = 'bg-surface-raised font-semibold shadow-[inset_0_0_0_1px_var(--line)]';

function NavItems({ active }: { active?: AppNavKey }) {
  return (
    <>
      {NAV.map(n => (
        <Link key={n.key} href={n.href} aria-current={n.key === active ? 'page' : undefined} className={cn(item, n.key === active && itemOn)}>
          {n.label}
          {n.preview && <Badge tone="warn">Preview</Badge>}
        </Link>
      ))}
    </>
  );
}

/**
 * Logged-in shell navigation. A sidebar on desktop; a top bar with a Menu button on phones.
 * `active` is optional: drill-down screens such as a Report highlight nothing.
 */
export default function AppSidebar({ active }: { active?: AppNavKey }) {
  const { themeName, toggleTheme } = useSiteTheme();
  const router = useRouter();
  const account = useAccount();
  const [menuOpen, setMenuOpen] = useState(false);
  const themeLabel = themeName === 'dark' ? 'Light mode' : 'Dark mode';

  async function signOut() {
    try {
      await authApi.logout(localStorage.getItem('refreshToken') || undefined);
    } catch {
      // Sign out locally even if the server call fails.
    }
    clearTokens();
    router.push('/');
  }

  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-[232px] shrink-0 flex-col gap-8 overflow-y-auto border-r border-line bg-surface-sunken px-4 pb-5 pt-[26px] md:flex">
        <Link href="/dashboard" aria-label="Aeorch home" className="flex px-3">
          <Logo height={26} label="" />
        </Link>
        <nav aria-label="App" className="flex flex-1 flex-col gap-0.5">
          <NavItems active={active} />
        </nav>
        <div className="flex flex-col gap-1 border-t border-line pt-4">
          {account && (
            <div className="px-3 pb-2">
              <b className="block font-semibold">{account.name}</b>
              <span className="text-small text-ink-muted">{account.plan}</span>
            </div>
          )}
          <Button variant="quiet" size="sm" className="justify-start px-3" onClick={toggleTheme}>
            {themeLabel}
          </Button>
          <button type="button" onClick={signOut} className={cn(item, 'w-full text-left')}>
            Sign out
          </button>
        </div>
      </aside>

      <div className="md:hidden">
        <div className="flex items-center justify-between border-b border-line px-6 py-[14px]">
          <Link href="/dashboard" aria-label="Aeorch home" className="flex">
            <Logo height={26} label="" />
          </Link>
          <Button size="sm" aria-expanded={menuOpen} aria-controls="app-menu" onClick={() => setMenuOpen(o => !o)}>
            Menu
          </Button>
        </div>
        {menuOpen && (
          <nav id="app-menu" aria-label="Menu" className="flex flex-col border-b border-line p-3">
            <NavItems active={active} />
            {account && (
              <div className="px-3 pb-2 pt-3">
                <b className="block font-semibold">{account.name}</b>
                <span className="text-small text-ink-muted">{account.plan}</span>
              </div>
            )}
            <button type="button" onClick={toggleTheme} className={cn(item, 'w-full text-left')}>
              {themeLabel}
            </button>
            <button type="button" onClick={signOut} className={cn(item, 'w-full text-left')}>
              Sign out
            </button>
          </nav>
        )}
      </div>
    </>
  );
}
