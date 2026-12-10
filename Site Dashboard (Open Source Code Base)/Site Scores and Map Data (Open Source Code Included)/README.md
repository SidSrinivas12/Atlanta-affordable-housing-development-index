# README (What each file is)

This folder contains the open source code and data the dashboard displays: the scores for the 60 sites and their map positions.

| Folder or file | What it contains |
|---|---|
| `coordinates.csv` | The map position (latitude and longitude) of each of the 60 sites. These positions are approximate, at the neighborhood level, and do not mark the exact parcel location. |
| `sites.csv` | This file contains the scores for each of the 60 sites. This includes the address, neighborhood, and the score on each of the four dimensions (SiteLine LIHTC, Constructability, Regional Housing Need and Land Size), along with the inputs behind them, which are the zoning, environmental and logistics points, the neighborhood income as a percentage of AMI, the median home value, and the acreage. These match the scores in `4 - All Index Scores/`. |
| `sites.js` | This is the open source code file the dashboard loads to display the sites. It combines `sites.csv` and `coordinates.csv` and adds the Composite Housing Development Index score for each site. |
