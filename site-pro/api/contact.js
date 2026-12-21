// Fonction serverless Vercel : POST /api/contact
// Reçoit le formulaire, filtre les bots (champ piège + Cloudflare Turnstile),
// puis envoie la demande par e-mail via Resend. L'adresse de réception n'est
// jamais exposée au navigateur : elle vit dans les variables d'environnement.
//
// Variables (Vercel → Settings → Environment Variables) :
//   RESEND_API_KEY        clé API Resend
//   CONTACT_TO_EMAIL      adresse qui reçoit les demandes
//   CONTACT_FROM_EMAIL    expéditeur vérifié chez Resend, ex. "Site <contact@squirrel-dev.fr>"
//                         (par défaut "onboarding@resend.dev", qui n'envoie qu'à l'adresse du compte Resend)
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

  const { RESEND_API_KEY, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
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

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || 'Site prospects <onboarding@resend.dev>',
      to: [CONTACT_TO_EMAIL],
      reply_to: f.email,
      subject: `[Site] ${f.offre || 'Autre demande'} · ${f.nom}`,
      text,
    }),
  });
  if (!r.ok) return res.status(502).json({ error: 'send_failed' });
  return res.status(200).json({ ok: true });
}
