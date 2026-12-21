import { useState } from 'react';
import { useRouter } from '../router.jsx';
import { featuredService, profile, services, site } from '../content.js';
import Emph from '../components/Emph.jsx';
import { Send } from 'lucide-react';

// Pas de backend : le formulaire prépare un e-mail dans la messagerie du visiteur.
// À remplacer par un service de formulaire (Formspree, Tally…) quand Kevin aura choisi.
export default function Contact() {
  const { search } = useRouter();
  const initial = new URLSearchParams(search).get('offre');
  const [offer, setOffer] = useState(services.some((s) => s.id === initial) ? initial : '');
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const title = services.find((s) => s.id === f.get('offre'))?.title || 'Autre demande';
    const lines = [
      `Nom : ${f.get('nom')}`,
      `E-mail : ${f.get('email')}`,
      `Offre : ${title}`,
      f.get('app') ? `Application : ${f.get('app')}` : null,
      '',
      f.get('message'),
    ].filter((l) => l !== null);
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(`[Site] ${title}`)}&body=${encodeURIComponent(lines.join('\n'))}`;
    window.location.href = href;
    setSent(true);
  };

  return (
    <section className="section">
      <div className="container contact-grid">
        <div>
          <h1 className="hero-in"><Emph text={site.contact.title} /></h1>
          <p className="lead">{site.contact.text}</p>
          <p>
            Vous préférez écrire directement ?{' '}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <form className="card form hero-in" onSubmit={onSubmit}>
          <label>
            Nom
            <input name="nom" autoComplete="name" required />
          </label>
          <label>
            E-mail
            <input name="email" type="email" autoComplete="email" required />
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
              <input name="app" type="url" placeholder="https://" />
            </label>
          )}
          <label>
            Votre besoin
            <textarea name="message" rows={5} required />
          </label>
          <button type="submit" className="btn btn-primary btn-block">Envoyer <Send size={16} strokeWidth={1.75} aria-hidden="true" /></button>
          {sent && (
            <p className="muted small" role="status">
              Votre messagerie s'est ouverte avec le message prêt à envoyer. Sinon, écrivez à {profile.email}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
