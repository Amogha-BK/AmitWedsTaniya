import { useState } from 'react'

export default function MusicPlayer() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed right-4 bottom-4 z-50 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <section id="wedding-music" aria-label="Wedding music" className="frame w-[360px] max-w-full bg-ivory p-3 shadow-lg">
          <iframe
            title="Aaj Sajeya by Goldie Sohel"
            src="https://www.youtube-nocookie.com/embed/Het4pXDENBI?autoplay=1&playsinline=1"
            className="h-[200px] w-full border-0 bg-black"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
          <a
            href="https://www.youtube.com/watch?v=Het4pXDENBI"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block font-serif text-sm text-antique underline"
          >
            Watch on YouTube
          </a>
        </section>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? 'wedding-music' : undefined}
        onClick={() => setOpen(!open)}
        className="btn-gold h-12 px-5 !text-[0.62rem] sm:px-6"
      >
        {open ? 'Close Music' : 'Play Aaj Sajeya'}
      </button>
    </div>
  )
}
