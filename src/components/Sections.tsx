import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { navigation, type SectionId } from '../data/navigation'
import { assetPath, personalDetails, profile, socials } from '../data/profile'
import { services } from '../data/skills'
import { technologies } from '../data/technology'
import { Wordmark } from './Navigation'
import '../sections.css'

export function Section({ id, children, className }: { id: SectionId; children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()

  return (
    <section className={['section', className].filter(Boolean).join(' ')} id={id} tabIndex={-1} aria-labelledby={id + '-title'}>
      <motion.div
        initial={reduce ? false : { opacity: 0.75, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </section>
  )
}

export function SectionHeading({ id, label, title, description }: { id: SectionId; label: string; title: string; description?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow section-kicker">{label}</p>
      <h2 id={id + '-title'}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

export function Services() {
  return (
    <Section id="services">
      <div className="service-layout">
        <SectionHeading id="services" label="Services" title="What I do" />
        <div className="service-grid">
          {services.map(({ title, description, icon: Icon }) => (
            <article key={title} className="service-card">
              <span className="feature-icon"><Icon size={21} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function About() {
  return (
    <Section id="about">
      <div className="about-layout">
        <div>
          <SectionHeading id="about" label="About me" title={profile.aboutHeading} />
          <p className="about-copy">{profile.about}</p>
        </div>
        <dl className="about-details">
          {personalDetails.map(({ label, value, icon: Icon }) => (
            <div className="detail-row" key={label}>
              <dt><Icon size={16} aria-hidden="true" />{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

export function Stack() {
  return (
    <Section id="stack">
      <SectionHeading id="stack" label="Stack" title="Tools I work with" description="Tools used on this site and proposed in the example projects." />
      <ul className="stack-grid">
        {technologies.map(({ name, description, logos }) => (
          <li key={name} className="stack-card">
            <div className={'stack-logo' + (logos.length > 1 ? ' stack-logo-pair' : '')} aria-hidden="true">
              {logos.map((logo) => <img key={logo} src={assetPath(logo)} alt="" width="26" height="26" loading="lazy" />)}
            </div>
            <div><h3>{name}</h3><p>{description}</p></div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-identity">
          <Wordmark />
          <p>Full-stack developer and product designer based in {profile.location}.</p>
        </div>
        <nav aria-label="Footer navigation">
          {navigation.filter(({ id }) => id !== 'explore').map(({ id, label }) => (
            <a key={id} href={'#' + id}>{label}</a>
          ))}
        </nav>
        <div className="footer-socials">
          {socials.filter(({ href }) => href).map(({ label, href, icon: Icon, external }) => (
            <a key={label} aria-label={label} title={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
              <Icon size={17} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <div className="footer-meta">
        <small>© {new Date().getFullYear()} {profile.name}</small>
        <a href="#explore" className="back-top">Back to top</a>
      </div>
    </footer>
  )
}
