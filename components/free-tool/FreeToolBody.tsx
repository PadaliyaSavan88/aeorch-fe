'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { toolsApi } from '@/lib/api';
import { FREE_TOOL_FAQ } from './freeToolFaq';
import { FREE_TOOL_STEPS } from './freeToolSteps';

/*
 * Free tool body, built from the redesign mockup (canvas board "Free tool") on the .mk styles
 * in app/marketing.css. Before a check it shows the design's example result, labelled as one;
 * a real check replaces it with that site's results and generated files.
 */

interface BotAccessResult {
  bot: string;
  engine: string;
  status: 'allowed' | 'blocked' | 'unspecified';
}

interface CheckResult {
  url: string;
  botAccess: BotAccessResult[];
  hasLlmTxt: boolean;
  hasLlmsFullTxt: boolean;
  hasAiPluginJson: boolean;
  generatedLlmTxt: string;
  generatedAiPluginJson: object | null;
}

type Row = { name: string; detail?: string; ok: boolean; word: string };

const EXAMPLE_ROWS: Row[] = [
  { name: 'GPTBot', detail: 'ChatGPT', ok: false, word: 'Blocked' },
  { name: 'ClaudeBot', detail: 'Claude', ok: true, word: 'Allowed' },
  { name: 'Google-Extended', detail: 'Gemini', ok: true, word: 'Allowed' },
  { name: 'PerplexityBot', detail: 'Perplexity', ok: true, word: 'Allowed' },
  { name: 'llms.txt', ok: false, word: 'Missing' },
  { name: 'ai-plugin.json', ok: false, word: 'Missing' },
];

const EXAMPLE_LLMS_TXT =
  '# Client Site\n> What the company does, in one sentence.\n\n## Services\n- [Emergency repairs](/services/emergency)\n- [Boiler installation](/services/boilers)\n\n## Guides\n- [What a boiler service costs](/guides/cost)';

