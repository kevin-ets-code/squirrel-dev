import { tools, toolLabel } from '../content.js';

// Pastilles d'outils (ids → labels via tools.json). Rien si la liste est vide.
export default function ToolChips({ ids = [] }) {
  if (!ids.length) return null;
  return (
    <ul className="chips" aria-label="Outils">
      {ids.map((id) => (
        <li key={id} className="chip">
          <span className="chip-dot" style={{ background: tools[id]?.color || 'var(--muted)' }} aria-hidden="true" />
          {toolLabel(id)}
        </li>
      ))}
    </ul>
  );
}
