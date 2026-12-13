import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import WorldCanvas from './components/WorldCanvas.jsx'
import Home from './pages/Home.jsx'
import ProductPage from './pages/ProductPage.jsx'
import { scrollToTop } from './lib/scroll.js'
import { applyHead } from './seo/head.js'

function AnimatedRoutes() {
  const location = useLocation()

  useEffect(() => {
    if (!location.state?.scrollTo) scrollToTop()
  }, [location.pathname])

  // Keep title, description, share tags and structured data right for the current page.
  useEffect(() => { applyHead(location.pathname) }, [location.pathname])

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/products/:slug" element={<ProductPage />} />
          <Route path="*" element={<ProductPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

// The router is supplied by the entry file: BrowserRouter in the browser,
// StaticRouter when pages are pre-rendered at build time.
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
      <WorldCanvas />
      <Navbar />
      <AnimatedRoutes />
      <Footer />
    </MotionConfig>
  )
}
