import { useEffect } from 'react';
import { useRouter } from './router.jsx';
import { observeReveals } from './reveal.js';
import { displayName, profile, serviceById } from './content.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Offer from './pages/Offer.jsx';
import Work from './pages/Work.jsx';
import Contact from './pages/Contact.jsx';
import Legal from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';

function resolve(path) {
  const clean = path.replace(/\/+$/, '') || '/';
  if (clean === '/') return { page: <Home />, title: null };
  const offer = clean.match(/^\/offres\/([^/]+)$/);
  if (offer) {
    const s = serviceById(offer[1]);
    return s ? { page: <Offer service={s} />, title: s.title } : { page: <NotFound />, title: 'Page introuvable' };
  }
  if (clean === '/realisations') return { page: <Work />, title: 'Réalisations' };
  if (clean === '/contact') return { page: <Contact />, title: 'Contact' };
  if (clean === '/mentions-legales') return { page: <Legal />, title: 'Mentions légales' };
  return { page: <NotFound />, title: 'Page introuvable' };
}

export default function App() {
  const { path } = useRouter();
  const { page, title } = resolve(path);
  const base = `${displayName} · ${profile.role}`;

  useEffect(() => observeReveals(), [path]);

  useEffect(() => {
    document.title = title ? `${title} · ${base}` : base;
  }, [title, base]);

  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <Header />
      <main id="contenu" tabIndex={-1}>{page}</main>
      <Footer />
    </>
  );
}
