import Icon from './Icon.jsx'
import { solutions } from '../data/content.js'

export default function Solutions() {
  return (
    <section className="section section--alt" id="solutions" aria-labelledby="solutions-heading">
      <div className="container">
        <header className="section__head" data-reveal>
          <span className="eyebrow eyebrow--muted">Who we work with</span>
          <h2 className="section__title" id="solutions-heading">Built for pharmacy, retail &amp; events</h2>
          <p className="section__intro">
            We provide a complete photographic solution to pharmacy and retail outlets as well as event
            companies — supplied, installed and serviced by the same team.
          </p>
        </header>

        <div className="solutions">
          {solutions.map((s, i) => (
            <article className="solution" key={s.title} data-reveal style={{ '--delay': `${i * 70}ms` }}>
              <span className="solution__icon">
                <Icon name={s.icon} size={24} />
              </span>
              <h3 className="solution__title">{s.title}</h3>
              <p className="solution__text">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
