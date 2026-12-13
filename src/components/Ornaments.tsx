import { useId, type CSSProperties } from 'react'

export function Divider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold-line sm:w-20" />
      <span className="h-1 w-1 rounded-full bg-gold-line" />
      <span className="h-2 w-2 rotate-45 bg-gold" />
      <span className="h-1 w-1 rounded-full bg-gold-line" />
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold-line sm:w-20" />
    </div>
  )
}

export function SectionHeader({ eyebrow, title, eyebrowFirst = true }: { eyebrow: string; title: string; eyebrowFirst?: boolean }) {
  const eb = <p className="eyebrow">{eyebrow}</p>
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      {eyebrowFirst && eb}
      <h2 className="font-script text-5xl leading-tight text-antique sm:text-6xl">{title}</h2>
      {!eyebrowFirst && eb}
      <Divider className="mt-2" />
    </div>
  )
}

/** Olive-branch & peach-blossom wreath monogram */
export function Wreath({ size = 220, className = '' }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, '')
  const cx = 120
  const cy = 120
  const r = 88
  const leaves: { x: number; y: number; rot: number; dark: boolean; s: number }[] = []
  const addBranch = (from: number, to: number) => {
    const step = from < to ? 8 : -8
    let i = 0
    for (let a = from; step > 0 ? a <= to : a >= to; a += step, i++) {
      const rad = (a * Math.PI) / 180
      const side = i % 2 === 0 ? 1 : -1
      const off = side * 6
      const progress = Math.abs(a - from) / Math.abs(to - from)
      leaves.push({
        x: cx + (r + off) * Math.cos(rad),
        y: cy + (r + off) * Math.sin(rad),
        rot: a + 90 + side * (step > 0 ? 35 : -35),
        dark: i % 3 === 0,
        s: 1 - progress * 0.35,
      })
    }
  }
  addBranch(104, 258)
  addBranch(76, -78)
  const blossoms = [
    { a: 96, s: 1.15 },
    { a: 84, s: 0.8 },
    { a: 205, s: 0.9 },
    { a: 335, s: 0.9 },
    { a: 150, s: 0.6 },
    { a: 30, s: 0.6 },
  ]
  return (
    <svg viewBox="0 0 240 240" width={size} height={size} className={className} role="img" aria-label="A and T monogram, 29th January 2027">
      <defs>
        <linearGradient id={`foil-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B8923A" />
          <stop offset="0.45" stopColor="#D9B865" />
          <stop offset="0.7" stopColor="#A67C2E" />
          <stop offset="1" stopColor="#C89F42" />
        </linearGradient>
        <radialGradient id={`wash-${id}`}>
          <stop offset="0" stopColor="#FBEFE2" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FBEFE2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r="80" fill={`url(#wash-${id})`} />
      <circle cx={cx} cy={cy} r="70" fill="none" stroke="#D8BA73" strokeWidth="0.6" />
      <circle cx={cx} cy={cy} r="74" fill="none" stroke="#D8BA73" strokeWidth="0.8" strokeDasharray="0.5 4" strokeLinecap="round" />
      {/* stems */}
      <path d={arc(cx, cy, r, 104, 258)} fill="none" stroke="#8A9A72" strokeWidth="0.9" opacity="0.7" />
      <path d={arc(cx, cy, r, -78, 76)} fill="none" stroke="#8A9A72" strokeWidth="0.9" opacity="0.7" />
      {leaves.map((l, i) => (
        <ellipse
          key={i}
          cx={l.x}
          cy={l.y}
          rx={9 * l.s}
          ry={3.4 * l.s}
          transform={`rotate(${l.rot} ${l.x} ${l.y})`}
          fill={l.dark ? '#7F9470' : '#A9B994'}
          opacity={l.dark ? 0.75 : 0.65}
        />
      ))}
      {blossoms.map((b, i) => {
        const rad = (b.a * Math.PI) / 180
        const x = cx + r * Math.cos(rad)
        const y = cy + r * Math.sin(rad)
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${b.s})`}>
            {[0, 72, 144, 216, 288].map((p) => (
              <ellipse key={p} cx="0" cy="-5" rx="3.6" ry="5" fill="#F3C4A6" opacity="0.85" transform={`rotate(${p + i * 11})`} />
            ))}
            <circle r="2.2" fill="#D4A04A" />
          </g>
        )
      })}
      <text x={cx} y="124" textAnchor="middle" fontFamily="Great Vibes, cursive" fontSize="44" fill={`url(#foil-${id})`}>
        A &amp; T
      </text>
      <text x={cx} y="150" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="11" fill="#8A6A35" letterSpacing="0.5">
        29th January 2027
      </text>
    </svg>
  )
}

function arc(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)]
  const [x0, y0] = p(a0)
  const [x1, y1] = p(a1)
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0
  return `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}`
}

/** Fine gold botanical sprig used in card corners */
export function CornerSprig({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={`pointer-events-none absolute h-14 w-14 sm:h-16 sm:w-16 ${className}`} aria-hidden="true">
      <g fill="none" stroke="#C9A55A" strokeWidth="0.8" strokeLinecap="round" opacity="0.85">
        <path d="M4 4 C 22 8, 40 20, 58 44" />
        <path d="M4 4 C 8 22, 20 40, 44 58" />
        <path d="M18 9 q 6 -6 12 -2 q -6 5 -12 2 z" fill="#E9D3A0" fillOpacity="0.5" />
        <path d="M32 17 q 7 -4 12 1 q -7 4 -12 -1 z" fill="#E9D3A0" fillOpacity="0.5" />
        <path d="M9 18 q -6 6 -2 12 q 5 -6 2 -12 z" fill="#E9D3A0" fillOpacity="0.5" />
        <path d="M17 32 q -4 7 1 12 q 4 -7 -1 -12 z" fill="#E9D3A0" fillOpacity="0.5" />
      </g>
      <circle cx="4" cy="4" r="2" fill="#B8923A" />
      <circle cx="58" cy="44" r="1.4" fill="#F3C4A6" />
      <circle cx="44" cy="58" r="1.4" fill="#F3C4A6" />
    </svg>
  )
}

export function Corners() {
  return (
    <>
      <CornerSprig className="left-2 top-2" />
      <CornerSprig className="right-2 top-2 -scale-x-100" />
      <CornerSprig className="bottom-2 left-2 -scale-y-100" />
      <CornerSprig className="bottom-2 right-2 -scale-100" />
    </>
  )
}

export function Sparkle({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 20 20" className={className} style={style} aria-hidden="true">
      <path d="M10 0 C10.8 6.5 13.5 9.2 20 10 C13.5 10.8 10.8 13.5 10 20 C9.2 13.5 6.5 10.8 0 10 C6.5 9.2 9.2 6.5 10 0 Z" fill="currentColor" />
    </svg>
  )
}

/* ---------- Minimal gold line icons ---------- */
type IconProps = { className?: string }
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

export const PinIcon = ({ className = 'h-5 w-5' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
    <path d="M12 21s-6.5-6.1-6.5-11.2A6.5 6.5 0 0 1 12 3.3a6.5 6.5 0 0 1 6.5 6.5C18.5 14.9 12 21 12 21z" />
    <circle cx="12" cy="9.8" r="2.4" />
  </svg>
)
export const PlaneIcon = ({ className = 'h-5 w-5' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
    <path d="M10.5 13.5 3 11l1.2-1.2 8 .8 4.6-4.6c.9-.9 2.3-1 2.9-.4.6.6.5 2-.4 2.9l-4.6 4.6.8 8L14.3 22l-2.5-7.5" />
    <path d="m6 17-2 1 1 1 1-2" />
  </svg>
)
export const TrainIcon = ({ className = 'h-5 w-5' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
    <rect x="5.5" y="3" width="13" height="14" rx="3" />
    <path d="M5.5 10.5h13M9 3.5v7M15 3.5v7" />
    <circle cx="9" cy="14" r="0.8" fill="currentColor" />
    <circle cx="15" cy="14" r="0.8" fill="currentColor" />
    <path d="m8 17-2.5 4M16 17l2.5 4M7 19.5h10" />
  </svg>
)
export const ClocheIcon = ({ className = 'h-10 w-10' }: IconProps) => (
  <svg viewBox="0 0 48 48" className={className} {...base} strokeWidth={1} aria-hidden="true">
    <path d="M6 34h36" />
    <path d="M9 34a15 15 0 0 1 30 0" />
    <path d="M22 17.2a2 2 0 1 1 4 0" />
    <path d="M15 27a10 10 0 0 1 6-6" opacity="0.6" />
    <path d="M4 38h40" opacity="0.5" />
  </svg>
)
export const PlateIcon = ({ className = 'h-10 w-10' }: IconProps) => (
  <svg viewBox="0 0 48 48" className={className} {...base} strokeWidth={1} aria-hidden="true">
    <circle cx="24" cy="24" r="11" />
    <circle cx="24" cy="24" r="7.5" opacity="0.6" />
    <path d="M7 10v8a2.5 2.5 0 0 0 5 0v-8M9.5 10v28" />
    <path d="M40 38V10c-2.8 1.5-4 5-4 9v6h4" />
  </svg>
)
export const SealIcon = ({ className = 'h-4 w-4' }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
    <rect x="5" y="10.5" width="14" height="10" rx="2" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    <path d="M12 14.2c-.9-1-2.4-.3-2.2.9.2 1 2.2 2.3 2.2 2.3s2-1.3 2.2-2.3c.2-1.2-1.3-1.9-2.2-.9z" fill="currentColor" stroke="none" />
  </svg>
)
