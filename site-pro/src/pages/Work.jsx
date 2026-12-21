import { sortedProjects } from '../content.js';
import ProjectCard from '../components/ProjectCard.jsx';
import CtaBand from '../components/CtaBand.jsx';

export default function Work() {
  const groups = [
    { key: 'pro', title: 'Pour des clients' },
    { key: 'perso', title: 'Projets personnels' },
  ];
  return (
    <>
      <section className="hero hero-sm">
        <div className="container">
          <h1 className="hero-in">Réalisations</h1>
          <p className="lead hero-in">Des sites et des applications en ligne, pour des clients et pour moi.</p>
        </div>
      </section>
      {groups.map((g) => {
        const items = sortedProjects.filter((p) => p.type === g.key);
        if (!items.length) return null;
        return (
          <section key={g.key} className="section">
            <div className="container reveal">
              <h2>{g.title}</h2>
              <div className="grid grid-3">
                {items.map((p) => <ProjectCard key={p.id} project={p} detailed />)}
              </div>
            </div>
          </section>
        );
      })}
      <CtaBand />
    </>
  );
}
