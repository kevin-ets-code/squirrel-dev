// Rend un texte où *mot* devient un <em> (accent typographique, Fraunces italique).
export default function Emph({ text = '' }) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : part,
  );
}
