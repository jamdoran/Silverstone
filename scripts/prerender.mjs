// Build-time prerender: injects the fully-rendered React markup into the built
// dist/index.html so crawlers and link-preview bots receive real content
// without running JavaScript. The client bundle then hydrates this markup.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const distIndex = path.join(root, 'dist', 'index.html')
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js')

if (!fs.existsSync(distIndex)) {
  console.error('[prerender] dist/index.html not found — run the client build first.')
  process.exit(1)
}
if (!fs.existsSync(serverEntry)) {
  console.error('[prerender] dist-ssr/entry-server.js not found — run the SSR build first.')
  process.exit(1)
}

const { render } = await import(pathToFileURL(serverEntry).href)
const appHtml = render()

const template = fs.readFileSync(distIndex, 'utf8')
const output = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

if (output === template) {
  console.warn('[prerender] root placeholder not found — index.html left unchanged.')
} else {
  fs.writeFileSync(distIndex, output)
  console.log(`[prerender] injected ${appHtml.length} chars of prerendered HTML into dist/index.html`)
}

// Clean up the intermediate SSR bundle so only the static site ships.
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
