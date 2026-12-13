import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import Icon from './Icon.jsx'
import ProductLogo from './ProductLogo.jsx'
import { SectionHead } from './Reveal.jsx'
import { products, services } from '../data/products.js'
import useGoTo from '../lib/useGoTo.js'

// Card spotlight follows the pointer.
const track = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const stagger = {
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: true, margin: '-60px' },
  variants: { show: { transition: { staggerChildren: 0.08 } } },
}

// Big card for Tadhkira's own products.
export function ProductCard({ p }) {
  return (
    <motion.div variants={item} style={{ display: 'flex' }}>
      <Link to={`/products/${p.slug}`} className="p-card p-card--product" onMouseMove={track}>
        <div className="p-card__top">
          <motion.span whileHover={{ rotate: -6, scale: 1.06 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }}>
            <ProductLogo slug={p.slug} size={68} />
          </motion.span>
          <span className="p-card__cat">{p.draft ? 'Details coming soon' : p.category}</span>
        </div>
        <span className="p-card__short">{p.short}</span>
        <h3 className="p-card__name">{p.name}</h3>
        <p className="p-card__text">{p.tagline}</p>
        {!p.draft && (
          <span className="p-card__chips">
            {p.features.slice(0, 5).map((f) => <span key={f.title}>{f.title}</span>)}
          </span>
        )}
        <span className="p-card__more">Explore {p.name} <ArrowUpRight size={18} /></span>
      </Link>
    </motion.div>
  )
}

// Smaller card for services.
export function ServiceCard({ p }) {
  return (
    <motion.div variants={item} style={{ display: 'flex' }}>
      <Link to={`/products/${p.slug}`} className="p-card" onMouseMove={track}>
        <span className="p-card__icon"><Icon name={p.icon} /></span>
        <span className="p-card__short">{p.short}</span>
        <h3 className="p-card__name">{p.name}</h3>
        <p className="p-card__text">{p.tagline}</p>
        <span className="p-card__more">Explore <ArrowUpRight size={18} /></span>
      </Link>
    </motion.div>
  )
}

// Products stack on top of each other as you scroll.
function StackCard({ p, i, total }) {
  return (
    <div className="stack__item" style={{ top: `calc(96px + ${i * 22}px)`, zIndex: i + 1 }}>
      <motion.div
        className="stack__card"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        onMouseMove={track}
      >
        <div className="stack__copy">
          <div className="stack__meta">
            <span className="p-card__short">{p.short}</span>
            <span className="stack__count">{String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
          </div>
          <h3 className="stack__name">{p.name}</h3>
          <p className="stack__tag">{p.tagline}</p>
          {!p.draft && (
            <span className="p-card__chips">
              {p.features.slice(0, 6).map((f) => <span key={f.title}>{f.title}</span>)}
            </span>
          )}
          <div className="stack__ctas">
            <Link to={`/products/${p.slug}`} className="btn btn--primary">Explore {p.name} <ArrowUpRight size={18} /></Link>
            <span className="p-card__cat">{p.category}</span>
          </div>
        </div>
        <div className="stack__art" aria-hidden="true">
          <div className="stack__ring" />
          <div className="stack__ring stack__ring--2" />
          <div className="stack__pixels">
            {Array.from({ length: 9 }).map((_, k) => <span key={k} style={{ animationDelay: `${(k * 0.37) % 2.4}s` }} />)}
          </div>
          <motion.div whileHover={{ rotate: -6, scale: 1.05 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }}>
            <ProductLogo slug={p.slug} size={180} />
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export function Products() {
  return (
    <section id="products" className="section" aria-labelledby="products-title">
      <div className="container">
        <SectionHead
          eyebrow="Our products"
          title={<span id="products-title">Software we built, <span className="accent">ready for you.</span></span>}
          text="Proven systems for businesses, restaurants, schools, non-profits and pharma. We set them up for you, with training and support from our team."
        />
        <div className="stack">
          {products.map((p, i) => <StackCard key={p.slug} p={p} i={i} total={products.length} />)}
        </div>
      </div>
    </section>
  )
}

export function Services() {
  const goTo = useGoTo()
  return (
    <section id="services" className="section" style={{ paddingTop: 0 }} aria-labelledby="services-title">
      <div className="container">
        <SectionHead
          eyebrow="Services"
          title={<span id="services-title">Need something custom? <span className="accent">We build that too.</span></span>}
          text="Design, build, launch and support for any idea, at any size."
        />
        <motion.div className="products-grid products-grid--3" {...stagger}>
          {services.map((p) => <ServiceCard key={p.slug} p={p} />)}
          <motion.div variants={item} style={{ display: 'flex' }}>
            <button type="button" className="p-card p-card--upcoming" onMouseMove={track} onClick={() => goTo('contact')} style={{ textAlign: 'left' }}>
              <span className="p-card__icon"><Icon name="MessagesSquare" /></span>
              <span className="p-card__short">Not listed?</span>
              <h3 className="p-card__name">Tell us your idea</h3>
              <p className="p-card__text">If it runs on software, we can probably build it. Let’s talk it through.</p>
              <span className="p-card__more">Book a call <ArrowUpRight size={18} /></span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Products
