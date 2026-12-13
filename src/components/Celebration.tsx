import { useEffect, useRef } from 'react'

type Kind = 'foil' | 'petal' | 'star'
type P = {
  kind: Kind
  x: number
  y: number
  vx: number
  vy: number
  rot: number
  vr: number
  size: number
  color: string
  life: number
  max: number
  wobble: number
}

const FOIL = ['#E6C97A', '#C89F42', '#F0D98C', '#B8923A', '#FFF3CF']
const PETAL = ['#F3C4A6', '#F7D6C4', '#EFA986', '#F5B942', '#E98A6B']

/** One-shot gold confetti, flower petals and sparkles bursting from the center. */
export default function Celebration({ active, subtle = false }: { active: boolean; subtle?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!active) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const { width: W, height: H } = canvas.getBoundingClientRect()
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const cx = W / 2
    const cy = H / 2
    const parts: P[] = []
    const spawn = (n: number, spread: number, power: number) => {
      for (let i = 0; i < n; i++) {
        const r = Math.random()
        const kind: Kind = r < 0.5 ? 'foil' : r < 0.82 ? 'petal' : 'star'
        const a = -Math.PI / 2 + (Math.random() - 0.5) * spread
        const s = power * (0.45 + Math.random() * 0.75)
        parts.push({
          kind,
          x: cx + (Math.random() - 0.5) * (subtle ? 120 : 160),
          y: cy + (Math.random() - 0.5) * 40,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.25,
          size: kind === 'star' ? 5 + Math.random() * 6 : kind === 'petal' ? 6 + Math.random() * 5 : 4 + Math.random() * 5,
          color: kind === 'petal' ? PETAL[(Math.random() * PETAL.length) | 0] : FOIL[(Math.random() * FOIL.length) | 0],
          life: 0,
          max: (subtle ? 95 : 150) + Math.random() * (subtle ? 50 : 90),
          wobble: Math.random() * Math.PI * 2,
        })
      }
    }
    let t2 = 0
    if (subtle) {
      spawn(34, Math.PI * 1.2, 8)
    } else {
      spawn(110, Math.PI * 1.5, 13)
      t2 = window.setTimeout(() => spawn(60, Math.PI * 0.9, 11), 260)
    }

    let raf = 0
    const star = (s: number) => {
      ctx.beginPath()
      for (let i = 0; i < 8; i++) {
        const rr = i % 2 ? s * 0.28 : s
        const a = (i * Math.PI) / 4
        ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr)
      }
      ctx.closePath()
      ctx.fill()
    }
    const tick = () => {
      ctx.clearRect(0, 0, W, H)
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]
        p.life++
        p.wobble += 0.08
        const drag = p.kind === 'petal' ? 0.955 : 0.965
        p.vx *= drag
        p.vy = p.vy * drag + (p.kind === 'petal' ? 0.12 : 0.17)
        p.x += p.vx + (p.kind === 'petal' ? Math.sin(p.wobble) * 0.9 : 0)
        p.y += p.vy
        p.rot += p.vr
        const fade = Math.min(1, (p.max - p.life) / 40)
        if (p.life > p.max || p.y > H + 20) {
          parts.splice(i, 1)
          continue
        }
        ctx.save()
        ctx.globalAlpha = Math.max(0, fade)
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        if (p.kind === 'foil') {
          ctx.scale(1, Math.abs(Math.cos(p.wobble)) * 0.9 + 0.1)
          ctx.fillRect(-p.size / 2, -p.size, p.size, p.size * 2)
        } else if (p.kind === 'petal') {
          ctx.beginPath()
          ctx.ellipse(0, 0, p.size * 0.55, p.size, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = 'rgba(255,255,255,0.35)'
          ctx.beginPath()
          ctx.ellipse(-p.size * 0.15, -p.size * 0.2, p.size * 0.15, p.size * 0.5, 0, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.globalAlpha *= 0.6 + 0.4 * Math.abs(Math.sin(p.wobble * 1.5))
          ctx.shadowColor = '#F0D98C'
          ctx.shadowBlur = 8
          star(p.size)
        }
        ctx.restore()
      }
      if (parts.length) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t2)
    }
  }, [active, subtle])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 ${subtle ? 'h-[24rem] w-[min(100vw,640px)]' : 'h-[38rem] w-[min(100vw,1100px)]'}`} />
}
