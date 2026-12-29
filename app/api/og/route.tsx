import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';
import { scoreLabel } from '@/lib/siteTheme';

export const runtime = 'edge';

/*
 * Social preview image (1200x630). With no title it renders the site-wide card, which is also
 * saved as public/og-image.png; blog posts pass their title and category.
 * Fixed light colors from the design tokens: ink on paper, one yellow highlight.
 */
const INK = '#191916';
const INK_MUTED = '#5c5c53';
const PAPER = '#fafaf6';
const LINE = '#e2e2d9';
const HIGHLIGHT = '#ffe14a';

// Path data from public/logo/aeorch-lockup-ink.svg.
const MARK = 'M48 8 73.3 54H51.3L48 48 26 88H4ZM54.05 59h22L82.65 71h-22ZM63.4 76h22L92 88H70Z';
const WORDMARK = 'M106 88 134.03 14.88H153.98L181.91 88H165.05L143.95 26.27L122.86 88ZM124.35 68.01V55.44H163.45V68.01ZM210.31 89.33Q202.27 89.33 195.84 85.81Q189.42 82.3 185.67 75.83Q181.92 69.36 181.92 60.52Q181.92 51.73 185.6 45.3Q189.28 38.86 195.67 35.34Q202.06 31.82 210.22 31.82Q214.75 31.82 219.4 33.21Q224.05 34.59 227.95 38.07Q231.85 41.56 234.23 47.77Q236.61 53.97 236.61 63.6H191.64V54.99H223.14L221.53 57.68Q221.13 52.2 219.52 48.85Q217.91 45.49 215.4 43.96Q212.9 42.43 209.81 42.43Q205.78 42.43 203.1 44.72Q200.42 47 199.08 51.09Q197.74 55.17 197.74 60.59Q197.74 68.72 200.81 73.44Q203.88 78.16 210.2 78.16Q214.34 78.16 217.32 76.03Q220.29 73.91 221.87 69.54L235.56 73.03Q233.61 78.69 229.71 82.29Q225.82 85.9 220.76 87.62Q215.7 89.33 210.31 89.33ZM267.81 89.33Q259.53 89.33 253.21 85.68Q246.88 82.03 243.34 75.54Q239.8 69.06 239.8 60.56Q239.8 52.07 243.34 45.59Q246.88 39.12 253.2 35.47Q259.53 31.82 267.81 31.82Q276.12 31.82 282.44 35.47Q288.76 39.11 292.31 45.59Q295.87 52.06 295.87 60.57Q295.87 69.09 292.32 75.56Q288.77 82.04 282.43 85.69Q276.09 89.33 267.81 89.33ZM267.84 78.19Q273.5 78.19 276.77 73.45Q280.04 68.72 280.04 60.58Q280.04 52.42 276.77 47.7Q273.49 42.97 267.83 42.97Q262.17 42.97 258.9 47.7Q255.63 52.42 255.63 60.58Q255.63 68.74 258.9 73.46Q262.18 78.19 267.84 78.19ZM302.6 88V33.16H317.23V45.5L316.61 43.89Q319.22 37.78 323.93 34.8Q328.65 31.82 334.24 31.82Q335.83 31.82 337.45 32.08Q339.08 32.33 340.67 32.94L339.52 45.86Q336.22 44.94 333.16 44.94Q330.67 44.94 327.96 45.79Q325.25 46.65 322.94 48.82Q320.62 50.99 319.18 54.91Q317.73 58.83 317.73 64.93V88ZM370.86 89.33Q362.21 89.33 355.9 85.83Q349.6 82.32 346.18 75.86Q342.76 69.39 342.76 60.55Q342.76 51.68 346.17 45.24Q349.57 38.8 355.86 35.31Q362.15 31.82 370.78 31.82Q376.98 31.82 382.31 34.05Q387.64 36.28 391.39 40.67Q395.14 45.07 396.5 51.58L382.15 54.63Q381.07 48.77 378.13 45.87Q375.19 42.97 370.72 42.97Q364.55 42.97 361.57 47.84Q358.59 52.72 358.59 60.72Q358.59 68.72 361.56 73.45Q364.52 78.19 370.75 78.19Q375.08 78.19 378.04 75.58Q381 72.98 382.36 67.6L396.25 70.18Q395.2 75.16 392.73 78.78Q390.26 82.4 386.78 84.73Q383.31 87.06 379.23 88.2Q375.15 89.33 370.86 89.33ZM402.55 88V11.83H417.68V46.03L416.79 43.76Q419.26 38.15 423.84 34.99Q428.42 31.82 434.96 31.82Q441.32 31.82 445.39 34.73Q449.47 37.63 451.44 42.75Q453.41 47.88 453.41 54.58V88H438.31V56.35Q438.31 49.62 436.52 46.44Q434.73 43.26 429.81 43.26Q423.87 43.26 420.77 47.77Q417.68 52.28 417.68 61.33V88Z';

const DEFAULT_TITLE = 'Prove your clients are visible in AI search.';
const DEFAULT_HIGHLIGHT = 'visible';

const regular = fetch(new URL('./fonts/SchibstedGrotesk-Regular.ttf', import.meta.url)).then(r => r.arrayBuffer());
const bold = fetch(new URL('./fonts/SchibstedGrotesk-Bold.ttf', import.meta.url)).then(r => r.arrayBuffer());

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const custom = searchParams.get('title');
  const title = (custom || DEFAULT_TITLE).slice(0, 140);
  const highlight = custom ? null : DEFAULT_HIGHLIGHT;
  const category = searchParams.get('category');
  const words = title.split(/\s+/);

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: PAPER,
          color: INK,
          fontFamily: 'Schibsted Grotesk',
        }}
      >
        <svg viewBox="4 8 449.41 81.33" height={44} width={(44 * 449.41) / 81.33}>
          <path fill={INK} d={MARK} />
          <path fill={INK} d={WORDMARK} />
        </svg>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            fontSize: title.length > 70 ? 56 : 72,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: '-0.04em',
            maxWidth: 1000,
          }}
        >
          {words.map((w, i) => (
            <span
              key={i}
              style={{
                marginRight: '0.24em',
                padding: w.replace(/[.,]$/, '') === highlight ? '0 0.09em' : 0,
                background: w.replace(/[.,]$/, '') === highlight ? HIGHLIGHT : 'transparent',
              }}
            >
              {w}
            </span>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: `2px solid ${LINE}`,
            paddingTop: 28,
            fontSize: 26,
            color: INK_MUTED,
          }}
        >
          <span>{category ? scoreLabel(category) : 'Know what to fix first.'}</span>
          <span>aeorch.com</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Schibsted Grotesk', data: await regular, weight: 400, style: 'normal' },
        { name: 'Schibsted Grotesk', data: await bold, weight: 700, style: 'normal' },
      ],
    },
  );
}
