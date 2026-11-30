/* registru-inspect: reads FORMULAS and values of some ranges of a register, plus the shape of its tabs (visibility, size, protections, named ranges).
   Read-only, admin only. It exists to see what a template really holds (the formulas of "Total achitari", of a group tab, the model column) when the platform and the
   register disagree. Body: { "spreadsheet_id": "<id or link>", "ranges": ["'Total achitări'!A1:J40", "'Grup Model'!A1:E12"] }.
   Answer: { title, tabs: [{ title, sheetId, index, hidden, rows, cols, protected }], namedRanges, ranges: { "<range>": { formulas: [[...]], values: [[...]] } } }.
   Secrets: GOOGLE_SA_KEY (as the other register functions). The service account must be a reader (or editor) of the register. */
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { accessToken } from '../_shared/registru/google.mjs';

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const SA_KEY = Deno.env.get('GOOGLE_SA_KEY') ?? '';
const sb = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { ...CORS, 'content-type': 'application/json' } });

async function isAdmin(req: Request): Promise<boolean> {
  const token = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
  if (!token) return false;
  const { data } = await sb.auth.getUser(token);
  if (!data?.user) return false;
  const { data: p } = await sb.from('user_profiles').select('role').eq('user_id', data.user.id).maybeSingle();
  return p?.role === 'admin';
}

const idOf = (s: string) => (/\/d\/([A-Za-z0-9_-]{20,})/.exec(s) || [])[1] || s.trim();

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (req.method !== 'POST') return json(405, { error: 'POST only' });
  if (!(await isAdmin(req))) return json(401, { error: 'admin only' });
  if (!SA_KEY) return json(500, { error: 'GOOGLE_SA_KEY is not set' });
  const body = await req.json().catch(() => ({}));
  const id = idOf(String(body.spreadsheet_id || ''));
  const ranges: string[] = Array.isArray(body.ranges) ? body.ranges.slice(0, 12).map(String) : [];
  if (!id) return json(400, { error: 'spreadsheet_id missing' });
  try {
    const token = await accessToken(JSON.parse(SA_KEY), false);
    const base = 'https://sheets.googleapis.com/v4/spreadsheets/' + encodeURIComponent(id);
    const get = async (url: string) => {
      const r = await fetch(url, { headers: { Authorization: 'Bearer ' + token } });
      const t = await r.text();
      if (!r.ok) throw new Error('Google ' + r.status + ': ' + t.slice(0, 300));
      return JSON.parse(t);
    };
    const meta = await get(base + '?fields=properties.title,namedRanges,sheets(properties(sheetId,title,index,hidden,gridProperties),protectedRanges(range,description,warningOnly),developerMetadata)');
    const out: Record<string, unknown> = {
      title: meta.properties?.title,
      tabs: (meta.sheets || []).map((s: any) => ({
        title: s.properties.title, sheetId: s.properties.sheetId, index: s.properties.index, hidden: !!s.properties.hidden,
        rows: s.properties.gridProperties?.rowCount, cols: s.properties.gridProperties?.columnCount,
        protected: (s.protectedRanges || []).length, metadata: (s.developerMetadata || []).length
      })),
      namedRanges: (meta.namedRanges || []).map((n: any) => ({ name: n.name, range: n.range }))
    };
    if (ranges.length) {
      const q = ranges.map((r) => 'ranges=' + encodeURIComponent(r)).join('&') + '&majorDimension=ROWS';
      const [f, v] = await Promise.all([
        get(base + '/values:batchGet?valueRenderOption=FORMULA&' + q),
        get(base + '/values:batchGet?valueRenderOption=UNFORMATTED_VALUE&' + q)
      ]);
      const res: Record<string, unknown> = {};
      ranges.forEach((r, i) => { res[r] = { formulas: f.valueRanges?.[i]?.values || [], values: v.valueRanges?.[i]?.values || [] }; });
      out.ranges = res;
    }
    return json(200, out);
  } catch (e) {
    return json(500, { error: String((e as Error)?.message || e).slice(0, 500) });
  }
});
