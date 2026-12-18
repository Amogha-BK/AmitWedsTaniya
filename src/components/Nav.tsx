import { useEffect, useState } from 'react'
import { Monogram } from './Ornaments'

export const NAV_LINKS = [
  { id: 'blessing', label: 'Blessing' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'bride-and-groom', label: 'Groom & Bride' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'celebrations', label: 'Celebrations' },
  { id: 'meals-and-stay', label: 'Meals & Stay' },
  { id: 'venue', label: 'Venue' },
  { id: 'message', label: 'Message' },
  { id: 'rsvp', label: 'RSVP & Wishes' },
]

export default function Nav({ visible }: { visible: boolean }) {
  const [active, setActive] = useState('blessing')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const probe = window.innerHeight * 0.35
      let current = NAV_LINKS[0].id
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= probe) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-700 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-full opacity-0'
      }`}
    >
      <div
        className={`border-b transition-colors duration-500 ${
          scrolled || open ? 'border-gold-line/50 bg-ivory/90 backdrop-blur-md' : 'border-transparent bg-ivory/60 backdrop-blur-sm'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-10" aria-label="Invitation sections">
          <a href="#blessing" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <Monogram size={42} decorative />
            <span className="font-names text-3xl whitespace-nowrap text-rosewood">Amit &amp; Taniya</span>
          </a>
          <ul className="hidden items-center gap-6 xl:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? 'true' : undefined}
                  className={`relative py-2 font-label text-[0.66rem] tracking-[0.18em] uppercase transition-colors duration-300 ${
                    active === l.id ? 'text-antique' : 'text-espresso/60 hover:text-antique'
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 mx-auto h-px bg-gold transition-all duration-500 ${active === l.id ? 'w-full opacity-100' : 'w-0 opacity-0'}`}
                  />
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`h-px w-6 bg-antique transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-6 bg-antique transition-transform duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </nav>
        <div className={`grid transition-[grid-template-rows] duration-500 ease-out xl:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <div className="overflow-hidden">
            <ul className="flex flex-col items-center gap-1 pt-2 pb-6">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-2.5 font-label text-xs tracking-[0.2em] uppercase ${active === l.id ? 'text-antique' : 'text-espresso/65'}`}
                  >
                    {active === l.id && <span className="mr-2 inline-block h-1.5 w-1.5 rotate-45 bg-gold align-middle" />}
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  )
}
