# Silverstone Media Solutions — Website

A completely modernised, single-page marketing site for **Silverstone Media Solutions Ltd.**, an Irish wholesale supplier of photographic printers, photo kiosks, ID stations, event printers, paper media and accessories.

Rebuilt from the ground up with **React + Vite** — fast, responsive, accessible and easy to maintain.

## ✨ Highlights

- **Modern dark UI** with a CMYK-inspired accent palette (a nod to photographic printing).
- **Fully responsive** — mobile menu, fluid type and adaptive layouts down to small phones.
- **Scroll-reveal animations** that respect `prefers-reduced-motion`.
- **Accessible** — skip link, semantic landmarks, keyboard-friendly nav, focus styles.
- **Content-driven** — all copy and business details live in one file: [`src/data/content.js`](src/data/content.js).
- **Working contact form** that composes a pre-filled email (no backend required to start).
- **SEO-optimised** — prerendered static HTML, rich meta/Open Graph/Twitter tags, JSON-LD structured data, `robots.txt`, `sitemap.xml` and a web manifest (see [SEO](#-seo)).

## 🧱 Tech stack

| Concern        | Choice                          |
| -------------- | ------------------------------- |
| Framework      | React 18                        |
| Build tool     | Vite 5                          |
| Styling        | Hand-written modern CSS (no UI framework) |
| Fonts          | Sora + Inter (Google Fonts)     |

## 🚀 Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build + prerender → dist/
npm run preview  # preview the production build
```

> Requires Node 18+.

`npm run build` runs three steps: the client build, an SSR build of
`src/entry-server.jsx`, and a prerender pass ([`scripts/prerender.mjs`](scripts/prerender.mjs))
that injects the fully-rendered HTML into `dist/index.html`. The client bundle then
hydrates that markup in the browser.

## 📁 Project structure

```
silverstonemedia/
├── index.html              # HTML shell: meta, Open Graph, JSON-LD, fonts
├── scripts/
│   └── prerender.mjs       # injects static HTML into the build for SEO
├── public/
│   ├── favicon.svg         # gradient monogram
│   ├── og-image.png        # 1200×630 social share card
│   ├── robots.txt          # crawler rules + sitemap pointer
│   ├── sitemap.xml         # search-engine sitemap
│   └── site.webmanifest    # PWA / install metadata
└── src/
    ├── main.jsx            # client entry (hydrate in prod, mount in dev)
    ├── entry-server.jsx    # server entry used by the prerender step
    ├── App.jsx             # page composition
    ├── index.css           # design system + all styles
    ├── data/content.js     # ← edit copy & contact details here
    ├── hooks/useReveal.js  # scroll-reveal observer
    └── components/         # Header, Hero, Categories, Solutions,
                            # Support, About, Contact, Footer, …
```

## 🔎 SEO

The site is built to be crawlable and to rank well for local, intent-driven search:

- **Prerendered HTML** — the production build ships real content (headings, copy,
  contact details) in `dist/index.html`, so search engines and link-preview bots
  (Facebook, X/Twitter, LinkedIn, WhatsApp, Slack — most of which don't run JS)
  see the page without executing JavaScript.
- **Rich metadata** — descriptive `<title>`/description, `canonical`, keywords,
  geo tags, full Open Graph + Twitter Card tags and a 1200×630 share image.
- **Structured data** — JSON-LD `@graph` with `Organization`, `LocalBusiness`
  (address, phone, opening hours, offers, geo-coordinates) and `WebSite` schema
  to power rich results and the local pack. Validate at
  [search.google.com/test/rich-results](https://search.google.com/test/rich-results).
- **Crawl files** — `robots.txt` (with a `Sitemap:` pointer) and `sitemap.xml`.
- **Semantics & a11y** — one `<h1>`, section `aria-labelledby`, landmark elements,
  skip link and focus styles.

> Before going live, replace `https://silverstonemedia.ie/` in `index.html`,
> `sitemap.xml` and `robots.txt` if the production domain differs, and submit the
> sitemap in Google Search Console.

## ✏️ Editing content

Almost everything you'll want to change — phone number, email, address, product
categories, brand list, support copy — lives in
[`src/data/content.js`](src/data/content.js). Update it there and every section
stays in sync.

## 📨 Hooking up the contact form

The form currently opens the visitor's email client with a pre-filled message to
`info@silverstonemedia.ie`. To capture submissions server-side instead, point the
`handleSubmit` in [`src/components/Contact.jsx`](src/components/Contact.jsx) at a
form endpoint (e.g. Formspree, Netlify Forms, or your own API).

## 🚢 Deploying

The production build in `dist/` is a static bundle — host it anywhere (Netlify,
Vercel, Cloudflare Pages, GitHub Pages, or any static web server).

---

© Silverstone Media Solutions Ltd. · Reg. No. 391964 · VAT No. IE 6411964K
