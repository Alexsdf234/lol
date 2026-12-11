import fs from 'node:fs';
import path from 'node:path';

const tools = [
 ['percentage','Percentage calculator','Calculadora de porcentajes','Calculate percentages, increases and decreases.','Calcula porcentajes, aumentos y disminuciones.','Everyday'],
 ['discount','Discount calculator','Calculadora de descuentos','Find the sale price and savings after a percentage discount.','Calcula el precio final y el ahorro tras aplicar un descuento.','Everyday'],
 ['compound-interest','Compound interest calculator','Calculadora de interés compuesto','Estimate how savings grow with compound interest over time.','Estima cómo crecen los ahorros con interés compuesto.','Finance'],
 ['loan-payment','Loan payment calculator','Calculadora de cuotas de préstamo','Estimate monthly payments for a fixed-rate loan.','Estima las cuotas mensuales de un préstamo con interés fijo.','Finance'],
 ['age','Age calculator','Calculadora de edad','Calculate age from a date of birth.','Calcula la edad a partir de la fecha de nacimiento.','Everyday'],
 ['bmi','BMI calculator','Calculadora de IMC','Calculate body mass index from height and weight.','Calcula el índice de masa corporal a partir del peso y la altura.','Health'],
 ['calories','Calorie needs calculator','Calculadora de calorías','Estimate baseline daily energy needs.','Estima las necesidades energéticas basales diarias.','Health'],
 ['concrete','Concrete volume calculator','Calculadora de volumen de concreto','Estimate concrete volume for a rectangular slab.','Estima el volumen de concreto para una losa rectangular.','Construction'],
 ['paint','Paint calculator','Calculadora de pintura','Estimate paint quantity from wall dimensions and coverage.','Estima la cantidad de pintura según las dimensiones y el rendimiento.','Construction'],
 ['profit-margin','Profit margin calculator','Calculadora de margen de beneficio','Calculate gross profit and profit margin.','Calcula el beneficio bruto y el margen de beneficio.','Business'],
 ['roas','ROAS calculator','Calculadora ROAS','Measure revenue generated per advertising unit spent.','Mide los ingresos generados por cada unidad invertida en publicidad.','Business'],
 ['tip','Tip calculator','Calculadora de propinas','Split a bill and calculate a tip per person.','Divide una cuenta y calcula la propina por persona.','Everyday']
];
const root = path.resolve('dist');
const siteUrl = (process.env.SITE_URL || '').replace(/\/$/, '');
const base = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const escapeHtml = value => value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
for (const [id,en,es,enDesc,esDesc,category] of tools) {
  for (const locale of ['en','es']) {
    const title = locale === 'en' ? en : es;
    const description = locale === 'en' ? enDesc : esDesc;
    const route = '/' + locale + '/calculators/' + id;
    const canonical = siteUrl ? siteUrl + route : '';
    const alternate = locale === 'en' ? '/es/calculators/' + id : '/en/calculators/' + id;
    const schema = JSON.stringify({ '@context':'https://schema.org', '@type':'SoftwareApplication', name:title, applicationCategory:'UtilitiesApplication', operatingSystem:'Web', description }).replace(/</g, '\\u003c');
    const html = base
      .replace('<html lang="en">', '<html lang="' + locale + '">')
      .replace(/<title>.*?<\/title>/, '<title>' + escapeHtml(title) + ' | Calculator Factory</title>')
      .replace(/<meta name="description" content=".*?" \/>/, '<meta name="description" content="' + escapeHtml(description) + '" />')
      .replace('</head>', (canonical ? '<link rel="canonical" href="' + canonical + '" />' : '') + '<link rel="alternate" hreflang="' + (locale === 'en' ? 'es' : 'en') + '" href="' + alternate + '" /><script type="application/ld+json">' + schema + '</script></head>')
      .replace('<div id="root"></div>', '<div id="root"><main><article><p>' + escapeHtml(category) + '</p><h1>' + escapeHtml(title) + '</h1><p>' + escapeHtml(description) + '</p><a href="/' + locale + '/calculators">Browse all calculators</a></article></main></div>');
    const target = path.join(root, locale, 'calculators', id);
    fs.mkdirSync(target, { recursive:true });
    fs.writeFileSync(path.join(target, 'index.html'), html);
  }
}
const homeLinks = tools.map(([id,en,es]) =>
  '<li><a href="/en/calculators/' + id + '">' + escapeHtml(en) + '</a> · <a lang="es" href="/es/calculators/' + id + '">' + escapeHtml(es) + '</a></li>'
).join('');
const homeHtml = base
  .replace(/<title>.*?<\\/title>/, '<title>Calculator Factory | Free online calculators</title>')
  .replace(/<meta name="description" content=".*?" \\/>/, '<meta name="description" content="Free online calculators for finance, business, health, construction and everyday decisions." />')
  .replace('<div id="root"></div>', '<div id="root"><main><h1>Free online calculators</h1><p>Fast, clear calculators for finance, business, health, construction and everyday decisions. Available in English and Spanish.</p><nav aria-label="Calculator directory"><ul>' + homeLinks + '</ul></nav></main></div>');
fs.writeFileSync(path.join(root, 'index.html'), homeHtml);

for (const locale of ['en','es']) {
  const title = locale === 'en' ? 'Online calculators' : 'Calculadoras online';
  const description = locale === 'en' ? 'Browse free calculators for finance, business, health, construction and everyday tasks.' : 'Explora calculadoras gratuitas de finanzas, negocios, salud, construcción y tareas cotidianas.';
  const links = tools.map(([id,en,es]) => '<li><a href="/' + locale + '/calculators/' + id + '">' + escapeHtml(locale === 'en' ? en : es) + '</a></li>').join('');
  const html = base.replace('<html lang="en">','<html lang="' + locale + '">')
    .replace(/<title>.*?<\/title>/,'<title>' + title + ' | Calculator Factory</title>')
    .replace('</head>', (siteUrl ? '<link rel="canonical" href="' + siteUrl + '/' + locale + '/calculators" />' : '') + '</head>')
    .replace('<div id="root"></div>','<div id="root"><main><h1>' + title + '</h1><p>' + description + '</p><ul>' + links + '</ul></main></div>');
  const target = path.join(root, locale, 'calculators');
  fs.mkdirSync(target, { recursive:true });
  fs.writeFileSync(path.join(target, 'index.html'), html);
}
if (siteUrl) {
  const urls = tools.flatMap(([id]) => ['en','es'].map(locale => '<url><loc>' + siteUrl + '/' + locale + '/calculators/' + id + '</loc></url>'));
  urls.push('<url><loc>' + siteUrl + '/</loc></url>','<url><loc>' + siteUrl + '/en/calculators</loc></url>','<url><loc>' + siteUrl + '/es/calculators</loc></url>');
  fs.writeFileSync(path.join(root, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>');
  fs.writeFileSync(path.join(root, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + siteUrl + '/sitemap.xml\n');
}
console.log('Generated ' + tools.length * 2 + ' localized calculator landing pages and two category indexes.');
