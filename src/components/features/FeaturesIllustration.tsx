export default function FeaturesIllustration() {
  return (
    <svg
      viewBox="0 0 883 1128"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ width: "100%", height: "100%" }}
    >
      {/* ── shared defs ── */}
      <defs>
        <pattern id="dots" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#3a3a38" />
        </pattern>
      </defs>

      {/* ── isometric box: 4 layers stacked ──
          Each layer is a parallelogram drawn in isometric projection.
          Origin (top-center): ~(441, 120)
          Layer height: ~160px  skew-width: ~300px  depth: ~80px           */}

      {/* Layer 4 — Co-engineering (bottom) */}
      <g>
        {/* top face */}
        <polygon points="441,760 741,600 441,440 141,600" fill="#111110" stroke="#262625" strokeWidth="1" />
        <rect x="0" y="0" width="883" height="1128" fill="url(#dots)" opacity="0.15" clipPath="url(#layer4clip)" />
        <clipPath id="layer4clip">
          <polygon points="441,760 741,600 441,440 141,600" />
        </clipPath>
        {/* right face */}
        <polygon points="741,600 741,760 441,920 441,760" fill="#0d0d0c" stroke="#262625" strokeWidth="1" />
        {/* left face */}
        <polygon points="141,600 141,760 441,920 441,760" fill="#161614" stroke="#262625" strokeWidth="1" />
        {/* label on top face */}
        <text x="441" y="618" textAnchor="middle" fill="#b0afa6" fontFamily="'Suisse Intl Mono', monospace" fontSize="13" letterSpacing="0.05em" transform="translate(0,0)">CO-ENGINEERING</text>
      </g>

      {/* Layer 3 — Managed services */}
      <g>
        <polygon points="441,600 741,440 441,280 141,440" fill="#141413" stroke="#262625" strokeWidth="1" />
        <rect x="0" y="0" width="883" height="1128" fill="url(#dots)" opacity="0.15" clipPath="url(#layer3clip)" />
        <clipPath id="layer3clip">
          <polygon points="441,600 741,440 441,280 141,440" />
        </clipPath>
        <polygon points="741,440 741,600 441,760 441,600" fill="#0f0f0e" stroke="#262625" strokeWidth="1" />
        <polygon points="141,440 141,600 441,760 441,600" fill="#191918" stroke="#262625" strokeWidth="1" />
        <text x="441" y="458" textAnchor="middle" fill="#b0afa6" fontFamily="'Suisse Intl Mono', monospace" fontSize="13" letterSpacing="0.05em">MANAGED SERVICES</text>
      </g>

      {/* Layer 2 — AI infrastructure */}
      <g>
        <polygon points="441,440 741,280 441,120 141,280" fill="#171716" stroke="#262625" strokeWidth="1" />
        <rect x="0" y="0" width="883" height="1128" fill="url(#dots)" opacity="0.15" clipPath="url(#layer2clip)" />
        <clipPath id="layer2clip">
          <polygon points="441,440 741,280 441,120 141,280" />
        </clipPath>
        <polygon points="741,280 741,440 441,600 441,440" fill="#121211" stroke="#262625" strokeWidth="1" />
        <polygon points="141,280 141,440 441,600 441,440" fill="#1c1c1a" stroke="#262625" strokeWidth="1" />
        <text x="441" y="298" textAnchor="middle" fill="#b0afa6" fontFamily="'Suisse Intl Mono', monospace" fontSize="13" letterSpacing="0.05em">AI INFRASTRUCTURE</text>
      </g>

      {/* Layer 1 — Purpose-built datacenters (top) */}
      <g>
        <polygon points="441,280 741,120 441,-40 141,120" fill="#1a1a18" stroke="#262625" strokeWidth="1" />
        <rect x="0" y="0" width="883" height="1128" fill="url(#dots)" opacity="0.15" clipPath="url(#layer1clip)" />
        <clipPath id="layer1clip">
          <polygon points="441,280 741,120 441,-40 141,120" />
        </clipPath>
        <polygon points="741,120 741,280 441,440 441,280" fill="#151513" stroke="#262625" strokeWidth="1" />
        <polygon points="141,120 141,280 441,440 441,280" fill="#1e1e1c" stroke="#262625" strokeWidth="1" />
        <text x="441" y="138" textAnchor="middle" fill="#e7e6d9" fontFamily="'Suisse Intl Mono', monospace" fontSize="12" letterSpacing="0.05em">PURPOSE-BUILT DATACENTERS</text>
      </g>

      {/* ── corner accent highlights ── */}
      {/* top corner — cyan */}
      <circle cx="441" cy="-40" r="4" fill="#00e6d9" />
      <line x1="441" y1="-40" x2="741" y2="120" stroke="#00e6d9" strokeWidth="1" opacity="0.4" />
      {/* right corner — purple */}
      <circle cx="741" cy="760" r="4" fill="#6236f4" />
      {/* bottom corner — white */}
      <circle cx="441" cy="920" r="4" fill="#e7e6d9" />
      <line x1="441" y1="920" x2="141" y2="760" stroke="#e7e6d9" strokeWidth="1" opacity="0.3" />

      {/* ── right-side vertical labels ── */}
      <text
        x="790" y="440"
        fill="#5e5d58"
        fontFamily="'Suisse Intl Mono', monospace"
        fontSize="10"
        letterSpacing="0.1em"
        transform="rotate(90, 790, 440)"
        textAnchor="middle"
      >
        AI DEVELOPERS
      </text>
      <text
        x="810" y="600"
        fill="#5e5d58"
        fontFamily="'Suisse Intl Mono', monospace"
        fontSize="10"
        letterSpacing="0.1em"
        transform="rotate(90, 810, 600)"
        textAnchor="middle"
      >
        ENTERPRISE
      </text>
      <text
        x="830" y="760"
        fill="#5e5d58"
        fontFamily="'Suisse Intl Mono', monospace"
        fontSize="10"
        letterSpacing="0.1em"
        transform="rotate(90, 830, 760)"
        textAnchor="middle"
      >
        SUPERINTELLIGENCE
      </text>
    </svg>
  );
}
