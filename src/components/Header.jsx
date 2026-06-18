import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { nav, contact } from '../data/content.js'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#top" className="header__brand" onClick={close} aria-label="Silverstone Media Solutions — home">
          <Logo />
        </a>

        <nav className="header__nav" aria-label="Primary">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="header__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a href={contact.phoneHref} className="header__phone">
            <Icon name="phone" size={17} />
            <span>{contact.phone}</span>
          </a>
          <a href="#contact" className="btn btn--primary btn--sm">
            Get in touch
          </a>
        </div>

        <button
          className={`burger ${open ? 'burger--open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`mobile-menu ${open ? 'mobile-menu--open' : ''}`} onClick={close}>
        <nav className="mobile-menu__nav" aria-label="Mobile" onClick={(e) => e.stopPropagation()}>
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="mobile-menu__link" onClick={close}>
              {item.label}
              <Icon name="arrow" size={18} />
            </a>
          ))}
          <a href={contact.phoneHref} className="btn btn--ghost mobile-menu__cta">
            <Icon name="phone" size={17} />
            {contact.phone}
          </a>
          <a href="#contact" className="btn btn--primary mobile-menu__cta" onClick={close}>
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  )
}
