import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import { Products, Services } from '../components/Products.jsx'
import ErpSpotlight from '../components/ErpSpotlight.jsx'
import { Stats, Clients, Process, Directors, CtaBand, WhyUs, Governments } from '../components/Sections.jsx'
import Faq from '../components/Faq.jsx'
import { homeFaqs } from '../data/faqs.js'
import Contact from '../components/Contact.jsx'
import { scrollToId } from '../lib/scroll.js'

export default function Home() {
  const location = useLocation()

  // Arriving from another page with a section to jump to.
  useEffect(() => {
    const id = location.state?.scrollTo
    if (!id) return
    const t = setTimeout(() => scrollToId(id), 350)
    return () => clearTimeout(t)
  }, [location.key])

  return (
    <main id="main">
      <Hero />
      <Products />
      <Services />
      <WhyUs />
      <Stats />
      <ErpSpotlight />
      <Governments />
      <Process />
      <Directors />
      <Faq title={<>Questions, <span className="accent">answered.</span></>} text="The things people ask us most about Tadhkira, our products and how we work." faqs={homeFaqs} />
      <CtaBand />
      <Contact />
    </main>
  )
}
