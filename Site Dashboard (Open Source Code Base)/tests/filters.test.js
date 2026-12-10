/* Run with: node tests/filters.test.js   (no dependencies) */
'use strict';
const assert = require('assert');
const vm = require('vm');
const fs = require('fs');
const path = require('path');
const Filters = require('../Dashboard Source Code (Open Source)/filters.js');

// sites.js assigns window.SITES; evaluate it in a sandbox.
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../Site Scores and Map Data (Open Source Code Included)/sites.js'), 'utf8'), sandbox);
const sites = sandbox.window.SITES;

const withMin = (overrides) => {
  const state = Filters.defaultState();
  Object.entries(overrides).forEach(([k, min]) => { state[k] = { na: false, min }; });
  return state;
};
const count = (overrides) => Filters.select(sites, withMin(overrides), 'n', 1).length;
let passed = 0;
const test = (name, fn) => { fn(); passed += 1; console.log('ok  ' + name); };

test('data: 60 sites with unique ids', () => {
  assert.strictEqual(sites.length, 60);
  assert.strictEqual(new Set(sites.map(s => s.n)).size, 60);
});

test('data: constructability equals zoning + environmental + logistics', () => {
  sites.forEach(s => assert.strictEqual(s.zoning + s.environmental + s.logistics, s.constructability, `site ${s.n}`));
});

test('data: composite follows the published weights', () => {
  sites.forEach(s => {
    const expected = s.siteline / 46 * 35 + s.constructability / 15 * 30 + s.need / 10 * 25 + s.landPts / 6 * 10;
    assert.ok(Math.abs(s.composite - expected) < 1e-9, `site ${s.n}`);
  });
});

test('data: land points match the acre bands', () => {
  const band = a => (a < 0.5 ? 1 : a < 1 ? 2 : a < 2 ? 3 : a < 5 ? 4 : a < 10 ? 5 : 6);
  sites.forEach(s => assert.strictEqual(s.landPts, band(s.acres), `site ${s.n}`));
});

test('all filters N/A returns every site', () => {
  assert.strictEqual(count({}), 60);
});

test('N/A ignores a slider even when its minimum is set', () => {
  const state = withMin({ need: 10 });
  state.need.na = true;
  assert.strictEqual(Filters.select(sites, state, 'n', 1).length, 60);
});

test('thresholds are inclusive minimums', () => {
  const need8 = sites.filter(s => s.need >= 8).length;
  assert.strictEqual(count({ need: 8 }), need8);
  assert.ok(sites.some(s => s.need === 8)); // a site exactly at the threshold is kept
});

test('filters combine with AND (acres >= 0.7, constructability >= 11, need >= 5)', () => {
  assert.strictEqual(count({ acres: 0.7, constructability: 11, need: 5 }), 5);
});

test('composite filter applies independently of the others', () => {
  assert.strictEqual(count({ composite: 65 }), sites.filter(s => s.composite >= 65).length);
});

test('sorting by composite descending puts the top site first', () => {
  const top = Filters.select(sites, Filters.defaultState(), 'composite', -1)[0];
  assert.strictEqual(top.site, '0 Meldon Ave SW');
});

test('sorting by name is alphabetical', () => {
  const names = Filters.select(sites, Filters.defaultState(), 'site', 1).map(s => s.site);
  assert.deepStrictEqual(Array.from(names), [...names].sort((a, b) => a.localeCompare(b)));
});

console.log(`\n${passed} tests passed`);
