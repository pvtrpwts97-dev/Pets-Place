export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Pet's Place logo"
    >
      <circle cx="32" cy="32" r="32" fill="#5B2A86" />
      <circle cx="32" cy="28" r="20" fill="#1A1225" />

      {/* red collar wrapping the lower part of the black circle */}
      <path
        d="M13 32a19 19 0 0 0 38 0"
        fill="none"
        stroke="#B23A2E"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* gold paw-shaped tag hanging from the collar */}
      <g transform="translate(32 47)">
        <ellipse cx="0" cy="6" rx="6" ry="5" fill="#D4AF37" />
        <ellipse cx="-5.5" cy="-1" rx="2.1" ry="2.6" fill="#D4AF37" />
        <ellipse cx="-2" cy="-4.2" rx="2.1" ry="2.6" fill="#D4AF37" />
        <ellipse cx="2" cy="-4.2" rx="2.1" ry="2.6" fill="#D4AF37" />
        <ellipse cx="5.5" cy="-1" rx="2.1" ry="2.6" fill="#D4AF37" />
      </g>

      {/* serif P */}
      <text
        x="32"
        y="35"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="26"
        fontWeight="700"
        fill="#F4F0FA"
      >
        P
      </text>
    </svg>
  );
}
