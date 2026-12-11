import {useMemo,useState} from 'react';
import {calculateProgressiveTax,getCountryPack,assertPackUsable} from './engine/index.js';

const labels={
 en:{eyebrow:'TAX TOOLS BY JURISDICTION',title:'Country tax calculator',subtitle:'Choose a country to use the rules available for that tax year.',country:'Country',income:'Annual gross income',calculate:'Calculate estimate',result:'Estimated annual federal income tax',taxable:'Taxable income after standard deduction',effective:'Effective federal rate',notice:'Illustrative estimate only. This US result covers federal individual income tax for a single filer; it excludes state and local taxes, payroll taxes, credits and special circumstances.',co:'Colombia 2026 reference: UVT = COP $52,374. A complete personal income-tax calculation is not yet enabled.',es:'Spain IRPF is under review. The state scale alone is not enough: autonomous-community rates and personal circumstances are required.',notReady:'This jurisdiction is not yet approved for a complete tax calculation.',year:'Tax year'},
 es:{eyebrow:'IMPUESTOS POR JURISDICCIÓN',title:'Calculadora de impuestos por país',subtitle:'Elige un país para consultar las reglas disponibles para ese año fiscal.',country:'País',income:'Ingreso bruto anual',calculate:'Calcular estimación',result:'Impuesto federal anual estimado',taxable:'Base imponible tras deducción estándar',effective:'Tipo federal efectivo',notice:'Estimación orientativa. El cálculo de EE. UU. cubre únicamente el impuesto federal sobre la renta para una persona soltera; excluye impuestos estatales y locales, nómina, créditos y circunstancias especiales.',co:'Referencia Colombia 2026: UVT = $52.374 COP. Aún no está habilitado un cálculo completo del impuesto de renta personal.',es:'El IRPF de España está en revisión. La escala estatal no es suficiente: hacen falta los tipos autonómicos y las circunstancias personales.',notReady:'Esta jurisdicción aún no está aprobada para un cálculo tributario completo.',year:'Año fiscal'}
};
const money=(value,currency,locale)=>new Intl.NumberFormat(locale,{style:'currency',currency,maximumFractionDigits:2}).format(value);

export default function TaxCenter({lang='en'}){
 const t=labels[lang]; const [country,setCountry]=useState('US'); const [income,setIncome]=useState('60000');
 const pack=getCountryPack(country,2026);
 const result=useMemo(()=>{
  if(country!=='US') return null;
  const rule=assertPackUsable(pack,'federalIncomeTaxSingle');
  const gross=Math.max(0,Number(income)||0);
  const taxable=Math.max(0,gross-rule.standardDeduction);
  const tax=calculateProgressiveTax(taxable,rule.brackets);
  return {gross,taxable,tax,effective:gross?tax/gross*100:0};
 },[country,income,pack]);
 const locale=lang==='es'?'es-ES':'en-US';
 return <section className="tax-center" id="tax-tools">
  <div className="tax-copy"><div className="eyebrow">{t.eyebrow}</div><h2>{t.title}</h2><p>{t.subtitle}</p><div className="tax-year">{t.year}: <strong>2026</strong></div></div>
  <div className="tax-panel">
   <label>{t.country}<select value={country} onChange={e=>setCountry(e.target.value)}><option value="US">United States / Estados Unidos</option><option value="CO">Colombia</option><option value="ES">España / Spain</option></select></label>
   {country==='US'?<><label>{t.income}<input type="number" min="0" value={income} onChange={e=>setIncome(e.target.value)}/></label><div className="tax-results"><small>{t.result}</small><strong>{money(result.tax,'USD',locale)}</strong><div><span>{t.taxable}</span><b>{money(result.taxable,'USD',locale)}</b></div><div><span>{t.effective}</span><b>{result.effective.toFixed(2)}%</b></div></div><p className="tax-disclaimer">{t.notice}</p></>:<div className="tax-pending">{country==='CO'?t.co:t.es}<br/><br/>{t.notReady}</div>}
  </div>
 </section>;
}
