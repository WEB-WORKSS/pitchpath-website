// Renders every route to static HTML so content is crawlable without JavaScript.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)
const { players } = await import(pathToFileURL(path.join(root, 'src/data/demo/players.js')).href)

const pages = ['/', '/product', '/how-it-works', '/solutions', '/technology', '/security', '/pricing', '/about', '/contact', '/privacy', '/terms',
  '/demo', '/demo/players', '/demo/testing-day', '/demo/planner', '/demo/activity', ...players.map((p) => `/demo/players/${p.id}`)]

const write = (file, html) => {
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
}

for (const url of [...pages, '/404']) {
  const { html, head } = render(url)
  const page = template.replace('<!--app-head-->', head).replace(/<div id="root"><\/div>/, `<div id="root" data-route="${url}">${html}</div>`)
  if (url === '/') write('index.html', page)
  else if (url === '/404') write('404.html', page)
  else write(`${url.slice(1)}.html`, page)
  console.log(`prerendered ${url.padEnd(30)} ${(page.length / 1024).toFixed(1)} kB`)
}
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
