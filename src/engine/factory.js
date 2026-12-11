import {assertPackUsable} from './countryRegistry.js';
const STATES=['draft','tested','approved','published'];
export function createCalculatorDraft(definition,pack) {
  if(!definition?.id||!definition?.slug||!definition?.formulaId) throw new TypeError('id, slug and formulaId are required');
  if(!definition.locales?.en?.title||!definition.locales?.es?.title) throw new TypeError('English and Spanish titles are required');
  return {id:definition.id,slug:definition.slug,countryCode:pack.countryCode,taxYear:pack.taxYear,formulaId:definition.formulaId,
    localePaths:{en:'/en/'+pack.countryCode.toLowerCase()+'/'+definition.slug,es:'/es/'+pack.countryCode.toLowerCase()+'/'+definition.slug},
    locales:definition.locales,status:'draft',generatedAt:new Date().toISOString(),ruleReferences:definition.ruleReferences||[]};
}
export function runQualityGate(calculator,pack,tests=[]) {
  const errors=[];
  if(!calculator.id||!calculator.slug) errors.push('Missing calculator identity or slug');
  if(!calculator.locales?.en?.description||!calculator.locales?.es?.description) errors.push('Both localized descriptions are required');
  if(!calculator.localePaths?.en||!calculator.localePaths?.es) errors.push('Both localized URLs are required');
  if(!tests.length) errors.push('At least one formula test is required');
  for(const t of tests) { try { const actual=t.run(); if(Math.abs(actual-t.expected)>(t.tolerance??0.01)) errors.push('Test failed: '+t.name); } catch(e) { errors.push('Test error: '+t.name+': '+e.message); } }
  for(const id of calculator.ruleReferences) { try { assertPackUsable(pack,id); } catch(e) { errors.push(e.message); } }
  return {passed:errors.length===0,errors};
}
export function transitionCalculator(calculator,nextState,quality={passed:false}) {
  if(!STATES.includes(nextState)) throw new Error('Unknown state: '+nextState);
  const current=STATES.indexOf(calculator.status),next=STATES.indexOf(nextState);
  if(next!==current+1) throw new Error('Invalid transition: '+calculator.status+' -> '+nextState);
  if(next>=1&&!quality.passed) throw new Error('A passing quality gate is required before approval or publication');
  return {...calculator,status:nextState,updatedAt:new Date().toISOString()};
}
export function buildSitemapEntries(calculators) {
  return calculators.filter(c=>c.status==='published').flatMap(c=>Object.entries(c.localePaths).map(([locale,path])=>({locale,path})));
}
