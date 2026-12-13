import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import useGoTo from '../lib/useGoTo.js'
import { clients, governments } from '../data/site.js'

const words = (s) => s.split(' ')

// One entry in the trusted-by strip: a single-tone logo if there is one, otherwise a clean wordmark.
function TrustItem({ name, sub, logo }) {
  if (logo) return <img className="trust__logo" src={logo} alt={sub ? `${sub}, ${name}` : name} loading="lazy" />
  return (
    <span className="trust__word">
      {sub && <small>{sub}</small>}
      {name}
    </span>
  )
}

export default function Hero() {
  const goTo = useGoTo()
  const line1 = words('Software that runs')
  const line2 = words('nations and businesses.')
  let n = 0
  const Word = ({ w, accent }) => {
    const i = n++
    return (
      <span className="word">
        <motion.span
          className={accent ? 'accent' : undefined}
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
        >
          {w}&nbsp;
        </motion.span>
      </span>
    )
  }

  const trust = [
    ...governments.map((g) => ({ key: g.code, name: g.name, sub: g.agency, logo: g.emblem })),
    ...clients.map((c) => ({ key: c.name, name: c.name, logo: c.logo })),
  ]
  const loop = [...trust, ...trust]

  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__veil" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            Africa &amp; the Middle East · Nairobi &amp; Dubai
          </motion.span>
          <h1 className="hero__title" style={{ marginTop: 22 }}>
            {line1.map((w, i) => <Word key={'a' + i} w={w} />)}
            <br />
            {line2.map((w, i) => <Word key={'b' + i} w={w} accent />)}
          </h1>
          <motion.p className="hero__lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.8 }}>
            National revenue systems for governments. Custom ERP for businesses, Amber for restaurants, Acadex for schools, Amana for non-profits and DotGMP for pharma.
          </motion.p>
          <motion.div className="hero__ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.95 }}>
            <button className="btn btn--primary" onClick={() => goTo('products')}>
              See our products <ArrowRight size={18} />
            </button>
            <button className="btn btn--ghost" onClick={() => goTo('contact')}>
              Book a free consultation
            </button>
          </motion.div>
        </div>
        <motion.div className="hero__legend" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }} aria-hidden="true">
          <span className="hero__beacon" /> Nairobi HQ &amp; Dubai office <span className="hero__legend-sep" /> lines to where we have delivered
        </motion.div>
      </div>

      <motion.div className="trust" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1 }}>
        <p className="trust__title">Trusted by governments and organisations across Africa</p>
        <div className="trust__rail">
          <div className="trust__track">
            {loop.map((t, i) => (
              <div key={t.key + i} className="trust__item" aria-hidden={i >= trust.length}>
                <TrustItem name={t.name} sub={t.sub} logo={t.logo} />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
