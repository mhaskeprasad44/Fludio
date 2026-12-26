'use client';

import { useEffect } from 'react';
import { SITE } from '@/data/siteConfig';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
    __fludioAnalyticsLoaded?: boolean;
  }
}

/**
 * Loads GTM, GA4, and Microsoft Clarity lazily after first user interaction
 * or browser idle so initial LCP, FCP, and TBT remain unaffected.
 */
export function AnalyticsDeferred() {
  useEffect(() => {
    if (window.__fludioAnalyticsLoaded) return;

    const loadAll = () => {
      if (window.__fludioAnalyticsLoaded) return;
      window.__fludioAnalyticsLoaded = true;

      // Google Tag Manager
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      const gtmScript = document.createElement('script');
      gtmScript.async = true;
      gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${SITE.gtmId}`;
      document.head.appendChild(gtmScript);

      // GA4 gtag.js
      const gaScript = document.createElement('script');
      gaScript.async = true;
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.ga4Id}`;
      document.head.appendChild(gaScript);
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args as unknown as Record<string, unknown>);
      };
      window.gtag('js', new Date());
      window.gtag('config', SITE.ga4Id, { send_page_view: true });

      // Microsoft Clarity
      (function (
        c: Window & Record<string, unknown>,
        l: Document,
        a: string,
        r: string,
        i: string
      ) {
        c[a] =
          c[a] ||
          function (...args: unknown[]) {
            const fn = c[a] as { q?: unknown[] };
            (fn.q = fn.q || []).push(args);
          };
        const t = l.createElement(r) as HTMLScriptElement;
        t.async = true;
        t.src = `https://www.clarity.ms/tag/${i}`;
        const y = l.getElementsByTagName(r)[0];
        y?.parentNode?.insertBefore(t, y);
      })(window as unknown as Window & Record<string, unknown>, document, 'clarity', 'script', SITE.clarityId);
    };

    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
    const onInteract = () => {
      loadAll();
      events.forEach((e) => window.removeEventListener(e, onInteract));
    };
    events.forEach((e) => window.addEventListener(e, onInteract, { passive: true, once: true }));

    const timer = window.setTimeout(loadAll, 3500);
    return () => {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, onInteract));
    };
  }, []);

  return null;
}
