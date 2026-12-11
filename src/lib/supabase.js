const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
const SESSION_KEY = 'calculator-factory.supabase-session.v1';

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

function readSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); }
  catch { return null; }
}
function saveSession(session) {
  if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else localStorage.removeItem(SESSION_KEY);
}
async function request(path, { method = 'GET', token, body, prefer } = {}) {
  const response = await fetch(SUPABASE_URL + path, {
    method,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: 'Bearer ' + (token || SUPABASE_ANON_KEY),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(prefer ? { Prefer: prefer } : {})
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.msg || data?.message || data?.error_description || data?.hint || 'Supabase request failed (' + response.status + ')');
  return data;
}

export async function signIn(email, password) {
  const session = await request('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } });
  saveSession(session);
  return session;
}
export function signOut() { saveSession(null); }
export function getSession() { return readSession(); }

export async function getAdminProfile(session) {
  const rows = await request('/rest/v1/profiles?select=role&id=eq.' + encodeURIComponent(session.user.id), { token: session.access_token });
  return rows?.[0] || null;
}
export async function listCalculators(session) {
  return request('/rest/v1/calculators?select=*&order=updated_at.desc', { token: session.access_token });
}
export async function upsertCalculator(session, item) {
  const c = item.calculator;
  const body = {
    id: c.id, slug: c.slug, country_code: c.countryCode, tax_year: c.taxYear,
    formula_id: c.formulaId, status: c.status, locale_paths: c.localePaths,
    locales: c.locales, quality: item.quality, rule_references: c.ruleReferences || [],
    created_by: session.user.id, updated_at: new Date().toISOString()
  };
  return request('/rest/v1/calculators?on_conflict=id', {
    method: 'POST', token: session.access_token, body, prefer: 'resolution=merge-duplicates,return=representation'
  });
}
export async function deleteCalculator(session, id) {
  return request('/rest/v1/calculators?id=eq.' + encodeURIComponent(id), { method: 'DELETE', token: session.access_token });
}
