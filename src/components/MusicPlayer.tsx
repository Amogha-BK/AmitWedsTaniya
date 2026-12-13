import { useEffect, useRef, useState } from 'react'
import { WeddingMusic } from '../lib/music'

export default function MusicPlayer({ visible }: { visible: boolean }) {
  const engine = useRef<WeddingMusic | null>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => () => engine.current?.pause(), [])

  const toggle = async () => {
    if (!engine.current) engine.current = new WeddingMusic()
    if (playing) {
      engine.current.pause()
      setPlaying(false)
    } else {
      setPlaying(true)
      try {
        await engine.current.play()
      } catch {
        setPlaying(false)
      }
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      className={`btn-gold fixed right-4 bottom-4 z-50 h-12 px-5 !text-[0.62rem] transition-all duration-700 sm:right-6 sm:bottom-6 sm:px-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      {playing ? (
        <>
          <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-[2px] rounded bg-current" style={{ height: '100%', animation: `twinkle 1s ${i * 0.18}s ease-in-out infinite` }} />
            ))}
          </span>
          <span aria-hidden="true">⏸</span> Pause Music
        </>
      ) : (
        <>
          <span aria-hidden="true">▶</span> Play Wedding Music
        </>
      )}
    </button>
  )
}
