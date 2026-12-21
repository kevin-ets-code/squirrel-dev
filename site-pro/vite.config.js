import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Le contenu (projets, services, outils, profil) est lu depuis ../src/*.json,
// partagé avec le portfolio IDE : on autorise le serveur de dev à servir le dossier parent.
// L'adresse e-mail du profil ne doit pas finir dans le bundle de ce site (anti-spam) :
// on la retire de projects.json au moment de l'import. Le contact passe par /api/contact.
const stripProfileEmail = {
  name: 'strip-profile-email',
  enforce: 'pre',
  transform(code, id) {
    if (!id.replace(/\\/g, '/').endsWith('/src/projects.json')) return null;
    const data = JSON.parse(code);
    if (data.profile) delete data.profile.email;
    return { code: JSON.stringify(data), map: null };
  },
};

export default defineConfig({
  plugins: [stripProfileEmail, react()],
  server: { fs: { allow: ['..'] } },
});
