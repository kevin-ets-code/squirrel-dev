import { useEffect, useState } from 'react';

// Adresse stockée à l'envers (site.json → legal.emailReversed = [utilisateur, domaine])
// et assemblée seulement dans le navigateur, après montage : elle n'apparaît en clair
// ni dans le JSON, ni dans le bundle, ni dans le HTML initial (frein aux robots).
const flip = (s) => [...s].reverse().join('');

export default function ObfuscatedEmail({ parts }) {
  const [email, setEmail] = useState('');
  useEffect(() => {
    if (Array.isArray(parts) && parts.length === 2) setEmail(`${flip(parts[0])}@${flip(parts[1])}`);
  }, [parts]);
  if (!email) return <span>[e-mail affiché avec JavaScript]</span>;
  return <a href={`mailto:${email}`}>{email}</a>;
}
