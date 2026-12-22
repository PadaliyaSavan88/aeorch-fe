import type { ReactNode } from 'react';
import AppSidebar, { type AppNavKey } from './AppSidebar';

/** Logged-in layout: sidebar (top bar on phones) beside the page content. */
export default function AppShell({
  active,
  maxWidth = 1080,
  children,
}: {
  active?: AppNavKey;
  maxWidth?: number;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen md:flex">
      <AppSidebar active={active} />
      <main className="min-w-0 flex-1 bg-surface px-6 pb-14 pt-5 md:px-12 md:pb-[72px] md:pt-9">
        <div className="mx-auto" style={{ maxWidth }}>
          {children}
        </div>
      </main>
    </div>
  );
}
