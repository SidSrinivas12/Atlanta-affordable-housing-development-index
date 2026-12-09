# Atlanta Affordable Housing Development Index

Composite housing development index for 60 publicly owned, unused land parcels in Atlanta: study methods, data, and interactive dashboard with open source code base. Includes measures of parcel constructability, housing need, parcel size, and LIHTC score.

## The index

Each site is scored on four dimensions and combined into a Composite Housing Development Index (0–100):

| Dimension | Points | Weight |
|---|---|---|
| SiteLine LIHTC score | 0–46 | 35% |
| Constructability (zoning 6 + environmental 5 + logistics 4) | 0–15 | 30% |
| Regional Housing Need (income vs. AMI 6 + home value 4) | 0–10 | 25% |
| Land size (six acreage bands) | 1–6 | 10% |

```
composite = SiteLine/46 × 35 + Constructability/15 × 30 + Need/10 × 25 + Land/6 × 10
```

## What is in this repository

| Folder | Purpose |
|---|---|
| [`dashboard/`](dashboard/) | **The open source code base**: an interactive dashboard (filterable site list plus map) built with plain HTML, CSS and JavaScript. No build step and no dependencies. See `dashboard/README.md` |
| [`Study Data and Methodology/`](Study%20Data%20and%20Methodology/) | Everything needed to replicate the study: all index scores, the scoring rubrics, the raw data, the site vetting records, the methodology and the replication script. See its `README.md` |

## Run the dashboard

```bash
cd dashboard
python3 -m http.server 8000      # then open http://localhost:8000
```

Opening `dashboard/index.html` directly in a browser also works. Use the four minimum-threshold sliders (constructability, regional housing need, land size, SiteLine LIHTC; each has an N/A switch) and the independent composite slider. Sites that do not match dim on the map and drop out of the list.

## Replicate the study scores

Requires Python 3.8+ only. Nothing to install.

```bash
python3 "Study Data and Methodology/Replication Script/replicate_scores.py"
```

The script reads the files in `Raw Data/` and `All Index Scores/`, recomputes land size points, regional housing need points, constructability totals, the composite index and the ranking for all 60 sites, and compares each with the published table. Expected ending of the output:

```
  Composite (2 dp)   60 sites  OK
  Composite rank     60 sites  OK
  ...
RESULT: all scores reproduced
```

The scoring inputs come from these sources:

- **Acres**: Fulton County tax-parcel queries and the City of Atlanta property dataset in `Raw Data/` (51 of the 60 parcels are matched there by Parcel ID; the script lists the rest).
- **Neighborhood income and home value**: Niche profiles in `Raw Data/`, converted to points by the Regional Housing Need Rubric.
- **SiteLine LIHTC scores**: the SiteLine tool outputs in `Raw Data/`.
- **Zoning, environmental and logistics points**: assigned with the Constructability Rubric and recorded in `All Index Scores/Constructability Component Scores - 60 Sites.csv`; the aerial and FEMA flood checks behind them are in `Final 60 Sites and Vetting Information/`.

`Raw Data/Data Usage.docx` gives the origin and use of every raw file; `Methodology.docx` describes the full procedure.

## Run all checks

```bash
python3 -m unittest "Study Data and Methodology/Replication Script/test_scoring_rules.py"
python3 "Study Data and Methodology/Replication Script/verify_dashboard_data.py"
node dashboard/tests/filters.test.js
```

| Check | What it confirms |
|---|---|
| `test_scoring_rules.py` | Every scoring rule (land bands, income and home-value points, composite weights) at its band edges, plus the full 60-site replication |
| `verify_dashboard_data.py` | The dashboard's `sites.csv` equals the published study scores in every column for all 60 sites |
| `filters.test.js` | The dashboard's filter logic (thresholds, N/A switches, sorting) |

## License

MIT. See [`dashboard/LICENSE`](dashboard/LICENSE).
