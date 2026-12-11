import { useMemo, useState } from 'react';
import { countryCodes, localeCatalog, listMarkets } from './data/marketRegistry.js';

const labels = {
  en: { eyebrow:'GLOBAL COVERAGE ROADMAP', title:'One calculator platform. Every market.', intro:'The directory includes every ISO 3166-1 market code. Country-specific tax tools remain gated until local rules and official sources are reviewed.', countries:'Country and territory directory', languages:'Language roadmap', search:'Search a country or code…', markets:'markets listed', active:'Available', planned:'Planned', partial:'Partial', draft:'Draft', pending:'Not reviewed', note:'Global core calculators can be adapted across markets. Tax rates, legal rules, local units and translations must be verified before a localized calculator can be published.' },
  es: { eyebrow:'HOJA DE RUTA DE COBERTURA GLOBAL', title:'Una plataforma. Todos los mercados.', intro:'El directorio incluye todos los códigos de mercado ISO 3166-1. Las herramientas fiscales de cada país permanecen bloqueadas hasta revisar sus normas y fuentes oficiales.', countries:'Directorio de países y territorios', languages:'Hoja de ruta de idiomas', search:'Buscar país o código…', markets:'mercados listados', active:'Disponible', planned:'Planificado', partial:'Parcial', draft:'Borrador', pending:'Sin revisar', note:'Las calculadoras globales pueden adaptarse a distintos mercados. Las tasas, normas legales, unidades locales y traducciones deben verificarse antes de publicar una calculadora localizada.' }
};

export default function MarketCoverage({ lang = 'en' }) {
  const t = labels[lang] || labels.en;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const markets = useMemo(() => listMarkets(lang).filter(m => {
    const match = (m.name + ' ' + m.code).toLowerCase().includes(query.toLowerCase());
    return match && (filter === 'all' || m.taxStatus === filter);
  }), [lang, query, filter]);
  const available = localeCatalog.filter(x => x.status === 'active').length;
  return <section className="market-coverage" id="global-coverage">
    <div className="eyebrow">{t.eyebrow}</div>
    <h2>{t.title}</h2>
    <p className="market-intro">{t.intro}</p>
    <div className="market-stats">
      <article><strong>{countryCodes.length}</strong><span>{t.markets}</span></article>
      <article><strong>{available}/{localeCatalog.length}</strong><span>{lang === 'es' ? 'Idiomas activos' : 'Active languages'}</span></article>
      <article><strong>12</strong><span>{lang === 'es' ? 'Calculadoras base globales' : 'Global core calculators'}</span></article>
    </div>
    <div className="market-directory">
      <div className="market-directory-heading"><div><h3>{t.countries}</h3><span>{markets.length} / {countryCodes.length}</span></div>
        <input aria-label={t.search} placeholder={t.search} value={query} onChange={e => setQuery(e.target.value)} />
      </div>
      <div className="market-filters">
        {['all','partial','draft','not-reviewed'].map(value => <button key={value} className={filter === value ? 'active' : ''} onClick={() => setFilter(value)}>{value === 'all' ? (lang === 'es' ? 'Todos' : 'All') : value === 'not-reviewed' ? t.pending : t[value]}</button>)}
      </div>
      <div className="market-list">
        {markets.map(m => <div className="market-row" key={m.code}><span className="market-code">{m.code}</span><strong>{m.name}</strong><span className={'market-status status-' + m.taxStatus}>{m.taxStatus === 'not-reviewed' ? t.pending : t[m.taxStatus]}</span></div>)}
        {!markets.length && <p className="market-empty">{lang === 'es' ? 'No hay resultados.' : 'No results.'}</p>}
      </div>
    </div>
    <div className="language-roadmap">
      <h3>{t.languages}</h3>
      <div className="language-grid">{localeCatalog.map(locale => <div className="language-item" key={locale.code}><span>{locale.name}</span><small className={locale.status}>{locale.status === 'active' ? t.active : t.planned}</small></div>)}</div>
    </div>
    <p className="market-note">{t.note}</p>
  </section>;
}
