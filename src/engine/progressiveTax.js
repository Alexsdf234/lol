export function calculateProgressiveTax(taxableIncome, brackets) {
  if (!Number.isFinite(taxableIncome) || taxableIncome < 0) throw new RangeError('taxableIncome must be finite and non-negative');
  if (!Array.isArray(brackets) || !brackets.length) throw new TypeError('At least one tax bracket is required');
  const sorted = [...brackets].sort((a,b) => a.from-b.from);
  let previous = 0;
  for (const b of sorted) {
    if (!Number.isFinite(b.from) || b.from !== previous || !Number.isFinite(b.rate) || b.rate < 0 || b.rate > 1 ||
        (b.to !== null && (!Number.isFinite(b.to) || b.to <= b.from))) throw new TypeError('Invalid or non-contiguous tax brackets');
    previous = b.to;
  }
  if (sorted[sorted.length-1].to !== null) throw new TypeError('The final tax bracket must be open-ended');
  let tax = 0;
  for (const b of sorted) {
    if (taxableIncome <= b.from) break;
    const upper = b.to === null ? taxableIncome : Math.min(taxableIncome,b.to);
    tax += Math.max(0,upper-b.from)*b.rate;
    if (b.to === null || taxableIncome <= b.to) break;
  }
  return Math.round((tax+Number.EPSILON)*100)/100;
}
export function calculateVat(amount,rate,mode='exclusive') {
  if (!Number.isFinite(amount)||amount<0||!Number.isFinite(rate)||rate<0||rate>1) throw new RangeError('Invalid amount or VAT rate');
  if (mode==='exclusive') { const vat=amount*rate; return {net:amount,vat:round(vat),gross:round(amount+vat)}; }
  if (mode==='inclusive') { const net=amount/(1+rate); return {net:round(net),vat:round(amount-net),gross:round(amount)}; }
  throw new TypeError('mode must be exclusive or inclusive');
}
function round(n){return Math.round((n+Number.EPSILON)*100)/100;}
