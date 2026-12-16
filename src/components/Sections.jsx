import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useScroll, useTransform, animate } from 'motion/react'
import { ArrowRight, CodeXml, Database, BrainCircuit, Rocket, Zap } from 'lucide-react'
import Reveal, { SectionHead } from './Reveal.jsx'
import { clients, stats, process, directors, company, strengths, governments } from '../data/site.js'
import useGoTo from '../lib/useGoTo.js'

/* ───────── Stats with count-up ───────── */
function Count({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(to) // real number in the HTML for crawlers; counts up from 0 once on screen
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref} style={{ color: 'inherit' }}>{v}</span>
}

export function Stats() {
  return (
    <section className="section" aria-label="Tadhkira in numbers">
      <div className="container stats">
        {stats.map((s, i) => (
          <Reveal key={s.label} className="stat" delay={i * 0.08}>
            <div className="stat__value"><Count to={s.value} /><span>{s.suffix}</span></div>
            <div className="stat__label">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ───────── Clients marquee ───────── */
export function Clients() {
  const list = [...clients, ...clients]
  return (
    <section className="section" style={{ paddingTop: 40, paddingBottom: 100 }} aria-labelledby="clients-title">
      <div className="container">
        <Reveal style={{ textAlign: 'center', marginBottom: 32 }}>
          <span className="eyebrow" id="clients-title">Trusted by organisations across Africa</span>
        </Reveal>
      </div>
      <div className="marquee">
        <div className="marquee__track">
          {list.map((c, i) => <span key={i} className="marquee__item" aria-hidden={i >= clients.length}>{c}</span>)}
        </div>
      </div>
    </section>
  )
}

/* ───────── Process with drawing line ───────── */
export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])
  return (
    <section id="process" className="section section--alt" aria-labelledby="process-title">
      <div className="container">
        <SectionHead
          eyebrow="How we work"
          title={<span id="process-title">From first call to <span className="accent">launch day.</span></span>}
          text={`Simple, transparent and fast. ${company.responsePromise}`}
        />
        <div className="process" ref={ref}>
          <div className="process__line"><motion.div className="process__fill" style={{ scaleX }} /></div>
          {process.map((s, i) => (
            <Reveal key={s.title} className="step" delay={i * 0.1}>
              <div className="step__num">0{i + 1}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── Directors ───────── */
const initials = (n) => n.split(' ').map((p) => p[0]).join('').slice(0, 2)

export function Directors() {
  return (
    <section id="team" className="section" aria-labelledby="team-title">
      <div className="container">
        <SectionHead
          eyebrow="Leadership"
          title={<span id="team-title">The people <span className="accent">behind Tadhkira.</span></span>}
          text="Talk directly to the people who run the company."
        />
        <div className="team">
          {directors.map((d, i) => (
            <Reveal key={d.name} className="person" delay={i * 0.1}>
              <div className="person__head">
                <div className={`avatar ${d.photo ? 'avatar--photo' : ''}`}>{d.photo ? <img src={d.photo} alt={`${d.name}, ${d.title} of Tadhkira`} loading="lazy" /> : initials(d.name)}</div>
                <div>
                  <h3>{d.name}</h3>
                  <div className="person__title">{d.title.split(' · ')[0]}</div>
                </div>
              </div>
              {d.focus && <ul className="person__focus" aria-label={`${d.name} leads`}>{d.focus.map((f) => <li key={f}>{f}</li>)}</ul>}
              <p>{d.bio}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────── CTA band ───────── */
export function CtaBand() {
  const goTo = useGoTo()
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal className="cta" y={48}>
          <div className="cta__pixels" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.span key={i} animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 3, delay: (i % 7) * 0.4, repeat: Infinity }} />
            ))}
          </div>
          <div style={{ position: 'relative' }}>
            <h2>Ready to build something that lasts?</h2>
            <p>Book a free consultation. {company.responsePromise}</p>
          </div>
          <button className="btn btn--dark" onClick={() => goTo('contact')} style={{ position: 'relative' }}>
            Let’s talk <ArrowRight size={18} />
          </button>
        </Reveal>
      </div>
    </section>
  )
}

/* ───────── Why Tadhkira ───────── */
const strengthIcons = { Code: CodeXml, Database, Brain: BrainCircuit, Rocket, Zap }

export function WhyUs() {
  return (
    <section id="why" className="section section--alt" aria-labelledby="why-title">
      <div className="container">
        <SectionHead
          eyebrow="Why Tadhkira"
          title={<span id="why-title">Why businesses <span className="accent">build with us.</span></span>}
          text="Engineering depth, honest delivery and a habit of solving the real problem, not just the one on the ticket."
        />
        <div className="why">
          {strengths.map((s, i) => {
            const I = strengthIcons[s.icon] || Zap
            return (
              <Reveal key={s.title} className={`why__card ${i < 3 ? 'why__card--third' : 'why__card--half'}`} delay={i * 0.08}>
                <span className="why__icon"><I size={24} strokeWidth={1.8} aria-hidden="true" /></span>
                <span className="why__n">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ───────── Governments ───────── */
export function Governments() {
  return (
    <section id="government" className="section" aria-labelledby="gov-title">
      <div className="gov__dots" aria-hidden="true" />
      <div className="container" style={{ position: 'relative' }}>
        <SectionHead
          eyebrow="Public sector"
          title={<span id="gov-title">Trusted by governments <span className="accent">across Africa.</span></span>}
          text="We have built national tax and revenue systems for governments. These systems collect, reconcile and report a country’s revenue."
        />
        <div className="gov">
          {governments.map((g, i) => (
            <Reveal key={g.code} className="gov__card" delay={i * 0.07}>
              {g.emblem ? <img className="gov__emblem" src={g.emblem} alt={`${g.agency}, ${g.name}`} loading="lazy" /> : <span className="gov__code">{g.code}</span>}
              <div>
                <h3>{g.name}</h3>
                <p className="gov__agency">{g.agency}</p>
                <p className="gov__what">National tax &amp; revenue system</p>
              </div>
              <span className="gov__region">{g.region}</span>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} style={{ marginTop: 36, display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
          <Link to="/products/gov-revenue" className="btn btn--primary">Government revenue systems <ArrowRight size={18} /></Link>
          <span style={{ color: 'var(--muted)', fontSize: 15 }}>Now serving governments and organisations across Africa and the Middle East.</span>
        </Reveal>
      </div>
    </section>
  )
}
