/**
 * A gentle shehnai-inspired loop synthesised with the Web Audio API:
 * a soft tanpura drone (Sa–Pa) plus a reed-like melody in Raag Bhupali.
 */
const SA = 293.66 // D4
const R: Record<string, number> = {
  Dl: 5 / 6,
  Pl: 3 / 4,
  S: 1,
  R: 9 / 8,
  G: 5 / 4,
  P: 3 / 2,
  D: 5 / 3,
  S2: 2,
  R2: 9 / 4,
}

// [note | null (rest), beats]
const PHRASE: [string | null, number][] = [
  ['S', 1], ['R', 0.5], ['G', 1.5], ['P', 1], ['G', 0.5], ['R', 0.5], ['S', 2], [null, 1],
  ['G', 1], ['P', 1], ['D', 1.5], ['S2', 0.5], ['D', 1], ['P', 1], ['G', 2], [null, 1],
  ['P', 0.5], ['D', 0.5], ['S2', 1.5], ['R2', 0.5], ['S2', 1], ['D', 1], ['P', 1], ['G', 1], ['R', 1.5], [null, 0.5],
  ['S', 1], ['Dl', 1], ['S', 0.5], ['R', 0.5], ['G', 1], ['R', 1], ['S', 3], [null, 2],
]

const BEAT = 0.48

export class WeddingMusic {
  private ctx: AudioContext | null = null
  private master!: GainNode
  private bus!: GainNode
  private reedFilter!: BiquadFilterNode
  private reed!: OscillatorNode
  private reed2!: OscillatorNode
  private reedGain!: GainNode
  private timer: number | null = null
  private nextNote = 0
  private nextPluck = 0
  private step = 0
  private pluckStep = 0
  private lastFreq = SA

  private init() {
    const ctx = new AudioContext()
    this.ctx = ctx
    this.master = ctx.createGain()
    this.master.gain.value = 0
    const comp = ctx.createDynamicsCompressor()
    this.master.connect(comp).connect(ctx.destination)

    // Simple generated-impulse reverb
    const len = ctx.sampleRate * 2.8
    const impulse = ctx.createBuffer(2, len, ctx.sampleRate)
    for (let c = 0; c < 2; c++) {
      const d = impulse.getChannelData(c)
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3)
    }
    const verb = ctx.createConvolver()
    verb.buffer = impulse
    const wet = ctx.createGain()
    wet.gain.value = 0.45
    this.bus = ctx.createGain()
    this.bus.connect(this.master)
    this.bus.connect(verb).connect(wet).connect(this.master)

    // Drone: Sa + Pa, softly filtered
    const droneFilter = ctx.createBiquadFilter()
    droneFilter.type = 'lowpass'
    droneFilter.frequency.value = 520
    const droneGain = ctx.createGain()
    droneGain.gain.value = 0.035
    droneFilter.connect(droneGain).connect(this.bus)
    for (const f of [SA / 2, (SA * 3) / 4, SA / 4]) {
      const o = ctx.createOscillator()
      o.type = 'sawtooth'
      o.frequency.value = f
      o.detune.value = Math.random() * 6 - 3
      o.connect(droneFilter)
      o.start()
    }
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.frequency.value = 0.08
    lfoGain.gain.value = 160
    lfo.connect(lfoGain).connect(droneFilter.frequency)
    lfo.start()

    // Reed voice (continuous oscillators, enveloped per note for legato meend)
    this.reedFilter = ctx.createBiquadFilter()
    this.reedFilter.type = 'bandpass'
    this.reedFilter.frequency.value = 1400
    this.reedFilter.Q.value = 0.9
    this.reedGain = ctx.createGain()
    this.reedGain.gain.value = 0
    this.reedFilter.connect(this.reedGain).connect(this.bus)
    this.reed = ctx.createOscillator()
    this.reed.type = 'sawtooth'
    this.reed2 = ctx.createOscillator()
    this.reed2.type = 'triangle'
    this.reed.frequency.value = SA
    this.reed2.frequency.value = SA
    const vib = ctx.createOscillator()
    const vibGain = ctx.createGain()
    vib.frequency.value = 5.2
    vibGain.gain.value = 3.5
    vib.connect(vibGain)
    vibGain.connect(this.reed.frequency)
    vibGain.connect(this.reed2.frequency)
    const r1 = ctx.createGain()
    r1.gain.value = 0.35
    this.reed.connect(r1).connect(this.reedFilter)
    this.reed2.connect(this.reedFilter)
    this.reed.start()
    this.reed2.start()
    vib.start()
  }

  private pluck(freq: number, t: number) {
    const ctx = this.ctx!
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    const f = ctx.createBiquadFilter()
    o.type = 'triangle'
    o.frequency.value = freq
    f.type = 'lowpass'
    f.frequency.setValueAtTime(2400, t)
    f.frequency.exponentialRampToValueAtTime(400, t + 2)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.06, t + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6)
    o.connect(f).connect(g).connect(this.bus)
    o.start(t)
    o.stop(t + 2.7)
  }

  private schedule = () => {
    const ctx = this.ctx!
    const horizon = ctx.currentTime + 0.35
    while (this.nextNote < horizon) {
      const [note, beats] = PHRASE[this.step]
      const t = this.nextNote
      const dur = beats * BEAT
      const g = this.reedGain.gain
      if (note) {
        const freq = SA * R[note]
        for (const osc of [this.reed, this.reed2]) {
          osc.frequency.setValueAtTime(this.lastFreq, t)
          osc.frequency.exponentialRampToValueAtTime(freq, t + Math.min(0.14, dur * 0.3))
        }
        this.lastFreq = freq
        g.cancelScheduledValues(t)
        g.setTargetAtTime(0.11, t, 0.05)
        g.setTargetAtTime(0.085, t + 0.15, 0.2)
        if (dur > 1) g.setTargetAtTime(0.02, t + dur - 0.18, 0.08)
      } else {
        g.cancelScheduledValues(t)
        g.setTargetAtTime(0, t, 0.12)
      }
      this.nextNote += dur
      this.step = (this.step + 1) % PHRASE.length
    }
    while (this.nextPluck < horizon) {
      const pattern = [SA * 0.75, SA, SA, SA / 2]
      this.pluck(pattern[this.pluckStep % 4] / 2, this.nextPluck)
      this.nextPluck += this.pluckStep % 4 === 3 ? BEAT * 3 : BEAT * 1.5
      this.pluckStep++
    }
  }

  async play() {
    if (!this.ctx) this.init()
    const ctx = this.ctx!
    await ctx.resume()
    const now = ctx.currentTime
    this.nextNote = now + 0.4
    this.nextPluck = now + 0.1
    this.step = 0
    this.master.gain.cancelScheduledValues(now)
    this.master.gain.setTargetAtTime(0.7, now, 0.6)
    if (this.timer === null) this.timer = window.setInterval(this.schedule, 100)
    this.schedule()
  }

  pause() {
    if (!this.ctx) return
    const now = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(now)
    this.master.gain.setTargetAtTime(0, now, 0.25)
    if (this.timer !== null) {
      clearInterval(this.timer)
      this.timer = null
    }
    const ctx = this.ctx
    window.setTimeout(() => {
      if (this.timer === null) {
        this.reedGain.gain.cancelScheduledValues(ctx.currentTime)
        this.reedGain.gain.value = 0
        ctx.suspend()
      }
    }, 1200)
  }
}
