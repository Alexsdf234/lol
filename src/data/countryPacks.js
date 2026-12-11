export default [
 {"countryCode":"CO","countryName":{"en":"Colombia","es":"Colombia"},"currency":"COP","taxYear":2026,"status":"partial","authorities":["DIAN"],"rules":{
  "uvt":{"status":"verified","value":52374,"unit":"COP","effectiveFrom":"2026-01-01","effectiveTo":"2026-12-31","sources":[{"authority":"DIAN","title":"Resolución 000238 del 15 de diciembre de 2025","url":"https://www.dian.gov.co/normatividad/Normatividad/Resoluci%C3%B3n%20000238%20de%2015-12-2025.Pdf","checkedAt":"2026-12-11"}]},
  "personalIncomeTax":{"status":"draft","reason":"A complete Colombian individual income-tax calculation needs deductions, exemptions, statutory limits and taxpayer-specific circumstances; it is not enabled."}
 }},
 {"countryCode":"US","countryName":{"en":"United States","es":"Estados Unidos"},"currency":"USD","taxYear":2026,"status":"partial","authorities":["Internal Revenue Service"],"rules":{
  "federalIncomeTaxSingle":{"status":"verified","filingStatus":"single","standardDeduction":16100,"brackets":[
   {"from":0,"to":12400,"rate":0.10},{"from":12400,"to":50400,"rate":0.12},{"from":50400,"to":105700,"rate":0.22},{"from":105700,"to":201775,"rate":0.24},{"from":201775,"to":256225,"rate":0.32},{"from":256225,"to":640600,"rate":0.35},{"from":640600,"to":null,"rate":0.37}],
   "effectiveFrom":"2026-01-01","effectiveTo":"2026-12-31","scope":"US federal individual income tax only; excludes state and local taxes, payroll taxes, credits, AMT and special deductions.",
   "sources":[{"authority":"Internal Revenue Service","title":"Revenue Procedure 2025-32, 2026 tax rate tables and standard deduction","url":"https://www.irs.gov/irb/2025-45_IRB","checkedAt":"2026-12-11"}]}
 }},
 {"countryCode":"ES","countryName":{"en":"Spain","es":"España"},"currency":"EUR","taxYear":2026,"status":"draft","authorities":["Agencia Tributaria","Boletín Oficial del Estado","Autonomous Communities"],"rules":{
  "irpfGeneralStateScale":{"status":"draft","reason":"The state scale alone is not a complete Spanish IRPF calculation. Autonomous-community rates, personal/family allowances and deductions are required.",
   "referenceScale":[{"from":0,"to":12450,"rate":0.095},{"from":12450,"to":20200,"rate":0.12},{"from":20200,"to":35200,"rate":0.15},{"from":35200,"to":60000,"rate":0.185},{"from":60000,"to":300000,"rate":0.225},{"from":300000,"to":null,"rate":0.245}],
   "sources":[{"authority":"Agencia Estatal de Administración Tributaria","title":"Manual práctico de Renta 2025, escala estatal general","url":"https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/introduccion/general.html","checkedAt":"2026-12-11"},{"authority":"Boletín Oficial del Estado","title":"Ley 35/2006 del IRPF, texto consolidado","url":"https://www.boe.es/eli/es/l/2006/11/28/35/con/20261007","checkedAt":"2026-12-11"}]}
 }}
];
