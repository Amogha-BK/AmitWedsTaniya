import { useEffect, useRef, useState, type ReactNode } from 'react'
import Envelope, { type CoverState } from './components/Envelope'
import Nav from './components/Nav'
import MusicPlayer from './components/MusicPlayer'
import ScratchCard from './components/ScratchCard'
import Countdown from './components/Countdown'
import Reveal from './components/Reveal'
import Celebration from './components/Celebration'
import WhatsAppRsvp from './components/WhatsAppRsvp'
import {
  ClocheIcon,
  Corners,
  Divider,
  PinIcon,
  PlaneIcon,
  PlateIcon,
  SectionHeader,
  Sparkle,
  TrainIcon,
  Monogram,
} from './components/Ornaments'
import ganesha from './assets/ganesha.webp'
import groom from './assets/groom-storybook.webp'
import bride from './assets/bride-storybook.webp'
import dandiyaPhoto from './assets/gallery-dandiya.webp'
import couplePhoto from './assets/gallery-portrait.webp'
import weddingSong from './assets/aaj-sajeya.mp3'

const MAPS_URL = 'https://www.google.com/maps/dir/?api=1&destination=The%20Citi%20Residenci%20Hotel%2C%20Banskopa'

function Section({ id, tone, compact = false, children }: { id: string; tone: 'ivory' | 'champagne'; compact?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`relative scroll-mt-16 px-5 ${compact ? 'py-10 sm:py-14' : 'py-20 sm:py-28'} ${tone === 'ivory' ? 'bg-ivory' : 'bg-champagne'}`}>
      {children}
    </section>
  )
}

