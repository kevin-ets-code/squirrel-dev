import { displayName, site } from '../content.js';
import ObfuscatedEmail from '../components/ObfuscatedEmail.jsx';
import { Link } from '../router.jsx';

export default function Legal() {
  const l = site.legal;
  return (
    <section className="section">
      <div className="container prose">
        <h1>Mentions légales</h1>
        <h2>Éditeur</h2>
        <p>
          {displayName}, {l.status}<br />
          SIRET : {l.siret}<br />
          {l.address}<br />
          E-mail : <ObfuscatedEmail parts={l.emailReversed} /><br />
          Contact : <Link to="/contact">formulaire de contact</Link>
        </p>
        <h2>Hébergement</h2>
        <p>{l.host}</p>
        <h2>Données personnelles</h2>
        <p>
          Ce site n'utilise aucun outil de mesure d'audience ni cookie publicitaire.
          Les informations saisies dans le formulaire de contact (nom, e-mail, message) me sont
          transmises par e-mail via le service Brevo (société française) et ne sont pas stockées par le site.
          Elles servent uniquement à répondre à votre demande. Le formulaire est protégé
          contre les robots par Cloudflare Turnstile.
        </p>
      </div>
    </section>
  );
}
