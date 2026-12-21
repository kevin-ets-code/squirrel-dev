import { useState } from 'react';
import { useRouter } from '../router.jsx';
import { featuredService, services, site } from '../content.js';
import Emph from '../components/Emph.jsx';
import Turnstile, { turnstileEnabled } from '../components/Turnstile.jsx';
import { Send, Check } from 'lucide-react';

// Le formulaire poste vers /api/contact (fonction Vercel) qui envoie l'e-mail via
// Brevo. Anti-spam : champ piège « website » + Cloudflare Turnstile.
// L'adresse de réception n'apparaît pas sur le site.
const ERRORS = {
  invalid_fields: 'Vérifiez votre nom, votre e-mail et votre message (10 caractères minimum).',
  captcha_failed: 'La vérification anti-robot a échoué. Rechargez la page et réessayez.',
};
const GENERIC = "L'envoi n'a pas abouti. Réessayez dans un instant ou contactez-moi via LinkedIn.";

export default function Contact() {
  const { search } = useRouter();
  const initial = new URLSearchParams(search).get('offre');
  const [offer, setOffer] = useState(services.some((s) => s.id === initial) ? initial : '');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const [token, setToken] = useState('');
  const [resetKey, setResetKey] = useState(0);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setStatus('sending');
    setError('');
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: f.get('nom'),
          email: f.get('email'),
          offre: services.find((s) => s.id === f.get('offre'))?.title || '',
          app: f.get('app') || '',
          message: f.get('message'),
          website: f.get('website'),
          turnstileToken: token,
        }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.ok) throw new Error(data.error || 'send_failed');
      setStatus('sent');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(ERRORS[err.message] || `${GENERIC} (code : ${err.message || 'inconnu'})`);
      setToken('');
      setResetKey((k) => k + 1);
    }
  };

  const blocked = status === 'sending' || (turnstileEnabled && !token);

  return (
    <section className="section">
      <div className="container contact-grid">
        <div>
          <h1 className="hero-in"><Emph text={site.contact.title} /></h1>
          <p className="lead hero-in">{site.contact.text}</p>
        </div>
        {status === 'sent' ? (
          <div className="card form-done hero-in" role="status">
            <Check size={28} strokeWidth={1.5} aria-hidden="true" />
            <h2 className="h3">Message envoyé</h2>
            <p className="muted">Merci, je reviens vers vous très vite.</p>
          </div>
        ) : (
          <form className="card form hero-in" onSubmit={onSubmit} noValidate={false}>
            <label>
              Nom
              <input name="nom" autoComplete="name" required maxLength={120} />
            </label>
            <label>
              E-mail
              <input name="email" type="email" autoComplete="email" required maxLength={200} />
            </label>
            <label>
              Offre
              <select name="offre" value={offer} onChange={(e) => setOffer(e.target.value)}>
                <option value="">Autre demande</option>
                {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
              </select>
            </label>
            {offer === featuredService.id && (
              <label>
                {site.contact.auditLabel}
                <input name="app" type="url" placeholder="https://" maxLength={300} />
              </label>
            )}
            <label>
              Votre besoin
              <textarea name="message" rows={5} required minLength={10} maxLength={5000} />
            </label>
            {/* Champ piège : caché aux humains et aux lecteurs d'écran, rempli par les bots. */}
            <div className="hp" aria-hidden="true">
              <label>
                Site web
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <Turnstile onToken={setToken} resetKey={resetKey} />
            <button type="submit" className="btn btn-primary btn-block" disabled={blocked}>
              {status === 'sending' ? 'Envoi…' : 'Envoyer'} <Send size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
            {status === 'error' && <p className="form-error" role="alert">{error}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