/* ---------------- Blessing ---------------- */
function Blessing() {
  return (
    <Section id="blessing" tone="ivory">
      <div className="mx-auto max-w-xl pt-6">
        <Reveal>
          <p className="eyebrow mb-8 text-center">With the blessings of Lord Ganesha</p>
        </Reveal>
        <Reveal delay={100}>
          <div className="frame relative flex flex-col items-center px-6 pt-10 pb-10 text-center sm:px-12">
            <Corners />
            <div className="flex items-center gap-3 text-gold">
              <Sparkle className="h-2.5 w-2.5" />
              <span className="font-deva text-3xl leading-none text-antique">ॐ</span>
              <Sparkle className="h-2.5 w-2.5" />
            </div>
            <div className="relative mt-6 aspect-square w-full max-w-[300px]">
              <div className="absolute inset-0 rounded-full border border-dotted border-gold-line" />
              <div className="absolute inset-3 rounded-full border border-gold-line/40" />
              <div className="absolute inset-5 overflow-hidden rounded-full bg-[radial-gradient(circle,#FFF8EC_0%,#FFFFFF_75%)]">
                <img
                  src={ganesha}
                  alt="Fine-art watercolor illustration of Lord Ganesha in gold and pastel tones"
                  className="h-full w-full scale-[1.08] object-cover mix-blend-multiply"
                  style={{ maskImage: 'radial-gradient(circle, #000 58%, transparent 71%)', WebkitMaskImage: 'radial-gradient(circle, #000 58%, transparent 71%)' }}
                />
              </div>
            </div>
            <p lang="hi" className="mt-7 font-deva text-xl text-antique sm:text-2xl">श्री गणेशाय नमः</p>
          </div>
        </Reveal>
        <Reveal delay={200}>
          <div className="frame relative mt-6 px-6 py-9 text-center sm:px-10">
            <p className="font-deva text-lg leading-loose text-antique sm:text-xl">
              ॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ॥
              <br />
              निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
            </p>
            <Divider className="my-5" />
            <p className="font-serif text-lg leading-relaxed text-espresso/85 italic sm:text-xl">
              “Vakratunda Mahakaya, Suryakoti Samaprabha,
              <br />
              Nirvighnam Kuru Me Deva, Sarva Karyeshu Sarvada”
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

/* ---------------- Wedding ---------------- */
function Wedding() {
  const [revealed, setRevealed] = useState(false)
  const [touched, setTouched] = useState(false)
  return (
    <Section id="wedding" tone="champagne">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <SectionHeader title="Wedding Invitation" eyebrow="With the blessings of our families" eyebrowFirst={false} />
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-8 font-serif text-lg text-espresso/80 italic sm:text-xl">requests the honour of your presence at the wedding celebration of</p>
          <h3 className="mt-4 font-names text-[min(5.2vw,3.25rem)] leading-tight font-semibold whitespace-nowrap text-rosewood">
            Amit Santhalia &amp; Taniya Agarwalla
          </h3>
          <div className="mt-4 flex justify-center">
            <Monogram size={232} />
          </div>
          <p className="mx-auto mt-2 max-w-sm font-serif text-lg text-espresso/80 italic">Two hearts, two families, one beautiful journey of forever.</p>
        </Reveal>

        <Reveal delay={150} className="mx-auto mt-12 max-w-md">
          <div className="relative">
            {/* Twinkling sparkles framing the card */}
            {[
              'left-[-14px] top-[-14px] h-4 w-4',
              'right-[-10px] top-[-18px] h-3 w-3',
              'right-[-16px] bottom-[18%] h-4 w-4',
              'left-[-18px] bottom-[-10px] h-3 w-3',
              'left-[46%] top-[-22px] h-2.5 w-2.5',
              'left-[30%] bottom-[-20px] h-2.5 w-2.5',
            ].map((pos, i) => (
              <Sparkle
                key={pos}
                className={`absolute z-10 text-gold transition-opacity duration-700 ${pos} ${revealed ? 'opacity-0' : ''}`}
                style={{ animation: `twinkle ${2.2 + (i % 3) * 0.5}s ${i * 0.35}s ease-in-out infinite` }}
              />
            ))}

            {/* Reveal glow burst + ring */}
            {revealed && (
              <>
                <span className="pointer-events-none absolute inset-0 z-0 rounded-sm bg-[radial-gradient(circle,rgba(240,217,140,0.75),transparent_70%)] [animation:glow-burst_1.6s_ease-out_forwards]" />
                <span className="pointer-events-none absolute inset-0 z-0 rounded-sm border border-gold-line [animation:ring-out_1.4s_ease-out_forwards]" />
                <span className="pointer-events-none absolute inset-0 z-0 rounded-sm border border-gold-line [animation:ring-out_1.4s_0.25s_ease-out_forwards] opacity-0" />
              </>
            )}

            <div className={`relative z-[1] rounded-sm ${revealed ? 'shadow-[0_24px_60px_-28px_rgba(184,146,58,0.6)]' : '[animation:card-glow_3.2s_ease-in-out_infinite]'}`}>
              <ScratchCard
                title="✦ SCRATCH TO REVEAL THE DATE ✦"
                onReveal={() => setRevealed(true)}
                onScratchStart={() => setTouched(true)}
                className="rounded-sm"
              >
                <div className="frame flex h-44 flex-col items-center justify-center px-6">
                  <p className={`eyebrow ${revealed ? '[animation:fade-up_0.8s_0.2s_both]' : ''}`}>The Wedding Dates</p>
                  <p
                    className={`text-foil mt-2 font-script text-[2.6rem] leading-tight whitespace-nowrap sm:text-5xl ${
                      revealed ? '[animation:date-in_1.2s_0.35s_cubic-bezier(.22,.61,.36,1)_both]' : ''
                    }`}
                  >
                    28 – 29 January 2027
                  </p>
                  <span className={`mt-3 h-px bg-gold-line ${revealed ? '[animation:line-draw_1s_0.9s_ease-out_both]' : 'w-0'}`} />
                </div>
              </ScratchCard>

              {/* Swipe hint: a glowing fingertip tracing across the foil */}
              {!touched && !revealed && (
                <span className="pointer-events-none absolute inset-0 z-[3] overflow-hidden rounded-sm" aria-hidden="true">
                  <span className="absolute top-[58%] left-0 h-9 w-9 rounded-full bg-[radial-gradient(circle,rgba(255,252,238,0.95)_0%,rgba(255,248,220,0.5)_45%,transparent_70%)] [animation:hint-swipe_3.6s_1.2s_ease-in-out_infinite]" />
                </span>
              )}
            </div>
            <Celebration active={revealed} />
          </div>
          <p
            className={`mt-5 font-label text-[0.6rem] tracking-[0.3em] text-antique uppercase transition-all duration-700 ${
              revealed ? '[animation:fade-up_0.8s_1.1s_both]' : 'opacity-0'
            }`}
          >
            ✦ Save the Date ✦
          </p>
          {revealed && (
            <a
              href={`${import.meta.env.BASE_URL}amit-taniya-wedding.ics`}
              download
              className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full border border-gold-line bg-ivory px-3 font-label text-[0.62rem] text-rosewood"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M7 3v4m10-4v4M3 10h18m-9 3v5m-2.5-2.5h5" />
              </svg>
              Add to calendar
            </a>
          )}
        </Reveal>

        <div
          className={`grid transition-[grid-template-rows] duration-[1100ms] ease-[cubic-bezier(.22,.61,.36,1)] ${revealed ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
          aria-hidden={!revealed}
        >
          <div className="overflow-hidden">
            <div
              className={`mx-auto max-w-xl pt-12 transition-all delay-300 duration-1000 ${revealed ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
            >
              <p className="eyebrow mb-5">Counting down to the celebration</p>
              {revealed && <Countdown />}
              <p className="mt-8 pb-2 font-serif text-lg text-espresso/80 italic">We cannot wait to celebrate with you - please keep these dates free for us.</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ---------------- Bride & Groom ---------------- */
type Line = { label: string; value: string }

function useInView<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

function PersonCard({
  role,
  name,
  img,
  alt,
  lines,
  from,
  delay = 0,
}: {
  role: string
  name: string
  img: string
  alt: string
  lines: Line[]
  from: 'left' | 'right'
  delay?: number
}) {
  const [ref, on] = useInView<HTMLDivElement>()
  const d = delay / 1000
  const step = (t: number, name = 'fade-up', dur = 0.8) =>
    on ? { animation: `${name} ${dur}s ${d + t}s cubic-bezier(.22,.61,.36,1) both` } : { opacity: 0 }

  return (
    <div
      ref={ref}
      className="frame relative flex h-full flex-col items-center px-6 pt-8 pb-10 text-center sm:px-10"
      style={on ? { animation: `card-in-${from} 1.1s ${d}s cubic-bezier(.22,.61,.36,1) both` } : { opacity: 0 }}
    >
      <div className="relative w-full max-w-[260px]">
        {/* Twinkles around the portrait once it is unveiled */}
        {on &&
          ['-left-3 top-6 h-3 w-3', '-right-3 top-[40%] h-3.5 w-3.5', 'left-[20%] -bottom-3 h-2.5 w-2.5'].map((pos, i) => (
            <Sparkle
              key={pos}
              className={`absolute z-10 text-gold ${pos}`}
              style={{ animation: `twinkle 2.6s ${d + 1.4 + i * 0.4}s ease-in-out infinite both` }}
            />
          ))}
        <div className="border border-gold-line p-1.5" style={on ? { animation: `frame-glow 1.6s ${d + 0.5}s ease-out both` } : undefined}>
          <div className="group relative aspect-[4/5] overflow-hidden border border-gold-line/60 bg-ivory">
            <img
              src={img}
              alt={alt}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              loading="lazy"
              style={on ? { animation: `portrait-unveil 1.4s ${d + 0.35}s cubic-bezier(.22,.61,.36,1) both` } : { opacity: 0 }}
            />
            {/* Soft gold light sweep after unveiling */}
            {on && (
              <span
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,transparent_35%,rgba(255,246,214,0.65)_50%,transparent_65%)]"
                style={{ animation: `light-sweep 1.4s ${d + 1.4}s ease-in-out both` }}
              />
            )}
          </div>
        </div>
      </div>
      <p className="eyebrow mt-8" style={step(0.9)}>
        {role}
      </p>
      <h3 className="mt-2 font-names text-[clamp(2.15rem,7vw,3.5rem)] leading-tight text-rosewood" style={step(1.05, 'date-in', 1.1)}>
        {name}
      </h3>
      <div style={step(1.35)}>
        <Divider className="my-5" />
      </div>
      <dl className="flex flex-col gap-5">
        {lines.map((l, i) => (
          <div key={l.label} style={step(1.5 + i * 0.15)}>
            <dt className="font-label text-[0.62rem] tracking-[0.18em] text-antique uppercase">{l.label}</dt>
            <dd className="mt-1.5 font-serif text-lg leading-snug text-espresso">{l.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function BrideGroom() {
  return (
    <Section id="bride-and-groom" tone="ivory">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeader eyebrow="With love and pride" title="Groom & Bride" />
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-10">
          <div className="h-full">
            <PersonCard
              from="left"
              role="The Groom"
              name="Amit Santhalia"
              img={groom}
              alt="Storybook portrait of Amit in a green Nehru waistcoat over an ivory kurta"
              lines={[
                { label: 'Son of', value: 'Shri Nirmal Kumar Santhalia & Smt. Uma Santhalia' },
                { label: 'Paternal Grandparents', value: 'Late Kesho Ram Santhalia & Late Rambheji Santhalia' },
              ]}
            />
          </div>
          <div className="h-full">
            <PersonCard
              from="right"
              delay={200}
              role="The Bride"
              name="Taniya Agarwalla"
              img={bride}
              alt="Storybook portrait of Taniya in a blush and gold lehenga"
              lines={[
                { label: 'Daughter of', value: 'Smt. Anita Agarwalla & Late Sushil Kumar Agarwalla' },
                { label: 'Paternal Grandparents', value: 'Late Basudev Lal Agarwalla & Late Savitri Devi Agarwalla' },
              ]}
            />
          </div>
        </div>
        <Reveal>
          <p className="mt-12 text-center font-serif text-lg text-espresso/80 italic">With all the love and blessings of both families.</p>
        </Reveal>
      </div>
    </Section>
  )
}

function PhotoGallery() {
  return (
    <Section id="gallery" tone="champagne">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeader title="Our Story in Photographs" />
        </Reveal>
        <div className="mx-auto mt-9 grid max-w-sm gap-6 sm:max-w-none sm:grid-cols-[0.85fr_1.15fr] sm:gap-8">
          <Reveal>
            <figure className="frame p-2.5">
              <img
                src={dandiyaPhoto}
                alt="Taniya and Amit standing back to back in their dandiya outfits"
                loading="lazy"
                className="aspect-[3/4] w-full border border-gold-line/60 object-cover object-top"
              />
              <figcaption className="pt-3 pb-2 text-center font-serif text-xl text-rosewood italic">Dandiya night</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={100} className="sm:mt-8">
            <figure className="frame p-2.5">
              <img
                src={couplePhoto}
                alt="Taniya in yellow and Amit in maroon smiling together"
                loading="lazy"
                className="aspect-[4/5] w-full border border-gold-line/60 object-cover object-top"
              />
              <figcaption className="pt-3 pb-2 text-center font-serif text-xl text-rosewood italic">Our little moments</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}

/* ---------------- Celebrations ---------------- */
type EventItem = { time?: string; title: string; theme?: string; desc: string }
const DAYS: { date: string; day: string; events: EventItem[] }[] = [
  {
    date: '28 January 2027',
    day: 'Thursday',
    events: [
      { title: 'Shagun-e-Mayra – Bhaat Function', desc: 'A heartfelt blessing from the maternal side, full of love and tradition.' },
      { time: '6:30 PM', title: 'Shaam-e-shandar – Sangeet', desc: 'Music, dance, laughter and memorable performances by family.' },
    ],
  },
  {
    date: '29 January 2027',
    day: 'Friday',
    events: [
      { time: '10:00 AM', title: 'Range-e-Utsav – Haldi & Poolside Carnival', theme: '(Theme: Lavender)', desc: 'Family and friends gather for Haldi and a poolside carnival.' },
      { time: '5:30 PM', title: 'Korath', desc: 'A cherished ritual in the evening, shared with family and loved ones.' },
      { time: '7:00 PM', title: 'Shagna Di Shaam / Subh Jaimala – Baraat & Jaimala', desc: 'The groom arrives to the sound of dhol before the couple exchange garlands.' },
      { time: '9:00 PM', title: 'Seven Steps to Forever – Wedding Ceremony', desc: 'Amit and Taniya take their vows and walk around the sacred fire.' },
    ],
  },
]

function EventCard({ e }: { e: EventItem }) {
  const [main, sub] = e.title.split(' – ')
  return (
    <div className="flex min-h-[188px] flex-col items-center justify-center border border-gold-line/80 bg-white px-5 py-6 text-center">
      {e.time && (
        <p className="font-label text-[0.66rem] tracking-[0.22em] text-antique">
          {e.time}
        </p>
      )}
      <h4 className="mt-1 font-script text-[2.1rem] leading-tight text-espresso">
        {main}
      </h4>
      {sub && (
        <p className="font-serif text-base tracking-wide text-antique italic">
          {sub}
        </p>
      )}
      {e.theme && (
        <p className="mt-1 font-serif text-base text-lavender italic">
          {e.theme}
        </p>
      )}
      <span className="mt-2.5 h-px w-10 bg-gold-line/80" aria-hidden="true" />
      <p className="mt-2.5 max-w-xs font-serif text-[1.05rem] leading-snug text-espresso/75">
        {e.desc}
      </p>
    </div>
  )
}

function Celebrations() {
  const [all, setAll] = useState(false)
  return (
    <Section id="celebrations" tone="champagne">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeader eyebrow="Mark the calendar" title="The Celebrations" />
          <p className="mt-6 text-center font-serif text-lg text-espresso/80 italic">Every moment is made for joy, family, music and togetherness.</p>
        </Reveal>
        <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
          {DAYS.map((d, di) => (
            <Reveal key={d.date} delay={di * 150}>
              <div className="frame relative px-5 pt-10 pb-6 sm:px-8">
                <Corners />
                <div className="text-center">
                  <p className="eyebrow">Day {di + 1} · {d.day}</p>
                  <h3 className="text-foil mt-1 font-script text-4xl leading-tight sm:text-5xl">{d.date}</h3>
                  <Divider className="mt-3 mb-7" />
                </div>
                <div className="flex flex-col gap-5">
                  {d.events.map((e) => (
                    <EventCard key={e.title} e={e} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ---------------- Meals ---------------- */
function Meals() {
  const meals = [
    { title: 'Lunch', time: '1:00 PM · 28 & 29 January', Icon: PlateIcon },
    { title: 'Dinner', time: '7:30 PM · 28 & 29 January', Icon: ClocheIcon },
  ]
  return (
    <Section id="meals-and-stay" tone="ivory" compact>
      <div className="mx-auto max-w-xl">
        <Reveal>
          <h2 className="text-center font-script text-4xl text-antique">Meals &amp; Stay</h2>
        </Reveal>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5">
          {meals.map(({ title, time, Icon }, i) => (
            <Reveal key={title} delay={i * 120}>
              <div className="frame flex flex-col items-center px-2 py-4 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-line/70 text-gold">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-2 font-script text-3xl text-antique">{title}</h3>
                <p className="mt-1 font-label text-[0.65rem] tracking-wide text-espresso">{time}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ---------------- Venue ---------------- */
function Venue() {
  const rows = [
    { label: 'Location', value: 'Citi Residenci, Banskopa', Icon: PinIcon },
    { label: 'Nearest Airport', value: 'Durgapur', Icon: PlaneIcon },
    { label: 'Nearest Railway Station', value: 'Durgapur', Icon: TrainIcon },
  ]
  return (
    <Section id="venue" tone="champagne">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <SectionHeader eyebrow="Where the celebration awaits" title="Venue & Travel" />
        </Reveal>
        <Reveal delay={100}>
          <div className="frame relative mt-12 px-6 py-6 sm:px-10">
            <ul>
              {rows.map(({ label, value, Icon }, i) => (
                <li key={label} className={`flex items-center gap-5 py-6 ${i ? 'border-t border-gold-line/40' : ''}`}>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-line/70 text-gold">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-label text-[0.62rem] tracking-[0.18em] text-antique uppercase">{label}</p>
                    <p className="mt-1 font-serif text-xl text-espresso sm:text-2xl">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={150} className="mt-10 text-center">
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-gold h-13 px-8 py-4">
            <PinIcon className="h-4 w-4" />
            Get Direction for Venue
          </a>
          <p className="mx-auto mt-10 max-w-lg font-serif text-xl leading-relaxed text-espresso/85 italic">
            “Your presence is the greatest gift we could ask for. We warmly request you to join us and bless{' '}
            <span className="font-names text-[1.25em] text-rosewood not-italic">Amit &amp; Taniya</span> as they begin their beautiful journey together.”
          </p>
        </Reveal>
      </div>
    </Section>
  )
}

/* ---------------- Message ---------------- */
function Message() {
  const hl = 'font-medium text-antique italic'
  const nameStyle = 'font-names text-[1.25em] text-rosewood'
  return (
    <Section id="message" tone="ivory">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <SectionHeader eyebrow="An invitation" title="A Note From Our Family" />
        </Reveal>
        <Reveal delay={100}>
          <div className="frame relative mt-12 px-7 py-14 sm:px-16 sm:py-16">
            <Corners />
            <p className="font-script text-4xl text-antique sm:text-5xl">Dear Loved Ones,</p>
            <p className="mt-6 font-serif text-lg leading-relaxed text-espresso sm:text-xl">
              With the blessings of our elders, we, the <span className={hl}>Santhalia family</span>, joyfully invite you to the wedding of our son{' '}
              <span className={nameStyle}>Amit</span> with <span className={nameStyle}>Taniya</span>. As two families come together and two hearts promise a lifetime of
              companionship, your gracious presence will make these celebrations truly special.
            </p>
            <p className="mt-5 font-serif text-lg leading-relaxed text-espresso sm:text-xl">
              Please join us with your family to shower the bride and groom with your love, blessings and good wishes. We eagerly await your presence — come,
              sit with us, share a meal, dance a little, and hold this happy memory with us.
            </p>
            <div className="mt-10 text-right">
              <p className="font-script text-3xl text-antique sm:text-4xl">With love &amp; gratitude</p>
              <p className="mt-1 font-serif text-lg text-espresso">— The Santhalia Family</p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-gold-line/40 bg-champagne px-5 pt-16 pb-28 text-center">
      <div className="flex justify-center">
        <Monogram size={150} />
      </div>
      <p className="mt-4 font-script text-4xl text-antique">With love, The Santhalia Family</p>
      <p className="mt-3 font-serif text-lg text-espresso/75 italic">We cannot wait to celebrate with you - please keep these dates free for us.</p>
      <Divider className="my-7" />
      <p className="font-names text-[min(9vw,3.75rem)] text-rosewood">#AmitWedsTaniya</p>
    </footer>
  )
}

function Invitation() {
  const [cover, setCover] = useState<CoverState>('closed')
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    document.title = 'Amit & Taniya · Wedding Invitation'
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = cover === 'open' ? '' : 'hidden'
    if (cover === 'open' && window.location.hash === '#rsvp') {
      document.getElementById('rsvp')?.scrollIntoView()
    }
  }, [cover])

  const open = () => {
    void audioRef.current?.play().catch(() => {})
    window.scrollTo(0, 0)
    setCover('opening')
    window.setTimeout(() => setCover('open'), 2400)
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={weddingSong}
        preload="metadata"
        loop
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />
      {cover !== 'open' && <Envelope state={cover} onOpen={open} />}
      <Nav visible={cover === 'open'} />
      <main className="pt-16">
        <Blessing />
        <Wedding />
        <BrideGroom />
        <PhotoGallery />
        <Celebrations />
        <Meals />
        <Venue />
        <Message />
        <Section id="rsvp" tone="champagne">
          <div className="mx-auto max-w-xl">
            <Reveal>
              <SectionHeader title="RSVP & Wishes" />
              <div className="frame relative mt-8 px-6 py-8 sm:px-10">
                <Corners />
                <WhatsAppRsvp functions={DAYS.flatMap(({ events }) => events.map(({ title }) => title.split(' – ')[0]))} />
              </div>
            </Reveal>
          </div>
        </Section>
      </main>
      <Footer />
      {cover === 'open' && <MusicPlayer audioRef={audioRef} playing={playing} />}
    </>
  )
}

export default function App() {
  if (!new URLSearchParams(window.location.search).has('logo-options')) return <Invitation />

  return (
    <main className="min-h-screen bg-ivory px-5 py-14 text-center">
      <h1 className="font-names text-4xl text-rosewood">Amit &amp; Taniya</h1>
      <p className="eyebrow mt-3">Wedding logo options</p>
      <div className="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {([
          ['peacock', 'Peacock & Lotus Crest'],
          ['calligraphy', 'Calligraphic Monogram'],
          ['crest', 'Jasmine & Lotus Crest'],
          ['oval', 'Gold Oval'],
          ['arch', 'Ivory Arch'],
          ['seal', 'Burgundy Seal'],
        ] as const).map(([variant, label]) => (
          <figure key={variant} className="frame flex flex-col items-center gap-5 px-5 py-8">
            <Monogram variant={variant} size={150} />
            <figcaption className="font-serif text-xl text-espresso">{label}</figcaption>
          </figure>
        ))}
      </div>
      <a className="btn-gold mt-8 px-6 py-3" href={window.location.pathname}>Back to invitation</a>
    </main>
  )
}
