/** The N stands inside the D; its rising stroke is the growth line. */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M9 7h20c15.5 0 26 10.5 26 25S44.500 57 29 57H9Z" stroke="currentColor" strokeWidth="4" />
      <path d="M20 47V19M40 45V19" stroke="currentColor" strokeWidth="4" />
      <path d="M20 19l20 26" stroke="var(--gold)" strokeWidth="4.500" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo-name">D&amp;N Academy</span>
    </span>
  );
}
