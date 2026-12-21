// Fonction serverless Vercel : POST /api/contact
// Reçoit le formulaire, filtre les bots (champ piège + Cloudflare Turnstile),
// puis envoie la demande par e-mail via l'API transactionnelle Brevo. L'adresse de réception n'est
// jamais exposée au navigateur : elle vit dans les variables d'environnement.
//
// Variables (Vercel → Settings → Environment Variables) :
//   BREVO_API_KEY         clé API Brevo (SMTP & API → Clés API)
//   CONTACT_TO_EMAIL      adresse qui reçoit les demandes
//   CONTACT_FROM_EMAIL    expéditeur vérifié dans Brevo (Expéditeurs, domaines et IP dédiées)
//   CONTACT_FROM_NAME     nom affiché de l'expéditeur (optionnel, défaut "Site prospects")
//   TURNSTILE_SECRET_KEY  clé secrète Turnstile (si absente, la vérification est sautée : dev local)

const LIMITS = { nom: 120, email: 200, offre: 120, app: 300, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (v, max) => String(v ?? '').trim().slice(0, max);
const line = (v, max) => clean(v, max).replace(/[\r\n]+/g, ' ');

async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const data = await r.json().catch(() => ({}));
  return data.success === true;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

  // Champ piège : invisible pour un humain, rempli par les bots. On répond « ok »
  // sans rien envoyer, pour ne pas leur apprendre qu'ils ont été repérés.
  if (b.website) return res.status(200).json({ ok: true });

  const f = {
    nom: line(b.nom, LIMITS.nom),
    email: line(b.email, LIMITS.email),
    offre: line(b.offre, LIMITS.offre),
    app: line(b.app, LIMITS.app),
    message: clean(b.message, LIMITS.message),
  };
  if (!f.nom || !EMAIL_RE.test(f.email) || f.message.length < 10) {
    return res.status(400).json({ error: 'invalid_fields' });
  }

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  if (!(await verifyTurnstile(b.turnstileToken, ip))) {
    return res.status(400).json({ error: 'captcha_failed' });
  }

  const { BREVO_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, CONTACT_FROM_NAME } = process.env;
  if (!BREVO_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    const missing = ['BREVO_API_KEY', 'CONTACT_TO_EMAIL', 'CONTACT_FROM_EMAIL'].filter((k) => !process.env[k]);
    console.error(`[contact] Variables d'environnement manquantes : ${missing.join(', ')} (ajoutées sans redéployer ?)`);
    return res.status(500).json({ error: 'not_configured' });
  }

  const text = [
    `Nom : ${f.nom}`,
    `E-mail : ${f.email}`,
    `Offre : ${f.offre || 'Autre demande'}`,
    f.app ? `Application : ${f.app}` : null,
    '',
    f.message,
  ].filter((l) => l !== null).join('\n');

  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: CONTACT_FROM_NAME || 'Site prospects', email: CONTACT_FROM_EMAIL },
      to: [{ email: CONTACT_TO_EMAIL }],
      replyTo: { email: f.email, name: f.nom },
      subject: `[Site] ${f.offre || 'Autre demande'} · ${f.nom}`,
      textContent: text,
    }),
  });
  if (!r.ok) {
    // Message de Brevo (clé invalide, IP non autorisée, expéditeur non vérifié…) visible dans les logs Vercel.
    const detail = await r.text().catch(() => '');
    console.error(`[contact] Brevo a refusé l'envoi (HTTP ${r.status}) : ${detail.slice(0, 500)}`);
    return res.status(502).json({ error: 'send_failed' });
  }
  return res.status(200).json({ ok: true });
}
