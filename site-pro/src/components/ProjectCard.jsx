import { ArrowUpRight } from 'lucide-react';
import { cleanTitle, webUrl } from '../content.js';
import Ticks from './Ticks.jsx';
import ToolChips from './ToolChips.jsx';

export default function ProjectCard({ project, detailed = false }) {
  const url = webUrl(project);
  const highlights = project.highlights || [];
  return (
    <article className="card project-card">
      <p className="card-meta">
        {project.type === 'pro' ? 'Client' : 'Projet personnel'} · {project.year}
      </p>
      <h3>{cleanTitle(project.title)}</h3>
      <p>{project.oneliner}</p>
      {detailed && highlights.length > 0 && (
        <Ticks items={highlights.slice(0, 3)} />
      )}
      {detailed && <ToolChips ids={project.stack} />}
      {url && (
        <a className="card-link" href={url} target="_blank" rel="noreferrer">
          Voir le site <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </a>
      )}
    </article>
  );
}
