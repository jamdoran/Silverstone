import { useState } from 'react'
import Icon from './Icon.jsx'
import { contact, categories } from '../data/content.js'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', company: '', interest: '', message: '' })

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // No backend yet — compose a pre-filled email so the enquiry still reaches the team.
    const subject = encodeURIComponent(`Website enquiry — ${form.interest || 'General'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nInterest: ${form.interest}\n\n${form.message}`,
    )
    window.location.href = `${contact.emailHref}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="container contact">
        <div className="contact__info" data-reveal>
          <span className="eyebrow eyebrow--muted">Get in touch</span>
          <h2 className="section__title" id="contact-heading">Let&rsquo;s set up your photographic counter</h2>
          <p className="section__intro">
            Tell us about your business and what you need. We&rsquo;ll recommend the right printers, kiosks
            and media — and look after installation and support.
          </p>

          <ul className="contact__details">
            <li>
              <span className="contact__detail-icon">
                <Icon name="phone" size={20} />
              </span>
              <div>
                <span className="contact__detail-label">Phone</span>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </div>
            </li>
            <li>
              <span className="contact__detail-icon">
                <Icon name="mail" size={20} />
              </span>
              <div>
                <span className="contact__detail-label">Email</span>
                <a href={contact.emailHref}>{contact.email}</a>
              </div>
            </li>
            <li>
              <span className="contact__detail-icon">
                <Icon name="pin" size={20} />
              </span>
              <div>
                <span className="contact__detail-label">Address</span>
                <a href={contact.address.mapsHref} target="_blank" rel="noreferrer">
                  {contact.address.lines.join(', ')}
                </a>
              </div>
            </li>
            <li>
              <span className="contact__detail-icon">
                <Icon name="clock" size={20} />
              </span>
              <div>
                <span className="contact__detail-label">Helpdesk hours</span>
                <span>{contact.hours}</span>
              </div>
            </li>
          </ul>
        </div>

        <div className="contact__form-wrap" data-reveal>
          {sent ? (
            <div className="contact__success" role="status">
              <span className="contact__success-icon">
                <Icon name="check" size={30} />
              </span>
              <h3>Thanks — your email is ready to send.</h3>
              <p>
                We&rsquo;ve opened your email app with the details filled in. Prefer to call? Reach us on{' '}
                <a href={contact.phoneHref}>{contact.phone}</a>.
              </p>
              <button className="btn btn--ghost btn--sm" onClick={() => setSent(false)}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" type="text" required value={form.name} onChange={update('name')} placeholder="Your name" />
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@business.ie"
                  />
                </div>
                <div className="field">
                  <label htmlFor="company">Company</label>
                  <input
                    id="company"
                    type="text"
                    value={form.company}
                    onChange={update('company')}
                    placeholder="Business name"
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="interest">I&rsquo;m interested in</label>
                <select id="interest" value={form.interest} onChange={update('interest')}>
                  <option value="">Select a category…</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                  <option value="Support">Support &amp; service</option>
                  <option value="Other">Something else</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows="4"
                  required
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Tell us what you need…"
                />
              </div>
              <button type="submit" className="btn btn--primary btn--lg contact__submit">
                Send enquiry
                <Icon name="arrow" size={18} />
              </button>
              <p className="contact__note">
                This opens your email app with the details ready to send to {contact.email}.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
