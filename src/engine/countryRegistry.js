import countryPacks from '../data/countryPacks.json';
export function listCountryPacks({includeDrafts=true}={}) { return countryPacks.filter(p=>includeDrafts||p.status==='verified'); }
export function getCountryPack(code,year) {
  const pack=countryPacks.find(p=>p.countryCode===String(code).toUpperCase()&&p.taxYear===Number(year));
  if(!pack) throw new Error('No country rules found for '+code+' / '+year);
  return pack;
}
export function assertPackUsable(pack,ruleId) {
  const rule=pack.rules?.[ruleId];
  if(!rule) throw new Error('Rule '+ruleId+' is unavailable for '+pack.countryCode);
  if(pack.status!=='verified'||rule.status!=='verified') throw new Error('Rule '+ruleId+' is not verified for production use');
  if(!rule.sources?.length||rule.sources.some(s=>!s.url||!s.authority)) throw new Error('Rule '+ruleId+' lacks official source provenance');
  return rule;
}
