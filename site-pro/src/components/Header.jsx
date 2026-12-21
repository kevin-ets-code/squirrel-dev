import { useState } from 'react';
import { Link, useRouter } from '../router.jsx';
import { displayName, featuredService, site } from '../content.js';
import ThemeToggle from './ThemeToggle.jsx';
import { Menu, X } from 'lucide-react';

const NAV = [
  { to: '/#offres', label: 'Offres' },
  { to: '/realisations', label: 'Réalisations' },
  { to: '/#a-propos', label: 'À propos' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { path } = useRouter();
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={close}>
          {displayName}
        </Link>
        <div className="header-tools">
        <ThemeToggle />
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={18} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={18} strokeWidth={1.5} aria-hidden="true" />}
        </button>
        </div>
        <nav id="nav" className={'nav' + (open ? ' is-open' : '')} aria-label="Navigation principale">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="nav-link"
              aria-current={path === n.to ? 'page' : undefined}
              onClick={close}
            >
              {n.label}
            </Link>
          ))}
          <Link to={`/contact?offre=${featuredService.id}`} className="btn btn-primary btn-sm" onClick={close}>
            {site.hero.primaryCta}
          </Link>
        </nav>
      </div>
    </header>
  );
}
