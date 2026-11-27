import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  SITE_NAME,
  canonicalUrl,
  fullTitle,
  getRouteSeo,
  structuredData,
} from '../config/seo'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function setCanonical(href: string | null) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!href) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  el.href = href
}

function setJsonLd(data: object[]) {
  document.head.querySelectorAll('script[data-seo="jsonld"]').forEach((el) => el.remove())
  for (const item of data) {
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.dataset.seo = 'jsonld'
    el.textContent = JSON.stringify(item)
    document.head.appendChild(el)
  }
}

/**
 * Keeps <head> in sync with the current route on client-side navigation.
 * The same tags are written into each prerendered HTML file at build time
 * (see `seoPrerender` in vite.config.ts), so this only updates existing tags.
 */
export function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const route = getRouteSeo(pathname)
    if (!route) {
      document.title = `Page not found | ${SITE_NAME}`
      setMeta('name', 'robots', 'noindex, follow')
      setCanonical(null)
      setJsonLd([])
      return
    }
    const title = fullTitle(route)
    const url = canonicalUrl(route.path)
    document.title = title
    setMeta('name', 'description', route.description)
    setMeta('name', 'keywords', route.keywords.join(', '))
    setMeta('name', 'robots', 'index, follow')
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', route.description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:type', route.path === '' ? 'website' : 'article')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', route.description)
    setCanonical(url)
    setJsonLd(structuredData(route))
  }, [pathname])

  return null
}
