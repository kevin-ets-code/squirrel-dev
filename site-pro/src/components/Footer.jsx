import { Link } from '../router.jsx';
import { displayName, profile, site } from '../content.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">{displayName}</p>
          <p className="muted">{profile.role} · {profile.location}</p>
        </div>
        <ul className="footer-links">
          <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={site.portfolioUrl} target="_blank" rel="noreferrer">Portfolio technique</a></li>
          <li><Link to="/mentions-legales">Mentions légales</Link></li>
        </ul>
      </div>
    </footer>
  );
}
