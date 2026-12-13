import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock, ArrowRight, MessageCircle } from 'lucide-react'
import Reveal, { SectionHead } from './Reveal.jsx'
import { company } from '../data/site.js'
import { products, services } from '../data/products.js'

// No server needed: the form opens the visitor's email app (or WhatsApp)
// with the message filled in. Swap for Formspree/your backend later if you like.
export default function Contact() {
  const location = useLocation()
  const [sent, setSent] = useState(false)
  const preset = location.state?.product || ''

  const build = (form) => {
    const d = Object.fromEntries(new FormData(form))
    return {
      subject: `Consultation request: ${d.service || 'General'}`,
      body: `Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}\nCompany: ${d.company}\nInterested in: ${d.service}\n\n${d.message}`,
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const { subject, body } = build(e.currentTarget)
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const onWhatsApp = (e) => {
    const form = e.currentTarget.form
    if (!form.reportValidity()) return
    const { subject, body } = build(form)
    window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(subject + '\n\n' + body)}`, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <section id="contact" className="section section--alt" aria-labelledby="contact-title">
      <div className="container">
        <SectionHead
          eyebrow="Contact"
          title={<span id="contact-title">Book a <span className="accent">free consultation.</span></span>}
          text="Tell us what you need. We’ll come back with honest advice and a clear next step."
        />
        <div className="contact">
          <Reveal className="contact__info">
            <div className="info-row">
              <span className="info-row__icon"><Phone size={20} /></span>
              <div><small>Call us</small><a href={company.phoneHref}>{company.phone}</a></div>
            </div>
            <div className="info-row">
              <span className="info-row__icon"><MessageCircle size={20} /></span>
              <div><small>WhatsApp</small><a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer">Chat with us</a></div>
            </div>
            <div className="info-row">
              <span className="info-row__icon"><Mail size={20} /></span>
              <div><small>Email</small><a href={`mailto:${company.email}`}>{company.email}</a></div>
            </div>
            {company.offices.map((o) => (
              <div className="info-row" key={o.city}>
                <span className="info-row__icon"><MapPin size={20} /></span>
                <div><small>{o.label} · {o.city}</small><span>{o.address}</span></div>
              </div>
            ))}
            <div className="info-row">
              <span className="info-row__icon"><Clock size={20} /></span>
              <div>
                <small>Hours</small>
                {company.officeHours.map((h) => (
                  <span key={h.city} style={{ display: 'block' }}>
                    {h.city}: {h.hours} <span style={{ color: 'var(--muted)', fontWeight: 500, fontSize: 14 }}>{h.zone}</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="form" onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="f-name">Full name</label>
                <input id="f-name" name="name" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="f-email">Email</label>
                <input id="f-email" name="email" type="email" required autoComplete="email" />
              </div>
              <div className="field">
                <label htmlFor="f-phone">Phone</label>
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder="+254…" />
              </div>
              <div className="field">
                <label htmlFor="f-company">Company</label>
                <input id="f-company" name="company" autoComplete="organization" />
              </div>
              <div className="field field--full">
                <label htmlFor="f-service">What are you interested in?</label>
                <select id="f-service" name="service" defaultValue={preset} key={preset}>
                  <option value="">Not sure yet, advise me</option>
                  <optgroup label="Products">{products.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}</optgroup>
                  <optgroup label="Services">{services.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}</optgroup>
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="f-message">Tell us about your project</label>
                <textarea id="f-message" name="message" required />
              </div>
              <div className="field--full" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button type="submit" className="btn btn--primary">Send request <ArrowRight size={18} /></button>
                <button type="button" className="btn btn--ghost" onClick={onWhatsApp}><MessageCircle size={18} /> Send on WhatsApp</button>
              </div>
              {sent
                ? <p className="form__sent" role="status">Thanks! Your message is ready to send in your email or WhatsApp app.</p>
                : <p className="form__note">{company.responsePromise}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
