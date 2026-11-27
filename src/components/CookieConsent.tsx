import { setConsent, useConsentState } from '../lib/analytics'
import './CookieConsent.css'

export function CookieConsent() {
  const { consent, bannerOpen } = useConsentState()
  if (!bannerOpen) return null

  return (
    <div className="cookie-consent" role="dialog" aria-live="polite" aria-label="Cookie consent">
      <p>
        We use Google Analytics cookies to understand which lessons are useful and improve
        the site. They are only set if you accept. You can change your mind any time from
        “Cookie settings” in the menu.
        {consent && (
          <span className="cookie-consent-current">
            {' '}Current choice: {consent === 'granted' ? 'accepted' : 'declined'}.
          </span>
        )}
      </p>
      <div className="cookie-consent-actions">
        <button type="button" className="cookie-btn cookie-btn-secondary" onClick={() => setConsent('denied')}>
          Decline
        </button>
        <button type="button" className="cookie-btn cookie-btn-primary" onClick={() => setConsent('granted')}>
          Accept
        </button>
      </div>
    </div>
  )
}
