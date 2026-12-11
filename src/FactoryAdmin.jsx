import { useMemo, useState } from 'react';
import { generateCalculatorBatch } from './engine/batchGenerator.js';

const STORAGE_KEY = 'calculator-factory.queue.v1';
const globalPack = { countryCode: 'GLOBAL', taxYear: 2026 };

function readQueue() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export default function FactoryAdmin({ lang = 'en' }) {
  const es = lang === 'es';
  const [queue, setQueue] = useState(readQueue);
  const [message, setMessage] = useState('');

  const passed = useMemo(() => queue.filter(item => item.quality?.passed).length, [queue]);

  function save(next) {
    setQueue(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setMessage(es ? 'Cola guardada en este navegador.' : 'Queue saved in this browser.');
    } catch {
      setMessage(es ? 'No se pudo guardar. Exporta una copia JSON.' : 'Could not save. Export a JSON backup.');
    }
  }

  function generate() {
    const result = generateCalculatorBatch(globalPack, queue);
    if (!result.generated.length) {
      setMessage(es ? 'Todas las plantillas ya están en la cola.' : 'All templates are already in the queue.');
      return;
    }
    save([...queue, ...result.generated]);
    setMessage(es
      ? `${result.generated.length} borradores creados; ${result.skipped.length} omitidos.`
      : `${result.generated.length} drafts created; ${result.skipped.length} skipped.`);
  }

  function exportQueue() {
    const content = JSON.stringify({ schemaVersion: 1, exportedAt: new Date().toISOString(), calculators: queue }, null, 2);
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'calculator-factory-queue.json';
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function removeItem(id) {
    save(queue.filter(item => item.calculator.id !== id));
  }

  return <section className="factory-admin" id="factory-admin">
    <div className="factory-admin-heading">
      <div><div className="eyebrow">{es ? 'HERRAMIENTAS INTERNAS' : 'INTERNAL WORKSPACE'}</div>
        <h2>{es ? 'Fábrica de calculadoras' : 'Calculator factory'}</h2>
        <p>{es ? 'Genera borradores bilingües, ejecuta controles básicos y conserva la cola en este navegador.' : 'Generate bilingual drafts, run basic quality checks and keep the queue in this browser.'}</p>
      </div>
      <div className="factory-actions">
        <button type="button" className="primary-button" onClick={generate}>{es ? 'Generar lote' : 'Generate batch'}</button>
        <button type="button" className="secondary-button" onClick={exportQueue} disabled={!queue.length}>{es ? 'Exportar JSON' : 'Export JSON'}</button>
      </div>
    </div>
    <div className="factory-stats">
      <div><strong>{queue.length}</strong><span>{es ? 'Borradores' : 'Drafts'}</span></div>
      <div><strong>{passed}</strong><span>{es ? 'Controles aprobados' : 'Quality checks passed'}</span></div>
      <div><strong>{queue.length - passed}</strong><span>{es ? 'Pendientes' : 'Needs review'}</span></div>
    </div>
    {message && <p className="factory-message" role="status">{message}</p>}
    <div className="factory-queue">
      {!queue.length && <p className="factory-empty">{es ? 'La cola está vacía. Genera el primer lote para crear cinco borradores.' : 'The queue is empty. Generate the first batch to create five drafts.'}</p>}
      {queue.map(item => <article className="factory-queue-item" key={item.calculator.id}>
        <div><strong>{item.calculator.locales[lang].title}</strong><small>{item.calculator.slug} · {item.calculator.formulaId}</small>
          <small>{item.quality.passed ? (es ? 'Control básico aprobado' : 'Basic quality check passed') : item.quality.errors.join(' · ')}</small></div>
        <div className="factory-item-actions"><span className={item.quality.passed ? 'quality-ok' : 'quality-pending'}>{item.calculator.status}</span><button type="button" onClick={() => removeItem(item.calculator.id)} aria-label={es ? 'Eliminar borrador' : 'Remove draft'}>×</button></div>
      </article>)}
    </div>
    <p className="factory-footnote">{es ? 'Los datos se guardan solo en este navegador. Exporta el JSON para respaldarlos. Estos borradores no se publican ni crean páginas SEO reales; la publicación requiere revisión y despliegue.' : 'Data is stored only in this browser. Export JSON for backup. Drafts are not published and do not create live SEO pages; publication still requires review and deployment.'}</p>
  </section>;
}
