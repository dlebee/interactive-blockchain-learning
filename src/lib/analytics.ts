/**
 * Google Analytics 4, loaded only after the visitor accepts analytics cookies.
 *
 * Nothing is requested from Google until consent is granted. The choice is stored in
 * localStorage and can be changed later from "Cookie settings" in the sidebar.
 * Page views on client-side navigation are tracked by GA4 enhanced measurement
 * ("page changes based on browser history events"), so no manual page_view calls are needed.
 */
import { useSyncExternalStore } from 'react'

export const GA_MEASUREMENT_ID = 'G-VFRGJMHVCN'

export type Consent = 'granted' | 'denied'

interface ConsentState {
  consent: Consent | null
  bannerOpen: boolean
}

const STORAGE_KEY = 'ibl-analytics-consent'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

function readStored(): Consent | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

function writeStored(c: Consent) {
  try {
    localStorage.setItem(STORAGE_KEY, c)
  } catch {
    // Storage blocked: the choice applies to this page view only.
  }
}

/** Skip analytics in dev and local previews so test traffic stays out of reports. */
function analyticsEnabled(): boolean {
  if (!import.meta.env.PROD) return false
  const host = window.location.hostname
  return host !== 'localhost' && host !== '127.0.0.1' && host !== '[::1]'
}

let state: ConsentState = (() => {
  const consent = readStored()
  return { consent, bannerOpen: consent === null }
})()
const listeners = new Set<() => void>()

function setState(next: ConsentState) {
  state = next
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

let loaded = false

function loadAnalytics() {
  if (loaded || !analyticsEnabled()) return
  loaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // gtag.js expects the `arguments` object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('js', new Date())
  window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.appendChild(script)
}

/** Remove GA cookies after consent is withdrawn. */
function clearAnalyticsCookies() {
  const domains = ['', window.location.hostname, `.${window.location.hostname}`]
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim()
    if (name === '_ga' || name.startsWith('_ga_')) {
      for (const domain of domains) {
        document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`
      }
    }
  }
}

export function setConsent(consent: Consent) {
  writeStored(consent)
  if (consent === 'granted') {
    loadAnalytics()
    window.gtag?.('consent', 'update', { analytics_storage: 'granted' })
  } else {
    window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
    clearAnalyticsCookies()
  }
  setState({ consent, bannerOpen: false })
}

export function openCookieSettings() {
  setState({ ...state, bannerOpen: true })
}

export function useConsentState(): ConsentState {
  return useSyncExternalStore(subscribe, () => state)
}

/** Call once at startup: loads GA right away for visitors who already accepted. */
export function initAnalytics() {
  if (state.consent === 'granted') loadAnalytics()
}
