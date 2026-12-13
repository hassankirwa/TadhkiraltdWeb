// Makes the share images (1200x630) in public/og/ and public/logo.png.
// Run with: npm run og   (needs Microsoft Edge or Google Chrome installed).
// Re-run it after changing product names or taglines, then rebuild.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { logoSvg, markSvg, products, allOfferings, company, homeSeo } = await import(pathToFileURL(path.join(root, 'dist-server', 'entry-server.js')).href)

const browser = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((p) => p && fs.existsSync(p))
if (!browser) throw new Error('Install Edge or Chrome, or set BROWSER_PATH')

const font = (pkg, file) => pathToFileURL(path.join(root, 'node_modules/@fontsource-variable', pkg, 'files', file)).href
const css = `
@font-face{font-family:'SG';src:url('${font('space-grotesk', 'space-grotesk-latin-wght-normal.woff2')}');font-weight:300 700}
@font-face{font-family:'IN';src:url('${font('inter', 'inter-latin-wght-normal.woff2')}');font-weight:100 900}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#0A1422;color:#F4F6F8;font-family:'IN',sans-serif;position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(169,180,194,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(169,180,194,.07) 1px,transparent 1px);background-size:48px 48px}
.glow{position:absolute;right:-180px;top:-200px;width:760px;height:760px;border-radius:50%;background:radial-gradient(closest-side,rgba(20,201,164,.30),transparent)}
.bar{position:absolute;left:0;top:0;bottom:0;width:10px;background:#14C9A4}
.copy{position:absolute;left:84px;top:84px;width:700px}
.eyebrow{font:600 22px 'SG';letter-spacing:.16em;text-transform:uppercase;color:#14C9A4}
h1{font:700 92px/1.02 'SG';letter-spacing:-.035em;margin-top:22px}
h1.long{font-size:68px}
p{font:400 31px/1.35 'IN';color:#A9B4C2;margin-top:26px}
.art{position:absolute;right:96px;top:150px;filter:drop-shadow(0 30px 50px rgba(20,201,164,.3))}
.art svg{width:330px;height:330px}
.foot{position:absolute;left:84px;bottom:52px;right:84px;display:flex;align-items:center;justify-content:space-between}
.brand{display:flex;align-items:center;gap:14px;font:600 32px 'SG';letter-spacing:-.02em}
.brand svg{width:44px;height:44px}
.url{font:500 24px 'IN';color:#A9B4C2}
.chips{position:absolute;right:84px;top:96px;width:330px;display:flex;flex-direction:column;gap:10px}
.chips span{font:500 22px 'SG';padding:9px 20px;border:1px solid #1F3049;border-radius:14px;background:#111F33}
.mark svg{width:300px;height:300px}
`
const mark = markSvg().replace(/var\(--page\)/g, '#F4F6F8').replace(/var\(--accent-mark, var\(--bg\)\)/g, '#0A1422').replace(/var\(--accent\)/g, '#14C9A4')
const foot = `<div class="foot"><div class="brand">${mark}<span>tadhkira</span></div><div class="url">${company.url.replace('https://', '')}</div></div>`
const page = (inner) => `<!doctype html><meta charset="utf-8"><style>${css}</style><body><div class="grid"></div><div class="glow"></div><div class="bar"></div>${inner}${foot}</body>`

const cards = {
  'og-home.png': page(`<div class="copy"><div class="eyebrow">Nairobi · Dubai</div><h1 class="long">Software that runs nations and businesses.</h1><p>ERP, school, NGO, restaurant and pharma systems, plus national revenue systems, for Africa and the Middle East.</p></div><div class="art mark">${mark.replace('width="40"', '')}</div>`),
  'og-services.png': page(`<div class="copy"><div class="eyebrow">Services</div><h1 class="long">Custom software, built to last.</h1><p>Government revenue systems, web and mobile apps, SaaS, AI, IoT, cybersecurity and IT consulting.</p></div><div class="chips">${allOfferings.filter((p) => !products.includes(p)).slice(0, 5).map((p) => `<span>${p.name}</span>`).join('')}</div>`),
}
for (const p of products) {
  cards[`og-${p.slug}.png`] = page(`<div class="copy"><div class="eyebrow">${p.category}</div><h1>${p.name}</h1><p>${p.tagline}</p></div><div class="art">${logoSvg(p.slug)}</div>`)
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tadhkira-og-'))
const shot = (htmlText, out, w, h) => {
  const f = path.join(tmp, 'card.html')
  fs.writeFileSync(f, htmlText)
  execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--run-all-compositor-stages-before-draw', '--virtual-time-budget=4000', `--window-size=${w},${h}`, `--screenshot=${out}`, pathToFileURL(f).href], { stdio: 'ignore' })
}

fs.mkdirSync(path.join(root, 'public/og'), { recursive: true })
for (const [name, htmlText] of Object.entries(cards)) {
  shot(htmlText, path.join(root, 'public/og', name), 1200, 630)
  console.log('made', name)
}
// Square logo for structured data (Google needs a raster logo).
const logoHtml = `<!doctype html><meta charset="utf-8"><style>body{margin:0;width:512px;height:512px;background:#0A1422;display:grid;place-items:center}svg{width:360px;height:360px}</style><body>${mark.replace('width="96" height="96"', 'viewBox="0 0 100 100"')}</body>`
shot(logoHtml, path.join(root, 'public/logo.png'), 512, 512)
fs.rmSync(tmp, { recursive: true, force: true })
console.log('made logo.png')
