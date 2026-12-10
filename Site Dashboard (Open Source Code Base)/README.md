# Atlanta Public Parcels: Housing Development Dashboard

This folder is the open source code base for the interactive dashboard. The code is written in plain HTML, CSS and JavaScript, and nothing needs to be installed. To run it, open `index.html` in a browser.

The dashboard shows the 60 publicly owned, vacant parcels in the City of Atlanta, scored on the Composite Housing Development Index. It has a filter for each of the four scores (SiteLine LIHTC, Constructability, Regional Housing Need and Land Size) and one for the Composite Index. A minimum can be set for each filter, or the filter can be switched to N/A to ignore it. As the filters change, the dashboard shows how many of the 60 sites match. The matching sites appear in a table, ranked from greatest to least Composite Index score. The sites also appear as dots on a map, where a larger dot means more acres and a stronger color means a higher Composite Index score. Sites that no longer match the filters turn gray.

Clicking a row or a dot shows that site's full score breakdown. So, a user will be able to filter through the 60 sites to find ones that match their preferences. For example, if they want a site that has at least 2 acres, a Constructability score of at least 10, and a Regional Housing Need score of at least 7, they will be able to find all of the matching sites through the dashboard. To run this, open **`index.html`** in a browser.

## README (What each folder and file is)

| Folder or file | What it contains |
|---|---|
| `index.html` | The open source code for the dashboard page. Open this file in a browser to run the dashboard. |
| `Dashboard Source Code (Open Source)/` | The open source code that builds the dashboard's filters, site table, map, colors and layout. |
| `Site Scores and Map Data (Open Source Code Included)/` | The scores and map positions for the 60 sites, and the open source code file the dashboard loads them from. |
| `tools/` | The open source code that prepares the data for the dashboard. |
| `tests/` | The open source code that tests the dashboard. |
| `LICENSE` | The terms for using and sharing this code. |

## Filters that are on the dashboard

| Filter | What it measures | Range of values |
|---|---|---|
| Constructability | The Constructability score, which is the Zoning (0-6), Environmental (0-5) and Logistics (0-4) points added together. | 0-15 |
| Regional Housing Need | The Regional Housing Need score, which is the neighborhood income points (0-6) and home value points (0-4) added together. | 0-10 |
| Land Size | The size of the parcel in acres. The top setting (15+) includes every site with 15 or more acres. | 0-15+ acres |
| SiteLine LIHTC | The SiteLine LIHTC score of the parcel, taken from the SiteLine tool. | 0-46 |
| Composite Index | The Composite Housing Development Index score, which combines the four scores above using their weights. | 0-100 |

Each filter sets a minimum. A site appears only if it meets the minimum of every filter that is turned on.

## The Composite Index Filter

```
composite = siteline/46*35 + constructability/15*30 + need/10*25 + land/6*10
```

Weights: SiteLine LIHTC 35%, constructability 30%, regional housing need 25%, land size 10%.

**Land Size points** are allocated according to the categorizations below.

| Parcel size (acres) | Land Size points |
|---|---|
| Under 0.5 | 1 |
| 0.5 to under 1 | 2 |
| 1 to under 2 | 3 |
| 2 to under 5 | 4 |
| 5 to under 10 | 5 |
| 10 or more | 6 |

**Regional Housing Need points** are the sum of two parts: income points (up to 6) and home value points (up to 4). Both are allocated according to the categorizations below.

Income points are based on the neighborhood's median household income as a percentage of the Area Median Income (AMI) of $102,100.

| Median household income as a % of AMI | Income points |
|---|---|
| 30% or less | 6 |
| Over 30% up to 50% | 5 |
| Over 50% up to 60% | 4 |
| Over 60% up to 80% | 3 |
| Over 80% up to 100% | 2 |
| Over 100% up to 120% | 1 |
| Over 120% | 0 |

Home value points are based on the neighborhood's median home value.

| Median home value | Home value points |
|---|---|
| $750,000 or more | 4 |
| $450,000 to under $750,000 | 3 |
| $300,000 to under $450,000 | 2 |
| $200,000 to under $300,000 | 1 |
| Under $200,000 | 0 |

## How to Rebuild the Data and Run the Tests

Both commands are run from this folder.

To rebuild the data, run:

```
python3 tools/build_data.py
```

You can run this after changing a score in `sites.csv` or a map position in `coordinates.csv`. The dashboard only displays what is in `sites.js`, so this command updates `sites.js` to match the changes. It also checks that the data is consistent, for example that each Constructability score equals its Zoning, Environmental and Logistics points added together. If a check fails, `sites.js` is not updated.

To run the tests, run:

```
node tests/filters.test.js
```

This needs Node 14 or newer and no other packages. When every check passes, it prints "11 tests passed."

## Data sources

The scores are those in `../Study Data and Methodology/4 - All Index Scores/` (checked by
`../Study Data and Methodology/6 - Replication Script/verify_dashboard_data.py`); the underlying sources are
documented in `../Study Data and Methodology/1 - Raw Data/0 - How the data was used and what it means.md`: City of Atlanta Department of City Planning (zoning, property information), Fulton
County parcel data, FEMA National Flood Hazard Layer, HUD (LIHTC database, MTSP income limits), the
SiteLine LIHTC tool (InvestATL & Emory University, n.d.), and Niche neighborhood data (retrieved December 2,
2026).

## License

MIT. See `LICENSE`. Copyright (c) 2026 Sid Srinivas, Andrea Wang, Cynthia Lin.
