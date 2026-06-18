import Icon from './Icon.jsx'
import { company, stats, contact } from '../data/content.js'

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__glow hero__glow--cyan" />
        <span className="hero__glow hero__glow--pink" />
        <span className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow__dot" />
            Wholesale photographic printers · Ireland
          </span>

          <h1 className="hero__title" id="hero-heading">
            A complete <span className="text-gradient">photographic solution</span> for your business.
          </h1>

          <p className="hero__lede">{company.intro}</p>

          <div className="hero__cta">
            <a href="#products" className="btn btn--primary btn--lg">
              Explore products
              <Icon name="arrow" size={19} />
            </a>
            <a href={contact.phoneHref} className="btn btn--ghost btn--lg">
              <Icon name="phone" size={18} />
              {contact.phone}
            </a>
          </div>

          <dl className="hero__stats">
            {stats.map((s) => (
              <div className="hero__stat" key={s.label}>
                <dt className="hero__stat-value">{s.value}</dt>
                <dd className="hero__stat-label">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__panel" data-reveal>
          <div className="device">
            <div className="device__screen">
              <div className="device__chip">
                <span className="device__dot device__dot--c" />
                <span className="device__dot device__dot--m" />
                <span className="device__dot device__dot--y" />
                <span className="device__dot device__dot--k" />
                Print station online
              </div>
              <div className="device__rows">
                <div className="device__row">
                  <span>Dye-sub printer</span>
                  <span className="pill pill--ok">Ready</span>
                </div>
                <div className="device__row">
                  <span>Media remaining</span>
                  <span className="bar">
                    <span className="bar__fill" style={{ width: '74%' }} />
                  </span>
                </div>
                <div className="device__row">
                  <span>Kiosk queue</span>
                  <span className="pill">3 jobs</span>
                </div>
                <div className="device__row">
                  <span>Remote support</span>
                  <span className="pill pill--ok">Connected</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero__badge">
            <Icon name="headset" size={22} />
            <div>
              <strong>Helpdesk support</strong>
              <span>{contact.hours}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
