import { Plus } from 'lucide-react'
import Reveal, { SectionHead } from './Reveal.jsx'

// Visible FAQ. Uses native <details>, so every answer is in the page HTML
// for Google and AI assistants, and it still opens and closes smoothly for visitors.
export default function Faq({ id = 'faq', eyebrow = 'FAQ', title, text, faqs }) {
  if (!faqs?.length) return null
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHead eyebrow={eyebrow} title={<span id={`${id}-title`}>{title}</span>} text={text} />
        <div className="faq">
          {faqs.map((f, i) => (
            <Reveal key={f.q} className="faq__item" delay={Math.min(i, 4) * 0.05}>
              <details>
                <summary>
                  <h3>{f.q}</h3>
                  <span className="faq__icon" aria-hidden="true"><Plus size={20} /></span>
                </summary>
                <p>{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
