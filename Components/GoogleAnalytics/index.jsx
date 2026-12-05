'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import {
  COOKIE_CONSENT_EVENT,
  clearAnalyticsCookies,
  hasAnalyticsConsent,
} from '@/utils/cookieConsent';

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
// Vercel Preview also builds with NODE_ENV=production, so check the Vercel env too.
const IS_PRODUCTION =
  process.env.NODE_ENV === 'production' &&
  (process.env.NEXT_PUBLIC_VERCEL_ENV ?? 'production') === 'production';
const GA_ENABLED = Boolean(GA_ID) && IS_PRODUCTION;

/**
 * GA4 with Consent Mode v2 (basic): gtag.js loads only after the visitor accepts
 * analytics cookies. Declining later turns collection off and deletes the _ga cookies.
 */
export default function GoogleAnalytics() {
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    if (!GA_ENABLED) return undefined;
    setConsented(hasAnalyticsConsent());

    const onChange = (event) => {
      const accepted = event?.detail?.value === 'accepted';
      window[`ga-disable-${GA_ID}`] = !accepted;
      if (typeof window.gtag === 'function') {
        window.gtag('consent', 'update', { analytics_storage: accepted ? 'granted' : 'denied' });
      }
      if (!accepted) clearAnalyticsCookies();
      setConsented(accepted);
    };
    window.addEventListener(COOKIE_CONSENT_EVENT, onChange);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onChange);
  }, []);

  if (!GA_ENABLED || !consented) return null;

  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
window['ga-disable-${GA_ID}'] = false;
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});
gtag('consent', 'update', { analytics_storage: 'granted' });
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
