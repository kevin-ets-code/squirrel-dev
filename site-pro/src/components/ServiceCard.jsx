import { Link } from '../router.jsx';

export default function ServiceCard({ service }) {
  return (
    <article className="card service-card">
      <h3>{service.title}</h3>
      <p>{service.tagline}</p>
      <p className="muted small">Pour : {service.forWho}</p>
      <Link to={`/offres/${service.id}`} className="card-link">
        En savoir plus <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
