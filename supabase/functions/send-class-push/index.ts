import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL         = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const VAPID_PUBLIC_KEY     = Deno.env.get('VAPID_PUBLIC_KEY')!;
const VAPID_PRIVATE_KEY    = Deno.env.get('VAPID_PRIVATE_KEY')!;
const VAPID_SUBJECT        = 'mailto:bivoldragos6@gmail.com';

const corsHeaders = {
  'Access-Control-Allow-Origin':  '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

/* ── Helpers ───────────────────────────────────────────────────── */
function b64url(buf: Uint8Array | ArrayBuffer): string {
  const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = '';
  for (const x of b) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64urlDecode(s: string): Uint8Array {
  const pad = '='.repeat((4 - s.length % 4) % 4);
  return Uint8Array.from(atob((s + pad).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
}

function concat(...arrays: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(arrays.reduce((n, a) => n + a.length, 0));
  let i = 0;
  for (const a of arrays) { out.set(a, i); i += a.length; }
  return out;
}

/* ── VAPID JWT (ES256) ─────────────────────────────────────────── */
async function vapidAuth(endpoint: string): Promise<string> {
  const { origin } = new URL(endpoint);
  const hdr = b64url(new TextEncoder().encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const pld = b64url(new TextEncoder().encode(JSON.stringify({
    aud: origin, exp: Math.floor(Date.now() / 1000) + 3600, sub: VAPID_SUBJECT,
  })));

  // Import private key via JWK — works with raw base64url P-256 key from web-push CLI
  const pub = b64urlDecode(VAPID_PUBLIC_KEY);
  const key = await crypto.subtle.importKey('jwk', {
    kty: 'EC', crv: 'P-256',
    d: VAPID_PRIVATE_KEY,
    x: b64url(pub.slice(1, 33)),
    y: b64url(pub.slice(33, 65)),
    ext: true, key_ops: ['sign'],
  }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);

  const sig = new Uint8Array(
    await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key,
      new TextEncoder().encode(`${hdr}.${pld}`))
  );
  return `vapid t=${hdr}.${pld}.${b64url(sig)},k=${VAPID_PUBLIC_KEY}`;
}

/* ── AES-128-GCM payload encryption (RFC 8291) ─────────────────── */
async function encrypt(
  sub: { keys: { auth: string; p256dh: string } },
  plaintext: string,
): Promise<Uint8Array> {
  const enc = new TextEncoder();
  const authSecret  = b64urlDecode(sub.keys.auth);
  const receiverPub = b64urlDecode(sub.keys.p256dh);

  const senderKP     = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const senderPubRaw = new Uint8Array(await crypto.subtle.exportKey('raw', senderKP.publicKey));
  const receiverKey  = await crypto.subtle.importKey('raw', receiverPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const ecdhBits     = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: receiverKey }, senderKP.privateKey, 256));

  // PRK_key
  const ecdhKey = await crypto.subtle.importKey('raw', ecdhBits, 'HKDF', false, ['deriveBits']);
  const keyInfo = concat(enc.encode('WebPush: info\x00'), receiverPub, senderPubRaw);
  const prk     = new Uint8Array(await crypto.subtle.deriveBits(
    { name: 'HKDF', hash: 'SHA-256', salt: authSecret, info: keyInfo }, ecdhKey, 256,
  ));

  const salt    = crypto.getRandomValues(new Uint8Array(16));
  const prkKey  = await crypto.subtle.importKey('raw', prk, 'HKDF', false, ['deriveBits']);

  const cek = new Uint8Array(await crypto.subtle.deriveBits(
    { name: 'HKDF', hash: 'SHA-256', salt, info: enc.encode('Content-Encoding: aes128gcm\x00') }, prkKey, 128,
  ));
  const nonce = new Uint8Array(await crypto.subtle.deriveBits(
    { name: 'HKDF', hash: 'SHA-256', salt, info: enc.encode('Content-Encoding: nonce\x00') }, prkKey, 96,
  ));

  const aesKey = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct     = new Uint8Array(await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: nonce, tagLength: 128 }, aesKey,
    concat(enc.encode(plaintext), new Uint8Array([2])),
  ));

  const rs = new Uint8Array(4);
  new DataView(rs.buffer).setUint32(0, 4096, false);

  return concat(salt, rs, new Uint8Array([senderPubRaw.length]), senderPubRaw, ct);
}

/* ── Send one push ─────────────────────────────────────────────── */
async function sendPush(
  sub: { endpoint: string; keys: { auth: string; p256dh: string } },
  payload: string,
): Promise<void> {
  const [auth, body] = await Promise.all([vapidAuth(sub.endpoint), encrypt(sub, payload)]);
  const res = await fetch(sub.endpoint, {
    method: 'POST',
    headers: {
      'Authorization':    auth,
      'Content-Encoding': 'aes128gcm',
      'Content-Type':     'application/octet-stream',
      'TTL':              '86400',
    },
    body,
  });
  if (!res.ok && res.status !== 201) {
    const err = new Error(`HTTP ${res.status}: ${await res.text().catch(() => '')}`);
    (err as Error & { status: number }).status = res.status;
    throw err;
  }
}

