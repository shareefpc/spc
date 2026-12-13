import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Check, Clipboard, Mail, MapPin } from 'lucide-react'
import { profile, socials } from '../data/profile'
import { Section, SectionHeading } from './Sections'

export default function Contact() {
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null)
  const [notice, setNotice] = useState('')

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = String(form.get('subject')).trim()
    const body = String(form.get('message')).trim()
    const name = String(form.get('name')).trim()
    const email = String(form.get('email')).trim()

    if (!subject || !body || !name || !email) {
      setDraft(null)
      setNotice('Please complete all four fields.')
      return
    }

    // This site has no form backend. The visitor chooses whether to open or copy their draft.
    setDraft({ subject, body: body + '\n\n' + name + '\n' + email })
    setNotice('Draft ready. Open it in your email app to send it.')
  }

  async function copyDraft() {
    if (!draft) return

    try {
      await navigator.clipboard.writeText('To: ' + profile.email + '\nSubject: ' + draft.subject + '\n\n' + draft.body)
      setNotice('Email draft copied.')
    } catch {
      setNotice('Copy is unavailable here. You can still open the draft in your email app.')
    }
  }

  return (
    <Section id="contact" className="contact-section">
      <div className="contact-layout">
        <div className="contact-copy">
          <SectionHeading id="contact" label="Contact" title={profile.contactHeading} description={profile.contactIntro} />
          <ul className="contact-links">
            {socials.filter(({ href }) => href).map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                  <span className="feature-icon"><Icon size={18} aria-hidden="true" /></span>
                  <span>{label === 'Email' ? profile.email : label}</span>
                </a>
              </li>
            ))}
            <li><span className="feature-icon"><MapPin size={18} aria-hidden="true" /></span><span>{profile.location}</span></li>
          </ul>
        </div>
        <form className="contact-form" onSubmit={prepareDraft} onInput={() => { if (draft || notice) { setDraft(null); setNotice('') } }} aria-describedby="contact-form-note">
          <div className="grid gap-4 sm:grid-cols-2">
            <label>Name<input name="name" autoComplete="name" placeholder="Your name" maxLength={100} required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={180} required /></label>
          </div>
          <label>Subject<input name="subject" placeholder="What are you working on?" maxLength={160} required /></label>
          <label>Message<textarea name="message" rows={5} maxLength={1200} placeholder="A little about your idea…" required /></label>
          <div className="form-footer">
            <motion.button className="button button-primary" type="submit" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}><Mail size={17} aria-hidden="true" /> Prepare email</motion.button>
            <p id="contact-form-note">The form prepares a draft for your email app.</p>
          </div>
          {draft && (
            <div className="draft-actions">
              <a className="button button-secondary" href={'mailto:' + profile.email + '?subject=' + encodeURIComponent(draft.subject) + '&body=' + encodeURIComponent(draft.body)}>
                <Check size={17} aria-hidden="true" /> Open email draft
              </a>
              <button className="button button-secondary" type="button" onClick={copyDraft}><Clipboard size={17} aria-hidden="true" /> Copy draft</button>
            </div>
          )}
          <p className="form-status" role="status">{notice}</p>
        </form>
      </div>
    </Section>
  )
}
