import Link from 'next/link';

/*
 * Product page body, built from the redesign mockup (canvas board "Product") on the .mk
 * styles in app/marketing.css. The per-score results are sample data, labelled as an example.
 */

export default function FeaturesBody() {
  return (
    <>
      <section className="w" style={{ paddingTop: "56px", paddingBottom: "64px", display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start" }}>
        <h1 className="s" style={{ maxWidth: "820px" }}>
          Five scores. One list of what to
          {' '}
          <span className="hl">
            fix first
          </span>
          .
        </h1>
        <p className="ld" style={{ maxWidth: "640px" }}>
          Aeorch checks a site the way search engines and AI assistants read it, then puts every issue in order.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "8px" }}>
          <Link className="b p" href="/signup">
            Run a free scan
          </Link>
          <Link className="b" href="/pricing">
            See pricing
          </Link>
        </div>
      </section>
      <section className="w">
        <p className="mu sm" style={{ paddingBottom: "16px" }}>
          Example results for clientsite.com
        </p>
        <article className="g" style={{ padding: "48px 0", borderTop: "1px solid var(--ln)", alignItems: "start" }}>
          {' '}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "460px" }}>
            <h2 style={{ fontSize: "28px", lineHeight: "34px" }}>
              SEO
            </h2>
            <p className="mu">
              The basics Google still rewards, and that every other score builds on.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", maxWidth: "320px" }}>
              <span style={{ flex: "1", height: "10px", borderRadius: "2px", background: "var(--ln)" }}>
                <span style={{ display: "block", width: "84%", height: "10px", borderRadius: "2px", background: "var(--ac)" }}>
                </span>
              </span>
              <b className="n">
                84
              </b>
            </div>
          </div>
          {' '}
          <ul>
            <li className="r" style={{ borderTop: "0", paddingTop: "4px" }}>
              <span>
                Title and meta tags
              </span>
              <span className="k g1">
                Passed
              </span>
            </li>
            <li className="r">
              <span>
                Heading structure
              </span>
              <span className="k g1">
                Passed
              </span>
            </li>
            <li className="r">
              <span>
                Canonical URLs
              </span>
              <span className="k g1">
                Passed
              </span>
            </li>
            <li className="r">
              <span>
                Open Graph tags
              </span>
              <span className="k b1">
                Missing on 4 pages
              </span>
            </li>
          </ul>
          {' '}
        </article>
        <article className="g" style={{ padding: "48px 0", borderTop: "1px solid var(--ln)", alignItems: "start" }}>
          {' '}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "460px" }}>
            <h2 style={{ fontSize: "28px", lineHeight: "34px" }}>
              AEO, answer engine optimization
            </h2>
            <p className="mu">
              How easily an assistant such as ChatGPT or Perplexity can lift a direct answer from the page.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", maxWidth: "320px" }}>
              <span style={{ flex: "1", height: "10px", borderRadius: "2px", background: "var(--ln)" }}>
                <span style={{ display: "block", width: "72%", height: "10px", borderRadius: "2px", background: "var(--ac)" }}>
                </span>
              </span>
              <b className="n">
                72
              </b>
            </div>
          </div>
          {' '}
          <ul>
            <li className="r" style={{ borderTop: "0", paddingTop: "4px" }}>
              <span>
                FAQPage schema
              </span>
              <span className="k b1">
                Missing on 12 pages
              </span>
            </li>
            <li className="r">
              <span>
                Question-and-answer headings
              </span>
              <span className="k g1">
                Passed
              </span>
            </li>
            <li className="r">
              <span>
                HowTo markup
              </span>
              <span className="k g1">
                Passed
              </span>
            </li>
            <li className="r">
              <span>
                Article schema
              </span>
              <span className="k g1">
                Passed
              </span>
            </li>
          </ul>
          {' '}
        </article>
        <article className="g" style={{ padding: "48px 0", borderTop: "1px solid var(--ln)", alignItems: "start" }}>
          {' '}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "460px" }}>
            <h2 style={{ fontSize: "28px", lineHeight: "34px" }}>
              GEO, generative engine optimization
            </h2>
            <p className="mu">
              Whether the content gives AI models a reason to trust it and cite it.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", maxWidth: "320px" }}>
              <span style={{ flex: "1", height: "10px", borderRadius: "2px", background: "var(--ln)" }}>
                <span style={{ display: "block", width: "61%", height: "10px", borderRadius: "2px", background: "var(--ac)" }}>
                </span>
              </span>
              <b className="n">
                61
              </b>
            </div>
          </div>
          {' '}
          <ul>
            <li className="r" style={{ borderTop: "0", paddingTop: "4px" }}>
              <span>
                Content depth
              </span>
              <span className="k g1">
                Passed
              </span>
            </li>
            <li className="r">
              <span>
                Author attribution
              </span>
              <span className="k b1">
                Missing on 9 pages
              </span>
            </li>
            <li className="r">
              <span>
                External citations
              </span>
              <span className="k b1">
                Missing on pricing
              </span>
            </li>
            <li className="r">
              <span>
                Publication dates
              </span>
              <span className="k g1">
                Passed
              </span>
            </li>
          </ul>
          {' '}
        </article>
        <article className="g" style={{ padding: "48px 0", borderTop: "1px solid var(--ln)", alignItems: "start" }}>
          {' '}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "460px" }}>
            <h2 style={{ fontSize: "28px", lineHeight: "34px" }}>
              AI compatibility
            </h2>
            <p className="mu">
              Whether AI bots can reach the site at all, and what they find when they do.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", maxWidth: "320px" }}>
              <span style={{ flex: "1", height: "10px", borderRadius: "2px", background: "var(--ln)" }}>
                <span style={{ display: "block", width: "78%", height: "10px", borderRadius: "2px", background: "var(--ac)" }}>
                </span>
              </span>
              <b className="n">
                78
              </b>
            </div>
          </div>
          {' '}
          <ul>
            <li className="r" style={{ borderTop: "0", paddingTop: "4px" }}>
              <span>
                10+ AI bots checked
              </span>
              <span className="k b1">
                GPTBot blocked
              </span>
            </li>
            <li className="r">
              <span>
                robots.txt AI directives
              </span>
              <span className="k g1">
                Passed
              </span>
            </li>
            <li className="r">
              <span>
                llms.txt file
              </span>
              <span className="k g1">
                Passed
              </span>
            </li>
            <li className="r">
              <span>
                ai-plugin.json
              </span>
              <span className="k b1">
                Missing
              </span>
            </li>
          </ul>
          {' '}
        </article>
        <article className="g" style={{ padding: "48px 0", borderTop: "1px solid var(--ln)", alignItems: "start" }}>
          {' '}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "460px" }}>
            <h2 style={{ fontSize: "28px", lineHeight: "34px" }}>
              Authority
            </h2>
            <p className="mu">
              The trust signals that Google and AI engines both use to check who is behind a site.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", maxWidth: "320px" }}>
              <span style={{ flex: "1", height: "10px", borderRadius: "2px", background: "var(--ln)" }}>
                <span style={{ display: "block", width: "66%", height: "10px", borderRadius: "2px", background: "var(--ac)" }}>
                </span>
              </span>
              <b className="n">
                66
              </b>
            </div>
          </div>
          {' '}
          <ul>
            <li className="r" style={{ borderTop: "0", paddingTop: "4px" }}>
              <span>
                About and Contact pages
              </span>
              <span className="k g1">
                Passed
              </span>
            </li>
            <li className="r">
              <span>
                HTTPS on every page
              </span>
              <span className="k g1">
                Passed
              </span>
            </li>
            <li className="r">
              <span>
                Social profile links
              </span>
              <span className="k g1">
                Passed
              </span>
            </li>
            <li className="r">
              <span>
                Organization schema
              </span>
              <span className="k b1">
                Missing
              </span>
            </li>
          </ul>
          {' '}
        </article>
      </section>
      <section style={{ background: "var(--sk)", marginTop: "48px" }}>
        <div className="w sec" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          <h2 style={{ maxWidth: "640px" }}>
            From findings to a finished client call
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "32px 48px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h3>
                Ranked fixes
              </h3>
              <p className="mu">
                Every issue is scored by impact and ease, with the points it would add. Start at the top.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h3>
                Files ready to upload
              </h3>
              <p className="mu">
                Aeorch writes the missing llms.txt and ai-plugin.json files, plus schema and meta-tag snippets for example pages.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h3>
                Score history
              </h3>
              <p className="mu">
                Monthly re-scans show what moved, and an email tells you when a score drops.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h3>
                Competitor comparison
              </h3>
              <p className="mu">
                See a client beside the competitors they name, score by score.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h3>
                White-label PDF
              </h3>
              <p className="mu">
                A client-ready report with your logo and your color, and nothing of ours.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h3>
                One dashboard
              </h3>
              <p className="mu">
                Up to 15 client sites in one view, shared with a team of five.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="w sec" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "24px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "640px" }}>
          <h2>
            Start with 20 free credits a month
          </h2>
          <p className="mu">
            One credit scores one page. Refer a friend and you both get 20 more, with no cap.
          </p>
        </div>
        <Link className="b p" href="/signup">
          Sign up free
        </Link>
      </section>
    </>
  );
}
