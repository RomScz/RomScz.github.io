/**
 * Turns the client build into static pages, one per language, plus the 404 page
 * GitHub Pages serves for unknown addresses. Runs after both Vite builds.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const serverBuild = join(root, '.ssr')

// The deploy workflow passes the address GitHub Pages really serves, custom domain included.
const siteUrl = (process.env.SITE_URL || 'https://romscz.github.io').replace(/\/$/, '')

const { CONTENT, LOCALES, PATHS, render } = await import(pathToFileURL(join(serverBuild, 'entry-server.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

const alternates = [
  ...LOCALES.map((locale) => `<link rel="alternate" hreflang="${locale}" href="${siteUrl}${PATHS[locale]}" />`),
  `<link rel="alternate" hreflang="x-default" href="${siteUrl}${PATHS.en}" />`,
]

function headFor(locale) {
  const { title, description } = CONTENT[locale].meta
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${siteUrl}${PATHS[locale]}" />`,
    ...alternates,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${siteUrl}${PATHS[locale]}" />`,
    `<meta property="og:image" content="${siteUrl}/og-image.png" />`,
    `<meta property="og:locale" content="${locale === 'fr' ? 'fr_FR' : 'en_GB'}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ')
}

async function writePage(file, { lang, head, body }) {
  // Replacer functions, because "$" is special in replacement strings.
  const html = template
    .replace('<html lang="en">', () => `<html lang="${lang}">`)
    .replace('<!--app-head-->', () => head)
    .replace('<!--app-html-->', () => body)

  await mkdir(dirname(join(dist, file)), { recursive: true })
  await writeFile(join(dist, file), html)
  console.log(`prerendered ${file}`)
}

for (const locale of LOCALES) {
  await writePage(join(PATHS[locale], 'index.html'), {
    lang: locale,
    head: headFor(locale),
    body: render(PATHS[locale]),
  })
}

await writePage('404.html', {
  lang: 'en',
  head: '<title>Page not found, Romain Sconza</title>\n    <meta name="robots" content="noindex" />',
  body: render('/404'),
})

// English lived under /en/ when the site launched. GitHub Pages has no redirects, so a page does it.
await mkdir(join(dist, 'en'), { recursive: true })
await writeFile(
  join(dist, 'en', 'index.html'),
  `<!doctype html>
<html lang="en">
  <meta charset="utf-8" />
  <title>Romain Sconza</title>
  <link rel="canonical" href="${siteUrl}${PATHS.en}" />
  <meta http-equiv="refresh" content="0; url=${PATHS.en}" />
  <a href="${PATHS.en}">Romain Sconza</a>
</html>
`,
)

const urls = LOCALES.map((locale) => `  <url><loc>${siteUrl}${PATHS[locale]}</loc></url>`).join('\n')
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)

await rm(serverBuild, { recursive: true, force: true })
