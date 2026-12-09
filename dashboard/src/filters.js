/**
 * Pure filtering and sorting logic for the dashboard. No DOM access, so it can
 * be unit-tested in Node (see tests/filters.test.js) and reused in the browser.
 *
 * A site record looks like:
 *   { n, site, neighborhood, siteline, constructability, need, acres,
 *     composite, ... }   (see tools/build_data.py for the full list)
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Filters = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /**
   * One entry per slider. `key` is the site field it filters on. Every slider
   * is a minimum threshold ("at least"). `step` and `max` bound the control.
   */
  const FILTERS = [
    { key: 'constructability', label: 'Constructability',      max: 15,  step: 1,   unit: '/15' },
    { key: 'need',             label: 'Regional housing need', max: 10,  step: 1,   unit: '/10' },
    { key: 'acres',            label: 'Land size',             max: 15,  step: 0.1, unit: ' ac', maxSuffix: '+' },
    { key: 'siteline',         label: 'SiteLine LIHTC',        max: 46,  step: 0.5, unit: '/46' },
    { key: 'composite',        label: 'Composite index',       max: 100, step: 1,   unit: '/100', independent: true },
  ];

  /** Initial state: every filter switched to N/A (ignored). */
  function defaultState() {
    const state = {};
    FILTERS.forEach(f => { state[f.key] = { na: true, min: 0 }; });
    return state;
  }

  /** True if the site meets every active (non-N/A) minimum. */
  function passes(site, state) {
    return FILTERS.every(f => state[f.key].na || site[f.key] >= state[f.key].min);
  }

  /** Sites that pass, ordered by `sortKey` (`direction` 1 ascending, -1 descending). */
  function select(sites, state, sortKey, direction) {
    const compare = (a, b) => typeof a[sortKey] === 'string'
      ? a[sortKey].localeCompare(b[sortKey])
      : a[sortKey] - b[sortKey];
    return sites.filter(s => passes(s, state)).sort((a, b) => direction * compare(a, b));
  }

  return { FILTERS, defaultState, passes, select };
});
