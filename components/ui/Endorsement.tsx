/*
 * "by vebitix". Use in the public footer, on the About page, on the sign-in screens and at the
 * foot of Aeorch-marked reports. Never in the site header, the app sidebar or any White-label
 * report. The wordmark is the file, at 16px (its minimum), picked for the ground; never retyped
 * or recolored.
 */
export function Endorsement() {
  return (
    <a href="https://vebitix.com" className="inline-flex items-baseline gap-[5px] text-[15px] text-ink-muted no-underline hover:text-ink">
      by
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo/vebitix-wordmark.svg" alt="vebitix" height={16} width={75} className="show-on-light h-4 w-auto self-center" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo/vebitix-wordmark-reversed.svg" alt="vebitix" height={16} width={75} className="show-on-dark h-4 w-auto self-center" />
    </a>
  );
}
