import { useState } from 'react';
import { Link, useRouter } from '../router.jsx';
import { displayName, featuredService, site } from '../content.js';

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
          <span className="brand-mark" aria-hidden="true">K</span>
          {displayName}
        </Link>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((o) => !o)}
        >
          Menu
        </button>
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