function hostOf(input: string): string | null {
  const host = input.trim().replace(/^https?:\/\//, '').split('/')[0];
  return /^[^\s.]+(\.[^\s.]+)+$/.test(host) ? host : null;
}

function resultRows(r: CheckResult): Row[] {
  return [
    // No rule in robots.txt means the bot may crawl, so "unspecified" reads as allowed.
    ...r.botAccess.map(b => ({ name: b.bot, detail: b.engine, ok: b.status !== 'blocked', word: b.status === 'blocked' ? 'Blocked' : 'Allowed' })),
    { name: 'llms.txt', ok: r.hasLlmTxt, word: r.hasLlmTxt ? 'Found' : 'Missing' },
    { name: 'ai-plugin.json', ok: r.hasAiPluginJson, word: r.hasAiPluginJson ? 'Found' : 'Missing' },
  ];
}

function FileCard({ title, fileName, content, present }: { title: string; fileName: string; content: string; present: boolean }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(content).then(() => setCopied(true), () => setCopied(false));
  }

  function download() {
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="cd" style={{ overflow: 'hidden' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', padding: '14px 24px', borderBottom: '1px solid var(--ln)' }}>
        <b style={{ fontWeight: 600 }}>{title}</b>
        {!present && (
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="b" type="button" style={{ height: '44px' }} onClick={copy}>
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button className="b" type="button" style={{ height: '44px' }} onClick={download}>
              Download
            </button>
          </div>
        )}
      </div>
      {present ? (
        <p className="mu" style={{ padding: '24px' }}>
          This site already has a {fileName} file, so there is nothing to generate.
        </p>
      ) : (
        <pre className="co" style={{ margin: 0, padding: '24px', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
          {content}
        </pre>
      )}
    </div>
  );
}

export default function FreeToolBody() {
  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<CheckResult | null>(null);

  async function check(e: FormEvent) {
    e.preventDefault();
    const host = hostOf(url);
    if (!host) {
      setError("That doesn't look like a website address. Try something like clientsite.com.");
      return;
    }
    setError(null);
    setChecking(true);
    try {
      const { data: body } = await toolsApi.llmTxtCheck(host);
      setResult(body.data);
    } catch (err: any) {
      setError(err.response?.data?.message ?? "We couldn't check that site. Check the address and try again.");
    } finally {
      setChecking(false);
    }
  }

  const rows = result ? resultRows(result) : EXAMPLE_ROWS;
  const host = result ? result.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'clientsite.com';
  const aiPluginText = result?.generatedAiPluginJson ? JSON.stringify(result.generatedAiPluginJson, null, 2) : '';

  return (
    <>
      <section className="w" style={{ paddingTop: '56px', paddingBottom: '72px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <h1 className="s" style={{ maxWidth: '760px' }}>
          Free <span className="hl">llms.txt</span> generator
        </h1>
        <p className="ld" style={{ maxWidth: '640px' }}>
          Check whether AI crawlers can read a site, then get the llms.txt and ai-plugin.json files it&apos;s missing. No login, no credits.
        </p>
        <form onSubmit={check} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '560px' }}>
          <label htmlFor="fu" style={{ fontWeight: 600 }}>
            Website address
          </label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <input
              className="f"
              id="fu"
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder="clientsite.com"
              value={url}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? 'fu-error' : undefined}
              onChange={e => {
                setUrl(e.target.value);
                setError(null);
              }}
              style={{ flex: '1 1 220px', width: 'auto', minWidth: '0' }}
            />
            <button className="b p" type="submit" disabled={checking}>
              {checking ? 'Checking...' : 'Check my site'}
            </button>
          </div>
          {error && (
            <span id="fu-error" className="sm" role="alert" style={{ color: 'var(--bd)' }}>
              {error}
            </span>
          )}
        </form>
      </section>
      <section style={{ background: 'var(--sk)' }} aria-live="polite">
        <div className="w sec" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div>
            <h2 style={{ overflowWrap: 'anywhere' }}>Results for {host}</h2>
            {!result && <p className="mu">Example result</p>}
            {result && (
              <p>
                <Link href={`/free-scan?url=${encodeURIComponent(host)}`}>See this page&apos;s five scores and top fixes, no signup</Link>
              </p>
            )}
          </div>
          <div className="g" style={{ alignItems: 'start' }}>
            <div className="cd" style={{ padding: '12px 24px' }}>
              <ul>
                {rows.map((row, i) => (
                  <li key={row.name} className="r" style={i === 0 ? { borderTop: '0' } : undefined}>
                    <span>
                      <b style={{ fontWeight: 600 }}>{row.name}</b>
                      {row.detail && (
                        <>
                          {' '}
                          <span className="mu">{row.detail}</span>
                        </>
                      )}
                    </span>
                    <span className={row.ok ? 'k g1' : 'k b1'}>{row.word}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', minWidth: 0 }}>
              {result ? (
                <>
                  <FileCard title="Your llms.txt" fileName="llms.txt" content={result.generatedLlmTxt} present={result.hasLlmTxt} />
                  <FileCard title="Your ai-plugin.json" fileName="ai-plugin.json" content={aiPluginText} present={result.hasAiPluginJson} />
                </>
              ) : (
                <FileCard title="Your llms.txt" fileName="llms.txt" content={EXAMPLE_LLMS_TXT} present={false} />
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="w sec" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <h2>How it works</h2>
        <ol style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '32px 48px' }}>
          {FREE_TOOL_STEPS.map(step => (
            <li key={step.title} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h3>{step.title}</h3>
              <p className="mu">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section style={{ background: '#161613', color: '#f5f5ee' }}>
        <div className="w" style={{ paddingTop: '64px', paddingBottom: '64px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '620px' }}>
            <h2>Want the full picture?</h2>
            <p style={{ color: '#b0b0a4' }}>A full scan scores the site five ways and ranks every fix by what it would add.</p>
          </div>
          <Link className="b" href="/signup" style={{ background: '#ffe14a', borderColor: '#ffe14a', color: '#191916' }}>
            Run a full scan
          </Link>
        </div>
      </section>
      <section className="w sec g">
        <h2>Questions</h2>
        <div style={{ borderBottom: '1px solid var(--ln)' }}>
          {FREE_TOOL_FAQ.map((item, i) => (
            <details key={item.question} open={i === 0} style={{ borderTop: '1px solid var(--ln)' }}>
              <summary className="q">{item.question}</summary>
              <p className="mu" style={{ paddingBottom: '24px' }}>
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
