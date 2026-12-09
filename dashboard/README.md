# Atlanta Public Parcels: Housing Development Dashboard

An interactive screen of 60 publicly owned, vacant parcels in the City of Atlanta, scored on a
**Composite Housing Development Index**. Set a minimum for each score, switch any filter to N/A to
ignore it, and the list and map update. Sites that no longer match dim on the map.

No build step and no dependencies: open `index.html` in a browser.

## Filters

| Slider | Field | Range |
|---|---|---|
| Constructability | zoning (0-6) + environmental (0-5) + logistics (0-4) | 0-15 |
| Regional housing need | income vs. AMI (0-6) + home value (0-4) | 0-10 |
| Land size | acres | 0-15+ |
| SiteLine LIHTC | SiteLine LIHTC score | 0-46 |
| Composite index | derived from the four above | 0-100 |

Every slider is an inclusive **minimum**. Filters combine with AND. The composite filter is
independent because the composite is computed from the other four scores, so it is applied alongside
them rather than linked.

## The composite index

```
composite = siteline/46*35 + constructability/15*30 + need/10*25 + land/6*10
```

Weights: SiteLine LIHTC 35%, constructability 30%, regional housing need 25%, land size 10%.

Land-size points by acreage: under 0.5 = 1, 0.5 to <1 = 2, 1 to <2 = 3, 2 to <5 = 4, 5 to <10 = 5,
10 or more = 6.

Need points: income points by median household income as a % of AMI ($102,100) (<=30% = 6, <=50% = 5,
<=60% = 4, <=80% = 3, <=100% = 2, <=120% = 1, else 0) plus home-value points by neighborhood median
home value (>=$750K = 4, >=$450K = 3, >=$300K = 2, >=$200K = 1, else 0).

## Project layout

```
index.html            page structure
src/styles.css        styles (light and dark mode)
src/filters.js        pure filter/sort logic (no DOM), unit-tested
src/app.js            UI: filter cards, table, map, detail panel
data/sites.csv        source scores, one row per site
data/coordinates.csv  map positions (approximate, see below)
data/sites.js         generated from the two CSVs; loaded by index.html
tools/build_data.py   regenerates data/sites.js and validates the scores
tests/filters.test.js tests for the data and the filters
```

## Develop

```
python3 tools/build_data.py     # regenerate data/sites.js after editing a CSV
node tests/filters.test.js      # run the tests (Node 14+, no packages)
```

`build_data.py` recomputes the composite from its components and stops if constructability does not
equal zoning + environmental + logistics.

## Known limitations

- **Map positions are approximate.** The sites were scored without coordinates, so each dot sits near
  its neighborhood centroid with a small offset so dots do not overlap. They are not parcel
  locations. For exact points, replace the rows in `data/coordinates.csv` (columns `n,lat,lon`) with
  parcel centroids in WGS84 and rerun `tools/build_data.py`. You can also paste `n,lat,lon` lines
  into the box under the map to preview exact points without rebuilding.
- The map is a schematic: no street or satellite tiles.
- `pct_ami` is shown to one decimal; need points were assigned from the unrounded value.

## Data sources

Scores come from the project's analysis; the underlying sources are listed in the project
bibliography: City of Atlanta Department of City Planning (zoning, property information), Fulton
County parcel data, FEMA National Flood Hazard Layer, HUD (LIHTC database, MTSP income limits), the
SiteLine LIHTC tool (Shah, Nickas & Wang, 2026), and Niche neighborhood data (retrieved December 2,
2026).

## License

MIT. See `LICENSE`.
