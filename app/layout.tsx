import type { Metadata } from 'next';
import { Schibsted_Grotesk, Spline_Sans_Mono } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import './globals.css';
import './marketing.css';

const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-schibsted',
  display: 'swap',
});

const splineMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-spline',
  display: 'swap',
});

/**
 * Runs before first paint so the page never flashes the wrong theme. Order: the visitor's
 * saved choice (same localStorage key the toggle has always used), then their system
 * preference, then light. SiteThemeProvider reads the attribute this sets.
 */
const themeScript = `(function(){try{var t=localStorage.getItem('aeorch-theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','light')}})();`;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aeorch.com';
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Aeorch — Free SEO, AEO & GEO Audit Tool | Make Your Website AI-Ready',
    template: '%s | Aeorch',
  },
  description:
    'Aeorch is a free SEO audit tool that scores your website across SEO, AEO, GEO, AI Compatibility and Authority. Make your website AI-ready for ChatGPT, Claude, Perplexity and Google.',
  keywords: [
    'seo audit tool',
    'seo score checker',
    'aeo optimization tool',
    'answer engine optimization audit',
    'seo aeo geo score tool',
    'website seo checker',
    'ai seo tool',
    'seo audit report generator',
    'make website ai ready',
  ],
  authors: [{ name: 'Aeorch' }],
  creator: 'Aeorch',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Aeorch',
    title: 'Aeorch — Free SEO, AEO & GEO Audit Tool',
    description:
      'Score your website across SEO, AEO, GEO, AI Compatibility and Authority. Free SEO audit tool built for the AI era.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Aeorch SEO Audit Tool' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aeorch — Free SEO, AEO & GEO Audit Tool',
    description: 'Score your website across SEO, AEO, GEO, AI Compatibility and Authority.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png', sizes: '48x48' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Aeorch',
  url: siteUrl,
  description: 'Free SEO audit tool that scores websites across SEO, AEO, GEO, AI Compatibility and Authority.',
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: `${siteUrl}/scan?url={search_term_string}` },
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${schibsted.variable} ${splineMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
