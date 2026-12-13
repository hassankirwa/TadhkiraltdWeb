// App icons for Tadhkira's own products, drawn in the Tadhkira family style:
// navy tile, off-white primary shape, teal accent.
const NAVY = '#0A1422'
const NAVY2 = '#132A45'
const PAPER = '#F4F6F8'
const TEAL = '#14C9A4'

function Tile({ id, children, size, label }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`tile-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={NAVY2} />
          <stop offset="1" stopColor={NAVY} />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="22" fill={`url(#tile-${id})`} />
      <rect x="0.75" y="0.75" width="98.5" height="98.5" rx="21.5" fill="none" stroke={TEAL} strokeOpacity="0.18" strokeWidth="1.5" />
      {children}
    </svg>
  )
}

// Acadex — an "A" whose apex wears a graduation cap, crossed by a rising swoosh.
export function AcadexMark() {
  return (
    <g>
      <path d="M50 40 L61 40 L80 84 L65 84 Z" fill={TEAL} />
      <path d="M42 40 L58 40 L38 84 L22 84 Z" fill={PAPER} />
      <path d="M17 81 Q45 61 86 59 Q53 65 32 85 Z" fill={TEAL} stroke={NAVY} strokeWidth="3" paintOrder="stroke" strokeLinejoin="round" />
      <path d="M35 30 V38 Q50 44 65 38 V30 L50 36.5 Z" fill="#D5DDE6" />
      <path d="M50 14 L79 25.5 L50 37 L21 25.5 Z" fill={PAPER} />
      <path d="M75.5 27 V37" stroke={TEAL} strokeWidth="2.2" strokeLinecap="round" />
      <rect x="73.3" y="36" width="4.4" height="7" rx="1.1" fill={TEAL} />
    </g>
  )
}

// Amana — trust (amāna): a precious diamond held safely in an open, caring hand.
export function AmanaMark() {
  return (
    <g transform="translate(12 16) scale(.76)">
      <path d="M50 17 L68 36 L50 55 L32 36 Z" fill="none" stroke={PAPER} strokeWidth="6.5" strokeLinejoin="round" />
      <circle cx="50" cy="36" r="5.5" fill={TEAL} />
      <path d="M20 56 Q50 92 80 56" fill="none" stroke={TEAL} strokeWidth="7.5" strokeLinecap="round" />
    </g>
  )
}

// DotGMP — a two-tone capsule (pharma) with a verified check (GMP compliance).
export function DotgmpMark() {
  return (
    <g>
      <g transform="rotate(-45 48 46)">
        <path d="M48 34 H32 a12 12 0 0 0 0 24 H48 Z" fill={PAPER} />
        <path d="M48 34 H64 a12 12 0 0 1 0 24 H48 Z" fill={TEAL} />
        <path d="M48 34 V58" stroke={NAVY} strokeWidth="2.5" />
      </g>
      <circle cx="70" cy="70" r="13" fill={TEAL} stroke={NAVY} strokeWidth="3.5" />
      <path d="M64 70.5 L68.5 75 L76.5 66" fill="none" stroke={NAVY} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

// Custom ERP — the Tadhkira memo-T, since ERP is the house product.
export function ErpMark() {
  return (
    <g transform="translate(18 18) scale(.64)">
      <path d="M18 6 H64 L88 30 V88 a6 6 0 0 1 -6 6 H18 a6 6 0 0 1 -6 -6 V12 a6 6 0 0 1 6 -6 Z" fill={PAPER} />
      <path d="M64 6 V24 a6 6 0 0 0 6 6 H88 Z" fill={TEAL} />
      <path d="M28 42 H72 V54 H56 V82 H44 V54 H28 Z" fill={NAVY} />
    </g>
  )
}

// Amber POS — a payment terminal with a tap-to-pay signal in amber.
export function AmberMark() {
  const AMBER = '#FFB020'
  return (
    <g>
      <rect x="29" y="24" width="38" height="60" rx="8" fill={PAPER} />
      <rect x="34" y="30" width="28" height="18" rx="3" fill={NAVY} />
      <path d="M38 41 H50" stroke={TEAL} strokeWidth="3" strokeLinecap="round" />
      <path d="M38 36 H46" stroke={TEAL} strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.6" />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <rect key={`${r}${c}`} x={36 + c * 9} y={54 + r * 8} width="6" height="5" rx="1.2" fill={r === 2 && c === 2 ? TEAL : NAVY} />
      )))}
      <path d="M72 30 a8 8 0 0 1 0 12" fill="none" stroke={AMBER} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M77 25 a15 15 0 0 1 0 22" fill="none" stroke={AMBER} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  )
}

const marks = { acadex: AcadexMark, amana: AmanaMark, dotgmp: DotgmpMark, erp: ErpMark, 'amber-pos': AmberMark }

export const hasLogo = (slug) => Boolean(marks[slug])

export default function ProductLogo({ slug, size = 56, label }) {
  const M = marks[slug]
  if (!M) return null
  return <Tile id={slug} size={size} label={label}><M /></Tile>
}
