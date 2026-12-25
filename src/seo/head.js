import { company, directors, analytics } from '../data/site.js'
import { products, services, allOfferings } from '../data/products.js'
import { homeFaqs, productFaqs } from '../data/faqs.js'
import { homeSeo, pageSeo, notFoundSeo } from '../data/seo.js'

// Builds everything that goes in <head> for a path: title, description, share
// image, canonical link and structured data (JSON-LD). Used at build time to
// pre-render every page, and in the browser to keep the head right when
// visitors move between pages.

const SITE = company.url.replace(/\/$/, '')
const abs = (path) => `${SITE}${path}`
const org = { '@type': 'Organization', '@id': `${SITE}/#organization`, name: company.legalName, url: `${SITE}/` }
const area = [{ '@type': 'Continent', name: 'Africa' }, { '@type': 'Place', name: 'Middle East' }]

const faqNode = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
})

const personId = (d) => `${SITE}/#${d.name.toLowerCase().replace(/[^a-z]+/g, '-')}`
const alumni = { 'Issa Ahmed': 'Strathmore University', 'Hassan Kirwa': 'University of Nairobi' }

function organizationGraph() {
  const hours = {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: company.opens,
    closes: company.closes,
  }
  const offices = company.offices.map((o) => ({
    '@type': 'ProfessionalService',
    '@id': `${SITE}/#office-${o.city.toLowerCase()}`,
    name: `${company.legalName}, ${o.city}`,
    description: `${o.label} of ${company.legalName}. Opening hours are local time (${o.timeZone}).`,
    url: `${SITE}/`,
    image: abs(`/og/${homeSeo.image}`),
    telephone: company.phone,
    email: company.email,
    parentOrganization: { '@id': org['@id'] },
    address: { '@type': 'PostalAddress', streetAddress: o.street, addressLocality: o.locality, addressCountry: o.country },
    openingHoursSpecification: hours,
  }))
  const people = directors.map((d) => ({
    '@type': 'Person',
    '@id': personId(d),
    name: d.name,
    jobTitle: d.title.split(' · ')[0],
    description: d.bio,
    worksFor: { '@id': org['@id'] },
    ...(alumni[d.name] ? { alumniOf: { '@type': 'CollegeOrUniversity', name: alumni[d.name] } } : {}),
    ...(typeof d.photo === 'string' ? { image: d.photo.startsWith('http') ? d.photo : abs(d.photo) } : {}),
  }))
  return [
    {
      ...org,
      legalName: company.legalName,
      alternateName: company.name,
      description: homeSeo.description,
      slogan: company.tagline,
      logo: abs('/logo.png'),
      image: abs(`/og/${homeSeo.image}`),
      email: company.email,
      telephone: company.phone,
      ...(company.social?.length ? { sameAs: company.social } : {}),
      areaServed: area,
      founder: people.map((p) => ({ '@id': p['@id'] })),
      employee: people.map((p) => ({ '@id': p['@id'] })),
      location: offices.map((o) => ({ '@id': o['@id'] })),
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', telephone: company.phone, email: company.email, areaServed: ['Africa', 'Middle East'], availableLanguage: ['English'] },
      makesOffer: allOfferings.filter((p) => !p.draft).map((p) => ({ '@type': 'Offer', itemOffered: { '@id': abs(`/products/${p.slug}`) + '#' + (products.includes(p) ? 'software' : 'service') } })),
      knowsAbout: ['ERP software', 'School management software', 'NGO management software', 'Restaurant POS', 'Pharmaceutical GMP software', 'Government tax and revenue systems', 'AI and automation'],
    },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: company.legalName, publisher: { '@id': org['@id'] }, inLanguage: 'en' },
    ...offices,
    ...people,
  ]
}

function offeringNode(p) {
  const isProduct = products.includes(p)
  const seo = pageSeo[p.slug]
  const url = abs(`/products/${p.slug}`)
  if (isProduct) {
    return {
      '@type': 'SoftwareApplication',
      '@id': `${url}#software`,
      name: p.name,
      description: p.summary,
      url,
      image: abs(`/og/${seo.image}`),
      applicationCategory: p.slug === 'acadex' ? 'EducationalApplication' : 'BusinessApplication',
      applicationSubCategory: p.short,
      operatingSystem: 'Web',
      featureList: p.features.map((f) => f.title),
      audience: { '@type': 'Audience', audienceType: p.audience.join(', ') },
      provider: org,
      publisher: org,
    }
  }
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: p.name,
    serviceType: p.short,
    description: p.summary,
    url,
    image: abs(`/og/${seo.image}`),
    provider: org,
    areaServed: area,
    audience: { '@type': 'Audience', audienceType: p.audience.join(', ') },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: `${p.name}: what is included`, itemListElement: p.features.map((f) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: f.title, description: f.text } })) },
  }
}

