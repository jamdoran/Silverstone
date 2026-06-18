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
npm run build    # production build → dist/
npm run preview  # preview the production build
```

> Requires Node 18+.

## 📁 Project structure

```
silverstonemedia/
├── index.html              # HTML shell, meta tags, fonts
├── public/
│   └── favicon.svg         # gradient monogram
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # page composition
    ├── index.css           # design system + all styles
    ├── data/content.js     # ← edit copy & contact details here
    ├── hooks/useReveal.js  # scroll-reveal observer
    └── components/         # Header, Hero, Categories, Solutions,
                            # Support, About, Contact, Footer, …
```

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
