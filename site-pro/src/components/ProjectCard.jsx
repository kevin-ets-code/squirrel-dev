import { cleanTitle, webUrl } from '../content.js';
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
        <ul className="ticks">
          {highlights.slice(0, 3).map((h) => <li key={h}>{h}</li>)}
        </ul>
      )}
      {detailed && <ToolChips ids={project.stack} />}
      {url && (
        <a className="card-link" href={url} target="_blank" rel="noreferrer">
          Voir le site <span aria-hidden="true">↗</span>
        </a>
      )}
    </article>
  );
}
