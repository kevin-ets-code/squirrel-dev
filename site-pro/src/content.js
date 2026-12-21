// Contenu du site prospects.
// Projets, services, outils et profil viennent des JSON du portfolio (../../src),
// source unique partagée : rien n'est dupliqué ici. Le texte propre à ce site
// (accroche, étapes, mentions) vit dans ./site.json.
import portfolio from '../../src/projects.json';
import services from '../../src/services.json';
import tools from '../../src/tools.json';
import site from './site.json';

export { site, services, tools };
export const profile = portfolio.profile;
export const projects = portfolio.projects;

// "Site vitrine -- Karine de Leusse" → "Site vitrine · Karine de Leusse"
export const cleanTitle = (t = '') => t.replace(/\s+(--|—)\s+/g, ' · ');

// "2020 — aujourd'hui" → "2020 – aujourd'hui" (tiret court d'intervalle)
export const cleanPeriod = (t = '') => t.replace(/\s*—\s*/g, ' – ');

export const featuredService = services.find((s) => s.featured) || services[0];
export const otherServices = services.filter((s) => s !== featuredService);
export const serviceById = (id) => services.find((s) => s.id === id);

export const projectById = (id) => projects.find((p) => p.id === id);
export const webUrl = (p) => p.platforms?.find((x) => x.store === 'web' && x.url)?.url;

// Réalisations clients d'abord (type pro), puis projets perso ; plus récent en premier.
export const sortedProjects = [...projects].sort(
  (a, b) => (a.type === b.type ? b.year - a.year : a.type === 'pro' ? -1 : 1),
);

export const toolLabel = (id) => tools[id]?.label || id;

// "Kevin NICOLAS" → "Kevin Nicolas"
export const displayName = profile.name
  .split(' ')
  .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
  .join(' ');
