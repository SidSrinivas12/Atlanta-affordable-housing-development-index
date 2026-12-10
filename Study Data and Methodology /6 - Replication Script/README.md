# Replication Script

This folder contains the script that replicates the calculations which we used to compute the index scores from the individual dimension scores. It also contains 2 supporting files, which are described below.

**`replicate_scores.py`**: This script reads the raw data in `1 - Raw Data/` and the scores in `4 - All Index Scores/`. It recomputes the land size and regional housing need point totals from the raw data, adds up the recorded constructability component points, and turns them into the composite index scores and rankings. It then compares each result with the published table and reports whether they match. Then, it prints the top 10 sites by composite score. For 51 of the 60 sites, the acreage in the raw files matches the published acreage. For the other 9 sites (Nos. 5, 51, 52, 53, 55, 57, 58, 59 and 60), the acreage was taken from the City of Atlanta GIS parcel map, so the script uses the published acreage.

**`test_scoring_rules.py`**: This file contains automatic checks to ensure the scoring rules in `replicate_scores.py` are correct for land size, income and home value point scales, and weightage for the composite index.

**`verify_dashboard_data.py`**: This file checks that the data used by the dashboard (`Site Dashboard (Open Source Code Base)/Site Scores and Map Data (Open Source Code Included)/sites.csv`) matches the published scores in `4 - All Index Scores/` for all 60 sites, so that the dashboard shows the same numbers as the study.
