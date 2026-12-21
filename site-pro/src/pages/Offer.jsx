import { Link } from '../router.jsx';
import { projectById, site } from '../content.js';
import ToolChips from '../components/ToolChips.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Ticks from '../components/Ticks.jsx';
import { ArrowRight } from 'lucide-react';

export default function Offer({ service: s }) {
  const related = (s.relatedProjects || []).map(projectById).filter(Boolean);
  return (
    <>
      <section className="hero hero-sm">
        <div className="container">
          <p className="eyebrow"><Link to="/#offres">Offres</Link></p>
          <h1 className="hero-in">{s.title}</h1>
          <p className="lead hero-in">{s.tagline}</p>
        </div>
      </section>
      <section className="section">
        <div className="container offer-grid reveal">
          <div>
            <p>{s.description}</p>
            <h2 className="h3">Ce qui est inclus</h2>
            <Ticks items={s.deliverables} />
          </div>
          <aside className="card offer-aside">
            <p className="card-meta">Pour qui</p>
            <p>{s.forWho}</p>
            {s.stack.length > 0 && (
              <>
                <p className="card-meta">Outils</p>
                <ToolChips ids={s.stack} />
              </>
            )}
            <p className="card-meta">Tarif</p>
            <p className="price">{site.pricing}</p>
            <Link to={`/contact?offre=${s.id}`} className="btn btn-primary btn-block">
              {s.featured ? site.hero.primaryCta : 'Demander un devis'} <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section alt">
          <div className="container reveal">
            <h2>Exemple de réalisation</h2>
            <div className="grid grid-3">
              {related.map((p) => <ProjectCard key={p.id} project={p} />)}
            </div>
          </div>
        </section>
      )}
      <CtaBand offer={s.id} />
    </>
  );
}
