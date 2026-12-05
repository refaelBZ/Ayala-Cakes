export const COOKIE_CONSENT_KEY = 'cookie_consent';
export const COOKIE_CONSENT_EVENT = 'cookie-consent-changed';

/** @returns {'accepted' | 'declined' | null} */
export function getCookieConsent() {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (value === 'accepted' || value === 'declined') return value;
  } catch {
    // localStorage may be blocked
  }
  return null;
}

/** @param {'accepted' | 'declined'} value */
export function setCookieConsent(value) {
  if (typeof window === 'undefined') return;
  if (value !== 'accepted' && value !== 'declined') return;
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
    window.dispatchEvent(
      new CustomEvent(COOKIE_CONSENT_EVENT, { detail: { value } })
    );
  } catch {
    // ignore write failures
  }
}

export function hasAnalyticsConsent() {
  return getCookieConsent() === 'accepted';
}

/** Delete Google Analytics cookies (_ga, _ga_<ID>) on this host and its parent domain. */
export function clearAnalyticsCookies() {
  if (typeof document === 'undefined') return;
  const host = window.location.hostname;
  const domains = ['', host, `.${host.replace(/^www\./, '')}`];
  for (const pair of document.cookie.split(';')) {
    const name = pair.split('=')[0].trim();
    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`;
    }
  }
}
