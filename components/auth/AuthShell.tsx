'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import SiteThemeProvider, { useSiteTheme } from '@/components/site/SiteThemeProvider';
import Logo from '@/components/site/Logo';

/**
 * Frame for the sign-in screens (log in, sign up), built on the redesign mockups' markup: a form
 * column with the logo, theme switch and "by vebitix", and on wide screens a panel with an
 * example report, labelled as an example.
 */
export default function AuthShell({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <SiteThemeProvider>
      <div className="mk">
        <main>
          <AuthColumns title={title} intro={intro}>
            {children}
          </AuthColumns>
        </main>
      </div>
    </SiteThemeProvider>
  );
}

function AuthColumns({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  const { themeName, toggleTheme } = useSiteTheme();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', minHeight: 860 }}>
      <div style={{ flex: '1 1 480px', minWidth: 0, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 48, padding: '28px clamp(24px, 6vw, 80px)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" aria-label="Aeorch home" style={{ display: 'flex' }}>
            <Logo height={28} label="" />
          </Link>
          <button className="b" type="button" style={{ border: 0, padding: 0, fontWeight: 500 }} onClick={toggleTheme}>
            {themeName === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
        <div style={{ width: '100%', maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <h1 className="s" style={{ fontSize: 40, lineHeight: '44px' }}>{title}</h1>
          <p className="mu">{intro}</p>
          {children}
        </div>
        <div className="mu sm">
          <a href="https://vebitix.com" style={{ display: 'inline-flex', alignItems: 'baseline', gap: 5, fontSize: 15, textDecoration: 'none' }}>
            by{' '}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="vl" src="/logo/vebitix-wordmark.svg" alt="vebitix" style={{ height: 16 }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="vd" src="/logo/vebitix-wordmark-reversed.svg" alt="vebitix" style={{ height: 16 }} />
          </a>
        </div>
      </div>
      <div className="dn" style={{ flex: '1 1 520px', background: 'var(--sk)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 64, boxSizing: 'border-box' }}>
        <div className="cd" style={{ width: '100%', maxWidth: 440, padding: '28px 28px 14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, paddingBottom: 20 }}>
            <div>
              <b style={{ fontSize: 20, lineHeight: '28px', fontWeight: 600 }}>What to fix first</b>
              <br />
              <span className="mu sm">Example report, AEO score</span>
            </div>
            <span style={{ fontSize: 72, lineHeight: '60px', fontWeight: 700, letterSpacing: '-.04em' }}>72</span>
          </div>
          <ol>
            <li className="r"><span>Missing FAQ schema on 12 service pages</span><span className="pt n">+9</span></li>
            <li className="r"><span>robots.txt blocks GPTBot from /blog</span><span className="pt n">+7</span></li>
            <li className="r"><span>No citable stats on pricing page</span><span className="pt n">+5</span></li>
          </ol>
        </div>
      </div>
    </div>
  );
}

/** Labelled input as drawn in the mockups, with an inline error when there is one. */
export function AuthField({
  id, label, error, hint, aside, ...input
}: { id: string; label: string; error?: string; hint?: string; aside?: ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  const describedBy = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {aside ? (
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
          <label htmlFor={id} style={{ fontWeight: 600 }}>{label}</label>
          {aside}
        </div>
      ) : (
        <label htmlFor={id} style={{ fontWeight: 600 }}>{label}</label>
      )}
      <input className="f" id={id} aria-invalid={error ? true : undefined} aria-describedby={describedBy} {...input} />
      {hint && <span className="mu sm" id={`${id}-hint`}>{hint}</span>}
      {error && <span className="sm" id={`${id}-error`} style={{ color: 'var(--bd)' }}>{error}</span>}
    </div>
  );
}

/** Form-level failure (wrong password, server error), announced to screen readers. */
export function AuthFailure({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div role="alert" style={{ padding: 20, background: 'var(--bs)', color: 'var(--bd)' }}>
      {message}
    </div>
  );
}

export const GOOGLE_AUTH_URL = `${process.env.NEXT_PUBLIC_API_URL}/auth/google`;

export function GoogleButton() {
  return (
    <a className="b" href={GOOGLE_AUTH_URL}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" style={{ marginRight: 10 }}>
        <path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.8H9v3.5h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.6Z" />
        <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.8.9-3.1.9-2.3 0-4.3-1.6-5-3.7H1v2.3A9 9 0 0 0 9 18Z" />
        <path fill="#FBBC05" d="M4 10.7a5.4 5.4 0 0 1 0-3.4V5H1a9 9 0 0 0 0 8.1l3-2.4Z" />
        <path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3L15 2.3A9 9 0 0 0 1 5l3 2.3c.7-2.1 2.7-3.7 5-3.7Z" />
      </svg>
      Continue with Google
    </a>
  );
}
