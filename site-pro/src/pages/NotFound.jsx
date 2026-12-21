import { Link } from '../router.jsx';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container prose">
        <h1>Page introuvable</h1>
        <p>Cette page n'existe pas ou a été déplacée.</p>
        <Link to="/" className="btn btn-primary">Retour à l'accueil</Link>
      </div>
    </section>
  );
}
