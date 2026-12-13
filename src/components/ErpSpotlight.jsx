import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Check, ArrowRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { Mark } from './Logo.jsx'
import { products } from '../data/products.js'

const erp = products.find((p) => p.slug === 'erp')
const modules = ['Finance', 'Inventory', 'Sales & CRM', 'HR & Payroll', 'Projects', 'Procurement', 'Reports', 'Integrations']

export default function ErpSpotlight() {
  return (
    <section id="erp" className="section section--alt" aria-labelledby="erp-title">
      <div className="container erp">
        <div>
          <Reveal><span className="eyebrow">Custom ERP · Tadhkira ERP</span></Reveal>
          <Reveal delay={0.08} as="h2" style={{ fontSize: 'clamp(34px, 5vw, 56px)', fontWeight: 700, marginTop: 16 }}>
            <span id="erp-title">Your business, <span className="accent">your system.</span></span>
          </Reveal>
          <Reveal delay={0.16} as="p" style={{ color: 'var(--muted)', fontSize: 19, marginTop: 18 }}>
            Off-the-shelf software makes you change how you work. We do the opposite: we study your processes, then build an ERP that fits them and grows with you.
          </Reveal>
          <ul className="erp__list">
            {erp.features.slice(0, 8).map((f, i) => (
              <Reveal as="li" key={f.title} delay={0.05 * i} y={16}>
                <Check size={18} strokeWidth={2.4} /> <span>{f.title}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.2}>
            <Link to="/products/erp" className="btn btn--primary">Explore Tadhkira ERP <ArrowRight size={18} /></Link>
          </Reveal>
        </div>

        <Reveal y={0} className="orbit" aria-hidden="true">
          <div className="orbit__ring" />
          <div className="orbit__ring orbit__ring--inner" />
          <motion.div className="orbit__spin" animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}>
            {modules.map((m, i) => {
              const a = (i / modules.length) * Math.PI * 2
              const r = i % 2 ? 33 : 45
              return (
                <div key={m} className="orbit__item" style={{ left: `${50 + Math.cos(a) * r}%`, top: `${50 + Math.sin(a) * r}%` }}>
                  <div className="orbit__pin">
                    <motion.span
                      className="orbit__chip"
                      animate={{ rotate: -360 }}
                      transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                    >
                      <i />{m}
                    </motion.span>
                  </div>
                </div>
              )
            })}
          </motion.div>
          <div className="orbit__core"><Mark size={96} /></div>
        </Reveal>
      </div>
    </section>
  )
}