export const routes = ['/', ...allOfferings.map((p) => `/products/${p.slug}`)]

export function headFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const slug = path.startsWith('/products/') ? path.slice('/products/'.length) : null
  const offering = slug ? allOfferings.find((p) => p.slug === slug) : null

  if (path === '/') {
    return {
      ...homeSeo,
      canonical: abs('/'),
      robots: 'index, follow',
      image: abs(`/og/${homeSeo.image}`),
      jsonLd: { '@context': 'https://schema.org', '@graph': [...organizationGraph(), faqNode(homeFaqs)] },
    }
  }
  if (offering) {
    const seo = pageSeo[offering.slug]
    const graph = [offeringNode(offering), crumbs([{ name: 'Home', path: '/' }, { name: offering.name, path }])]
    if (productFaqs[offering.slug]) graph.push(faqNode(productFaqs[offering.slug]))
    return {
      ...seo,
      canonical: abs(`/products/${offering.slug}`),
      robots: 'index, follow',
      image: abs(`/og/${seo.image}`),
      jsonLd: { '@context': 'https://schema.org', '@graph': graph },
    }
  }
  return { ...notFoundSeo, canonical: abs('/'), robots: 'noindex, follow', image: abs(`/og/${notFoundSeo.image}`), jsonLd: null }
}

// Browser only: after moving to another page, bring title, description,
// canonical, share tags and structured data in line with it.
let lastPath = null
export function applyHead(pathname) {
  const h = headFor(pathname)
  // The tag counts the first page load itself; count later in-site page changes here.
  if (lastPath !== null && lastPath !== pathname && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', { page_title: h.title, page_location: h.canonical, page_path: pathname })
  }
  lastPath = pathname
  const set = (sel, attr, val) => {
    let el = document.head.querySelector(sel)
    if (!el) {
      const m = sel.match(/^(\w+)\[(\w+)="([^"]+)"\]$/)
      el = document.createElement(m[1])
      el.setAttribute(m[2], m[3])
      document.head.appendChild(el)
    }
    el.setAttribute(attr, val)
  }
  document.title = h.title
  set('meta[name="description"]', 'content', h.description)
  set('meta[name="robots"]', 'content', h.robots)
  set('link[rel="canonical"]', 'href', h.canonical)
  set('meta[property="og:title"]', 'content', h.title)
  set('meta[property="og:description"]', 'content', h.description)
  set('meta[property="og:url"]', 'content', h.canonical)
  set('meta[property="og:image"]', 'content', h.image)
  set('meta[name="twitter:title"]', 'content', h.title)
  set('meta[name="twitter:description"]', 'content', h.description)
  set('meta[name="twitter:image"]', 'content', h.image)
  let ld = document.getElementById('ld-json')
  if (h.jsonLd) {
    if (!ld) { ld = document.createElement('script'); ld.id = 'ld-json'; ld.type = 'application/ld+json'; document.head.appendChild(ld) }
    ld.textContent = JSON.stringify(h.jsonLd)
  } else if (ld) ld.remove()
}

// Build time: the <head> tags as a string.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
export function headHtml(pathname) {
  const h = headFor(pathname)
  const lines = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    `<meta name="robots" content="${h.robots}" />`,
    `<link rel="canonical" href="${h.canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(company.legalName)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${h.canonical}" />`,
    `<meta property="og:image" content="${h.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${h.image}" />`,
  ]
  if (analytics.searchConsoleVerification) lines.push(`<meta name="google-site-verification" content="${esc(analytics.searchConsoleVerification)}" />`)
  if (analytics.gtm) {
    const id = esc(analytics.gtm)
    lines.push(`<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');</script>`)
  } else if (analytics.ga4) {
    const id = esc(analytics.ga4)
    lines.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>`)
    lines.push(`<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}');</script>`)
  }
  if (h.jsonLd) lines.push(`<script type="application/ld+json" id="ld-json">${JSON.stringify(h.jsonLd).replace(/</g, '\\u003c')}</script>`)
  return lines.join('\n    ')
}
