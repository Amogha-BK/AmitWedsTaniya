import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  title?: string
  hint?: string
  forceReveal?: boolean
  onReveal?: () => void
  onScratchStart?: () => void
  className?: string
  threshold?: number
}

const BRUSH = 38

export default function ScratchCard({
  children,
  title = '✦ SCRATCH TO REVEAL ✦',
  hint = 'Rub here with your finger or mouse',
  forceReveal = false,
  onReveal,
  onScratchStart,
  className = '',
  threshold = 0.4,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [revealed, setRevealed] = useState(false)
  const revealedRef = useRef(false)
  const drawing = useRef(false)
  const last = useRef<{ x: number; y: number } | null>(null)
  const travel = useRef(0)
  const moves = useRef(0)
  const sizeRef = useRef({ w: 0, h: 0 })
  const onRevealRef = useRef(onReveal)
  onRevealRef.current = onReveal

  const reveal = useCallback(() => {
    if (revealedRef.current) return
    revealedRef.current = true
    setRevealed(true)
    onRevealRef.current?.()
  }, [])

  useEffect(() => {
    if (forceReveal) reveal()
  }, [forceReveal, reveal])

  // Paint the gold-foil surface (only when the card size actually changes).
  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return

    const paint = (force = false) => {
      if (revealedRef.current) return
      const { width, height } = wrap.getBoundingClientRect()
      if (!width || !height) return
      if (!force && Math.round(width) === sizeRef.current.w && Math.round(height) === sizeRef.current.h) return
      sizeRef.current = { w: Math.round(width), h: Math.round(height) }
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalCompositeOperation = 'source-over'

      const g = ctx.createLinearGradient(0, 0, width, height)
      g.addColorStop(0, '#E6C97A')
      g.addColorStop(0.32, '#C89F42')
      g.addColorStop(0.55, '#F0D98C')
      g.addColorStop(0.78, '#C89F42')
      g.addColorStop(1, '#E6C97A')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, width, height)

      // Fine dotted foil texture
      ctx.fillStyle = 'rgba(255, 249, 228, 0.38)'
      for (let y = 6, row = 0; y < height; y += 9, row++) {
        for (let x = row % 2 ? 5 : 9.5; x < width; x += 9) {
          ctx.beginPath()
          ctx.arc(x, y, 0.75, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.lineWidth = 1
      ctx.strokeStyle = 'rgba(255, 250, 235, 0.75)'
      ctx.strokeRect(8.5, 8.5, width - 17, height - 17)
      ctx.strokeStyle = 'rgba(130, 92, 28, 0.35)'
      ctx.strokeRect(12.5, 12.5, width - 25, height - 25)

      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const lc = ctx as CanvasRenderingContext2D & { letterSpacing?: string }
      if ('letterSpacing' in lc) lc.letterSpacing = width < 300 ? '1.5px' : '2.5px'
      ctx.fillStyle = '#4f3a12'
      ctx.font = `600 ${width < 300 ? 10.5 : 12}px Cinzel, serif`
      ctx.fillText(title, width / 2, height / 2 - 11)
      if ('letterSpacing' in lc) lc.letterSpacing = '0px'
      ctx.fillStyle = 'rgba(74, 58, 40, 0.85)'
      ctx.font = 'italic 500 15px "Cormorant Garamond", serif'
      ctx.fillText(hint, width / 2, height / 2 + 13)
    }

    paint(true)
    document.fonts?.ready.then(() => paint(true))
    const ro = new ResizeObserver(() => paint())
    ro.observe(wrap)
    return () => ro.disconnect()
  }, [title, hint])

  const pos = (e: React.PointerEvent) => {
    const r = canvasRef.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  const scratch = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = BRUSH
    ctx.beginPath()
    ctx.moveTo(from.x, from.y)
    ctx.lineTo(to.x + 0.01, to.y)
    ctx.stroke()
  }

  const checkProgress = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || revealedRef.current) return
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const stride = 4 * 12
    let clear = 0
    let total = 0
    for (let i = 3; i < data.length; i += stride) {
      total++
      if (data[i] < 40) clear++
    }
    if (total && clear / total >= threshold) reveal()
  }

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      <div
        className={`transition-all duration-700 ease-out ${revealed ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-90'}`}
        aria-hidden={!revealed}
      >
        {children}
      </div>
      {!revealed && <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden mix-blend-soft-light"><div className="shimmer-sweep absolute inset-0" /></div>}
      <canvas
        ref={canvasRef}
        role="button"
        tabIndex={revealed ? -1 : 0}
        aria-label={`${title}. Press Enter to reveal.`}
        className={`absolute inset-0 z-[1] h-full w-full cursor-grab touch-none select-none transition-opacity duration-700 ease-out active:cursor-grabbing ${
          revealed ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            reveal()
          }
        }}
        onPointerDown={(e) => {
          if (revealedRef.current) return
          onScratchStart?.()
          e.currentTarget.setPointerCapture(e.pointerId)
          drawing.current = true
          travel.current = 0
          const p = pos(e)
          last.current = p
          scratch(p, p)
        }}
        onPointerMove={(e) => {
          if (!drawing.current || !last.current) return
          const p = pos(e)
          travel.current += Math.hypot(p.x - last.current.x, p.y - last.current.y)
          scratch(last.current, p)
          last.current = p
          if (++moves.current % 10 === 0) checkProgress()
        }}
        onPointerUp={(e) => {
          if (!drawing.current) return
          drawing.current = false
          last.current = null
          // Quick tap fallback on touch devices
          if (e.pointerType !== 'mouse' && travel.current < 6) reveal()
          else checkProgress()
        }}
        onPointerCancel={() => {
          drawing.current = false
          last.current = null
        }}
      />
    </div>
  )
}
