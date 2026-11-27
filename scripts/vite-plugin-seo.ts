import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import type { Plugin, ResolvedConfig } from 'vite'
import {
  SITE_NAME,
  SITE_URL,
  breadcrumbs,
  canonicalUrl,
  fullTitle,
  routesSeo,
  structuredData,
  type RouteSeo,
} from '../src/config/seo'

const HEAD_START = '<!--seo:head:start-->'
const HEAD_END = '<!--seo:head:end-->'
const BODY_START = '<!--seo:body:start-->'
const BODY_END = '<!--seo:body:end-->'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const href = (p: string) => (p ? `/${p}` : '/')

function headTags(route: RouteSeo): string {
  const title = esc(fullTitle(route))
  const desc = esc(route.description)
  const url = canonicalUrl(route.path)
  const jsonLd = structuredData(route)
    .map(
      (d) =>
        `<script type="application/ld+json" data-seo="jsonld">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`,
    )
    .join('\n    ')
  return `${HEAD_START}
    <title>${title}</title>
    <meta name="description" content="${desc}" />
    <meta name="keywords" content="${esc(route.keywords.join(', '))}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${url}" />
    <meta property="og:site_name" content="${esc(SITE_NAME)}" />
    <meta property="og:type" content="${route.path === '' ? 'website' : 'article'}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${desc}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${desc}" />
    ${jsonLd}
    ${HEAD_END}`
}

/**
 * Static, crawlable content placed inside #root. React replaces it as soon as the app
 * mounts, but crawlers that do not run JavaScript (and link unfurlers) still get the
 * page heading, summary, breadcrumbs and links to every lesson.
 */
function bodyContent(route: RouteSeo): string {
  const crumbs = breadcrumbs(route)
  const crumbHtml =
    crumbs.length > 1
      ? `<nav aria-label="Breadcrumb"><ol>${crumbs
          .map((c) => `<li><a href="${href(c.path)}">${esc(c.path === '' ? 'Home' : c.heading)}</a></li>`)
          .join('')}</ol></nav>`
      : ''
  const links = routesSeo
    .map((r) => `<li><a href="${href(r.path)}">${esc(r.path === '' ? 'Home' : r.heading)}</a></li>`)
    .join('')
  return `${BODY_START}
      <div class="seo-fallback">
        ${crumbHtml}
        <main>
          <h1>${esc(route.heading)}</h1>
          <p>${esc(route.description)}</p>
          <noscript><p>This lesson includes interactive demos that need JavaScript enabled.</p></noscript>
        </main>
        <nav aria-label="Lessons"><h2>All lessons</h2><ul>${links}</ul></nav>
      </div>
      ${BODY_END}`
}

function replaceBlock(html: string, start: string, end: string, content: string): string {
  const i = html.indexOf(start)
  const j = html.indexOf(end)
  if (i === -1 || j === -1) throw new Error(`seo: markers ${start} / ${end} not found in index.html`)
  return html.slice(0, i) + content + html.slice(j + end.length)
}

function renderRoute(template: string, route: RouteSeo): string {
  let html = replaceBlock(template, HEAD_START, HEAD_END, headTags(route))
  html = replaceBlock(html, BODY_START, BODY_END, bodyContent(route))
  return html
}

function sitemap(lastmod: string): string {
  const urls = routesSeo
    .map(
      (r) => `  <url>
    <loc>${canonicalUrl(r.path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${(r.priority ?? 0.5).toFixed(1)}</priority>
  </url>`,
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`

export function seoPrerender(): Plugin {
  let config: ResolvedConfig
  const home = routesSeo.find((r) => r.path === '')!
  return {
    name: 'seo-prerender',
    configResolved(c) {
      config = c
    },
    // Dev server and the build's index.html both get the home page tags.
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => renderRoute(html, home),
    },
    async closeBundle() {
      if (config.command !== 'build' || config.build.ssr) return
      const outDir = path.resolve(config.root, config.build.outDir)
      const template = await readFile(path.join(outDir, 'index.html'), 'utf8')
      for (const route of routesSeo) {
        if (route.path === '') continue
        // `foo/bar.html` is served at `/foo/bar` by Vercel `cleanUrls` and by `vite preview`.
        const file = path.join(outDir, `${route.path}.html`)
        await mkdir(path.dirname(file), { recursive: true })
        await writeFile(file, renderRoute(template, route))
      }
      const lastmod = new Date().toISOString().slice(0, 10)
      await writeFile(path.join(outDir, 'sitemap.xml'), sitemap(lastmod))
      await writeFile(path.join(outDir, 'robots.txt'), robots)
      config.logger.info(`seo: prerendered ${routesSeo.length} routes, wrote sitemap.xml and robots.txt`)
    },
  }
}
