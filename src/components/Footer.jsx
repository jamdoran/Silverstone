import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { company, contact, nav, categories } from '../data/content.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Logo />
          <p className="footer__tagline">{company.tagline}. A complete photographic solution for pharmacy, retail and event businesses across Ireland.</p>
          <div className="footer__social">
            <a href={contact.social.facebook} aria-label="Facebook" target="_blank" rel="noreferrer">
              <Icon name="facebook" size={20} />
            </a>
            <a href={contact.social.instagram} aria-label="Instagram" target="_blank" rel="noreferrer">
              <Icon name="instagram" size={20} />
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Explore</h4>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Products</h4>
          <ul>
            {categories.map((c) => (
              <li key={c.id}>
                <a href="#products">{c.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col footer__col--contact">
          <h4>Contact</h4>
          <ul>
            <li>
              <a href={contact.phoneHref}>{contact.phone}</a>
            </li>
            <li>
              <a href={contact.emailHref}>{contact.email}</a>
            </li>
            <li className="footer__address">{contact.address.lines.join(', ')}</li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {company.legalName}. All rights reserved.
        </p>
        <p className="footer__legal">
          Incorporated in Ireland · Reg. No. {company.registration} · VAT No. {company.vat}
        </p>
      </div>
    </footer>
  )
}
