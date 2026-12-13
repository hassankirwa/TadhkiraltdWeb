import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'lenis/dist/lenis.css'
import './styles/fonts.css'
import './styles/global.css'
import App from './App.jsx'
import { initSmoothScroll } from './lib/scroll.js'

// Restore the visitor's theme choice (dark by default).
try {
  const saved = localStorage.getItem('tadhkira-theme')
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved
} catch { /* storage unavailable */ }

initSmoothScroll()

// Pre-rendered pages arrive with content already in #root, so React attaches
// to it (hydrates) instead of rebuilding it.
const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
