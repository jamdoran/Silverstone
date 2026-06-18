# Silverstone Media Solutions — Website

A modern, SEO-optimised single-page site for **Silverstone Media Solutions Ltd.**,
built with **React + Vite**. The production build is prerendered to static HTML, so
it can be hosted on any static web host or CDN — no server required.

This README is a **step-by-step deployment guide**. Pick the host that suits you and
follow that section.

---

## Contents

> 👉 **Not very technical, or just want to see the site running on your Mac first?**
> Start with **[Test it on your Mac (step by step)](#test-it-on-your-mac-step-by-step)** below.

1. [Prerequisites](#1-prerequisites)
2. [Get the code running locally](#2-get-the-code-running-locally)
3. [Build for production](#3-build-for-production)
4. [Pre-deploy checklist](#4-pre-deploy-checklist)
5. [Deploy — choose a host](#5-deploy--choose-a-host)
   - [A. Netlify](#a-netlify)
   - [B. Vercel](#b-vercel)
   - [C. Cloudflare Pages](#c-cloudflare-pages)
   - [D. GitHub Pages](#d-github-pages)
   - [E. Any static host / your own server (Nginx, Apache, S3)](#e-any-static-host--your-own-server)
6. [Connect a custom domain & HTTPS](#6-connect-a-custom-domain--https)
7. [After going live](#7-after-going-live)
8. [Project structure](#8-project-structure)

---

## Test it on your Mac (step by step)

Want to see the website running on your own Mac before it goes anywhere? Follow these
steps in order — **no coding or experience needed**. The first time takes about ten
minutes; after that it's two quick commands.

> Throughout, **"Terminal"** is the app that lets you type commands. Don't worry about
> what the commands mean — just type (or copy/paste) them exactly and press **Return**.

### Step 1 — Install Node.js (one time only)

Node.js is the free engine that runs the website on your computer.

1. Go to **<https://nodejs.org>** in your web browser.
2. Click the big button that says **"LTS"** (the recommended version) to download it.
3. Open the downloaded file (it ends in `.pkg`) from your Downloads, and click
   **Continue → Continue → Agree → Install**. Enter your Mac password if asked.
4. When it says the installation was successful, click **Close**. That's it — you only
   ever do this once.

### Step 2 — Get the project onto your Mac

- **If you already have the project folder** (for example in `Documents`), skip to Step 3.
- **Otherwise, download it from GitHub:**
  1. Go to **<https://github.com/jamdoran/Silverstone>**.
  2. Click the green **"Code"** button, then **"Download ZIP"**.
  3. Open your **Downloads** folder and double-click the ZIP file to unzip it. You'll get
     a folder called **`Silverstone`** (or `Silverstone-main`).

### Step 3 — Open the Terminal app

1. Press **Command (⌘) + Spacebar** to open Spotlight search.
2. Type **`Terminal`** and press **Return**.
3. A small window with text opens. This is where you'll type the next few commands.

### Step 4 — Point Terminal at the project folder

In the Terminal window:

1. Type `cd` followed by **one space** (don't press Return yet):

   ```
   cd 
   ```

2. **Drag the project folder** from Finder straight onto the Terminal window and let go.
   Terminal fills in the folder's location for you automatically.
3. Now press **Return**. (You've just told Terminal to work inside that folder.)

### Step 5 — Install the project's parts (one time only)

Type this and press **Return**:

```bash
npm install
```

Wait for it to finish — it may take a minute or two and print a lot of text. Any lines
that say `warn` are normal and safe to ignore. You're done when you get a normal cursor
back. (You only need to do this once per computer.)

### Step 6 — Start the website

Type this and press **Return**:

```bash
npm run dev
```

After a moment it prints something like:

```
  ➜  Local:   http://localhost:5173/
```

Leave this Terminal window open — it keeps the website running.

### Step 7 — Open it in your browser

Hold the **Command (⌘)** key and **click** the `http://localhost:5173/` link in
Terminal. (Or copy that address and paste it into Safari or Chrome.) The website opens.

### Step 8 — Have a look around

- Scroll through the whole page.
- Make the browser window **narrow** (drag its left edge) to see the mobile layout and
  the pop-out menu button — this is how it looks on a phone.
- Try the **"Send enquiry"** form at the bottom. It will open your **Mail** app with the
  message pre-filled — that's expected behaviour, and nothing is actually sent while
  testing.

### Step 9 — Stop the website when you're finished

1. Click back on the **Terminal** window.
2. Press **Control + C** (the `Ctrl` key, not Command). The website stops.
3. You can now close Terminal.

### Next time (the quick version)

You won't need to install anything again. Just:

1. Open **Terminal** (Step 3).
2. Do **Step 4** (type `cd `, drag the folder in, press Return).
3. Type `npm run dev` and press Return, then Command-click the link.

### If something goes wrong

| What you see | What to do |
| --- | --- |
| `command not found: npm` | Node.js isn't installed yet, or Terminal was already open. Do Step 1, then **close Terminal and open a new window**. |
| It opened `http://localhost:5174` (a different number) | That's fine — the usual address was busy. Just use whatever address Terminal shows. |
| The page is blank or unstyled for a second | It's still starting up. Wait a few seconds and **refresh** the browser. |
| You're stuck | Press **Control + C** in Terminal to stop, close everything, and start again from Step 3. |

### Optional — see the "real" production version

The steps above run a developer preview. To see the exact, optimised version your
visitors will get, stop the site (Step 9), then run:

```bash
npm run build
npm run preview
```

Then Command-click the address it prints (usually `http://localhost:4173/`).

---

## 1. Prerequisites

- **Node.js 18 or newer** (20 LTS recommended — see `.nvmrc`).
  Check with `node --version`. Install from <https://nodejs.org>.
- **npm** (ships with Node).
- **Git** (only needed for the Git-based hosting options).

---

## 2. Get the code running locally

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (hot reload)
npm run dev
```

Open the URL it prints (default <http://localhost:5173>). Edit files in `src/` and
the page reloads automatically.

> Almost all site copy and contact details live in **`src/data/content.js`** — edit
> there and every section updates.

---

## 3. Build for production

```bash
npm run build
```

This produces a ready-to-host static site in the **`dist/`** folder. The command
runs three steps automatically:

1. **Client build** — bundles and minifies the app.
2. **SSR build** — compiles `src/entry-server.jsx`.
3. **Prerender** — injects fully-rendered HTML into `dist/index.html` so search
   engines and link-preview bots see real content.

Preview the built site exactly as it will be served:

```bash
npm run preview      # serves dist/ at http://localhost:4173
```

Everything you deploy is the contents of the **`dist/`** folder.

| Setting              | Value           |
| -------------------- | --------------- |
| Build command        | `npm run build` |
| Output / publish dir | `dist`          |
| Node version         | 18+ (20 LTS)    |
| Environment vars     | none            |

---

## 4. Pre-deploy checklist

Do this once before your first deploy:

1. **Set your real domain.** The production domain is referenced in three files.
   If you are deploying to `https://silverstonemedia.ie/`, no change is needed.
   Otherwise, find-and-replace that URL in:
   - `index.html` (the `canonical`, `og:url`, `og:image`, `twitter:image` tags and
     the JSON-LD `url`/`@id` fields)
   - `public/sitemap.xml`
   - `public/robots.txt` (the `Sitemap:` line)
2. **Run the build** (`npm run build`) and **preview** it (`npm run preview`) to
   confirm it looks right.

---

## 5. Deploy — choose a host

All options below host the static `dist/` folder. **A–C are the easiest** (push to
Git, they build and deploy for you). Pick one.

### A. Netlify

**Option 1 — connect your Git repo (recommended, auto-deploys on every push):**

1. Push this project to GitHub/GitLab/Bitbucket.
2. Go to <https://app.netlify.com> → **Add new site → Import an existing project**.
3. Select the repository.
4. Set the build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy**. Netlify reads `.nvmrc` for the Node version automatically.

**Option 2 — drag-and-drop (no Git):**

1. Run `npm run build` locally.
2. Go to <https://app.netlify.com/drop> and drag the **`dist`** folder onto the page.

**Option 3 — Netlify CLI:**

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### B. Vercel

1. Push the project to a Git provider.
2. Go to <https://vercel.com/new> and import the repository.
3. Vercel detects Vite. Confirm:
   - **Framework Preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click **Deploy**.

Or with the CLI:

```bash
npm install -g vercel
vercel            # follow prompts (build command: npm run build, output: dist)
vercel --prod     # promote to production
```

### C. Cloudflare Pages

1. Push the project to a Git provider.
2. Go to the Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and set:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable:** add `NODE_VERSION` = `20`
4. Click **Save and Deploy**.

### D. GitHub Pages

GitHub Pages serves from a subpath unless you use a custom domain, so set Vite's
`base` accordingly.

1. **If deploying to `https://<user>.github.io/<repo>/`** (a project page), set the
   base path in `vite.config.js`:

   ```js
   export default defineConfig({
     plugins: [react()],
     base: '/<repo>/',   // ← your repository name, with slashes
   })
   ```

   (For a **custom domain** or a `<user>.github.io` user page, leave `base` as `/`.)

2. Add a GitHub Actions workflow at `.github/workflows/deploy.yml`:

   ```yaml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [main]
   permissions:
     contents: read
     pages: write
     id-token: write
   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: dist
     deploy:
       needs: build
       runs-on: ubuntu-latest
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       steps:
         - id: deployment
           uses: actions/deploy-pages@v4
   ```

3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Push to `main`. The workflow builds and publishes the site.

### E. Any static host / your own server

The `dist/` folder is plain HTML, CSS, JS and images. Upload its **contents** (not
the folder itself) to your web root.

```bash
npm run build
# then copy dist/ to your server, e.g.
rsync -avz --delete dist/ user@your-server:/var/www/silverstonemedia/
```

**Nginx** example:

```nginx
server {
    listen 80;
    server_name silverstonemedia.ie www.silverstonemedia.ie;
    root /var/www/silverstonemedia;
    index index.html;

    # Cache fingerprinted assets aggressively
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Serve the page (single-page site — fall back to index.html)
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Apache** (`.htaccess` in the web root):

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

> The site currently has a single page, so the `index.html` fallback is optional —
> but it keeps things working if client-side routes are added later.

---

## 6. Connect a custom domain & HTTPS

1. In your host's dashboard, add the domain (e.g. `silverstonemedia.ie` and
   `www.silverstonemedia.ie`).
2. At your DNS provider, point the domain at the host:
   - **Apex/root** (`silverstonemedia.ie`): add the host's `A`/`ALIAS` record (each
     host shows the exact value), or use their nameservers.
   - **www**: add a `CNAME` to the host's target.
3. HTTPS is provisioned automatically (Let's Encrypt) on Netlify, Vercel, Cloudflare
   Pages and GitHub Pages — just wait for the certificate to issue.
4. If you changed the domain, revisit the [pre-deploy checklist](#4-pre-deploy-checklist)
   and rebuild so the SEO URLs match.

---

## 7. After going live

- **Verify SEO tags** — paste your live URL into:
  - Rich results / structured data: <https://search.google.com/test/rich-results>
  - Social preview: <https://opengraph.dev> (or share the link in Slack/WhatsApp)
- **Submit your sitemap** in [Google Search Console](https://search.google.com/search-console):
  add the property, then submit `https://your-domain/sitemap.xml`.
- **Hook up the contact form (optional).** It currently opens the visitor's email
  client with a pre-filled message to `info@silverstonemedia.ie`. To capture
  submissions server-side, point `handleSubmit` in `src/components/Contact.jsx` at a
  form endpoint such as [Formspree](https://formspree.io) or
  [Netlify Forms](https://docs.netlify.com/forms/setup/).

---

## 8. Project structure

```
silverstonemedia/
├── index.html              # HTML shell: meta, Open Graph, JSON-LD, fonts
├── .nvmrc                  # pinned Node version for hosts
├── scripts/
│   └── prerender.mjs       # injects static HTML into the build (SEO)
├── public/                 # copied verbatim into dist/
│   ├── favicon.svg
│   ├── og-image.png        # 1200×630 social share card
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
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

---

© Silverstone Media Solutions Ltd. · Reg. No. 391964 · VAT No. IE 6411964K
