'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { isLoggedIn } from '@/lib/auth';

/**
 * Home hero form. Sends the address into the real scan flow: straight to /scan when signed in,
 * otherwise through sign-up, which forwards to /scan with the same address.
 */
export default function HeroScanForm() {
  const router = useRouter();
  const [url, setUrl] = useState('');

  function submit(e: FormEvent) {
    e.preventDefault();
    const address = url.trim();
    const query = address ? `?url=${encodeURIComponent(address)}` : '';
    router.push(isLoggedIn() ? `/scan${query}` : `/signup${query}`);
  }

  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 500 }}>
      <label htmlFor="hero-url" style={{ fontWeight: 600 }}>
        Website address
      </label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <input
          className="f"
          id="hero-url"
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder="clientsite.com"
          value={url}
          onChange={e => setUrl(e.target.value)}
          style={{ flex: '1 1 220px', width: 'auto', minWidth: 0 }}
        />
        <button className="b p" type="submit">
          Run a free scan
        </button>
      </div>
      <span className="mu sm">No card required. Results in under 2 minutes.</span>
    </form>
  );
}
