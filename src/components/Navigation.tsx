import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation, type SectionId } from '../data/navigation'
import { profile } from '../data/profile'

function useActiveSection() {
  const [active, setActive] = useState<SectionId>('explore')

  useEffect(() => {
    let frame = 0
    const header = document.querySelector('.site-header')

    function update() {
      frame = 0
      const threshold = (header?.clientHeight ?? 76) + 40
      let current: SectionId = 'explore'
      let nearestTop = -Infinity

      for (const { id } of navigation) {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top <= threshold && top > nearestTop) {
          current = id
          nearestTop = top
        }
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = 'contact'
      }
      setActive(current)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
    }
  }, [])

  return active
}

export function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a className="wordmark" href="#explore" aria-label={profile.wordmark + ' — home'} onClick={onClick}>
      {profile.wordmark}<span aria-hidden="true">.</span>
    </a>
  )
}

function NavLinks({ active, onChoose }: { active: SectionId; onChoose?: (id: SectionId) => void }) {
  return (
    <>
      {navigation.map(({ id, label }) => (
        <a className="nav-link" key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={() => onChoose?.(id)}>
          {label}
        </a>
      ))}
      <a href="#contact" className="nav-cta" onClick={() => onChoose?.('contact')}>Let’s Talk</a>
    </>
  )
}

export default function Navigation() {
  const active = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const desktop = matchMedia('(min-width: 821px)')
    function syncLayout() {
      if (desktop.matches) menu.current?.close()
    }
    desktop.addEventListener('change', syncLayout)
    return () => desktop.removeEventListener('change', syncLayout)
  }, [])

  function openMenu() {
    menu.current?.showModal()
    setMenuOpen(true)
  }

  function goToSection(id: SectionId) {
    menu.current?.close()
    requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }))
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="content-width navbar">
          <Wordmark />
          <nav className="desktop-nav" aria-label="Main navigation"><NavLinks active={active} /></nav>
          <button className="icon-button menu-trigger" type="button" onClick={openMenu} aria-label="Open navigation" aria-controls="mobile-menu" aria-expanded={menuOpen}>
            <Menu size={21} aria-hidden="true" />
          </button>
        </div>
      </header>
      <dialog className="mobile-menu" id="mobile-menu" ref={menu} aria-label="Portfolio navigation" onClose={() => setMenuOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) menu.current?.close() }}>
        <div className="mobile-menu-inner">
          <div className="mobile-menu-head">
            <Wordmark onClick={() => goToSection('explore')} />
            <button className="icon-button" type="button" autoFocus onClick={() => menu.current?.close()} aria-label="Close navigation"><X size={21} aria-hidden="true" /></button>
          </div>
          <nav className="mobile-nav" aria-label="Mobile navigation"><NavLinks active={active} onChoose={goToSection} /></nav>
        </div>
      </dialog>
    </>
  )
}
