import type { Config } from 'tailwindcss';

/** Every color, radius and font reads the design tokens in app/globals.css, so it follows the theme. */
const token = (name: string) => `var(--${name})`;

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: { DEFAULT: token('surface'), raised: token('surface-raised'), sunken: token('surface-sunken') },
        line: { DEFAULT: token('line'), strong: token('line-strong') },
        ink: { DEFAULT: token('ink'), muted: token('ink-muted') },
        highlight: { DEFAULT: token('highlight'), soft: token('highlight-soft') },
        'on-highlight': token('on-highlight'),
        action: token('action'),
        'on-action': token('on-action'),
        score: { DEFAULT: token('score'), track: token('score-track') },
        good: { DEFAULT: token('good'), soft: token('good-soft') },
        warn: { DEFAULT: token('warn'), soft: token('warn-soft') },
        bad: { DEFAULT: token('bad'), soft: token('bad-soft') },
      },
      fontFamily: {
        sans: [token('font-sans')],
        mono: [token('font-mono')],
      },
      borderRadius: {
        sm: token('radius-sm'),
        md: token('radius-md'),
        lg: token('radius-lg'),
      },
      boxShadow: {
        hover: token('shadow-hover'),
        focus: token('focus-ring'),
      },
      maxWidth: {
        content: token('content-max'),
        prose: token('prose-max'),
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0, 0, 0.2, 1)',
      },
      transitionDuration: {
        DEFAULT: '150ms',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
