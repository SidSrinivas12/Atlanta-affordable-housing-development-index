/**
 * Dashboard UI: filter cards, sortable table, map and detail panel.
 * Depends on window.SITES (sites.js) and window.Filters (filters.js).
 */
(function () {
  'use strict';

  const { FILTERS, defaultState, passes, select } = window.Filters;
  const sites = window.SITES.map(s => ({ ...s })); // copy: pasted coordinates may overwrite lat/lon

  // ---- Map geometry (equirectangular projection of the Atlanta area) ----
  const MAP = { size: 560, pad: 20, latMin: 33.62, latMax: 33.85, lonMin: -84.56, lonMax: -84.32 };
  const LANDMARKS = [ // [name, lat, lon]: public reference points
    ['Downtown (Five Points)', 33.7537, -84.3915], ['Midtown', 33.7810, -84.3830],
    ['Grant Park', 33.7390, -84.3700], ['Lakewood Amphitheatre', 33.6992, -84.4107],
    ['Buckhead (Lenox)', 33.8460, -84.3580], ['Hartsfield-Jackson Airport', 33.6407, -84.4277],
  ];
  const COMPOSITE_RANGE = [35, 75]; // composite values mapped to the color ramp ends
  const TABLE_COLUMNS = [
    ['site', 'Address'], ['composite', 'Composite Index (of 100)'], ['constructability', 'Constructability (of 15)'],
    ['need', 'Regional Housing Need (of 10)'], ['acres', 'Acres'], ['siteline', 'SiteLine LIHTC (of 46)'],
  ];

  const state = defaultState();
  let sortKey = 'composite';
  let sortDir = -1;
  let selectedId = null;

  const $ = sel => document.querySelector(sel);
  const el = { filters: $('#filters'), count: $('#count'), head: $('#tbl thead'),
               body: $('#tbl tbody'), map: $('#map'), detail: $('#det'), tip: $('#tip') };

  /** Escape text before inserting it as HTML. */
  function esc(value) {
    const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(value).replace(/[&<>"']/g, c => entities[c]);
  }

  const project = site => [
    MAP.pad + (site.lon - MAP.lonMin) / (MAP.lonMax - MAP.lonMin) * (MAP.size - 2 * MAP.pad),
    MAP.pad + (MAP.latMax - site.lat) / (MAP.latMax - MAP.latMin) * (MAP.size - 2 * MAP.pad),
  ];

  // ---- Filter cards ----
  function buildFilters() {
    el.filters.innerHTML = FILTERS.map(f => `
      <div class="f off${f.independent ? ' comp' : ''}" id="f-${f.key}">
        <div class="fh"><span>${f.label}</span>
          <button class="na on" aria-pressed="true" data-key="${f.key}">N/A</button></div>
        <input type="range" min="0" max="${f.max}" step="${f.step}" value="0"
               data-key="${f.key}" aria-label="${f.label} minimum">
        <div class="ft"><span>0</span><span class="fv" id="v-${f.key}">any</span>
          <span>${f.max}${f.maxSuffix || ''}</span></div>
      </div>`).join('');
  }

  function syncFilterCards() {
    FILTERS.forEach(f => {
      const s = state[f.key];
      const card = $('#f-' + f.key);
      card.classList.toggle('off', s.na);
      const toggle = card.querySelector('.na');
      toggle.classList.toggle('on', s.na);
      toggle.setAttribute('aria-pressed', String(s.na));
      $('#v-' + f.key).textContent = s.na ? 'any' : '≥ ' + s.min + f.unit;
    });
  }

  // ---- Table, map, detail ----
  function renderTable(matches) {
    el.head.innerHTML = '<tr>' + TABLE_COLUMNS.map(([k, label]) =>
      `<th data-sort="${k}">${label}</th>`).join('') + '</tr>';
    el.body.innerHTML = matches.map(s => `
      <tr class="row${s.n === selectedId ? ' sel' : ''}" data-n="${s.n}" tabindex="0">
        <td>${esc(s.site)}<small>${esc(s.neighborhood)}</small></td>
        <td><span class="bd">${s.composite.toFixed(1)}</span></td>
        <td>${s.constructability}</td><td>${s.need}</td><td>${s.acres}</td><td>${s.siteline}</td>
      </tr>`).join('') || '<tr><td colspan="6">No sites match. Loosen a filter.</td></tr>';
  }

  function dotColor(composite) {
    const [lo, hi] = COMPOSITE_RANGE;
    const t = Math.max(0, Math.min(1, (composite - lo) / (hi - lo)));
    return `color-mix(in srgb, var(--s1) ${Math.round(40 + 60 * t)}%, var(--s0))`;
  }

  function renderMap() {
    const inner = MAP.size - 2 * MAP.pad;
    let svg = `<rect x="${MAP.pad}" y="${MAP.pad}" width="${inner}" height="${inner}" rx="8" style="fill:none;stroke:var(--line)"/>`;
    // Draw filtered-out sites first, then low-to-high composite, so strong matches sit on top.
    const drawOrder = [...sites].sort((a, b) =>
      passes(a, state) - passes(b, state) || a.composite - b.composite);
    drawOrder.forEach(s => {
      const [x, y] = project(s);
      const match = passes(s, state);
      const radius = 4 + Math.min(9, Math.sqrt(s.acres) * 1.6);
      const isSel = s.n === selectedId;
      svg += `<circle data-n="${s.n}" cx="${x}" cy="${y}" r="${radius}" style="cursor:pointer;` +
        `fill:${match ? dotColor(s.composite) : 'var(--dim)'};fill-opacity:${match ? 0.9 : 0.45};` +
        `stroke:${isSel ? 'var(--sel)' : 'var(--card)'};stroke-width:${isSel ? 3 : 1.5}"/>`;
    });
    // Landmark labels go on top of the dots, with a halo so they stay legible over them.
    LANDMARKS.forEach(([name, lat, lon]) => {
      const [x, y] = project({ lat, lon });
      svg += `<text x="${x}" y="${y}" font-size="10" text-anchor="middle" style="pointer-events:none;` +
        `fill:var(--mute);stroke:var(--card);stroke-width:3;paint-order:stroke">\u25c7 ${name}</text>`;
    });
    el.map.innerHTML = svg;
  }

  function renderDetail() {
    const s = sites.find(x => x.n === selectedId);
    if (!s) return;
    el.detail.innerHTML =
      `<b>#${s.n} ${esc(s.site)}</b> <span class="k">${esc(s.neighborhood)}</span><br>` +
      `Composite <b>${s.composite.toFixed(2)}</b>/100 · SiteLine ${s.siteline}/46 · ` +
      `Constructability ${s.constructability}/15 (zoning ${s.zoning}/6, environmental ${s.environmental}/5, ` +
      `logistics ${s.logistics}/4) · Need ${s.need}/10 (median household income ${s.pctAmi}% of AMI, ` +
      `home value $${Math.round(s.homeValue).toLocaleString()}) · ${s.acres} acres (${s.landPts}/6 land points)`;
  }

  function update() {
    syncFilterCards();
    const matches = select(sites, state, sortKey, sortDir);
    el.count.textContent = `${matches.length} of ${sites.length} sites match`;
    renderTable(matches);
    renderMap();
  }

  function selectSite(n) {
    selectedId = n;
    renderDetail();
    update();
  }

  // ---- Events ----
  el.filters.addEventListener('input', e => {
    const key = e.target.dataset.key;
    if (!key) return;
    state[key] = { na: false, min: Number(e.target.value) };
    update();
  });
  el.filters.addEventListener('click', e => {
    const toggle = e.target.closest('.na');
    if (!toggle) return;
    state[toggle.dataset.key].na = !state[toggle.dataset.key].na;
    update();
  });
  $('#reset').addEventListener('click', () => {
    FILTERS.forEach(f => {
      state[f.key] = { na: true, min: 0 };
      el.filters.querySelector(`input[data-key="${f.key}"]`).value = 0;
    });
    update();
  });
  el.head.addEventListener('click', e => {
    const key = e.target.dataset.sort;
    if (!key) return;
    if (sortKey === key) sortDir = -sortDir;
    else { sortKey = key; sortDir = key === 'site' ? 1 : -1; }
    update();
  });
  el.body.addEventListener('click', e => {
    const row = e.target.closest('tr.row');
    if (row) selectSite(Number(row.dataset.n));
  });
  el.body.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const row = e.target.closest('tr.row');
    if (row) { e.preventDefault(); selectSite(Number(row.dataset.n)); }
  });
  el.map.addEventListener('click', e => {
    if (e.target.dataset.n) selectSite(Number(e.target.dataset.n));
  });
  el.map.addEventListener('mousemove', e => {
    const site = sites.find(s => String(s.n) === e.target.dataset.n);
    if (!site) { el.tip.style.display = 'none'; return; }
    el.tip.innerHTML = `<b>${esc(site.site)}</b><br>Composite ${site.composite.toFixed(1)} · ${site.acres} ac`;
    el.tip.style.display = 'block';
    el.tip.style.left = Math.min(e.clientX + 12, window.innerWidth - 250) + 'px';
    el.tip.style.top = e.clientY + 12 + 'px';
  });
  el.map.addEventListener('mouseleave', () => { el.tip.style.display = 'none'; });

  // Optional: paste "n,lat,lon" lines to replace the approximate positions.
  $('#ll').addEventListener('input', e => {
    e.target.value.split('\n').forEach(line => {
      const [n, lat, lon] = line.split(',').map(Number);
      const site = sites.find(s => s.n === n);
      if (site && Number.isFinite(lat) && Number.isFinite(lon)) { site.lat = lat; site.lon = lon; }
    });
    update();
  });

  buildFilters();
  update();
})();
