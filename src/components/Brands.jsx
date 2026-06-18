import { brands } from '../data/content.js'

export default function Brands() {
  return (
    <section className="brands" aria-label="Brands we supply">
      <div className="container">
        <p className="brands__label" data-reveal>
          Trusted brands we supply &amp; service
        </p>
        <ul className="brands__list" data-reveal>
          {brands.map((b) => (
            <li className="brands__item" key={b.name}>
              <span className="brands__name">{b.name}</span>
              <span className="brands__note">{b.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
