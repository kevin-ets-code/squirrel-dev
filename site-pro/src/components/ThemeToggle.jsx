import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

// Sombre par défaut ; le choix du visiteur est gardé en localStorage (pref:theme).
// Le thème initial est posé avant le rendu par le script inline d'index.html (pas de flash).
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0d0c0a' : '#f5f1e8');
    try { localStorage.setItem('pref:theme', theme); } catch { /* stockage indisponible */ }
  }, [theme]);

  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(next)}
      aria-label={next === 'light' ? 'Passer en mode clair' : 'Passer en mode sombre'}
      title={next === 'light' ? 'Mode clair' : 'Mode sombre'}
    >
      {theme === 'dark' ? <Sun size={17} strokeWidth={1.5} aria-hidden="true" /> : <Moon size={17} strokeWidth={1.5} aria-hidden="true" />}
    </button>
  );
}
