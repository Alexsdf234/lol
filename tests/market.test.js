import test from 'node:test';
import assert from 'node:assert/strict';
import { countryCodes, localeCatalog, getMarketCoverage, listMarkets, getLocaleStatus } from '../src/data/marketRegistry.js';

test('market directory includes all 249 ISO 3166-1 alpha-2 entries', () => {
  assert.equal(countryCodes.length, 249);
  assert.equal(new Set(countryCodes).size, 249);
});
test('market coverage never marks unreviewed tax packs as production ready', () => {
  assert.equal(getMarketCoverage('US').taxStatus, 'partial');
  assert.equal(getMarketCoverage('CO').taxStatus, 'partial');
  assert.equal(getMarketCoverage('ES').taxStatus, 'draft');
  assert.equal(getMarketCoverage('FR').taxStatus, 'not-reviewed');
  assert.equal(getMarketCoverage('FR').publicationEligible, false);
});
test('language catalog distinguishes implemented and planned locales', () => {
  assert.equal(getLocaleStatus('en').status, 'active');
  assert.equal(getLocaleStatus('es').status, 'active');
  assert.equal(getLocaleStatus('pt').status, 'planned');
  assert.equal(localeCatalog.length, 28);
});
test('localized market directory returns all entries with readable names', () => {
  const markets = listMarkets('es');
  assert.equal(markets.length, 249);
  assert.ok(markets.some(m => m.code === 'CO' && m.name === 'Colombia'));
});
