dont /**
 * Original vector botanical Thulasi (Holy Basil) leaf sprig illustrations.
 * Used as lightweight, crisp decorative accents matching the Thulasi Residency brand.
 */

function LeafShape({
  x = 0,
  y = 0,
  rotate = 0,
  scale = 1,
  fill = 'url(#thulasiLeafA)',
  opacity = 1,
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}
      opacity={opacity}
    >
      {/* Serrated/softly pointed Thulasi leaf silhouette */}
      <path
        d="M0 0 C -14 -12, -20 -34, -10 -52 C -5 -60, -1 -66, 0 -70 C 1 -66, 5 -60, 10 -52 C 20 -34, 14 -12, 0 0 Z"
        fill={fill}
      />
      {/* Central midrib & delicate side veins */}
      <path
        d="M0 -2 L0 -62"
        stroke="#2E5D28"
        strokeWidth="1.2"
        strokeOpacity="0.45"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M0 -18 C -5 -22, -9 -26, -12 -30 M0 -18 C 5 -22, 9 -26, 12 -30 M0 -34 C -4 -38, -8 -41, -10 -45 M0 -34 C 4 -38, 8 -41, 10 -45 M0 -48 C -3 -51, -5 -54, -7 -57 M0 -48 C 3 -51, 5 -54, 7 -57"
        stroke="#366B2F"
        strokeWidth="0.9"
        strokeOpacity="0.35"
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

function ManjariBud({ x = 0, y = 0, scale = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <line
        x1="0"
        y1="0"
        x2="0"
        y2="-58"
        stroke="#6B8E3D"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {[-12, -24, -36, -48, -56].map((cy, i) => (
        <g key={cy} transform={`translate(0 ${cy})`}>
          <circle cx="-4.5" cy="0" r={3 - i * 0.35} fill="#E5DFC4" />
          <circle cx="4.5" cy="0" r={3 - i * 0.35} fill="#EDE7CC" />
          <circle cx="0" cy="-2.2" r={2.6 - i * 0.3} fill="#F5F0DA" />
          <circle cx="-2.5" cy="1.8" r="1.4" fill="#B59B5E" opacity="0.65" />
          <circle cx="2.5" cy="1.8" r="1.4" fill="#B59B5E" opacity="0.65" />
        </g>
      ))}
    </g>
  );
}

export function ThulasiDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <linearGradient id="thulasiLeafA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#90BC4E" />
          <stop offset="55%" stopColor="#669C3B" />
          <stop offset="100%" stopColor="#3F742F" />
        </linearGradient>
        <linearGradient id="thulasiLeafB" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A6CA5E" />
          <stop offset="60%" stopColor="#75A843" />
          <stop offset="100%" stopColor="#4A8033" />
        </linearGradient>
        <linearGradient id="thulasiLeafSoft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C3D999" />
          <stop offset="100%" stopColor="#8DB467" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ThulasiBranchTopRight({ className = '' }) {
  return (
    <svg
      viewBox="0 0 280 210"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Main curving stem entering from top-right */}
      <path
        d="M285 28 C 235 42, 175 56, 118 82"
        stroke="#5F8736"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M235 44 C 215 74, 200 100, 185 128"
        stroke="#6B943D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Delicate flowering manjari stalk */}
      <ManjariBud x={135} y={76} rotate={-62} scale={1.15} />
      <ManjariBud x={170} y={56} rotate={-52} scale={0.78} />

      {/* Lush green Thulasi leaf cluster */}
      <LeafShape x={238} y={52} rotate={-112} scale={0.95} fill="url(#thulasiLeafA)" />
      <LeafShape x={205} y={66} rotate={-148} scale={0.82} fill="url(#thulasiLeafB)" />
      <LeafShape x={225} y={84} rotate={-168} scale={0.9} fill="url(#thulasiLeafA)" />
      <LeafShape x={182} y={58} rotate={-58} scale={0.72} fill="url(#thulasiLeafB)" />
      <LeafShape x={198} y={92} rotate={-118} scale={0.86} fill="url(#thulasiLeafB)" />
      <LeafShape x={232} y={108} rotate={-196} scale={0.88} fill="url(#thulasiLeafA)" />
      <LeafShape x={256} y={78} rotate={-142} scale={0.98} fill="url(#thulasiLeafB)" />
      <LeafShape x={252} y={118} rotate={-182} scale={0.76} fill="url(#thulasiLeafA)" />
    </svg>
  );
}

export function ThulasiSprigCorner({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 150"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Stem */}
      <path
        d="M84 128 C 78 96, 66 68, 52 44"
        stroke="#5E8735"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M78 106 C 102 92, 120 82, 138 72"
        stroke="#6B943D"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      {/* Blossom stalk */}
      <ManjariBud x={58} y={62} rotate={-36} scale={0.86} />
      <ManjariBud x={84} y={66} rotate={18} scale={0.62} />

      {/* Leaves radiating organically */}
      <LeafShape x={74} y={96} rotate={-62} scale={0.78} fill="url(#thulasiLeafB)" />
      <LeafShape x={84} y={104} rotate={-105} scale={0.84} fill="url(#thulasiLeafA)" />
      <LeafShape x={94} y={98} rotate={52} scale={0.8} fill="url(#thulasiLeafA)" />
      <LeafShape x={96} y={112} rotate={106} scale={0.76} fill="url(#thulasiLeafB)" />
      <LeafShape x={112} y={90} rotate={132} scale={0.72} fill="url(#thulasiLeafA)" />
      <LeafShape x={72} y={80} rotate={-28} scale={0.66} fill="url(#thulasiLeafB)" />
      <LeafShape x={102} y={82} rotate={24} scale={0.62} fill="url(#thulasiLeafB)" />
    </svg>
  );
}

export function ThulasiSilhouette({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 180"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <LeafShape x={95} y={120} rotate={-32} scale={1.15} fill="url(#thulasiLeafSoft)" opacity={0.42} />
      <LeafShape x={112} y={132} rotate={26} scale={1.05} fill="url(#thulasiLeafSoft)" opacity={0.35} />
      <LeafShape x={82} y={138} rotate={-78} scale={0.92} fill="url(#thulasiLeafSoft)" opacity={0.3} />
      <LeafShape x={135} y={118} rotate={70} scale={0.85} fill="url(#thulasiLeafSoft)" opacity={0.28} />
    </svg>
  );
}

