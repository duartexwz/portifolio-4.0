/**
 * Google Analytics (GA4) bootstrap.
 * Set VITE_GA_MEASUREMENT_ID in your .env to enable.
 * Analytics só é carregado após consentimento explícito do usuário (LGPD).
 */
const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;
const CONSENT_KEY = 'md_cookie_consent_v1';

let initialized = false;

export function getAnalyticsConsent() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.status === 'accepted' || parsed?.status === 'rejected' ? parsed : null;
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent() {
  return getAnalyticsConsent()?.status === 'accepted';
}

export function setAnalyticsConsent(status) {
  if (typeof window === 'undefined') return;
  const value = {
    status: status === 'accepted' ? 'accepted' : 'rejected',
    updatedAt: new Date().toISOString(),
  };
  window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent('analytics-consent-change', { detail: value }));

  if (value.status === 'accepted') {
    initGoogleAnalytics();
    trackPageView(`${window.location.pathname}${window.location.search}${window.location.hash}`);
  }
}

export function initGoogleAnalytics() {
  if (initialized || !MEASUREMENT_ID || typeof window === 'undefined') return;
  if (!hasAnalyticsConsent()) return;
  if (window.gtag) {
    initialized = true;
    return;
  }

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, {
    send_page_view: false, // SPA: page views are tracked on route changes
  });

  initialized = true;
}

export function trackPageView(path) {
  if (!MEASUREMENT_ID || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_title: document.title,
    page_location: window.location.href,
    page_path: path,
  });
}

export function getMeasurementId() {
  return MEASUREMENT_ID;
}
