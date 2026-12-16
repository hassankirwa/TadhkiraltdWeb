// Runs after the two Vite builds. Renders every page to real HTML so Google,
// AI assistants and social apps get full content without running JavaScript,
// then writes sitemap.xml, robots.txt and llms.txt from the same site data.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverDir = path.join(root, 'dist-server')

const mod = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href)
const { render, routes, headHtml, headFor, allOfferings, products, company, homeFaqs, homeSeo, pageSeo } = mod
const SITE = company.url.replace(/\/$/, '')

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--head-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html is missing the <!--head--> or <div id="root"> marker')
}

const page = (url) =>
  template
    .replace('<!--head-->', headHtml(url))
    .replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`)

const write = (file, text) => {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, text)
}

// 1. Pages
for (const url of routes) {
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url, 'index.html')
  write(file, page(url))
}
write(path.join(dist, '404.html'), page('/page-not-found'))

// 2. sitemap.xml
const today = new Date().toISOString().slice(0, 10)
const urlEntry = (url) => {
  const loc = url === '/' ? `${SITE}/` : `${SITE}${url}`
  const priority = url === '/' ? '1.0' : products.some((p) => `/products/${p.slug}` === url) ? '0.9' : '0.7'
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
}
write(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(urlEntry).join('\n')}\n</urlset>\n`)

// 3. robots.txt — everyone is welcome; named crawlers are listed so it is explicit.
const bots = [
  'Googlebot', 'Google-Extended', 'Bingbot',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User',
  'Applebot', 'Applebot-Extended',
]
write(path.join(dist, 'robots.txt'), [
  '# Tadhkira Limited. Search engines and AI assistants are welcome to read and cite this site.',
  ...bots.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
  'User-agent: *', 'Allow: /', '',
  `Sitemap: ${SITE}/sitemap.xml`, '',
].join('\n'))

// 4. llms.txt — a plain-language summary for AI assistants (llmstxt.org format).
const link = (p) => `- [${p.name}](${SITE}/products/${p.slug}): ${p.tagline} ${pageSeo[p.slug].description}`
const services = allOfferings.filter((p) => !products.includes(p))
write(path.join(dist, 'llms.txt'), [
  `# ${company.legalName}`,
  '',
  `> ${homeSeo.description}`,
  '',
  `${company.legalName} (Tadhkira) is a software company headquartered in Nairobi, Kenya, with a Middle East office in Dubai, UAE. It builds its own products and custom software, and national tax and revenue systems for governments in Africa.`,
  '',
  '## Products',
  ...products.map(link),
  '',
  '## Services',
  ...services.map(link),
  '',
  '## Company',
  `- [Home](${SITE}/): Overview, government work, leadership, FAQs and contact form`,
  '- Directors: Issa Ahmed (Co-founder & Director, project and product management, delivery, innovation and risk) and Hassan Kirwa (Co-founder & Director, technology and AI, design, development, testing and Agile delivery)',
  ...company.offices.map((o) => `- ${o.label}: ${o.address}. ${o.city} hours: ${company.officeHours.find((h) => h.city === o.city)?.hours} (${company.officeHours.find((h) => h.city === o.city)?.zone})`),
  `- Phone / WhatsApp: ${company.phone}`,
  `- Email: ${company.email}`,
  '',
  '## Frequently asked questions',
  ...homeFaqs.map((f) => `- **${f.q}** ${f.a}`),
  '',
].join('\n'))

// Server bundle is only needed during the build.
fs.rmSync(serverDir, { recursive: true, force: true })
console.log(`Pre-rendered ${routes.length} pages + 404.html, sitemap.xml, robots.txt, llms.txt`)
