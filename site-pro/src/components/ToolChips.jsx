import { toolLabel } from '../content.js';

// Pastilles d'outils (ids → labels via tools.json). Rien si la liste est vide.
export default function ToolChips({ ids = [] }) {
  if (!ids.length) return null;
  return (
    <ul className="chips" aria-label="Outils">
      {ids.map((id) => (
        <li key={id} className="chip">
          {toolLabel(id)}
        </li>
      ))}
    </ul>
  );
}
