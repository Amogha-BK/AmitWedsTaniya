import { useEffect, useState } from 'react'

const TARGET = Date.parse('2027-01-28T00:00:00+05:30')

function diff() {
  const ms = Math.max(0, TARGET - Date.now())
  return {
    Days: Math.floor(ms / 86400000),
    Hours: Math.floor((ms / 3600000) % 24),
    Minutes: Math.floor((ms / 60000) % 60),
    Seconds: Math.floor((ms / 1000) % 60),
  }
}

export default function Countdown() {
  const [t, setT] = useState(diff)
  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="grid grid-cols-4 gap-2.5 sm:gap-4" role="timer" aria-live="off">
      {Object.entries(t).map(([label, value]) => (
        <div
          key={label}
          className="flex flex-col items-center rounded-2xl border border-gold-line/80 bg-white px-1 py-4 shadow-[0_14px_30px_-22px_rgba(120,88,36,0.5)] sm:py-6"
        >
          <span className="font-serif text-3xl font-medium tabular-nums text-espresso sm:text-5xl">
            {String(value).padStart(2, '0')}
          </span>
          <span className="mt-1.5 font-label text-[0.56rem] tracking-[0.18em] text-antique uppercase sm:text-[0.68rem]">{label}</span>
        </div>
      ))}
    </div>
  )
}
