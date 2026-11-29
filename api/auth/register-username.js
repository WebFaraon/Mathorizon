'use strict';
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://tfflpivehrrzmklvcyhe.supabase.co';
const USERNAME_DOMAIN = 'mathorizon.local';

/* Creates an auth account for students without a real email address, using a
   pseudo-email (username@mathorizon.local) so Supabase's email/password auth
   still works. Requires the service-role key (admin API) so we can mark the
   account confirmed immediately — a real confirmation email could never be
   delivered to that fake domain. */
module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST')    { res.status(405).json({ error: 'Method not allowed' }); return; }

  try {
    const { username, password, full_name, role } = req.body || {};
    const cleanUsername = String(username || '').trim().toLowerCase();
    const cleanName      = String(full_name || '').trim();

    if (!/^[a-z0-9_]{3,20}$/.test(cleanUsername)) {
      res.status(400).json({ error: 'Numele de utilizator trebuie să aibă 3-20 caractere: litere mici, cifre sau „_”.' });
      return;
    }
    if (!cleanName || cleanName.length > 100) {
      res.status(400).json({ error: 'Numele complet este obligatoriu (cel mult 100 de caractere).' });
      return;
    }
    if (!password || String(password).length < 8 || String(password).length > 72) {
      res.status(400).json({ error: 'Parola trebuie să aibă între 8 și 72 de caractere.' });
      return;
    }

    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!serviceKey) {
      res.status(500).json({ error: 'Înregistrarea cu nume de utilizator nu este configurată pe server.' });
      return;
    }

    const safeRole = role === 'profesor' || role === 'manager' ? role : 'elev';
    const pseudoEmail = `${cleanUsername}@${USERNAME_DOMAIN}`;
    const admin = createClient(SUPABASE_URL, serviceKey);

    const { error } = await admin.auth.admin.createUser({
      email: pseudoEmail,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: cleanName,
        name_order: 'np',
        role: safeRole,
        username: cleanUsername,
        is_username_account: true
      }
    });

    if (error) {
      const isDuplicate = /already.*registered|already been registered/i.test(error.message || '');
      if (!isDuplicate) console.error('[register-username]', error.message);
      res.status(400).json({ error: isDuplicate ? 'Acest nume de utilizator este deja folosit.' : 'Contul nu a putut fi creat. Încearcă din nou sau alege altă parolă.' });
      return;
    }

    res.status(200).json({ ok: true, email: pseudoEmail });
  } catch (e) {
    console.error('[register-username]', e && e.message);
    res.status(500).json({ error: 'Eroare de server. Încearcă din nou.' });
  }
};
