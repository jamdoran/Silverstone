import Icon from './Icon.jsx'
import { company } from '../data/content.js'

const points = [
  'Installation, supply and service from one Irish team',
  'Genuine consumables matched to your hardware',
  'Remote diagnostics to minimise downtime',
  'Trade pricing for pharmacy, retail and events',
]

export default function About() {
  return (
    <section className="section section--alt" id="about" aria-labelledby="about-heading">
      <div className="container about">
        <div className="about__media" data-reveal aria-hidden="true">
          <div className="about__panel">
            <span className="about__swatch about__swatch--c" />
            <span className="about__swatch about__swatch--m" />
            <span className="about__swatch about__swatch--y" />
            <span className="about__swatch about__swatch--k" />
          </div>
          <div className="about__chip about__chip--reg">
            <span>Reg. No.</span>
            <strong>{company.registration}</strong>
          </div>
          <div className="about__chip about__chip--vat">
            <span>VAT No.</span>
            <strong>{company.vat}</strong>
          </div>
        </div>

        <div className="about__content" data-reveal>
          <span className="eyebrow eyebrow--muted">About us</span>
          <h2 className="section__title" id="about-heading">An Irish wholesaler that stays with you</h2>
          <p className="section__intro">
            {company.legalName} is a wholesale company based in Ireland. We install, supply and service a
            range of photo printers, ID stations, photo kiosks, event printers, paper media and other
            accessories for your photographic business.
          </p>
          <ul className="about__list">
            {points.map((p) => (
              <li key={p}>
                <Icon name="check" size={18} />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