/* ── Handler ───────────────────────────────────────────────────── */
serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST')   return new Response('Method not allowed', { status: 405 });

  try {
    const body = await req.json();
    const { class_id, type, exclude_user_id } = body;
    let { teacher_name, extra } = body;

    /* Who is calling? The function used to trust the body, so anyone holding the public anon key could push any text to any
       class. Now: a real signed-in user (not the anon key), who belongs to that class (its teacher, a member, or an admin);
       only the teacher or an admin may announce homework and simulations; the name shown is the caller's own. */
    const token = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
    const sbAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);
    const { data: ud } = token ? await sbAdmin.auth.getUser(token) : { data: null };
    const caller = ud?.user;
    if (!caller || typeof class_id !== 'string') {
      return new Response(JSON.stringify({ error: 'not allowed' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    const [{ data: cls }, { data: mem }, { data: prof }] = await Promise.all([
      sbAdmin.from('classes').select('teacher_id').eq('id', class_id).maybeSingle(),
      sbAdmin.from('class_members').select('id').eq('class_id', class_id).eq('student_id', caller.id).limit(1),
      sbAdmin.from('user_profiles').select('role, status').eq('user_id', caller.id).maybeSingle(),
    ]);
    const isAdmin = prof?.role === 'admin';
    const isTeacher = !!cls && cls.teacher_id === caller.id;
    const isMember = !!mem && mem.length > 0;
    const teacherOnly = type === 'assignment' || type === 'simulare_scheduled' || type === 'simulare_started';
    if (!cls || !(isAdmin || isTeacher || (isMember && !teacherOnly))) {
      return new Response(JSON.stringify({ error: 'forbidden' }), { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    const md = (caller.user_metadata ?? {}) as Record<string, unknown>;
    // numele real din baza (coloana vine cu migrarea cu numele real; fara ea interogarea da eroare si se ignora)
    const { data: rn } = await sbAdmin.from('user_profiles').select('real_name').eq('user_id', caller.id).maybeSingle();
    const realName = rn && typeof (rn as Record<string, unknown>).real_name === 'string' ? String((rn as Record<string, unknown>).real_name) : '';
    teacher_name = String(realName || (md.full_name ?? md.name ?? teacher_name ?? 'Profesor')).replace(/[\u0000-\u001f]/g, ' ').slice(0, 60);
    extra = {
      snippet:   typeof extra?.snippet === 'string'   ? extra.snippet.slice(0, 140)   : undefined,
      sim_title: typeof extra?.sim_title === 'string' ? extra.sim_title.slice(0, 120) : undefined,
      when:      typeof extra?.when === 'string'      ? extra.when.slice(0, 80)       : undefined,
    };

    const labels: Record<string, { title: string; body: string }> = {
      message: {
        title: 'Mesaj nou 💬',
        body: `${teacher_name}${extra?.snippet ? `: ${extra.snippet}` : ' a trimis un mesaj nou în clasă.'}`,
      },
      assignment:   { title: 'Temă nouă 📚', body: `${teacher_name} a adăugat o temă nouă!`  },
      simulare_scheduled: {
        title: '🎯 Simulare programată',
        body: `${teacher_name} a programat simularea${extra?.sim_title ? ` "${extra.sim_title}"` : ''}${extra?.when ? ` — ${extra.when}` : ''}`,
      },
      simulare_started: {
        title: '🎯 Simulare activă acum!',
        body: `Simularea${extra?.sim_title ? ` "${extra.sim_title}"` : ''} a pornit — intră în clasă pentru a o rezolva.`,
      },
    };
    const msg = labels[type] ?? labels.message;

    const sb = sbAdmin;
    let query = sb.from('push_subscriptions').select('subscription').eq('class_id', class_id);
    if (exclude_user_id) query = query.neq('user_id', exclude_user_id);
    const { data: subs, error } = await query;
    if (error) throw error;

    const expiredEndpoints: string[] = [];
    const payload = JSON.stringify({ ...msg, url: `/class.html?id=${class_id}` });

    const results = await Promise.allSettled(
      (subs ?? []).map(async (r: { subscription: { endpoint: string; keys: { auth: string; p256dh: string } } }) => {
        try {
          await sendPush(r.subscription, payload);
        } catch (e) {
          const status = (e as Error & { status?: number }).status;
          if (status === 410 || status === 404) expiredEndpoints.push(r.subscription.endpoint);
          throw e;
        }
      })
    );

    /* Clean up subscriptions the push service has invalidated */
    if (expiredEndpoints.length > 0) {
      await sb.from('push_subscriptions').delete().in('endpoint', expiredEndpoints);
      console.log(`[push] removed ${expiredEndpoints.length} expired subscription(s)`);
    }

    const sent   = results.filter(r => r.status === 'fulfilled').length;
    const errors = (results.filter(r => r.status === 'rejected') as PromiseRejectedResult[])
      .map(r => r.reason?.message);

    console.log(`[push] sent=${sent}`, errors.length ? JSON.stringify(errors) : 'no errors');
    return new Response(JSON.stringify({ sent, errors }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (e) {
    console.error('[push] fatal:', (e as Error).message);
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
