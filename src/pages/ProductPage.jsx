import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import Icon from '../components/Icon.jsx'
import Reveal, { SectionHead } from '../components/Reveal.jsx'
import { ProductCard, ServiceCard } from '../components/Products.jsx'
import ProductLogo, { hasLogo } from '../components/ProductLogo.jsx'
import { products, services, allOfferings } from '../data/products.js'
import { CtaBand } from '../components/Sections.jsx'
import Faq from '../components/Faq.jsx'
import { productFaqs } from '../data/faqs.js'

export default function ProductPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const p = allOfferings.find((x) => x.slug === slug)

  if (!p) {
    return (
      <main id="main" className="pp-hero">
        <div className="container">
          <h1>Product not found</h1>
          <p className="pp-hero__sum">That page doesn’t exist. Have a look at everything we offer instead.</p>
          <Link to="/" state={{ scrollTo: 'products' }} className="btn btn--primary" style={{ marginTop: 32 }}>See all products</Link>
        </div>
      </main>
    )
  }

  const isProduct = products.includes(p)
  const related = (isProduct ? products : services).filter((x) => x.slug !== p.slug && !x.draft).slice(0, isProduct ? 2 : 3)
  const Card = isProduct ? ProductCard : ServiceCard
  const book = () => navigate('/', { state: { scrollTo: 'contact', product: p.name } })

  return (
    <main id="main">
      <section className="pp-hero">
        <div className="hero__grid" />
        <div className="hero__glow" style={{ top: -200, right: -200 }} />
        <div className="container" style={{ position: 'relative' }}>
          <motion.button className="pp-back" onClick={() => navigate('/', { state: { scrollTo: isProduct ? 'products' : 'services' } })} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            <ArrowLeft size={18} /> {isProduct ? 'All products' : 'All services'}
          </motion.button>
          <motion.div
            className={hasLogo(p.slug) ? 'pp-hero__logo' : 'pp-hero__icon'}
            initial={{ scale: 0.6, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 160, damping: 14 }}
          >
            {hasLogo(p.slug) ? <ProductLogo slug={p.slug} size={96} label={`${p.name} logo`} /> : <Icon name={p.icon} size={34} />}
          </motion.div>
          <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>{p.short}</motion.span>
          <motion.h1 style={{ marginTop: 14 }} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>{p.name}</motion.h1>
          <motion.p className="pp-hero__tag" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }}>{p.tagline}</motion.p>
          <motion.p className="pp-hero__sum" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3 }}>{p.summary}</motion.p>
          <motion.div style={{ marginTop: 36, display: 'flex', gap: 14, flexWrap: 'wrap' }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4 }}>
            <button className="btn btn--primary" onClick={book}>{isProduct && !p.draft ? 'Book a demo' : 'Book a free consultation'} <ArrowRight size={18} /></button>
          </motion.div>
          {p.draft && <div className="draft-note">Full details for {p.name} are coming soon. Ask us in the meantime.</div>}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <SectionHead eyebrow="What’s included" title={<>What {p.name} <span className="accent">does for you.</span></>} />
          <div className={`feature-grid ${p.features.length % 4 === 0 ? 'feature-grid--4' : ''}`}>
            {p.features.map((f, i) => (
              <Reveal key={f.title} className="feature" delay={(i % 3) * 0.08}>
                <div className="feature__n">{String(i + 1).padStart(2, '0')}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container pp-split">
          <Reveal className="pp-box">
            <h3>Who it’s for</h3>
            <div className="chips">{p.audience.map((a) => <span key={a} className="chip">{a}</span>)}</div>
            {p.standards && (<>
              <h3 style={{ marginTop: 32 }}>Designed to support</h3>
              <div className="chips">{p.standards.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            </>)}
            <h3 style={{ marginTop: 32 }}>{p.standards ? 'Platform' : 'Built with'}</h3>
            <div className="chips">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          </Reveal>
          <Reveal className="pp-box" delay={0.1}>
            <h3>What you get</h3>
            <ul>{p.deliverables.map((d) => <li key={d}><Check size={18} strokeWidth={2.4} /> {d}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Explore more" title={<>Works well <span className="accent">together.</span></>} />
          <motion.div className={isProduct ? 'products-grid products-grid--main' : 'related'} initial="hidden" whileInView="show" viewport={{ once: true }} variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
            {related.map((r) => <Card key={r.slug} p={r} />)}
          </motion.div>
        </div>
      </section>

      <Faq title={<>{p.name}: <span className="accent">your questions.</span></>} faqs={productFaqs[p.slug]} />

      <CtaBand />
    </main>
  )
}
