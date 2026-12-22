import Link from 'next/link';
import { PRICING_FAQ } from './pricingFaq';

/*
 * Pricing page body, built from the redesign mockup (canvas board "Pricing") on the .mk
 * styles in app/marketing.css. Plan buttons lead to sign-up: there is no checkout yet.
 */

export default function PricingBody() {
  return (
    <>
      <section className="w" style={{ paddingTop: "56px", paddingBottom: "64px", display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start" }}>
        <h1 className="s" style={{ maxWidth: "820px" }}>
          Simple pricing for agencies
        </h1>
        <p className="ld" style={{ maxWidth: "640px" }}>
          Start free. Upgrade when you have a client to report to, and cancel anytime.
        </p>
      </section>
      <section className="w" style={{ paddingBottom: "96px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "24px", alignItems: "start" }}>
          <div className="cd" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h2 style={{ fontSize: "22px", lineHeight: "28px", letterSpacing: "-.01em" }}>
                Free
              </h2>
              <p className="mu">
                For trying Aeorch on a site you know.
              </p>
            </div>
            <span style={{ fontSize: "56px", lineHeight: "56px", fontWeight: "700", letterSpacing: "-.04em" }}>
              $0
              <span className="mu" style={{ fontSize: "16px", lineHeight: "1", fontWeight: "400", letterSpacing: "0", marginLeft: "6px" }}>
                a month
              </span>
            </span>
            <Link className="b" href="/signup">
              Start free
            </Link>
            <ul style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  20 page credits every month
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  All five scores
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  Ranked list of fixes
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  llms.txt and ai-plugin.json files
                </span>
              </li>
            </ul>
          </div>
          <div className="cd" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h2 style={{ fontSize: "22px", lineHeight: "28px", letterSpacing: "-.01em" }}>
                Starter
              </h2>
              <p className="mu">
                For freelancers looking after one site.
              </p>
            </div>
            <span style={{ fontSize: "56px", lineHeight: "56px", fontWeight: "700", letterSpacing: "-.04em" }}>
              $29
              <span className="mu" style={{ fontSize: "16px", lineHeight: "1", fontWeight: "400", letterSpacing: "0", marginLeft: "6px" }}>
                a month
              </span>
            </span>
            <Link className="b" href="/signup">
              Start with Starter
            </Link>
            <ul style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  1 site monitored
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  Unlimited page credits
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  Monthly re-scan
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  Ranked list of fixes
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  Score history
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  Email alert when a score drops
                </span>
              </li>
            </ul>
          </div>
          <div className="cd" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "20px", borderColor: "var(--ink)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h2 style={{ fontSize: "22px", lineHeight: "28px", letterSpacing: "-.01em" }}>
                <span className="hl">
                  Agency
                </span>
              </h2>
              <p className="mu">
                For agencies with several clients.
              </p>
            </div>
            <span style={{ fontSize: "56px", lineHeight: "56px", fontWeight: "700", letterSpacing: "-.04em" }}>
              $79
              <span className="mu" style={{ fontSize: "16px", lineHeight: "1", fontWeight: "400", letterSpacing: "0", marginLeft: "6px" }}>
                a month
              </span>
            </span>
            <Link className="b p" href="/signup">
              Start with Agency
            </Link>
            <ul style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  Everything in Starter
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  Up to 15 client sites
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  Unlimited page credits
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  5 team seats
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  Competitor comparison
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  White-label PDF reports
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  Multi-site dashboard
                </span>
              </li>
              <li style={{ display: "flex", gap: "10px" }}>
                <svg width="20" height="26" viewBox="0 0 20 26" fill="none" aria-hidden="true" style={{ flexShrink: "0" }}>
                  <path style={{ stroke: "var(--ink)" }} strokeWidth="1.75" d="m4 13.5 4 4 8-9">
                  </path>
                </svg>
                <span>
                  Priority support
                </span>
              </li>
            </ul>
          </div>
        </div>
        <p className="mu" style={{ paddingTop: "24px" }}>
          {/* The design links "Read the terms" here; add it back when the terms are published. */}
          Founding prices are locked in for your first 6 months. Plan details can change in future.
        </p>
      </section>
      <section style={{ background: "var(--sk)" }}>
        <div className="w sec" style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          <h2>
            Compare plans
          </h2>
          <div className="cd" style={{ overflowX: "auto" }}>
            <table className="t" style={{ width: "100%", minWidth: "680px" }}>
              <thead>
                <tr>
                  <th scope="col" style={{ width: "40%" }}>
                    What you get
                  </th>
                  <th scope="col" style={{ width: "20%" }}>
                    Free
                  </th>
                  <th scope="col" style={{ width: "20%" }}>
                    Starter
                  </th>
                  <th scope="col" style={{ width: "20%", background: "var(--hs)" }}>
                    Agency
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ fontWeight: "500" }}>
                    Client sites
                  </th>
                  <td className="">
                    Your own scans
                  </td>
                  <td className="">
                    1
                  </td>
                  <td className="" style={{ background: "var(--hs)", color: "var(--ink)" }}>
                    Up to 15
                  </td>
                </tr>
                <tr>
                  <th scope="row" style={{ fontWeight: "500" }}>
                    Page credits
                  </th>
                  <td className="">
                    20 a month
                  </td>
                  <td className="">
                    Unlimited
                  </td>
                  <td className="" style={{ background: "var(--hs)", color: "var(--ink)" }}>
                    Unlimited
                  </td>
                </tr>
                <tr>
                  <th scope="row" style={{ fontWeight: "500" }}>
                    Team seats
                  </th>
                  <td className="">
                    1
                  </td>
                  <td className="">
                    1
                  </td>
                  <td className="" style={{ background: "var(--hs)", color: "var(--ink)" }}>
                    5
                  </td>
                </tr>
                <tr>
                  <th scope="row" style={{ fontWeight: "500" }}>
                    All five scores and ranked fixes
                  </th>
                  <td className="">
                    Yes
                  </td>
                  <td className="">
                    Yes
                  </td>
                  <td className="" style={{ background: "var(--hs)", color: "var(--ink)" }}>
                    Yes
                  </td>
                </tr>
                <tr>
                  <th scope="row" style={{ fontWeight: "500" }}>
                    Monthly re-scan
                  </th>
                  <td className="mu">
                    No
                  </td>
                  <td className="">
                    Yes
                  </td>
                  <td className="" style={{ background: "var(--hs)", color: "var(--ink)" }}>
                    Yes
                  </td>
                </tr>
                <tr>
                  <th scope="row" style={{ fontWeight: "500" }}>
                    Score history and drop alerts
                  </th>
                  <td className="mu">
                    No
                  </td>
                  <td className="">
                    Yes
                  </td>
                  <td className="" style={{ background: "var(--hs)", color: "var(--ink)" }}>
                    Yes
                  </td>
                </tr>
                <tr>
                  <th scope="row" style={{ fontWeight: "500" }}>
                    Competitor comparison
                  </th>
                  <td className="mu">
                    No
                  </td>
                  <td className="mu">
                    No
                  </td>
                  <td className="" style={{ background: "var(--hs)", color: "var(--ink)" }}>
                    Yes
                  </td>
                </tr>
                <tr>
                  <th scope="row" style={{ fontWeight: "500" }}>
                    Multi-site dashboard
                  </th>
                  <td className="mu">
                    No
                  </td>
                  <td className="mu">
                    No
                  </td>
                  <td className="" style={{ background: "var(--hs)", color: "var(--ink)" }}>
                    Yes
                  </td>
                </tr>
                <tr>
                  <th scope="row" style={{ fontWeight: "500" }}>
                    PDF report
                  </th>
                  <td className="mu">
                    No
                  </td>
                  <td className="">
                    Aeorch mark
                  </td>
                  <td className="" style={{ background: "var(--hs)", color: "var(--ink)" }}>
                    Your logo
                  </td>
                </tr>
                <tr>
                  <th scope="row" style={{ fontWeight: "500" }}>
                    Priority support
                  </th>
                  <td className="mu">
                    No
                  </td>
                  <td className="mu">
                    No
                  </td>
                  <td className="" style={{ background: "var(--hs)", color: "var(--ink)" }}>
                    Yes
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="w sec g">
        <h2>
          Questions
        </h2>
        <div style={{ borderBottom: "1px solid var(--ln)" }}>
          {PRICING_FAQ.map((item, i) => (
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
