# README (What each file is)

This folder contains the open source code that prepares the data for the dashboard.

| Folder or file | What it contains |
|---|---|
| `build_data.py` | The open source code that combines `sites.csv` and `coordinates.csv` into `sites.js`, the single file the dashboard loads. It calculates the Composite Housing Development Index score for each site and checks the data before saving it, including that there are 60 sites and that each Constructability score equals its Zoning, Environmental and Logistics points added together. |
