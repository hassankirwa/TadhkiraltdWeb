# Tadhkira LTD — website

React (Vite) website for Tadhkira Limited, with motion animations, smooth scrolling, light/dark mode and a page for every product.

## Run it on your computer

You need Node.js 20 or newer (https://nodejs.org).

```bash
npm install
npm run dev        # opens a live preview at http://localhost:5173
```

## Publish it

```bash
npm run build      # makes the finished site in dist/
```

The build pre-renders all 14 pages to real HTML (`/`, `/products/acadex`, `/products/amber-pos` ...), so Google and AI assistants can read them without running JavaScript. It also writes `sitemap.xml`, `robots.txt`, `llms.txt` and a `404.html` into `dist/`.

Upload everything inside `dist/` to the server, and use `nginx/tadhkira.conf` as the server config (it forces https, redirects www, compresses and caches files, and returns real 404s). The setup steps are at the top of that file. The site no longer works from a plain file host without that kind of config, because pages now have real addresses.

Old links like `/#/products/acadex` still work: they redirect to `/products/acadex`.

**Domain:** the public address is set once in `src/data/site.js` (`company.url`). Change it there if the site is not on https://tadhkiraltd.com, and rebuild.

### Seeing your numbers (Google Analytics + Search Console)

Google Site Kit is a WordPress plugin, so it does not apply here; this does the same job.
1. Create a Google Analytics 4 property and a web data stream, copy its Measurement ID (`G-XXXXXXXXXX`).
2. Add the site in Search Console (URL-prefix property, HTML tag method) and copy the verification code.
3. Put both in `analytics` in `src/data/site.js`, run `npm run build`, upload `dist/`, then click Verify in Search Console and submit `https://tadhkiraltd.com/sitemap.xml`.

Page changes inside the site are counted as page views automatically. If you serve visitors in the EU/UK, add a cookie-consent banner before turning analytics on.

### Search, AI and sharing

| What | Where |
|---|---|
| Page titles, descriptions and share image per page | `src/data/seo.js` |
| FAQs (shown on the page and sent to Google as structured data) | `src/data/faqs.js` |
| Company, directors, offices and hours in structured data | `src/data/site.js` |
| Structured data builder (Organization, Persons, offices, SoftwareApplication, Service, BreadcrumbList, FAQPage) | `src/seo/head.js` |
| Share images (1200×630) | `npm run og` rewrites `public/og/*.png` (needs Edge or Chrome installed) |

The build also writes `llms-full.txt` (the whole site as plain text for AI assistants). Add the company's official social profiles to `company.social` in `src/data/site.js` (LinkedIn, X, Facebook ...) so search engines and AI assistants can confirm who Tadhkira is. Keep titles under about 60 characters and descriptions under 160 in `seo.js`.

Adding a product or service: add it in `products.js`, add a title and description in `seo.js`, add FAQs in `faqs.js`, run `npm run og` if it is a product, then `npm run build`.

## Change the content — no React knowledge needed

| What | File |
|---|---|
| Phone, email, address, hours, WhatsApp, directors, clients, stats, the 4-step process | `src/data/site.js` |
| Products (name, text, features, who it's for, tech) | `src/data/products.js` |
| Colours and spacing | top of `src/styles/global.css` |

Anything in `[SQUARE BRACKETS]` is a placeholder to replace.

- **Add a product:** copy one block in `products.js` and edit it. It appears on the home page and gets its own page automatically. Icons are any name from https://lucide.dev/icons (add the name to `src/components/Icon.jsx`).
- **Director photos:** put images in a `public/team/` folder and set `photo: '/team/issa.jpg'` in `site.js`.
- **Contact form:** it opens the visitor's email app or WhatsApp with the message filled in, so no server is needed. To receive submissions directly instead, connect a service such as Formspree in `src/components/Contact.jsx`.

## Where things live

```
src/
  data/         site.js, products.js  ← edit content here
  components/   Navbar, Hero, Products, ErpSpotlight, Sections, Contact, Footer, Logo
  pages/        Home.jsx, ProductPage.jsx
  seo/          head.js (titles, share tags, structured data)
scripts/        prerender.mjs (build step), make-og.mjs (share images)
nginx/          tadhkira.conf
  styles/       global.css (brand colours at the top), fonts.css
```

Brand: navy #0A1422 · teal #14C9A4 · off-white #F4F6F8 · Space Grotesk + Inter.
