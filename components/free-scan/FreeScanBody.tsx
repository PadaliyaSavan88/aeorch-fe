'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { toolsApi } from '@/lib/api';
import { FixList, type FixSeverity } from '@/components/ui/FixList';
import { ScoreBars } from '@/components/ui/ScoreBar';
import { FREE_SCAN_FAQ, FREE_SCAN_STEPS } from './freeScanContent';

/*
 * One-page scan without an account. An address passed as ?url= (from the home page or the free
 * tool) is scanned on arrival.
 */

interface PageScanResult {
  url: string;
  finalScore: number;
  scores: { seo: number; aeo: number; geo: number; authority: number; aiCompatibility: number };
  topFixes: { code: string; severity: FixSeverity; message: string; recommendation?: string }[];
  totalFixes: number;
}

function looksLikeAddress(input: string): boolean {
  const host = input.trim().replace(/^https?:\/\//i, '').split(/[/?#]/)[0];
  return /^[^\s.]+(\.[^\s.]+)+$/.test(host);
}

export default function FreeScanBody() {
  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<PageScanResult | null>(null);
  const started = useRef(false);

  const scan = useCallback(async (address: string) => {
    if (!looksLikeAddress(address)) {
      setError("That doesn't look like a website address. Try something like clientsite.com.");
      return;
    }
    setError(null);
    setResult(null);
    setScanning(true);
    try {
      const { data: body } = await toolsApi.pageScan(address.trim());
      setResult(body.data);
    } catch (err: any) {
      setError(
        err.response?.status === 429
          ? "You've used your free scans for this hour. Try again later, or create a free account to scan up to 20 pages now."
          : (err.response?.data?.message ?? "We couldn't scan that page. Check the address and try again."),
      );
    } finally {
      setScanning(false);
    }
  }, []);

  useEffect(() => {
    const address = new URLSearchParams(window.location.search).get('url');
    if (!address || started.current) return;
    started.current = true;
    setUrl(address);
    scan(address);
  }, [scan]);

  function submit(e: FormEvent) {
    e.preventDefault();
    scan(url);
  }

  const shown = result?.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const more = result ? result.totalFixes - result.topFixes.length : 0;
  const signup = result ? `/signup?url=${encodeURIComponent(new URL(result.url).origin)}` : '/signup';

  return (
    <>
      <section className="w" style={{ paddingTop: '56px', paddingBottom: '72px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <h1 className="s" style={{ maxWidth: '760px' }}>
          Free AEO and GEO checker, <span className="hl">no signup</span>
        </h1>
        <p className="ld" style={{ maxWidth: '640px' }}>
          Enter a page and see how ready it is for ChatGPT, Perplexity, Gemini and Google: five scores, and the three things to fix first.
        </p>
        <form onSubmit={submit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '560px' }}>
          <label htmlFor="scan-url" style={{ fontWeight: 600 }}>
            Page address
          </label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <input
              className="f"
              id="scan-url"
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder="clientsite.com"
              value={url}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? 'scan-error' : undefined}
              onChange={e => {
                setUrl(e.target.value);
                setError(null);
              }}
              style={{ flex: '1 1 220px', width: 'auto', minWidth: '0' }}
            />
            <button className="b p" type="submit" disabled={scanning}>
              {scanning ? 'Scanning...' : 'Scan this page'}
            </button>
          </div>
          {error && (
            <span id="scan-error" className="sm" role="alert" style={{ color: 'var(--bd)' }}>
              {error}
            </span>
          )}
        </form>
      </section>
      <div aria-live="polite">
        {scanning && <p className="w mu" style={{ paddingBottom: '72px' }}>Reading the page. This usually takes a few seconds.</p>}
        {result && (
          <section style={{ background: 'var(--sk)' }}>
            <div className="w sec" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div>
                <h2 style={{ overflowWrap: 'anywhere' }}>
                  {shown} scores {result.finalScore} out of 100
                </h2>
                <p className="mu">This covers one page, not the whole site.</p>
              </div>
              <div className="g" style={{ alignItems: 'start' }}>
                <ScoreBars
                  values={{
                    SEO: result.scores.seo,
                    AEO: result.scores.aeo,
                    GEO: result.scores.geo,
                    'AI Compatibility': result.scores.aiCompatibility,
                    Authority: result.scores.authority,
                  }}
                />
                <div className="cd" style={{ padding: '24px' }}>
                  <h3 style={{ paddingBottom: '12px' }}>What to fix first</h3>
                  <FixList fixes={result.topFixes.map(f => ({ title: f.message, detail: f.recommendation, severity: f.severity }))} />
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px' }}>
                <Link className="b" href={signup}>
                  Scan the whole site free
                </Link>
                <p className="mu" style={{ flex: '1 1 320px' }}>
                  {more > 0 && `${more} more ${more === 1 ? 'fix' : 'fixes'} found on this page. `}A free account shows every fix, scans up to 20 pages a month and makes a PDF report.
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
      <section className="w sec" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <h2>How it works</h2>
        <ol style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '32px 48px' }}>
          {FREE_SCAN_STEPS.map(step => (
            <li key={step.title} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h3>{step.title}</h3>
              <p className="mu">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="w sec g" style={{ paddingTop: 0 }}>
        <h2>Questions</h2>
        <div style={{ borderBottom: '1px solid var(--ln)' }}>
          {FREE_SCAN_FAQ.map((item, i) => (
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
