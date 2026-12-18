import { useState, type FormEvent } from 'react'

const WHATSAPP_URL = 'https://wa.me/919832821737'
const fieldStyle = 'mt-2 w-full rounded-sm border border-gold-line bg-white px-3 py-2 text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique disabled:opacity-60'
const choiceStyle = 'flex min-h-10 cursor-pointer items-center gap-3 text-lg [&>input]:size-4 [&>input]:shrink-0 [&>input]:accent-rosewood'

export default function WhatsAppRsvp({ functions }: { functions: string[] }) {
  const [attending, setAttending] = useState(false)
  const [status, setStatus] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const attendance = data.get('attendance')
    const wishes = String(data.get('wishes') ?? '').trim()
    const selectedFunctions = data.getAll('functions')

    if (!name) {
      setStatus('Please enter your name.')
      return
    }
    if (!attendance && !wishes) {
      setStatus('Please select your attendance or write a wish.')
      return
    }
    if (attendance === 'yes' && selectedFunctions.length === 0) {
      setStatus('Please choose at least one function.')
      return
    }

    const lines = ['Amit & Taniya — Wedding RSVP & Wishes', `Guest name: ${name}`]
    if (attendance === 'yes') {
      lines.push('Attendance: Attending', `Number of guests: ${data.get('guests')}`, `Functions attending: ${selectedFunctions.join(', ')}`)
    } else if (attendance === 'no') {
      lines.push('Attendance: Unable to attend', 'Number of guests: 0', 'Functions attending: None')
    }
    if (wishes) lines.push('', 'Wishes:', wishes)

    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer')
    setStatus('Tap Send in WhatsApp to share your message.')
  }

  return (
    <form className="grid gap-5 text-espresso" onSubmit={submit} onChange={() => setStatus('')}>
      <label className="font-semibold">
        Guest name
        <input className={fieldStyle} name="name" autoComplete="name" required />
      </label>
      <fieldset>
        <legend className="font-semibold">Attendance</legend>
        <div className="flex flex-wrap gap-x-6">
          <label className={choiceStyle}>
            <input type="radio" name="attendance" value="yes" onChange={() => setAttending(true)} />
            Attending
          </label>
          <label className={choiceStyle}>
            <input type="radio" name="attendance" value="no" onChange={() => setAttending(false)} />
            Unable to attend
          </label>
        </div>
      </fieldset>
      <label className="font-semibold">
        Number of guests
        <input className={fieldStyle} name="guests" type="number" min={1} max={12} defaultValue={1} inputMode="numeric" required={attending} disabled={!attending} />
      </label>
      {attending && (
        <fieldset>
          <legend className="font-semibold">Functions attending</legend>
          {functions.map((name) => (
            <label key={name} className={choiceStyle}>
              <input type="checkbox" name="functions" value={name} />
              {name}
            </label>
          ))}
        </fieldset>
      )}
      <label className="font-semibold">
        Your wishes
        <textarea className={fieldStyle} name="wishes" rows={4} placeholder="Write a message for Amit and Taniya" />
      </label>
      <button className="btn-gold justify-self-start px-5 py-3" type="submit">Open WhatsApp</button>
      <p className="min-h-6 text-base text-antique" role="status">{status}</p>
    </form>
  )
}
