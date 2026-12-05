'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  COOKIE_CONSENT_EVENT,
  getCookieConsent,
  setCookieConsent,
} from '@/utils/cookieConsent';
import styles from './style.module.scss';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getCookieConsent() == null) {
      setVisible(true);
    }
    // A choice made elsewhere (cookie settings on the privacy page) closes the banner.
    const onChange = () => setVisible(false);
    window.addEventListener(COOKIE_CONSENT_EVENT, onChange);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onChange);
  }, []);

  const choose = (value) => {
    setCookieConsent(value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className={styles.banner}
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
    >
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p id="cookie-consent-title" className={styles.title}>
            עוגיות באתר
          </p>
          <p id="cookie-consent-desc" className={styles.text}>
            אנחנו משתמשים בעוגיות חיוניות להתחברות לניהול האתר, ובעוגיות אנליטיקה
            אופציונליות (כולל Google Analytics) לספירת ביקורים וצפיות. אפשר לאשר או
            לסרב, ולשנות את הבחירה בכל עת ב
            <Link href="/privacy">מדיניות הפרטיות</Link>.
          </p>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.accept}
            onClick={() => choose('accepted')}
          >
            אישור
          </button>
          <button
            type="button"
            className={styles.decline}
            onClick={() => choose('declined')}
          >
            סירוב
          </button>
        </div>
      </div>
    </div>
  );
}
