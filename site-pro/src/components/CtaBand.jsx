import { Link } from '../router.jsx';
import { site } from '../content.js';

export default function CtaBand({ offer, title = site.contact.title, text = site.contact.text }) {
  const to = offer ? `/contact?offre=${offer}` : '/contact';
  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link to={to} className="btn btn-light">Me contacter</Link>
      </div>
    </section>
  );
}
