import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Le contenu (projets, services, outils, profil) est lu depuis ../src/*.json,
// partagé avec le portfolio IDE : on autorise le serveur de dev à servir le dossier parent.
export default defineConfig({
  plugins: [react()],
  server: { fs: { allow: ['..'] } },
});
