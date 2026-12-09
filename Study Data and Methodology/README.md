# Study Data and Methodology

Everything behind the scores shown in the dashboard: the final scores, the rubrics, the raw data,
the site vetting records and a script that recomputes the scores. Start with `Methodology.docx`.

| Item | What it contains |
|---|---|
| `Methodology.docx` | A concise description of how the Composite Housing Development Index was built and scored |
| `All Index Scores/` | One row per site (address, parcel ID) with its score on all five dimensions: SiteLine LIHTC, Constructability, Regional Housing Need, Land Size and the Composite Index. Two further files break down the Constructability and Regional Housing Need scores into their components |
| `Rubrics Used for Scoring/` | The Constructability Rubric and the Regional Housing Need Rubric (each lists the source for every component it scores) and the Composite Index Weightage |
| `Raw Data/` | The source data files, named for what they are, and `Data Usage.docx`, which states where each file came from, how it was used and its source in the bibliography |
| `Final 60 Sites and Vetting Information/` | The final 60 sites with owner and neighborhood, the aerial vetting log and the FEMA flood check log |
| `Summary Scoring Documents/` | Readable summaries of the Composite, Regional Housing Need, Land Size and SiteLine scores for all 60 sites (the same numbers as `All Index Scores/`, formatted as documents) |
| `Replication Script/` | `replicate_scores.py` replicates the calculations used to compute the scores: it reads the raw data files and the component points, recomputes land size, regional housing need, constructability totals, the composite index and the ranking, and checks all of them against `All Index Scores/`. `test_scoring_rules.py` tests each scoring rule at its band edges. `verify_dashboard_data.py` checks that the dashboard's data matches `All Index Scores/` |

The interactive dashboard that displays these scores is in the `dashboard` folder of this repository.
