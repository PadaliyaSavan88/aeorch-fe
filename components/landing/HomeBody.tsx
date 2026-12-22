import Link from 'next/link';
import type { CSSProperties } from 'react';
import HeroScanForm from './HeroScanForm';
import { HOME_FAQ } from './homeFaq';

/*
 * Home page body, built from the redesign mockup (canvas board "Home") on the .mk styles in
 * app/marketing.css. Report panels, the comparison table and the white-label report are
 * sample data and stay labelled "Example" or as a sample client site.
 */

// Impact-and-ease chart: the same fixed scatter as the mockup, so the page renders the same
// every time. Points in the top corner and the bottom-right legend area are left out.
const CHART_DOTS: CSSProperties[] = (() => {
  const dots: CSSProperties[] = [];
  for (let i = 0; i < 90; i++) {
    const h = (k: number) => {
      const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
      return v - Math.floor(v);
    };
    const x = 4 + h(1) * 90;
    const y = 13 + h(2) * 76;
    if ((x > 50 && y < 49) || (x > 74 && y > 84)) continue;
    dots.push({ position: 'absolute', left: `${x}%`, top: `${y}%`, width: 10, height: 10, borderRadius: 2, background: 'var(--ls)', opacity: 0.55 });
  }
  return dots;
})();

export default function HomeBody() {
  return (
    <>
      <section className="w he" style={{ paddingTop: "56px", paddingBottom: "96px", gap: "56px", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <h1 style={{ textWrap: "wrap" }}>
            Prove your clients are
            {' '}
            <span className="hl">
              visible
            </span>
            {' '}
            <span style={{ whiteSpace: "nowrap" }}>
              in AI search.
            </span>
          </h1>
          <p className="ld" style={{ maxWidth: "500px" }}>
            Aeorch scans a site, ranks what to fix first, and turns it into a report your clients understand, with your logo&nbsp;on&nbsp;it.
          </p>
          <HeroScanForm />
        </div>
        <div className="cd" style={{ padding: "28px 28px 14px" }}>
          {' '}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", paddingBottom: "20px" }}>
            <div>
              <h2 style={{ fontSize: "20px", lineHeight: "28px", letterSpacing: "-.01em" }}>
                What to fix first
              </h2>
              <span className="mu sm">
                Example report, AEO score
              </span>
            </div>
            <span style={{ fontSize: "72px", lineHeight: "60px", fontWeight: "700", letterSpacing: "-.04em" }}>
              72
            </span>
          </div>
          {' '}
          <ol>
            <li className="r">
              <span>
                Missing FAQ schema on 12 service pages
              </span>
              <span className="pt n">
                +9
              </span>
            </li>
            <li className="r">
              <span>
                robots.txt blocks GPTBot from /blog
              </span>
              <span className="pt n">
                +7
              </span>
            </li>
            <li className="r">
              <span>
                No citable stats on pricing page
              </span>
              <span className="pt n">
                +5
              </span>
            </li>
            <li className="r">
              <span>
                Author bios missing structured data
              </span>
              <span className="pt n">
                +3
              </span>
            </li>
          </ol>
          {' '}
        </div>
      </section>
      <section style={{ background: "var(--sk)" }}>
        <div className="w sec" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "64px", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "460px" }}>
            <h2>
              Hundreds of issues. Start with the few that count.
            </h2>
            <p className="mu">
              Every issue is scored by how much it would help and how easy it is to fix. The ones in the top corner go to the top of the list, so your next client call starts with a plan.
            </p>
            <Link href="/features" style={{ fontWeight: "600" }}>
              See how scoring works
            </Link>
          </div>
          <div role="img" aria-label="Chart placing every issue by impact and ease. Three issues in the high impact, easy corner are marked to fix first." className="cd" style={{ position: "relative", height: "420px", overflow: "hidden" }}>
            {' '}
            <div style={{ position: "absolute", right: "0", top: "0", width: "46%", height: "46%", background: "var(--hs)" }}>
            </div>
            {' '}
            {CHART_DOTS.map((style, i) => (
              <span key={i} style={style} />
            ))}
            {' '}
            <span className="n" style={{ position: "absolute", left: "82%", top: "11%", width: "36px", height: "36px", borderRadius: "4px", background: "#ffe14a", color: "#191916", lineHeight: "36px", textAlign: "center" }}>
              1
            </span>
            <span className="n" style={{ position: "absolute", left: "66%", top: "17%", width: "36px", height: "36px", borderRadius: "4px", background: "#ffe14a", color: "#191916", lineHeight: "36px", textAlign: "center" }}>
              2
            </span>
            <span className="n" style={{ position: "absolute", left: "87%", top: "31%", width: "36px", height: "36px", borderRadius: "4px", background: "#ffe14a", color: "#191916", lineHeight: "36px", textAlign: "center" }}>
              3
            </span>
            {' '}
            <span className="sm mu" style={{ position: "absolute", left: "20px", top: "16px" }}>
              More impact
            </span>
            <span className="sm mu" style={{ position: "absolute", right: "20px", bottom: "14px" }}>
              Easier to fix
            </span>
            {' '}
          </div>
        </div>
      </section>
      <section className="w sec" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "640px" }}>
          <h2>
            One scan, five scores
          </h2>
          <p className="mu">
            Classic SEO is still in there. The other four show whether AI assistants can reach a site, understand it and trust it enough to cite.
          </p>
        </div>
        <ul>
          <li style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "8px 32px", alignItems: "center", padding: "20px 0", borderTop: "1px solid var(--ln)" }}>
            <h3>
              SEO
            </h3>
            <span className="mu">
              Titles, headings, canonical URLs and share tags
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <span style={{ flex: "1", height: "10px", borderRadius: "2px", background: "var(--ln)" }}>
                <span style={{ display: "block", width: "84%", height: "10px", borderRadius: "2px", background: "var(--ac)" }}>
                </span>
              </span>
              <b className="n">
                84
              </b>
            </span>
          </li>
          <li style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "8px 32px", alignItems: "center", padding: "20px 0", borderTop: "1px solid var(--ln)" }}>
            <h3>
              AEO, answer engines
            </h3>
            <span className="mu">
              FAQ and how-to schema, question headings
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <span style={{ flex: "1", height: "10px", borderRadius: "2px", background: "var(--ln)" }}>
                <span style={{ display: "block", width: "72%", height: "10px", borderRadius: "2px", background: "var(--ac)" }}>
                </span>
              </span>
              <b className="n">
                72
              </b>
            </span>
          </li>
          <li style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "8px 32px", alignItems: "center", padding: "20px 0", borderTop: "1px solid var(--ln)" }}>
            <h3>
              GEO, generative engines
            </h3>
            <span className="mu">
              Content depth, authors, citations and dates
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <span style={{ flex: "1", height: "10px", borderRadius: "2px", background: "var(--ln)" }}>
                <span style={{ display: "block", width: "61%", height: "10px", borderRadius: "2px", background: "var(--ac)" }}>
                </span>
              </span>
              <b className="n">
                61
              </b>
            </span>
          </li>
          <li style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "8px 32px", alignItems: "center", padding: "20px 0", borderTop: "1px solid var(--ln)" }}>
            <h3>
              AI compatibility
            </h3>
            <span className="mu">
              Access for 10+ AI bots, llms.txt, robots.txt
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <span style={{ flex: "1", height: "10px", borderRadius: "2px", background: "var(--ln)" }}>
                <span style={{ display: "block", width: "78%", height: "10px", borderRadius: "2px", background: "var(--ac)" }}>
                </span>
              </span>
              <b className="n">
                78
              </b>
            </span>
          </li>
          <li style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "8px 32px", alignItems: "center", padding: "20px 0", borderTop: "1px solid var(--ln)", borderBottom: "1px solid var(--ln)" }}>
            <h3>
              Authority
            </h3>
            <span className="mu">
              Trust pages, HTTPS, organization schema
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <span style={{ flex: "1", height: "10px", borderRadius: "2px", background: "var(--ln)" }}>
                <span style={{ display: "block", width: "66%", height: "10px", borderRadius: "2px", background: "var(--ac)" }}>
                </span>
              </span>
              <b className="n">
                66
              </b>
            </span>
          </li>
        </ul>
      </section>
      <section className="w" style={{ paddingBottom: "96px", display: "flex", flexDirection: "column", gap: "32px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "640px" }}>
          <h2>
            Show where your client stands
          </h2>
          <p className="mu">
            Add the competitors your client worries about and compare them score by score.
          </p>
        </div>
        <div className="cd" style={{ overflowX: "auto" }}>
          <table className="t" style={{ width: "100%", minWidth: "720px" }}>
            <thead>
              <tr>
                <th scope="col" style={{ width: "28%" }}>
                  Example comparison
                </th>
                <th scope="col" style={{ width: "12%" }}>
                  SEO
                </th>
                <th scope="col" style={{ width: "12%" }}>
                  AEO
                </th>
                <th scope="col" style={{ width: "12%" }}>
                  GEO
                </th>
                <th scope="col" style={{ width: "12%" }}>
                  AI compat.
                </th>
                <th scope="col" style={{ width: "12%" }}>
                  Authority
                </th>
                <th scope="col" style={{ width: "12%" }}>
                  Average
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" style={{ background: "var(--hs)" }}>
                  clientsite.com
                </th>
                <td style={{ background: "var(--hs)" }}>
                  84
                </td>
                <td style={{ background: "var(--hs)", fontWeight: "700" }}>
                  72
                </td>
                <td style={{ background: "var(--hs)" }}>
                  61
                </td>
                <td style={{ background: "var(--hs)", fontWeight: "700" }}>
                  78
                </td>
                <td style={{ background: "var(--hs)" }}>
                  66
                </td>
                <td style={{ background: "var(--hs)", fontWeight: "700" }}>
                  72
                </td>
              </tr>
              <tr>
                <th scope="row">
                  competitor-a.com
                </th>
                <td>
                  79
                </td>
                <td>
                  64
                </td>
                <td style={{ fontWeight: "700" }}>
                  70
                </td>
                <td>
                  55
                </td>
                <td style={{ fontWeight: "700" }}>
                  81
                </td>
                <td>
                  70
                </td>
              </tr>
              <tr>
                <th scope="row">
                  competitor-b.com
                </th>
                <td style={{ fontWeight: "700" }}>
                  88
                </td>
                <td>
                  58
                </td>
                <td>
                  52
                </td>
                <td>
                  61
                </td>
                <td>
                  74
                </td>
                <td>
                  67
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ maxWidth: "640px" }}>
          clientsite.com leads on AEO and AI compatibility. The biggest gap is Authority, 15 points behind competitor-a.com.
        </p>
      </section>
      <section style={{ background: "var(--sk)" }}>
        <div className="w sec" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "64px", alignItems: "center" }}>
          <div style={{ background: "#ffffff", color: "#191916", border: "1px solid var(--ln)", padding: "40px", display: "flex", flexDirection: "column", gap: "28px", maxWidth: "520px", boxSizing: "border-box" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ width: "132px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", background: "#dcecef", color: "#0f5566", fontSize: "14px", fontWeight: "600" }}>
                Your logo
              </span>
              <span style={{ fontSize: "14px", color: "#5c5c53" }}>
                November 2026
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "16px" }}>
              <div>
                <div style={{ fontSize: "24px", lineHeight: "30px", fontWeight: "700", letterSpacing: "-.02em" }}>
                  AI visibility report
                </div>
                <div style={{ color: "#5c5c53" }}>
                  clientsite.com
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "56px", lineHeight: "52px", fontWeight: "700", letterSpacing: "-.04em" }}>
                  72
                </div>
                <div style={{ fontSize: "14px", color: "#1c6545", fontWeight: "600" }}>
                  Up 6 since October
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", lineHeight: "20px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "108px minmax(0, 1fr) 20px", gap: "12px", alignItems: "center" }}>
                <span>
                  SEO
                </span>
                <span style={{ height: "8px", background: "#e2e2d9" }}>
                  <span style={{ display: "block", height: "8px", width: "84%", background: "#0f5566" }}>
                  </span>
                </span>
                <span className="n">
                  84
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "108px minmax(0, 1fr) 20px", gap: "12px", alignItems: "center" }}>
                <span>
                  AEO
                </span>
                <span style={{ height: "8px", background: "#e2e2d9" }}>
                  <span style={{ display: "block", height: "8px", width: "72%", background: "#0f5566" }}>
                  </span>
                </span>
                <span className="n">
                  72
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "108px minmax(0, 1fr) 20px", gap: "12px", alignItems: "center" }}>
                <span>
                  GEO
                </span>
                <span style={{ height: "8px", background: "#e2e2d9" }}>
                  <span style={{ display: "block", height: "8px", width: "61%", background: "#0f5566" }}>
                  </span>
                </span>
                <span className="n">
                  61
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "108px minmax(0, 1fr) 20px", gap: "12px", alignItems: "center" }}>
                <span>
                  AI compatibility
                </span>
                <span style={{ height: "8px", background: "#e2e2d9" }}>
                  <span style={{ display: "block", height: "8px", width: "78%", background: "#0f5566" }}>
                  </span>
                </span>
                <span className="n">
                  78
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "108px minmax(0, 1fr) 20px", gap: "12px", alignItems: "center" }}>
                <span>
                  Authority
                </span>
                <span style={{ height: "8px", background: "#e2e2d9" }}>
                  <span style={{ display: "block", height: "8px", width: "66%", background: "#0f5566" }}>
                  </span>
                </span>
                <span className="n">
                  66
                </span>
              </div>
            </div>
            <div>
              <div style={{ fontWeight: "600", paddingBottom: "8px" }}>
                What we&apos;re doing next
              </div>
              <div style={{ borderTop: "1px solid #e2e2d9", padding: "10px 0" }}>
                Add FAQ markup to 12 service pages
              </div>
              <div style={{ borderTop: "1px solid #e2e2d9", padding: "10px 0" }}>
                Let AI crawlers read the blog
              </div>
              <div style={{ borderTop: "1px solid #e2e2d9", padding: "10px 0 0" }}>
                Add sourced figures to the pricing page
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "460px" }}>
            <h2>
              Your report, not ours
            </h2>
            <p className="mu">
              On the Agency plan, the PDF carries your logo and your color. Aeorch doesn&apos;t appear anywhere in it.
            </p>
            <p className="mu">
              Every client site sits in one dashboard, re-scanned each month, with an email if a score drops.
            </p>
            <Link href="/pricing" style={{ fontWeight: "600" }}>
              See the Agency plan
            </Link>
          </div>
        </div>
      </section>
      <section style={{ background: "#161613", color: "#f5f5ee" }}>
        <div className="w sec" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "64px", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start", maxWidth: "460px" }}>
            <h2>
              Make an llms.txt file for any site
            </h2>
            <p style={{ color: "#b0b0a4" }}>
              An llms.txt file is a plain-text index that tells AI assistants what&apos;s on a site. The generator checks crawler access and writes the file for you. Free, with no login.
            </p>
            <Link className="b" href="/free-tool" style={{ background: "#ffe14a", borderColor: "#ffe14a", color: "#191916" }}>
              Try the free tool
            </Link>
          </div>
          <pre style={{ margin: "0", padding: "28px", border: "1px solid #383831", borderRadius: "14px", background: "#0f0f0d", font: "400 14px/24px var(--font-mono)", whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{`# Client Site
> What the company does, in one sentence.

## Services
- [Emergency repairs](/services/emergency)
- [Boiler installation](/services/boilers)

## Guides
- [What a boiler service costs](/guides/cost)`}</pre>
        </div>
      </section>
      <section className="w sec" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px" }}>
          <h2>
            Priced for agencies
          </h2>
          <Link href="/pricing" style={{ fontWeight: "600" }}>
            Compare plans
          </Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "24px" }}>
          <div className="cd" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <h3>
              Free
            </h3>
            <span style={{ fontSize: "44px", lineHeight: "48px", fontWeight: "700", letterSpacing: "-.035em" }}>
              $0
            </span>
            <p className="mu">
              20 page credits every month, across all five scores.
            </p>
          </div>
          <div className="cd" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <h3>
              Starter
            </h3>
            <span style={{ fontSize: "44px", lineHeight: "48px", fontWeight: "700", letterSpacing: "-.035em" }}>
              $29
              <span className="mu" style={{ fontSize: "16px", fontWeight: "400", letterSpacing: "0", lineHeight: "1", marginLeft: "6px" }}>
                a month
              </span>
            </span>
            <p className="mu">
              Unlimited page credits for one site, with monthly re-scans and alerts.
            </p>
          </div>
          <div className="cd" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "12px", borderColor: "var(--ink)" }}>
            <h3>
              <span className="hl">
                Agency
              </span>
            </h3>
            <span style={{ fontSize: "44px", lineHeight: "48px", fontWeight: "700", letterSpacing: "-.035em" }}>
              $79
              <span className="mu" style={{ fontSize: "16px", fontWeight: "400", letterSpacing: "0", lineHeight: "1", marginLeft: "6px" }}>
                a month
              </span>
            </span>
            <p className="mu">
              Unlimited page credits for up to 15 client sites, with white-label PDFs.
            </p>
          </div>
        </div>
      </section>
      <section className="w" style={{ paddingBottom: "96px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "32px 64px" }}>
        <h2>
          Questions
        </h2>
        <div>
          {HOME_FAQ.map((item, i) => (
            <details key={item.question} open={i === 0} style={{ borderTop: '1px solid var(--ln)', borderBottom: i === HOME_FAQ.length - 1 ? '1px solid var(--ln)' : undefined }}>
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
