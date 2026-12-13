import { FolderOpen } from 'lucide-react'
import { assetPath, profile, socials } from '../data/profile'
import FloatingTools from './FloatingTools'
import '../hero.css'

export default function Hero() {
  return (
    <section id="explore" className="portfolio-hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero-copy">
        <p className="hero-greeting">Hi, I’m {profile.name}</p>
        <p className="hero-role">{profile.eyebrow}</p>
        <h1 id="hero-title">
          {profile.heroHeading.map((line) => <span key={line}>{line}{' '}</span>)}
        </h1>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects"><FolderOpen size={17} aria-hidden="true" />View projects</a>
          <a className="button button-secondary" href="#about">About me</a>
        </div>
        <ul className="hero-socials" aria-label="Social and email links">
          {socials.map(({ label, href, external, icon: Icon }) => (
            <li key={label}>
              <a aria-label={label} title={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                <Icon size={17} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="hero-visual">
        <div className="portrait-dots" aria-hidden="true" />
        <div className="portrait-stage">
          <div className="portrait-light" aria-hidden="true" />
          <img
            className="hero-portrait"
            src={assetPath(profile.portrait.small)}
            srcSet={[
              assetPath(profile.portrait.small) + ' 640w',
              assetPath(profile.portrait.large) + ' 1120w',
            ].join(', ')}
            sizes="(max-width: 730px) min(68vw, 350px), (max-width: 1100px) 32vw, 400px"
            width="640"
            height="800"
            alt={profile.name + ' with his arms crossed'}
            fetchPriority="high"
          />
        </div>
        <FloatingTools />
      </div>
    </section>
  )
}

