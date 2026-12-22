/*
 * About page body, built from the redesign mockup (canvas board "About") on the .mk styles
 * in app/marketing.css.
 */

export default function AboutBody() {
  return (
    <>
      <section className="w" style={{ paddingTop: "56px", paddingBottom: "64px", display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start" }}>
        <h1 className="s" style={{ maxWidth: "820px" }}>
          Search changed. The
          {' '}
          <span className="hl">
            reports
          </span>
          {' '}
          hadn&apos;t.
        </h1>
        <p className="ld" style={{ maxWidth: "640px" }}>
          We built the audit tool we wished existed when AI search became mainstream.
        </p>
      </section>
      <section className="w g" style={{ paddingBottom: "96px" }}>
        <h2>
          Why we built Aeorch
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", fontSize: "18px", lineHeight: "30px", maxWidth: "640px" }}>
          <p>
            When ChatGPT, Perplexity and Google AI Overviews became mainstream, most site owners had no way to know whether their sites were ready for this new layer of discovery. Traditional SEO tools check Google signals. Nobody was checking AI signals.
          </p>
          <p>
            Aeorch fills that gap. It checks not only whether a site ranks in Google, but whether AI engines can find it, read it and cite it.
          </p>
          <p>
            Agencies feel this first. Clients ask why ChatGPT doesn&apos;t mention them, and someone has to answer with more than a shrug. Aeorch gives that person a score, a cause and a next step.
          </p>
        </div>
      </section>
      <section style={{ background: "var(--sk)" }}>
        <div className="w sec" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          <h2>
            What we hold to
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "32px 48px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h3>
                Say what to do next
              </h3>
              <p className="mu">
                A list of 6,000 issues helps nobody. Three ranked fixes do.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h3>
                Plain words
              </h3>
              <p className="mu">
                No SEO expertise needed to read a report, and none needed to present one.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h3>
                Free to start
              </h3>
              <p className="mu">
                20 page credits every month, and a free llms.txt generator with no login.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="w sec g" style={{ alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start" }}>
          <h2>
            Made by Vebitix
          </h2>
          <p className="mu" style={{ maxWidth: "460px" }}>
            Vebitix is an independent product studio behind a family of small, focused apps and the Beyond Semicolon YouTube channel. Aeorch is one of them.
          </p>
          <a href="https://vebitix.com" style={{ fontWeight: "600" }}>
            See what else Vebitix makes
          </a>
        </div>
        <div className="cd" style={{ height: "240px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="vl" src="/logo/vebitix-wordmark.svg" alt="vebitix" style={{ height: "44px" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="vd" src="/logo/vebitix-wordmark-reversed.svg" alt="vebitix" style={{ height: "44px" }} />
        </div>
      </section>
    </>
  );
}
