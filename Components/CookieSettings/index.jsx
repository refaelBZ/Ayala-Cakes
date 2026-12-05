'use client';

import { useEffect, useState } from 'react';
import Button from '@/Components/Button';
import {
  COOKIE_CONSENT_EVENT,
  getCookieConsent,
  setCookieConsent,
} from '@/utils/cookieConsent';
import styles from './style.module.scss';

const STATUS_TEXT = {
  accepted: 'כרגע אישרת עוגיות אנליטיקה.',
  declined: 'כרגע סירבת לעוגיות אנליטיקה.',
};

/** Lets a visitor change the cookie-banner choice later (shown on the privacy page). */
export default function CookieSettings() {
  const [consent, setConsent] = useState(null);

  useEffect(() => {
    setConsent(getCookieConsent());
    const onChange = (event) => setConsent(event?.detail?.value ?? null);
    window.addEventListener(COOKIE_CONSENT_EVENT, onChange);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onChange);
  }, []);

  return (
    <div className={styles.settings}>
      <p aria-live="polite">{STATUS_TEXT[consent] || 'עדיין לא בחרת אם לאשר עוגיות אנליטיקה.'}</p>
      <div className={styles.actions}>
        <Button
          onClick={() => setCookieConsent('accepted')}
          disabled={consent === 'accepted'}
        >
          אישור עוגיות אנליטיקה
        </Button>
        <Button
          variant="secondary"
          onClick={() => setCookieConsent('declined')}
          disabled={consent === 'declined'}
        >
          סירוב
        </Button>
      </div>
    </div>
  );
}
