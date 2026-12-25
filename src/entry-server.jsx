import React from 'react'
import { renderToString, renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import ProductLogo from './components/ProductLogo.jsx'
import { Mark } from './components/Logo.jsx'
import { routes, headHtml, headFor } from './seo/head.js'
import { allOfferings, products } from './data/products.js'
import { company, directors, governments } from './data/site.js'
import { homeFaqs, productFaqs } from './data/faqs.js'
import { homeSeo, pageSeo } from './data/seo.js'

// Used by scripts/prerender.mjs at build time. Not shipped to the browser.
export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>,
  )
}

// Small SVGs for the share-image generator (scripts/make-og.mjs).
export const logoSvg = (slug) => renderToStaticMarkup(<ProductLogo slug={slug} size={220} />)
export const markSvg = () => renderToStaticMarkup(<Mark size={96} />)

export { routes, headHtml, headFor, allOfferings, products, company, directors, governments, homeFaqs, productFaqs, homeSeo, pageSeo }
