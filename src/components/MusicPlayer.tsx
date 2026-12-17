import type { RefObject } from 'react'

export default function MusicPlayer({
  audioRef,
  playing,
}: {
  audioRef: RefObject<HTMLAudioElement | null>
  playing: boolean
}) {
  const label = playing ? 'Pause Aaj Sajeya' : 'Play Aaj Sajeya'

  return (
    <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 sm:right-6">
      <button
        type="button"
        aria-label={label}
        title={label}
        onClick={() => {
          const audio = audioRef.current
          if (!audio) return
          if (audio.paused) void audio.play().catch(() => {})
          else audio.pause()
        }}
        className="grid size-11 cursor-pointer place-items-center rounded-full border border-gold-line bg-ivory text-antique shadow-md"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M7 5h3v14H7zm7 0h3v14h-3z" /> : <path d="M8 5v14l11-7z" />}
        </svg>
      </button>
    </div>
  )
}
