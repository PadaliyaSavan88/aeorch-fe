import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import Logo from '@/components/site/Logo';
import { Badge } from '@/components/ui/Badge';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Endorsement } from '@/components/ui/Endorsement';
import { FixList } from '@/components/ui/FixList';
import { Highlight } from '@/components/ui/Highlight';
import { Field } from '@/components/ui/Input';
import { ScoreBar, ScoreBars } from '@/components/ui/ScoreBar';
import { Table, TBody, THead, Td, Th, Tr } from '@/components/ui/Table';

/*
 * Development-only gallery of the shared pieces, in both themes. Not a page of the product:
 * it returns 404 in production builds, is noindex, and is left out of the sitemap and llms.txt.
 * Everything here is sample content.
 */
export const metadata: Metadata = {
  title: 'UI gallery (development only)',
  robots: { index: false, follow: false },
};

function Panel({ theme, children }: { theme: 'light' | 'dark'; children: ReactNode }) {
  return (
    <div data-theme={theme} className="flex min-w-0 flex-col gap-6 rounded-lg border border-line bg-surface p-6 text-ink">
      <span className="text-small text-ink-muted">{theme === 'light' ? 'Light' : 'Dark'}</span>
      {children}
    </div>
  );
}

function Section({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex max-w-prose flex-col gap-1">
        <h2 className="text-heading">{title}</h2>
        <p className="text-ink-muted">{note}</p>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel theme="light">{children}</Panel>
        <Panel theme="dark">{children}</Panel>
      </div>
    </section>
  );
}

export default function UiGallery() {
  if (process.env.NODE_ENV === 'production') notFound();

  return (
    <main className="mx-auto flex max-w-[1216px] flex-col gap-16 px-6 py-12 md:px-12">
      <header className="flex flex-col gap-3">
        <Logo height={28} />
        <h1 className="text-display-sm">Shared pieces</h1>
        <p className="max-w-prose text-lead text-ink-muted">
          Every component from redesign step 2, in both themes. Sample content only. Tab through the page to check focus.
        </p>
      </header>

      <Section title="Type" note="Schibsted Grotesk for everything; Spline Sans Mono only for code and URLs to copy.">
        <p className="text-display-sm">
          Know what to <Highlight>fix first</Highlight>
        </p>
        <p className="text-heading">Heading, 32px bold</p>
        <p className="text-title">Title, 20px semibold</p>
        <p className="text-lead text-ink-muted">Lead paragraph in muted ink, for the line under a heading.</p>
        <p className="text-body">Body text. Aeorch scans a site, ranks what to fix first, and turns it into a report.</p>
        <p className="text-small text-ink-muted">Small supporting text.</p>
        <p className="text-figure">72</p>
        <code className="text-code">User-agent: GPTBot</code>
      </Section>

      <Section title="Buttons" note="One filled button per view. Outlined for everything else; quiet for toggles and low-key actions.">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="filled">Run a free scan</Button>
          <Button>See pricing</Button>
          <Button variant="quiet" className="px-2">Dark mode</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/dev/ui" size="sm">
            Sign up free
          </ButtonLink>
          <Button size="sm" disabled>
            Disabled
          </Button>
        </div>
      </Section>

      <Section title="Inputs" note="Always a visible label. Errors say what happened and what to do.">
        <Field label="Website address" placeholder="clientsite.com" inputMode="url" hint="No card required. Results in under 2 minutes." />
        <Field label="Website address" defaultValue="clientsite" error="Enter a full address, like clientsite.com." />
      </Section>

      <Section title="Badges" note="Status always has a word. Tones mean severity or change, nothing else.">
        <div className="flex flex-wrap gap-2">
          <Badge tone="good">Completed</Badge>
          <Badge tone="good">Up 6</Badge>
          <Badge tone="warn">Running</Badge>
          <Badge tone="bad">Down 4</Badge>
          <Badge tone="bad">Failed</Badge>
          <Badge>Queued</Badge>
          <Badge tone="warn">Preview</Badge>
        </div>
      </Section>

      <Section title="Highlight" note="Yellow behind dark text, in both themes. One phrase per view. Square corners.">
        <p className="text-heading">
          Prove your clients are <Highlight>visible</Highlight> in AI search.
        </p>
        <p className="text-heading">
          One client site <Highlight>dropped</Highlight> this month
        </p>
      </Section>

      <Section title="Score bars" note="Score color on the score track. Never colored by value. Fixed order: SEO, AEO, GEO, AI compatibility, Authority.">
        <ScoreBars
          values={{ SEO: 84, AEO: 72, GEO: 61, 'AI Compatibility': 78, Authority: 66 }}
          descriptions={{
            SEO: 'Titles, headings, canonical URLs and share tags',
            AEO: 'FAQ and how-to schema, question headings',
            GEO: 'Content depth, authors, citations and dates',
            'AI Compatibility': 'Access for 10+ AI bots, llms.txt, robots.txt',
            Authority: 'Trust pages, HTTPS, organization schema',
          }}
        />
        <ScoreBar score="AEO" value={null} />
      </Section>

      <Section title="Fix list" note="Rank order. Points only on labelled examples; real Reports show severity, because the backend ranks fixes but doesn't estimate points.">
        <div>
          <p className="pb-2 text-small text-ink-muted">Example report, AEO score</p>
          <FixList
            fixes={[
              { title: 'Missing FAQ schema on 12 service pages', points: 9 },
              { title: 'robots.txt blocks GPTBot from /blog', points: 7 },
              { title: 'No citable stats on pricing page', points: 5 },
            ]}
          />
        </div>
        <div>
          <p className="pb-2 text-small text-ink-muted">As a real Report shows it</p>
          <FixList
            fixes={[
              { title: 'Missing FAQ schema', detail: 'Found on 12 pages', severity: 'high' },
              { title: 'robots.txt blocks GPTBot', detail: 'Site-wide', severity: 'medium' },
              { title: 'Author bios missing structured data', detail: 'Found on 4 pages', severity: 'low' },
            ]}
          />
        </div>
      </Section>

      <Section title="Table" note="Tabular figures. The reader's own row gets the soft highlight. Scrolls sideways on phones.">
        <Table label="Example comparison" minWidth={560}>
          <THead>
            <tr>
              <Th>Example comparison</Th>
              <Th>SEO</Th>
              <Th>AEO</Th>
              <Th>AI compat.</Th>
              <Th>Average</Th>
            </tr>
          </THead>
          <TBody>
            <Tr own>
              <Th scope="row">clientsite.com</Th>
              <Td>84</Td>
              <Td className="font-bold">72</Td>
              <Td className="font-bold">78</Td>
              <Td className="font-bold">72</Td>
            </Tr>
            <Tr>
              <Th scope="row">competitor-a.com</Th>
              <Td>79</Td>
              <Td>64</Td>
              <Td>55</Td>
              <Td>70</Td>
            </Tr>
          </TBody>
        </Table>
      </Section>

      <Section title="Logo and endorsement" note="The logo follows the theme. The endorsement goes in the footer, sign-in screens and Aeorch-marked reports only.">
        <div className="flex flex-wrap items-center gap-8">
          <Logo height={28} />
          <Logo variant="mark-small" height={24} />
        </div>
        <Endorsement />
      </Section>
    </main>
  );
}
