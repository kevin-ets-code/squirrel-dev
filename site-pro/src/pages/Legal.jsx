import { displayName, profile, site } from '../content.js';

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
          Contact : <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <h2>Hébergement</h2>
        <p>{l.host}</p>
        <h2>Données personnelles</h2>
        <p>
          Ce site ne dépose aucun cookie et n'utilise aucun outil de mesure d'audience.
          Le formulaire de contact ouvre votre messagerie : aucune donnée n'est stockée par le site.
          Les e-mails reçus servent uniquement à répondre à votre demande.
        </p>
      </div>
    </section>
  );
}
