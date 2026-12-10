# Atlanta Affordable Housing Development Index

This study produced a composite housing development index for 60 publicly owned, unused land parcels in Atlanta. This repository contains the methodology of the study, the raw data and processed data, and an interactive dashboard of the study results with an open source code base. The index includes measures of parcel constructability, housing needs, parcel size, and LIHTC score.

## The index

The index is composed of four separate dimensions, which are constructability, regional housing need, parcel size, and LIHTC score. These are then combined into a weighted composite index to measure the parcels' potential for affordable housing development. The index is on a scale of 1-100. The components of the index and their respective weightages are broken down below.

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

The [`Site Dashboard (Open Source Code Base)`](Site%20Dashboard%20%28Open%20Source%20Code%20Base%29/) folder contains the open source code base for the interactive dashboard, which allows users to filter sites based on their preference. It is built with HTML, CSS, and JavaScript and runs without additional steps. See [`Site Dashboard (Open Source Code Base)/README.md`](Site%20Dashboard%20%28Open%20Source%20Code%20Base%29/README.md).

The [`Study Data and Methodology`](Study%20Data%20and%20Methodology/) folder contains all of the information needed to replicate the study. It has all of the index scores for the 60 parcels that were evaluated. It also contains the rubrics that were used to provide those scores, the raw data the scores were based on, and the methodology of the study. This folder also has site vetting records, which were used for visual confirmation, and the replication script. The script recomputes the index scores from the raw data and the recorded component scores, and checks them against the published scores. See [`Study Data and Methodology/README.md`](Study%20Data%20and%20Methodology/README.md).

## Run the dashboard

Steps to run the dashboard (from the top folder of the repository):

```bash
cd "Site Dashboard (Open Source Code Base)"
python3 -m http.server 8000
# then open http://localhost:8000
```

You can also open `Site Dashboard (Open Source Code Base)/index.html` in a browser directly to run the dashboard. The dashboard allows users to use the four sliders to filter the 60 sites based on their preferences. For example, to find properties of at least 2 acres with a LIHTC score of at least 30, a user sets the land size slider to 2 acres and the SiteLine LIHTC slider to 30, and the 7 matching sites remain highlighted. The dashboard also contains a composite index slider to filter the parcels by the composite index. Sites that do not match dim on the map and drop from the list as the user filters.

## Replicate the study scores

Requires Python 3.8+ only. Nothing to install. From the top folder of the repository, run:

```bash
python3 "Study Data and Methodology/6 - Replication Script/replicate_scores.py"
```

The script reads the raw data in the folder `1 - Raw Data/` and also all the index scores in `4 - All Index Scores/`. It then recomputes the land size, regional housing need, and constructability totals, alongside recomputing the composite index scores and rankings for all 60 sites. It then compares each with the published table. So, it mimics the process of transforming the point totals within each index for the four dimensions into the scaled, composite index out of 100. Expected ending of the output:

```
  Composite (2 dp)   60 sites  OK
  Composite rank     60 sites  OK
  ...
RESULT: all scores reproduced
```

The following sources were used to collect the data that influenced and determined the scoring inputs:

- **Acres**: Fulton County tax-parcel queries and the City of Atlanta property dataset in `1 - Raw Data/` (51 of the 60 parcels are matched there by Parcel ID; the script lists the rest).
- **Neighborhood income and home value**: Niche profiles in `1 - Raw Data/`, converted to points by the Regional Housing Need Rubric.
- **SiteLine LIHTC scores**: the SiteLine tool outputs in `1 - Raw Data/`.
- **Zoning, environmental and logistics points**: assigned with the Constructability Rubric and recorded in `4 - All Index Scores/Constructability Component Scores - 60 Sites.csv`; the aerial and FEMA flood checks behind them are in `2 - Final 60 Sites and Vetting Information/`.

`1 - Raw Data/0 - How the data was used and what it means.md` explains the origin and use of every raw file and is the full citation list for the project; `Study Methodology.docx` describes the full procedure.

## License

MIT. See [`Site Dashboard (Open Source Code Base)/LICENSE`](Site%20Dashboard%20%28Open%20Source%20Code%20Base%29/LICENSE).
