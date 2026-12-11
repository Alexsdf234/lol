import { createCalculatorDraft, runQualityGate } from './factory.js';

const templates = [
  {
    id: 'global-percentage', slug: 'percentage-calculator', formulaId: 'percentage',
    locales: {
      en: { title: 'Percentage calculator', description: 'Calculate a percentage of any value with a transparent, instant formula.' },
      es: { title: 'Calculadora de porcentajes', description: 'Calcula un porcentaje de cualquier valor con una fórmula clara e inmediata.' }
    },
    tests: [{ name: '15 percent of 200', run: () => 200 * 15 / 100, expected: 30 }]
  },
  {
    id: 'global-discount', slug: 'discount-calculator', formulaId: 'discount',
    locales: {
      en: { title: 'Discount calculator', description: 'Calculate the final price and savings after a percentage discount.' },
      es: { title: 'Calculadora de descuentos', description: 'Calcula el precio final y el ahorro después de aplicar un descuento porcentual.' }
    },
    tests: [{ name: '20 percent discount on 100', run: () => 100 * (1 - 20 / 100), expected: 80 }]
  },
  {
    id: 'global-compound-interest', slug: 'compound-interest-calculator', formulaId: 'compoundInterest',
    locales: {
      en: { title: 'Compound interest calculator', description: 'Estimate how an initial amount grows with annual compound interest.' },
      es: { title: 'Calculadora de interés compuesto', description: 'Estima cómo crece un capital inicial con interés compuesto anual.' }
    },
    tests: [{ name: '1000 at 5 percent for 2 years', run: () => 1000 * Math.pow(1.05, 2), expected: 1102.5 }]
  },
  {
    id: 'global-loan-payment', slug: 'loan-payment-calculator', formulaId: 'loanPayment',
    locales: {
      en: { title: 'Loan payment calculator', description: 'Estimate monthly payments for a fixed-rate installment loan.' },
      es: { title: 'Calculadora de cuotas de préstamo', description: 'Estima las cuotas mensuales de un préstamo con interés fijo.' }
    },
    tests: [{ name: 'zero-interest loan', run: () => 1200 / 12, expected: 100 }]
  },
  {
    id: 'global-concrete-volume', slug: 'concrete-volume-calculator', formulaId: 'concreteVolume',
    locales: {
      en: { title: 'Concrete volume calculator', description: 'Estimate concrete volume for a rectangular slab using metric dimensions.' },
      es: { title: 'Calculadora de volumen de concreto', description: 'Estima el volumen de concreto para una losa rectangular con medidas métricas.' }
    },
    tests: [{ name: '5 by 3 by 0.1 metre slab', run: () => 5 * 3 * 0.1, expected: 1.5 }]
  }
];

export function getCalculatorTemplates() {
  return templates.map(({ tests, ...definition }) => ({ ...definition, tests: tests.map(({ name, expected }) => ({ name, expected })) }));
}

export function generateCalculatorBatch(pack, existing = []) {
  const ids = new Set(existing.map(item => item.calculator?.id ?? item.id));
  const slugs = new Set(existing.map(item => item.calculator?.slug ?? item.slug));
  const generated = [];
  const skipped = [];

  for (const definition of templates) {
    if (ids.has(definition.id) || slugs.has(definition.slug)) {
      skipped.push({ id: definition.id, reason: 'Already exists in the current queue' });
      continue;
    }
    const calculator = createCalculatorDraft(definition, pack);
    const quality = runQualityGate(calculator, pack, definition.tests);
    generated.push({ calculator, quality, templateVersion: 1 });
    ids.add(definition.id);
    slugs.add(definition.slug);
  }

  return { generated, skipped, totalTemplates: templates.length };
}
