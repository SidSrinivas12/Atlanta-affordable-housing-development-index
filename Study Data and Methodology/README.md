# Study Data and Methodology

## README: Descriptions of the components of this folder

This folder contains everything behind the scores shown in the dashboard: the final scores, the scoring rubrics, the raw data, the site vetting records, and a script that recalculates the scores. Start with `Study Methodology.docx`, which explains how the study was done.

| Folder or file | What it contains |
|---|---|
| `Study Methodology.docx` | A description of how the study was done, including its purpose, how the Composite Housing Development Index is built and why it is weighted as it is, how the 60 sites were chosen, how each dimension was scored, and how the scores can be replicated. |
| `1 - Raw Data/` | These are the source data files used to narrow the candidate pool and create the index scores, and the file "How the data was used and what it means" explains what each file is and how it was used. |
| `2 - Final 60 Sites and Vetting Information/` | The final 60 sites, their parcel IDs, their owner and neighborhood, and the FEMA flood check log alongside the aerial vetting log. |
| `3 - Rubrics Used for Scoring/` | These are the criterion bands used to score sites on constructability and regional housing need. They are distinct rubrics that correspond to these two dimensions of the composite index. Each rubric contains the scoring criteria alongside the sources used to determine where the site scored. This is how the constructability and regional housing need scores were created. A third document, the Composite Index Weightage, gives the formula and weights that combine the four dimensions into the Composite Index. |
| `4 - All Index Scores/` | This contains the addresses and parcel IDs for each of the 60 sites with its score on each of the four dimensions (SiteLine LIHTC, Constructability, Regional Housing Need and Land Size) and its Composite Index score. Two more files break the Constructability and Regional Housing Need scores down into their components. |
| `5 - Summary Scoring Documents/` | These are readable summaries for the Composite Index and each of its four parts (Constructability, Regional Housing Need, Land Size and SiteLine), covering all 60 sites. They are intended to be convenient deliverables that summarize the scores and rankings of the study. |
| `6 - Replication Script/` | The script that recalculates the scores from the raw data and checks them against `4 - All Index Scores/`, plus two supporting files. The purpose is to replicate the calculations used to produce the scores and the weighted index during the study. The README file in the folder explains this more in depth as well. |

The interactive dashboard that displays these scores is in the `Site Dashboard (Open Source Code Base)` folder of this repository.
