'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { SITE_CATEGORIES, scoreLabel } from '@/lib/siteTheme';

/*
 * Blog list, built from the redesign mockup (canvas board "Blog") on the .mk styles in
 * app/marketing.css. The posts are the real ones from content/blog; the layout follows the
 * design.
 */

export interface BlogListPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  readingTime: number;
}

const FEATURED_SLUG = 'explaining-aeo-geo-scores-to-clients';
const PAGE_SIZE = 10;

function fmtDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function BlogListClient({ posts }: { posts: BlogListPost[] }) {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const featured = posts.find(p => p.slug === FEATURED_SLUG);

  const hits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(p => (category === 'All' || p.category === category) && p.title.toLowerCase().includes(q));
  }, [posts, query, category]);
  const list = showAll ? hits : hits.slice(0, PAGE_SIZE);
  const count = hits.length === 0 ? 'No articles match. Try another word or topic.' : `Showing ${list.length} of ${hits.length} articles`;

  return (
    <>
      <section className="w" style={{ paddingTop: '56px', paddingBottom: '64px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }}>
        <h1 className="s" style={{ maxWidth: '820px' }}>
          Guides for reporting on <span className="hl">AI search</span>
        </h1>
        <p className="ld" style={{ maxWidth: '640px' }}>
          Practical reading for agencies on SEO, AEO, GEO and explaining all of it to clients.
        </p>
      </section>
      {featured && (
        <section className="w" style={{ paddingBottom: '64px' }}>
          <Link href={`/blog/${featured.slug}`} className="cd g" style={{ padding: '40px', textDecoration: 'none', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <h2>{featured.title}</h2>
              <p className="mu">{featured.description}</p>
              <span className="mu sm">
                {scoreLabel(featured.category)}, {fmtDate(featured.publishedAt)}, {featured.readingTime} min read
              </span>
            </div>
            <div aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>
              <span style={{ padding: '14px 18px', background: 'var(--sk)' }}>&quot;Up from 51 last month.&quot;</span>
              <span style={{ padding: '14px 18px', background: 'var(--sk)' }}>&quot;ChatGPT can&apos;t read your FAQ page.&quot;</span>
              <span style={{ padding: '14px 18px', background: '#ffe14a', color: '#191916' }}>&quot;Here&apos;s the one thing we&apos;re fixing.&quot;</span>
            </div>
          </Link>
        </section>
      )}
      <section className="w" style={{ paddingBottom: '96px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          <div role="group" aria-label="Filter by topic" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {SITE_CATEGORIES.map(c => (
              <button
                key={c}
                type="button"
                className={c === category ? 'b p' : 'b'}
                style={{ height: '44px', padding: '0 14px' }}
                aria-pressed={c === category}
                onClick={() => {
                  setCategory(c);
                  setShowAll(false);
                }}
              >
                {scoreLabel(c)}
              </button>
            ))}
          </div>
          <input className="f" type="search" aria-label="Search articles" placeholder="Search articles" value={query} onChange={e => setQuery(e.target.value)} style={{ width: '260px', maxWidth: '100%' }} />
        </div>
        <p className="mu sm" aria-live="polite">
          {count}
        </p>
        <ul>
          {list.map(post => (
            <li key={post.slug} style={{ borderTop: '1px solid var(--ln)' }}>
              <Link href={`/blog/${post.slug}`} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '4px 32px', padding: '20px 0', textDecoration: 'none' }}>
                <span style={{ flex: '1 1 420px', fontSize: '20px', lineHeight: '28px', fontWeight: 600, letterSpacing: '-.01em' }}>{post.title}</span>
                <span className="mu" style={{ flex: '0 0 150px' }}>
                  {scoreLabel(post.category)}
                </span>
                <span className="mu" style={{ flex: '0 0 110px' }}>
                  {fmtDate(post.publishedAt)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {list.length < hits.length && (
          <button className="b" type="button" style={{ alignSelf: 'flex-start' }} onClick={() => setShowAll(true)}>
            Show all articles
          </button>
        )}
      </section>
    </>
  );
}
