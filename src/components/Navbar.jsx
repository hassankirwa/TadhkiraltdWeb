import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react'
import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react'
import Logo from './Logo.jsx'
import useGoTo from '../lib/useGoTo.js'
import { scrollToTop } from '../lib/scroll.js'

const links = [
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'government', label: 'Government' },
  { id: 'process', label: 'How we work' },
  { id: 'team', label: 'Team' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState('dark')
  const goTo = useGoTo()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => { setTheme(document.documentElement.dataset.theme || 'dark') }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('tadhkira-theme', next) } catch { /* ignore */ }
    setTheme(next)
  }

  const go = (id) => { setOpen(false); goTo(id) }

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <header className={`nav ${scrolled || open ? 'nav--scrolled' : ''}`}>
        <div className="container nav__inner">
          <Link to="/" onClick={() => { setOpen(false); scrollToTop() }} aria-label="Tadhkira home">
            <Logo size={24} />
          </Link>
          <nav aria-label="Main">
            <ul className="nav__links">
              {links.map((l) => (
                <li key={l.id}><button className="nav__link" onClick={() => go(l.id)}>{l.label}</button></li>
              ))}
            </ul>
          </nav>
          <div className="nav__actions">
            <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="btn btn--primary btn--sm nav__cta" onClick={() => go('contact')}>
              Book a consultation <ArrowRight size={16} />
            </button>
            <button className="icon-btn nav__burger" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            {links.map((l, i) => (
              <motion.button
                key={l.id}
                className="nav__m"
                onClick={() => go(l.id)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i + 0.05 }}
              >
                {l.label}
              </motion.button>
            ))}
            <button className="btn btn--primary" style={{ marginTop: 24 }} onClick={() => go('contact')}>
              Book a free consultation <ArrowRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
