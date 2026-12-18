import { Corners, Monogram, SealIcon } from './Ornaments'

export type CoverState = 'closed' | 'opening' | 'open'

export default function Envelope({ state, onOpen }: { state: CoverState; onOpen: () => void }) {
  const opening = state === 'opening'
  return (
    <div
      className={`fixed inset-0 z-[60] overflow-y-auto bg-ivory transition-opacity duration-[900ms] ease-out ${
        opening ? 'pointer-events-none opacity-0 delay-[1500ms]' : 'opacity-100'
      }`}
      style={{ backgroundImage: 'radial-gradient(ellipse at top, #FFFFFF 0%, var(--color-ivory) 45%, var(--color-champagne) 100%)' }}
    >
      <div className="flex min-h-full flex-col items-center justify-center px-5 py-10">
        <div className={`mb-8 text-center transition-all duration-700 ${opening ? '-translate-y-4 opacity-0' : ''}`}>
          <p className="eyebrow">Wedding Invitation</p>
          <h1 className="my-2 font-names text-[min(11vw,3.75rem)] leading-tight whitespace-nowrap text-rosewood">Amit &amp; Taniya</h1>
          <p className="eyebrow !text-[0.6rem] opacity-80">With the blessings of our families</p>
        </div>

        {/* Envelope */}
        <div className="w-full max-w-[380px] [perspective:1400px]">
          <div
            role="button"
            tabIndex={0}
            aria-label="Open the wedding card"
            onClick={() => state === 'closed' && onOpen()}
            onKeyDown={(e) => {
              if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ') && state === 'closed') {
                e.preventDefault()
                onOpen()
              }
            }}
            className={`frame relative cursor-pointer bg-[#FFFDF8] transition-all duration-[1100ms] ease-[cubic-bezier(.22,.61,.36,1)] ${
              opening ? 'translate-y-[-12px] scale-[1.04] delay-[700ms]' : 'hover:-translate-y-1'
            }`}
          >
            <Corners />
            {/* Flap */}
            <div
              className="absolute inset-x-0 top-0 z-10 h-[104px] origin-top transition-transform duration-[1000ms] ease-[cubic-bezier(.45,.05,.3,1)] [transform-style:preserve-3d]"
              style={{ transform: opening ? 'rotateX(180deg)' : 'rotateX(0deg)' }}
            >
              <div
                className="absolute inset-0 [backface-visibility:hidden]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background: 'linear-gradient(170deg, #F6E7C1 0%, #E9D29A 55%, #D9BB75 100%)',
                }}
              />
              {/* fine gold edge on the flap */}
              <svg className="absolute inset-0 h-full w-full [backface-visibility:hidden]" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <polyline points="0,0 50,100 100,0" fill="none" stroke="#B8923A" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
                <polyline points="4,0 50,92 96,0" fill="none" stroke="#FFF6DD" strokeWidth="0.6" vectorEffect="non-scaling-stroke" opacity="0.8" />
              </svg>
              <div
                className="absolute inset-0 [backface-visibility:hidden]"
                style={{
                  transform: 'rotateX(180deg)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background: 'linear-gradient(180deg, #FFFBF0, #F3E6C6)',
                }}
              />
              {/* Wax seal at the tip */}
              <div
                className={`absolute left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-ivory shadow-[0_4px_10px_-3px_rgba(110,80,20,0.6),inset_0_1px_0_rgba(255,248,225,0.8)] ring-1 ring-[#B8923A]/60 transition-opacity duration-300 [backface-visibility:hidden] ${
                  opening ? 'opacity-0' : ''
                }`}
                style={{ bottom: -20 }}
              >
                <Monogram size={34} decorative />
              </div>
            </div>

            <div className="relative flex flex-col items-center px-8 pt-[124px] pb-9 text-center">
              <Monogram size={208} />
              <h2 className="mt-2 font-names text-[min(8vw,2.6rem)] leading-tight whitespace-nowrap text-rosewood">Amit &amp; Taniya</h2>
              <p className="mt-2 font-serif text-lg text-espresso italic">Wedding Invitation</p>
              <p className="eyebrow mt-3 !text-[0.58rem]">With the blessings of our families</p>
              <div className="my-4 flex items-center gap-3" aria-hidden="true">
                <span className="h-px w-10 bg-gold-line" />
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                <span className="h-px w-10 bg-gold-line" />
              </div>
              <p className="font-label text-sm tracking-[0.16em] text-espresso">28 – 29 January 2027</p>
              <p className="mt-3 max-w-[16rem] font-serif text-base leading-snug text-espresso/80 italic">
                Two hearts, two families, one beautiful journey of forever.
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  if (state === 'closed') onOpen()
                }}
                className="btn-gold mt-7 h-12 min-w-[200px] px-8"
              >
                {opening ? 'Opening…' : 'Open the Card'}
              </button>
              <p className="mt-3 font-label text-[0.56rem] tracking-[0.3em] text-antique/80 uppercase" style={{ animation: 'float-soft 3s ease-in-out infinite' }}>
                Tap to open
              </p>
            </div>
          </div>
        </div>

        <p className={`mt-8 flex items-center gap-2 font-serif text-sm text-espresso/70 italic transition-opacity duration-500 ${opening ? 'opacity-0' : ''}`}>
          <SealIcon className="h-4 w-4 text-gold" />
          Sealed with love, by the Santhalia Family
        </p>
      </div>
    </div>
  )
}
