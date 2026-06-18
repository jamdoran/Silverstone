import Icon from './Icon.jsx'
import { supportPoints, contact } from '../data/content.js'

const icons = ['headset', 'remote', 'box']

export default function Support() {
  return (
    <section className="section" id="support" aria-labelledby="support-heading">
      <div className="container support">
        <div className="support__intro" data-reveal>
          <span className="eyebrow eyebrow--muted">Support &amp; service</span>
          <h2 className="section__title" id="support-heading">Help when it matters, not days later</h2>
          <p className="section__intro support__lede">
            Technology only pays its way when it keeps running. Our helpdesk and remote support keep your
            kiosks and ID stations producing prints with as little downtime as possible.
          </p>

          <div className="support__hours">
            <span className="support__hours-icon">
              <Icon name="clock" size={22} />
            </span>
            <div>
              <strong>Helpdesk open</strong>
              <span>{contact.hours}</span>
            </div>
            <a href={contact.phoneHref} className="btn btn--primary btn--sm support__call">
              <Icon name="phone" size={16} />
              Call helpdesk
            </a>
          </div>
        </div>

        <ul className="support__list">
          {supportPoints.map((p, i) => (
            <li className="support__item" key={p.title} data-reveal style={{ '--delay': `${i * 80}ms` }}>
              <span className="support__item-icon">
                <Icon name={icons[i]} size={22} />
              </span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
