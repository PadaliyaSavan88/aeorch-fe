export type SiteThemeName = 'dark' | 'light';

export interface SiteThemeTokens {
  bg: string;
  card: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
}

/*
 * Transitional shim for the highlighter redesign.
 *
 * Colors now live in CSS variables (app/globals.css) that switch with <html data-theme>.
 * These exports keep their old names but return references to those variables, so every
 * page still written with inline styles follows the new palette and the active theme
 * without per-page edits. Pages drop these imports as they are rebuilt with components/ui.
 *
 * Because the values are var() references, never append hex alpha digits to them
 * (`${theme.border}88` produces an invalid color). Use withAlpha() instead.
 */
const TOKENS: SiteThemeTokens = {
  bg: 'var(--surface)',
  card: 'var(--surface-raised)',
  border: 'var(--line)',
  textPrimary: 'var(--ink)',
  textSecondary: 'var(--ink-muted)',
};

/** Both entries are identical on purpose: the active theme is chosen by CSS, not by JS. */
export const SITE_THEMES: Record<SiteThemeName, SiteThemeTokens> = { dark: TOKENS, light: TOKENS };

/** Former bright-green accent. Now the action color: ink on light, yellow on dark. */
export const SITE_ACCENT = 'var(--action)';
export const SITE_ACCENT_HOVER = 'var(--action)';

/** Former deep-green call-to-action fill. Pair with SITE_ON_CTA for text on top of it. */
export const SITE_CTA_BG = 'var(--action)';
export const SITE_CTA_BG_HOVER = 'var(--action)';
export const SITE_ON_CTA = 'var(--on-action)';

/** Mix a color (hex or var()) with transparency. pct is 0 to 100. */
export function withAlpha(color: string, pct: number): string {
  return `color-mix(in srgb, ${color} ${pct}%, transparent)`;
}

/*
 * The five scores. Always shown in this order and with these labels. The keys are the
 * values stored in blog frontmatter and sent by the API; they never change.
 */
export const SCORE_ORDER = ['SEO', 'AEO', 'GEO', 'AI Compatibility', 'Authority'] as const;

const SCORE_LABELS: Record<string, string> = {
  SEO: 'SEO',
  AEO: 'AEO',
  GEO: 'GEO',
  'AI Compatibility': 'AI compatibility',
  Authority: 'Authority',
};

/** Display label for a score key, in sentence case. Unknown keys pass through. */
export function scoreLabel(key: string): string {
  return SCORE_LABELS[key] ?? key;
}

export const SITE_CATEGORIES = ['All', ...SCORE_ORDER] as const;

/** Scores are no longer told apart by color; each is named in words. */
export function categoryColor(_category: string, fallback: string): string {
  return fallback;
}
