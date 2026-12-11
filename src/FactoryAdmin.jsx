import { useEffect, useMemo, useState } from 'react';
import { generateCalculatorBatch } from './engine/batchGenerator.js';
import {
  deleteCalculator, getAdminProfile, getSession, isSupabaseConfigured,
  listCalculators, signIn, signOut, upsertCalculator
} from './lib/supabase.js';

const globalPack = { countryCode: 'GLOBAL', taxYear: 2026 };
function fromRow(row) {
  return {
    calculator: {
      id: row.id, slug: row.slug, countryCode: row.country_code, taxYear: row.tax_year,
      formulaId: row.formula_id, status: row.status, localePaths: row.locale_paths,
      locales: row.locales, ruleReferences: row.rule_references || []
    },
    quality: row.quality || { passed: false, errors: ['Quality report missing'] }
  };
}

export default function FactoryAdmin({ lang = 'en' }) {
  const es = lang === 'es';
  const [session, setSession] = useState(getSession);
  const [authorized, setAuthorized] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [queue, setQueue] = useState([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const passed = useMemo(() => queue.filter(item => item.quality?.passed).length, [queue]);

  async function refresh(activeSession = session) {
    const rows = await listCalculators(activeSession);
    setQueue(rows.map(fromRow));
  }

  useEffect(() => {
    let alive = true;
    async function verify() {
      if (!session || !isSupabaseConfigured) return;
      try {
        const profile = await getAdminProfile(session);
        if (!alive) return;
        if (profile?.role !== 'admin') {
          setAuthorized(false);
          setMessage(es ? 'La cuenta no tiene permisos de administrador.' : 'This account does not have administrator privileges.');
          return;
        }
        setAuthorized(true);
        await refresh(session);
      } catch (error) {
        if (alive) setMessage(error.message);
      }
    }
    verify();
    return () => { alive = false; };
  }, [session]);

  async function handleLogin(event) {
    event.preventDefault();
    setBusy(true); setMessage('');
    try {
      const next = await signIn(email, password);
      setSession(next);
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  async function generate() {
    setBusy(true); setMessage('');
    try {
      const result = generateCalculatorBatch(globalPack, queue);
      for (const item of result.generated) await upsertCalculator(session, item);
      await refresh();
      setMessage(es
        ? `${result.generated.length} borradores guardados en la base de datos.`
        : `${result.generated.length} drafts saved to the database.`);
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  async function removeItem(id) {
    setBusy(true);
    try { await deleteCalculator(session, id); await refresh(); }
    catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  if (!isSupabaseConfigured) return <section className="factory-admin">
    <div className="eyebrow">ADMIN SETUP</div>
    <h2>{es ? 'Configura la base de datos' : 'Connect the database'}</h2>
    <p>{es ? 'El panel está bloqueado hasta configurar Supabase. Sigue la guía de instalación del repositorio y añade VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en el hosting.' : 'The admin workspace stays locked until Supabase is configured. Follow the repository setup guide and add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your hosting environment.'}</p>
    <p><a href="https://github.com/Alexsdf234/lol/blob/main/docs/SUPABASE-AND-SEO-SETUP.md" target="_blank" rel="noreferrer">Setup guide</a></p>
  </section>;

  if (!session || !authorized) return <section className="factory-admin">
    <div className="eyebrow">RESTRICTED WORKSPACE</div>
    <h2>{es ? 'Acceso de administrador' : 'Administrator sign in'}</h2>
    <p>{es ? 'Inicia sesión con una cuenta autorizada en Supabase.' : 'Sign in with an administrator account provisioned in Supabase.'}</p>
    <form className="factory-login" onSubmit={handleLogin}>
      <label>Email<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)}/></label>
      <label>{es ? 'Contraseña' : 'Password'}<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/></label>
      <button className="primary-button" disabled={busy}>{busy ? '…' : (es ? 'Entrar' : 'Sign in')}</button>
    </form>
    {message && <p role="status" className="factory-message">{message}</p>}
  </section>;

  return <section className="factory-admin" id="factory-admin">
    <div className="factory-admin-heading">
      <div><div className="eyebrow">RESTRICTED WORKSPACE · {email || session.user.email}</div>
        <h2>{es ? 'Fábrica de calculadoras' : 'Calculator factory'}</h2>
        <p>{es ? 'Los borradores se guardan en la base de datos compartida y requieren revisión antes de publicarse.' : 'Drafts are stored in the shared database and require review before publication.'}</p>
      </div>
      <div className="factory-actions">
        <button type="button" className="primary-button" onClick={generate} disabled={busy}>{es ? 'Generar lote' : 'Generate batch'}</button>
        <button type="button" className="secondary-button" onClick={()=>{signOut();setSession(null);setAuthorized(false);setQueue([]);}}>{es ? 'Salir' : 'Sign out'}</button>
      </div>
    </div>
    <div className="factory-stats">
      <div><strong>{queue.length}</strong><span>{es ? 'Borradores' : 'Catalog entries'}</span></div>
      <div><strong>{passed}</strong><span>{es ? 'Controles aprobados' : 'Quality checks passed'}</span></div>
      <div><strong>{queue.length-passed}</strong><span>{es ? 'Pendientes' : 'Needs review'}</span></div>
    </div>
    {message && <p className="factory-message" role="status">{message}</p>}
    <div className="factory-queue">
      {!queue.length && <p className="factory-empty">{es ? 'Todavía no hay calculadoras en la base de datos.' : 'There are no calculators in the database yet.'}</p>}
      {queue.map(item=><article className="factory-queue-item" key={item.calculator.id}>
        <div><strong>{item.calculator.locales?.[lang]?.title || item.calculator.slug}</strong><small>{item.calculator.slug} · {item.calculator.formulaId}</small>
          <small>{item.quality.passed ? (es ? 'Control básico aprobado' : 'Basic quality check passed') : item.quality.errors?.join(' · ')}</small></div>
        <div className="factory-item-actions"><span className={item.quality.passed?'quality-ok':'quality-pending'}>{item.calculator.status}</span>
          <button type="button" disabled={busy} onClick={()=>removeItem(item.calculator.id)} aria-label={es?'Eliminar borrador':'Delete draft'}>×</button></div>
      </article>)}
    </div>
    <p className="factory-footnote">{es ? 'El acceso y las escrituras se protegen con Supabase Auth y políticas RLS. La publicación sigue deshabilitada hasta completar la revisión editorial y las rutas SEO dinámicas.' : 'Access and writes are protected by Supabase Auth and RLS policies. Publishing remains disabled until editorial review and dynamic SEO routes are complete.'}</p>
  </section>;
}
