import Icon from './Icon.jsx'
import { categories } from '../data/content.js'

export default function Categories() {
  return (
    <section className="section" id="products" aria-labelledby="products-heading">
      <div className="container">
        <header className="section__head" data-reveal>
          <span className="eyebrow eyebrow--muted">What we supply</span>
          <h2 className="section__title" id="products-heading">Everything for the photographic counter</h2>
          <p className="section__intro">
            Four core ranges cover the whole workflow — from the printers and kiosks on your shop floor
            to the media, ink and finishing that turn a job into a finished product.
          </p>
        </header>

        <div className="cards">
          {categories.map((cat, i) => (
            <article
              className={`card card--${cat.accent}`}
              key={cat.id}
              data-reveal
              style={{ '--delay': `${i * 80}ms` }}
            >
              <div className="card__top">
                <span className="card__index">0{i + 1}</span>
                <span className="card__glyph" aria-hidden="true" />
              </div>
              <h3 className="card__title">{cat.name}</h3>
              <p className="card__blurb">{cat.blurb}</p>
              <ul className="card__list">
                {cat.items.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={16} />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="card__link">
                Enquire
                <Icon name="arrow" size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
