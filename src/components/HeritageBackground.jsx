/**
 * Subtle champagne-gold line-art botanical leaves, flowing ribbons, and ornamental
 * kolam/quatrefoil background accents matching the Thulasi Residency heritage style.
 */

function LineLeafSprig({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Main curved stem */}
      <path
        d="M8 12 C 48 64, 92 108, 138 148"
        stroke="#CEAF7A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Leaf 1 (pointing right) */}
      <path
        d="M66 78 C 98 54, 146 58, 186 78 C 146 102, 98 102, 66 78 Z"
        fill="#F8EED9"
        fillOpacity="0.6"
        stroke="#CEAF7A"
        strokeWidth="1.2"
      />
      <path
        d="M68 78 C 110 74, 144 75, 182 78 M92 77 L108 65 M118 76 L136 65 M94 79 L112 91 M120 79 L138 90"
        stroke="#CEAF7A"
        strokeWidth="0.85"
        strokeOpacity="0.7"
      />
      {/* Leaf 2 (pointing down-left) */}
      <path
        d="M72 86 C 54 118, 56 164, 78 202 C 102 164, 102 118, 72 86 Z"
        fill="#F6EBD4"
        fillOpacity="0.5"
        stroke="#CEAF7A"
        strokeWidth="1.2"
      />
      <path
        d="M73 88 C 76 128, 77 162, 78 198 M75 112 L62 128 M76 138 L63 154 M76 114 L88 129 M77 140 L89 154"
        stroke="#CEAF7A"
        strokeWidth="0.85"
        strokeOpacity="0.65"
      />
      {/* Leaf 3 (upper slender bud leaf) */}
      <path
        d="M42 48 C 68 20, 104 12, 134 18 C 110 42, 78 52, 42 48 Z"
        fill="#FAF2E1"
        fillOpacity="0.55"
        stroke="#CEAF7A"
        strokeWidth="1.15"
      />
      <path
        d="M44 47 C 76 34, 104 26, 131 19"
        stroke="#CEAF7A"
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

function QuatrefoilCluster({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M90 12 C 104 44, 136 76, 168 90 C 136 104, 104 136, 90 168 C 76 136, 44 104, 12 90 C 44 76, 76 44, 90 12 Z"
        stroke="#D4B06A"
        strokeWidth="1"
        strokeOpacity="0.28"
      />
      <path
        d="M90 36 C 99 58, 122 81, 144 90 C 122 99, 99 122, 90 144 C 81 122, 58 99, 36 90 C 58 81, 81 58, 90 36 Z"
        stroke="#D4B06A"
        strokeWidth="0.9"
        strokeOpacity="0.22"
      />
      <circle
        cx="90"
        cy="90"
        r="6"
        stroke="#D4B06A"
        strokeWidth="0.9"
        strokeOpacity="0.26"
      />
    </svg>
  );
}

export default function HeritageBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Top-right sweeping champagne ribbon wave */}
      <svg
        viewBox="0 0 540 240"
        fill="none"
        className="absolute -top-4 -right-6 w-[360px] sm:w-[460px] lg:w-[540px] h-auto opacity-80"
      >
        <path
          d="M60 0 C 130 68, 250 112, 390 98 C 460 90, 510 72, 540 58 L 540 0 Z"
          fill="#F5E9D3"
          opacity="0.58"
        />
        <path
          d="M110 0 C 190 88, 320 146, 540 128"
          stroke="#DEC391"
          strokeWidth="12"
          strokeOpacity="0.26"
          strokeLinecap="round"
        />
        <path
          d="M180 0 C 260 66, 390 108, 540 94"
          stroke="#D4B06A"
          strokeWidth="1.4"
          strokeOpacity="0.35"
        />
      </svg>

      {/* Bottom-left sweeping champagne ribbon wave */}
      <svg
        viewBox="0 0 540 280"
        fill="none"
        className="absolute -bottom-6 -left-6 w-[360px] sm:w-[460px] lg:w-[540px] h-auto opacity-85"
      >
        <path
          d="M0 110 C 110 120, 210 175, 310 230 C 370 262, 430 276, 510 280 L 0 280 Z"
          fill="#F4E6CC"
          opacity="0.62"
        />
        <path
          d="M0 158 C 120 162, 230 218, 360 280"
          stroke="#E5CFA6"
          strokeWidth="16"
          strokeOpacity="0.25"
        />
        <path
          d="M0 86 C 126 102, 240 162, 385 280"
          stroke="#D4B06A"
          strokeWidth="1.3"
          strokeOpacity="0.32"
        />
      </svg>

      {/* Subtle mid-right soft wave */}
      <svg
        viewBox="0 0 420 260"
        fill="none"
        className="hidden lg:block absolute top-[44%] -right-8 w-[380px] h-auto opacity-75"
      >
        <path
          d="M420 20 C 310 60, 220 130, 140 260 L 420 260 Z"
          fill="#F7ECD8"
          opacity="0.45"
        />
        <path
          d="M420 64 C 325 98, 250 158, 190 260"
          stroke="#DFC493"
          strokeWidth="1.2"
          strokeOpacity="0.3"
        />
      </svg>

      {/* Delicate line-art leaf sprigs along alternating edges */}
      <LineLeafSprig className="absolute top-6 -left-6 w-36 sm:w-44 lg:w-48 opacity-85" />
      <LineLeafSprig className="absolute top-[36%] -right-6 w-36 sm:w-44 lg:w-48 -scale-x-100 rotate-[18deg] opacity-80" />
      <LineLeafSprig className="hidden sm:block absolute bottom-[12%] -left-6 w-36 lg:w-44 rotate-[68deg] opacity-75" />

      {/* Soft scattered ornamental quatrefoil / kolam motifs */}
      <QuatrefoilCluster className="hidden sm:block absolute top-[18%] left-[12%] w-32 opacity-75" />
      <QuatrefoilCluster className="hidden lg:block absolute top-[12%] right-[14%] w-36 opacity-70" />
      <QuatrefoilCluster className="hidden md:block absolute top-[54%] left-[44%] w-40 opacity-65" />
      <QuatrefoilCluster className="hidden lg:block absolute bottom-[18%] right-[10%] w-36 opacity-70" />
    </div>
  );
}

