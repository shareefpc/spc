import { useState, type FormEvent } from 'react'
import type { ProjectId } from '../data/projects'

function RelayDemo() {
  const [requests, setRequests] = useState([
    { id: 1, title: 'Review homepage copy', resolved: false },
    { id: 2, title: 'Share final logo files', resolved: true },
  ])
  const [notice, setNotice] = useState('')

  function addRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const title = String(new FormData(form).get('request')).trim()

    if (!title) {
      setNotice('Enter a request title.')
      return
    }

    setRequests((current) => [...current, { id: current.length + 1, title, resolved: false }])
    setNotice(title + ' added.')
    form.reset()
    form.querySelector('input')?.focus()
  }

  return (
    <div className="demo">
      <h3>Try the request queue</h3>
      <p>Add a sample request and mark it resolved.</p>
      <form className="demo-inline" onSubmit={addRequest}>
        <label>Request title<input name="request" required maxLength={120} placeholder="Review landing page" /></label>
        <button className="button button-primary" type="submit">Add request</button>
      </form>
      <ul className="demo-list">
        {requests.map((request) => (
          <li key={request.id}>
            <div><span>{request.title}</span><small>{request.resolved ? 'Resolved' : 'Open'}</small></div>
            <button
              className="button button-secondary"
              type="button"
              aria-label={(request.resolved ? 'Reopen ' : 'Resolve ') + request.title}
              onClick={() => {
                setRequests((current) => current.map((item) => item.id === request.id ? { ...item, resolved: !item.resolved } : item))
                setNotice(request.title + (request.resolved ? ' reopened.' : ' resolved.'))
              }}
            >{request.resolved ? 'Reopen' : 'Resolve'}</button>
          </li>
        ))}
      </ul>
      <p className="form-status" role="status">{notice}</p>
    </div>
  )
}

const availability = {
  Tuesday: ['9:00 AM', '10:30 AM', '2:00 PM'],
  Wednesday: ['11:00 AM', '3:30 PM'],
  Thursday: ['9:30 AM', '1:00 PM', '4:00 PM'],
}

function FormaDemo() {
  const [day, setDay] = useState<keyof typeof availability>('Tuesday')
  const [time, setTime] = useState(availability.Tuesday[0])
  const [step, setStep] = useState<'choose' | 'review' | 'confirmed'>('choose')
  const appointment = day + ' at ' + time

  return (
    <div className="demo">
      <h3>Try the booking flow</h3>
      <p>Choose an appointment from sample availability, then review and confirm it.</p>
      <form onSubmit={(event) => { event.preventDefault(); setStep('review') }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>Day<select value={day} onChange={(event) => {
            const nextDay = event.currentTarget.value as keyof typeof availability
            setDay(nextDay)
            setTime(availability[nextDay][0])
            setStep('choose')
          }}>
            {Object.keys(availability).map((option) => <option key={option}>{option}</option>)}
          </select></label>
          <label>Time<select value={time} onChange={(event) => { setTime(event.currentTarget.value); setStep('choose') }}>
            {availability[day].map((slot) => <option key={slot}>{slot}</option>)}
          </select></label>
        </div>
        <div className="demo-actions">
          <button className="button button-secondary" type="submit">Review booking</button>
          {step === 'review' && <button className="button button-primary" type="button" onClick={() => {
            setStep('confirmed')
            document.getElementById('booking-status')?.focus()
          }}>Confirm sample booking</button>}
        </div>
      </form>
      <p className="form-status" id="booking-status" role="status" tabIndex={-1}>
        {step === 'review' && 'Review your appointment for ' + appointment + '.'}
        {step === 'confirmed' && 'Sample booking confirmed for ' + appointment + '.'}
      </p>
    </div>
  )
}

const channels = ['Direct', 'Search', 'Referral', 'Social']
const visits = { 7: [286, 241, 118, 74], 30: [1215, 1093, 521, 377] }
const formatNumber = new Intl.NumberFormat('en')

function SignalDemo() {
  const [period, setPeriod] = useState<keyof typeof visits>(7)
  const counts = visits[period]
  const maximum = Math.max(...counts)
  const total = counts.reduce((sum, count) => sum + count, 0)

  return (
    <div className="demo">
      <h3>Explore sample traffic</h3>
      <p>Change the reporting period to compare visits by channel using fictional data.</p>
      <label className="report-period">Reporting period<select value={period} onChange={(event) => setPeriod(Number(event.currentTarget.value) as keyof typeof visits)}>
        <option value={7}>Last 7 days</option>
        <option value={30}>Last 30 days</option>
      </select></label>
      <p className="report-total" role="status">{formatNumber.format(total)} visits in the last {period} days</p>
      <ul className="bar-chart">
        {channels.map((channel, index) => (
          <li key={channel}>
            <span>{channel}</span>
            <span className="bar-track" aria-hidden="true"><span style={{ width: 100 * counts[index] / maximum + '%' }} /></span>
            <strong>{formatNumber.format(counts[index])}</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}

const demos = { relay: RelayDemo, forma: FormaDemo, signal: SignalDemo }

export default function ProjectDemo({ id }: { id: ProjectId }) {
  const Demo = demos[id]
  return <Demo />
}
