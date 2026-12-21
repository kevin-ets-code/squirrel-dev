import { useEffect, useRef } from 'react';

// Widget Cloudflare Turnstile (anti-bot, gratuit). Chargé seulement sur la page
// contact, et seulement si VITE_TURNSTILE_SITE_KEY est défini (sinon rien : dev local).
const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;
const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let loading;
function loadScript() {
  if (window.turnstile) return Promise.resolve();
  loading ||= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SCRIPT;
    s.async = true;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
  return loading;
}

export const turnstileEnabled = Boolean(SITE_KEY);

export default function Turnstile({ onToken, resetKey }) {
  const ref = useRef(null);
  const idRef = useRef(null);

  useEffect(() => {
    if (!SITE_KEY) return undefined;
    let cancelled = false;
    loadScript().then(() => {
      if (cancelled || !ref.current) return;
      idRef.current = window.turnstile.render(ref.current, {
        sitekey: SITE_KEY,
        theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
        language: 'fr',
        callback: (t) => onToken(t),
        'expired-callback': () => onToken(''),
        'error-callback': () => onToken(''),
      });
    }).catch(() => onToken(''));
    return () => {
      cancelled = true;
      if (idRef.current != null) window.turnstile?.remove(idRef.current);
      idRef.current = null;
    };
    // resetKey change → nouveau widget (après un envoi)
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!SITE_KEY) return null;
  return <div ref={ref} className="turnstile" />;
}
