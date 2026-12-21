import { Check } from 'lucide-react';

// Liste à coches (icône Lucide), utilisée pour les prestations et points forts.
export default function Ticks({ items = [] }) {
  if (!items.length) return null;
  return (
    <ul className="ticks">
      {items.map((t) => (
        <li key={t}>
          <Check className="ticks-icon" size={16} strokeWidth={2} aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
