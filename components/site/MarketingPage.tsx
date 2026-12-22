import type { ReactNode } from 'react';
import SiteThemeProvider from './SiteThemeProvider';
import MarketingHeader, { type MarketingNavKey } from './MarketingHeader';
import SiteFooter from './SiteFooter';

/**
 * Frame for every Public Page: header, main and footer inside the .mk scope, whose styles
 * (app/marketing.css) are ported from the redesign mockups.
 */
export default function MarketingPage({ active, children }: { active?: MarketingNavKey; children: ReactNode }) {
  return (
    <SiteThemeProvider>
      <div className="mk">
        <MarketingHeader active={active} />
        <main>{children}</main>
        <SiteFooter />
      </div>
    </SiteThemeProvider>
  );
}
