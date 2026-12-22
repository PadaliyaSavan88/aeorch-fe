import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import type { BlogPost } from '@/lib/blog';
import { scoreLabel } from '@/lib/siteTheme';
import { headingText, splitArticle } from './articleSections';

/*
 * Article page body, built from the redesign mockup (canvas board "Article") on the .mk styles
 * in app/marketing.css. The post itself is real Markdown from content/blog, so the design's
 * layout and type apply to whatever the post contains.
 */

function fmtDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  return '';
}

const mdxComponents = {
  h2: ({ children, ...rest }: ComponentProps<'h2'>) => {
    const text = textOf(children);
    return <h2 {...rest}>{text ? headingText(text) : children}</h2>;
  },
  table: (props: ComponentProps<'table'>) => (
    <div className="cd">
      <table className="t" {...props} />
    </div>
  ),
  a: ({ href = '', ...rest }: ComponentProps<'a'>) =>
    href.startsWith('/') ? <Link href={href} {...rest} /> : <a href={href} target="_blank" rel="noopener noreferrer" {...rest} />,
};

const mdxOptions = { mdxOptions: { remarkPlugins: [remarkGfm] } };

export default function ArticleView({ post }: { post: BlogPost }) {
  const { body, takeaways, readNext, afterReadNext } = splitArticle(post.content);

  return (
    <article className="w" style={{ paddingTop: '40px', paddingBottom: '96px' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <Link href="/blog" className="mu" style={{ textDecoration: 'none' }}>
          All articles
        </Link>
        <h1 className="s">{post.title}</h1>
        <p className="mu">
          {scoreLabel(post.category)}, {fmtDate(post.publishedAt)}, {post.readingTime} min read
        </p>
        {/* prose-blog is the speakable selector in the Article structured data. */}
        <div className="art prose-blog">
          <MDXRemote source={body} options={mdxOptions} components={mdxComponents} />
        </div>
        {takeaways && (
          <div style={{ marginTop: '20px', padding: '32px', background: 'var(--hs)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2 style={{ fontSize: '24px', lineHeight: '30px' }}>Key takeaways</h2>
            <div className="art">
              <MDXRemote source={takeaways} options={mdxOptions} components={mdxComponents} />
            </div>
          </div>
        )}
        {post.faq.length > 0 && (
          <div>
            <h2 style={{ fontSize: '24px', lineHeight: '30px', paddingTop: '12px', paddingBottom: '8px' }}>Questions</h2>
            <div style={{ borderBottom: '1px solid var(--ln)' }}>
              {post.faq.map(item => (
                <details key={item.question} style={{ borderTop: '1px solid var(--ln)' }}>
                  <summary className="q">{item.question}</summary>
                  <p className="mu" style={{ paddingBottom: '24px', fontSize: '18px', lineHeight: '30px' }}>
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        )}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px', padding: '28px 0', borderTop: '1px solid var(--ln)', borderBottom: '1px solid var(--ln)', marginTop: '24px' }}>
          <h3 style={{ maxWidth: '460px' }}>Get the score every explanation starts from</h3>
          <Link className="b p" href="/signup">
            Run a free scan
          </Link>
        </div>
        {readNext.length > 0 && (
          <>
            <h2 style={{ fontSize: '24px', lineHeight: '30px', paddingTop: '12px' }}>Read next</h2>
            <ul>
              {readNext.map(link => (
                <li key={link.href} style={{ borderTop: '1px solid var(--ln)' }}>
                  {link.href.startsWith('/') ? (
                    <Link href={link.href} style={{ display: 'block', padding: '16px 0', fontWeight: 600, fontSize: '18px', textDecoration: 'none' }}>
                      {link.title}
                    </Link>
                  ) : (
                    <a href={link.href} target="_blank" rel="noopener noreferrer" style={{ display: 'block', padding: '16px 0', fontWeight: 600, fontSize: '18px', textDecoration: 'none' }}>
                      {link.title}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
        {afterReadNext && (
          <div className="art">
            <MDXRemote source={afterReadNext} options={mdxOptions} components={mdxComponents} />
          </div>
        )}
      </div>
    </article>
  );
}
