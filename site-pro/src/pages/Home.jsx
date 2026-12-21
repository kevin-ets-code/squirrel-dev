import { Link } from '../router.jsx';
import {
  cleanPeriod, displayName, featuredService, otherServices, profile, site, sortedProjects,
} from '../content.js';
import ServiceCard from '../components/ServiceCard.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import ToolChips from '../components/ToolChips.jsx';
import CtaBand from '../components/CtaBand.jsx';
import Emph from '../components/Emph.jsx';
import Ticks from '../components/Ticks.jsx';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const f = featuredService;
  const clientWork = sortedProjects.filter((p) => p.type === 'pro').slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow hero-in">{site.hero.eyebrow}</p>
          <h1 className="hero-in"><Emph text={site.hero.title} /></h1>
          <p className="lead hero-in">{site.hero.subtitle}</p>
          <div className="actions hero-in">
            <Link to={`/contact?offre=${f.id}`} className="btn btn-primary">{site.hero.primaryCta} <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" /></Link>
            <Link to="/#offres" className="btn btn-ghost">{site.hero.secondaryCta}</Link>
          </div>
        </div>
      </section>

      <section className="section featured" aria-labelledby="featured-title">
        <div className="container featured-grid reveal">
          <div>
            <p className="eyebrow"><span className="num">01</span>Offre phare</p>
            <h2 id="featured-title">{f.title}</h2>
            <p>{site.featuredIntro}</p>
            <p className="muted">Pour : {f.forWho}</p>
            <ToolChips ids={f.stack} />
            <p className="price">{site.pricing}</p>
            <div className="actions">
              <Link to={`/contact?offre=${f.id}`} className="btn btn-primary">{site.hero.primaryCta} <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" /></Link>
              <Link to={`/offres/${f.id}`} className="btn btn-ghost">Détail de l'audit</Link>
            </div>
          </div>
          <div className="card">
            <h3>Ce que je vérifie</h3>
            <Ticks items={f.deliverables} />
          </div>
        </div>
      </section>

      <section className="section" id="offres" aria-labelledby="offres-title">
        <div className="container reveal">
          <p className="eyebrow"><span className="num">02</span>Offres</p>
          <h2 id="offres-title">Les autres offres</h2>
          <div className={`grid ${otherServices.length % 2 === 0 ? 'grid-2' : 'grid-3'}`}>
            {otherServices.map((s) => <ServiceCard key={s.id} service={s} />)}
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="promesses-title">
        <div className="container reveal">
          <p className="eyebrow"><span className="num">03</span>Approche</p>
          <h2 id="promesses-title">Pourquoi travailler avec moi</h2>
          <div className="grid grid-3">
            {site.promises.map((p) => (
              <div key={p.title} className="promise">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="realisations-title">
        <div className="container reveal">
          <div className="section-head">
            <div>
              <p className="eyebrow"><span className="num">04</span>Réalisations</p>
              <h2 id="realisations-title">Réalisations clients</h2>
            </div>
            <Link to="/realisations" className="card-link">Toutes les réalisations <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" /></Link>
          </div>
          <div className="grid grid-3">
            {clientWork.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="methode-title">
        <div className="container reveal">
          <p className="eyebrow"><span className="num">05</span>Méthode</p>
          <h2 id="methode-title">Comment je travaille</h2>
          <ol className="steps">
            {site.process.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="a-propos" aria-labelledby="apropos-title">
        <div className="container about reveal">
          <div>
            <p className="eyebrow"><span className="num">06</span>À propos</p>
            <h2 id="apropos-title">{displayName}</h2>
            <p className="lead">{profile.tagline}</p>
          </div>
          <ol className="timeline">
            {profile.experiences.map((e) => (
              <li key={e.period}>
                <p className="card-meta">{cleanPeriod(e.period)}</p>
                <h3>{e.role}</h3>
                <p className="muted small">{e.context}</p>
                <p>{e.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand offer={f.id} />
    </>
  );
}
