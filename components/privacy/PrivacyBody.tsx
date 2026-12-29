import Link from 'next/link';

/*
 * Privacy policy body, built from the redesign mockup (canvas board "Privacy") on the .mk
 * styles in app/marketing.css. The policy wording is the approved text, unchanged; keep the
 * WebPage dateModified in app/privacy/page.tsx in step with "Last updated".
 */

export default function PrivacyBody() {
  return (
    <>
      <section className="w" style={{ paddingTop: "56px", paddingBottom: "96px" }}>
        <div style={{ maxWidth: "720px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1 className="s">
            Privacy policy
          </h1>
          <p className="mu" style={{ paddingBottom: "16px" }}>
            Last updated: March 2025
          </p>
          <h2 style={{ fontSize: "24px", lineHeight: "30px", paddingTop: "24px" }}>
            1. Information we collect
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "30px" }}>
            When you create an account, we collect your name and email address. If you sign in with Google, we receive your name and email from Google. We do not receive or store your Google password.
          </p>
          <p style={{ fontSize: "18px", lineHeight: "30px" }}>
            When you run a scan, we store the URL you submitted, the scan results, and the date of the scan — linked to your account.
          </p>
          <h2 style={{ fontSize: "24px", lineHeight: "30px", paddingTop: "24px" }}>
            2. How we use your information
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "30px" }}>
            We use your information to:
          </p>
          <ul style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "18px", lineHeight: "30px" }}>
            <li style={{ paddingLeft: "22px", position: "relative" }}>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "11px", width: "8px", height: "8px", background: "var(--ink)" }}>
              </span>
              Provide the Aeorch scan service
            </li>
            <li style={{ paddingLeft: "22px", position: "relative" }}>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "11px", width: "8px", height: "8px", background: "var(--ink)" }}>
              </span>
              Manage your credits and referral bonuses
            </li>
            <li style={{ paddingLeft: "22px", position: "relative" }}>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "11px", width: "8px", height: "8px", background: "var(--ink)" }}>
              </span>
              Send transactional emails (account creation, password reset)
            </li>
            <li style={{ paddingLeft: "22px", position: "relative" }}>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "11px", width: "8px", height: "8px", background: "var(--ink)" }}>
              </span>
              Improve the product through aggregated, anonymised usage analytics
            </li>
          </ul>
          <p style={{ fontSize: "18px", lineHeight: "30px" }}>
            We do not sell your personal information to third parties.
          </p>
          <h2 style={{ fontSize: "24px", lineHeight: "30px", paddingTop: "24px" }}>
            3. Data storage and security
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "30px" }}>
            Your data is stored in MongoDB with encrypted connections. Passwords are hashed using bcrypt with 12 salt rounds. Access tokens are short-lived (15 minutes) and refresh tokens are stored in Redis with 7-day expiry.
          </p>
          <h2 style={{ fontSize: "24px", lineHeight: "30px", paddingTop: "24px" }}>
            4. Cookies and analytics
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "30px" }}>
            We use Google Analytics 4 to understand how the site is used. This uses cookies. You can opt out by using your browser&apos;s cookie controls or the Google Analytics opt-out extension.
          </p>
          <h2 style={{ fontSize: "24px", lineHeight: "30px", paddingTop: "24px" }}>
            5. Your rights
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "30px" }}>
            You can request a copy of your data, correction of inaccurate data, or deletion of your account at any time via our
            {' '}
            <Link href="/contact">
              contact page
            </Link>
            .
          </p>
          <h2 style={{ fontSize: "24px", lineHeight: "30px", paddingTop: "24px" }}>
            6. Contact
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "30px" }}>
            For privacy questions, reach us via our
            {' '}
            <Link href="/contact">
              contact page
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
