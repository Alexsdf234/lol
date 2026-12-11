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
const base = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const escapeHtml = value => value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
for (const [id,en,es,enDesc,esDesc,category] of tools) {
  for (const locale of ['en','es']) {
    const title = locale === 'en' ? en : es;
    const description = locale === 'en' ? enDesc : esDesc;
    const canonical = 'https://calculatorfactory.example/' + locale + '/calculators/' + id;
    const alternate = locale === 'en' ? '/es/calculators/' + id : '/en/calculators/' + id;
    const html = base
      .replace('<html lang="en">', '<html lang="' + locale + '">')
      .replace(/<title>.*?<\/title>/, '<title>' + escapeHtml(title) + ' | Calculator Factory</title>')
      .replace(/<meta name="description" content=".*?" \/>/, '<meta name="description" content="' + escapeHtml(description) + '" />')
      .replace('</head>', '<link rel="canonical" href="' + canonical + '" /><link rel="alternate" hreflang="' + (locale === 'en' ? 'es' : 'en') + '" href="' + alternate + '" /></head>')
      .replace('<div id="root"></div>', '<div id="root"><main><article><p>' + escapeHtml(category) + '</p><h1>' + escapeHtml(title) + '</h1><p>' + escapeHtml(description) + '</p><a href="/' + locale + '/calculators">Browse all calculators</a></article></main></div>');
    const target = path.join(root, locale, 'calculators', id);
    fs.mkdirSync(target, { recursive: true });
    fs.writeFileSync(path.join(target, 'index.html'), html);
  }
}
console.log('Generated ' + tools.length * 2 + ' localized calculator landing pages.');
