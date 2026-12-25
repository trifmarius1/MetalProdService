type BrandLogoProps = {
  size?: number;
  idPrefix: string;
  className?: string;
};

/** Original Metal Prod Service mark from the previous site (d985c1f). */
export function BrandLogo({ size = 46, idPrefix, className = "" }: BrandLogoProps) {
  const metal = `${idPrefix}-metal`;
  const flame = `${idPrefix}-flame`;
  return (
    <svg
      className={`mps-logo-mark ${className}`}
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={metal} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id={flame} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <circle
        className="mps-logo-ring"
        cx="50"
        cy="50"
        r="46"
        fill="none"
        stroke="#334155"
        strokeWidth="2.5"
        strokeDasharray="4 3"
      />
      <path
        className="mps-logo-arc"
        d="M 20,50 A 30,30 0 1,1 80,50"
        fill="none"
        stroke={`url(#${metal})`}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        className="mps-logo-m"
        d="M 26 65 L 36 32 L 50 52 L 64 32 L 74 65"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="mps-logo-core" cx="50" cy="38" r="5.5" fill={`url(#${flame})`} />
      <line x1="50" y1="10" x2="50" y2="22" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="10" y1="50" x2="22" y2="50" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="78" y1="50" x2="90" y2="50" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
