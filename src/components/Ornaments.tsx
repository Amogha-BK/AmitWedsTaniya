import { type CSSProperties } from 'react'
import calligraphicMonogram from '../assets/calligraphic-monogram.webp'
import peacockLotusCrest from '../assets/peacock-lotus-crest.webp'
import weddingMonogram from '../assets/wedding-monogram.webp'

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

export function SectionHeader({ eyebrow, title, eyebrowFirst = true }: { eyebrow?: string; title: string; eyebrowFirst?: boolean }) {
  const eb = eyebrow && <p className="eyebrow">{eyebrow}</p>
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      {eyebrowFirst && eb}
      <h2 className="font-script text-5xl leading-tight text-antique sm:text-6xl">{title}</h2>
      {!eyebrowFirst && eb}
      <Divider className="mt-2" />
    </div>
  )
}

const monogramStyles = {
  oval: 'rounded-[50%] border-double border-[3px] border-gold-line bg-ivory text-antique',
  arch: 'rounded-t-full rounded-b-sm border border-gold-line bg-[#f0e4cb] text-[#554424]',
  seal: 'rounded-full border-[5px] border-double border-[#c7a66a] bg-[#592e3b] text-[#f4dba8]',
}

const monogramImages = {
  peacock: peacockLotusCrest,
  calligraphy: calligraphicMonogram,
  crest: weddingMonogram,
}

export function Monogram({
  size = 200,
  variant = 'peacock',
  decorative = false,
}: {
  size?: number
  variant?: keyof typeof monogramImages | keyof typeof monogramStyles
  decorative?: boolean
}) {
  if (variant === 'peacock' || variant === 'calligraphy' || variant === 'crest') {
    return (
      <img
        src={monogramImages[variant]}
        alt={decorative ? '' : 'Amit and Taniya’s wedding monogram'}
        width={size}
        height={size}
        className="shrink-0 select-none object-contain"
        draggable={false}
      />
    )
  }

  return (
    <div className="grid shrink-0 place-items-center" style={{ width: size, height: size, fontSize: size / 4 }}>
      <div
        role="img"
        aria-label="Amit and Taniya monogram"
        className={`relative flex h-[90%] w-[88%] select-none flex-col items-center justify-center gap-[0.15em] ${monogramStyles[variant]}`}
      >
        <Sparkle className="h-[0.24em] w-[0.24em] opacity-75" />
        <span aria-hidden="true" className="flex items-baseline gap-[0.06em] font-serif leading-none">
          A<span className="text-[0.4em] italic">&amp;</span>T
        </span>
        <span aria-hidden="true" className="h-px w-[1em] bg-current opacity-45" />
      </div>
    </div>
  )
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
