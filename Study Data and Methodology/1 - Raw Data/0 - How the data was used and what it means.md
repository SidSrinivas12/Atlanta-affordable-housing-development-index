# How the data was used and what it means

This file explains each raw data file in the `1 - Raw Data/` folder and each other source used in the study: what it is, how it was used, and its source (APA 7). It is also the full citation list for the project.

## Files in this folder

### 1. City of Atlanta Publicly Owned Property Dataset.csv

- **What it is:** This is the City layer of publicly owned parcels. It has 5,210 data rows and contains information including the owner, zoning, future land use, flood and slope percentages, and brownfield and tracker fields.
- **How it was used:** The data was used to screen the candidate parcels for eligibility. It provided data on zoning, future land use, flood and slope, brownfield, and parcel dimensions for the Constructability index. It also provided the neighborhood names, which were used in creating the Regional Housing Need index.
- **Source:** City of Atlanta Department of City Planning. (n.d.-c). *Property information* [Interactive map and data set]. Retrieved December 8, 2026, from https://gis.atlantaga.gov/propinfo/

### 2. Fulton County Tax Parcels Query - Vacant Exempt Land (Land Use Code 600, 1744 parcels).json

- **What it is:** This is the query result from the County parcel data. It provides the parcel ID, address, owner, tax district, land use code, acres, and neighborhood for 1,744 parcels that are coded as Vacant Exempt Land.
- **How it was used:** These parcels were part of the candidate pool of public vacant parcels, along with the other candidate sources. The pool was then vetted and narrowed to the 60 sites used in the study. This source also provided confirmation of owner and acreage.
- **Source:** Fulton County Board of Assessors. (n.d.). *Tax parcels* [Map service]. Retrieved December 8, 2026, from https://gismaps.fultoncountyga.gov/arcgispub/rest/services/OpenData/Tax_Parcels/MapServer

### 3. Fulton County Tax Parcels Query - Improved Government-Owned (Land Use Code 699, 228 parcels).json

- **What it is:** This is the government parcel data query for 228 government-owned parcels that are coded 699, with the same fields as the Land Use Code 600 query.
- **How it was used:** These parcels were also added to the candidate pool. Parcels with recorded improvements were flagged and checked for improvement value.
- **Source:** Fulton County Board of Assessors. (n.d.). *Tax parcels* [Map service]. Retrieved December 8, 2026, from https://gismaps.fultoncountyga.gov/arcgispub/rest/services/OpenData/Tax_Parcels/MapServer

### 4. SiteLine LIHTC Scores - 60 Sites.csv

- **What it is:** This is the SiteLine score (of 46) for each of the 60 sites, from running each parcel through the tool.
- **How it was used:** This was used for the LIHTC dimension of our composite index. It is 35% of the composite index, and the scores were taken as given by SiteLine, then divided by the 46-point maximum and multiplied by 35 to place them on the composite’s scale.
- **Source:** InvestATL & Emory University. (n.d.). *SiteLine: An ATL metro area LIHTC scorer* [Web application]. Retrieved December 9, 2026, from https://kmcalist682336.github.io/sitelineLIHTC/

### 5. Niche Neighborhood Income and Home Value - Inputs.csv

- **What it is:** This is the median household income and median home value data for each neighborhood that contains at least one of the 60 sites.
- **How it was used:** It was used in the Regional Housing Need Index. Income was utilized as a share of area median income (AMI) and scored between 0-6 points. Home value was scored between 0-4 points. These 2 factors made up the total score for the Regional Housing Need Index, which is 25% of the composite index.
- **Source:** Niche. (n.d.). *Neighborhood profiles, Atlanta, GA* [Data set]. Retrieved December 2, 2026, from https://www.niche.com/places-to-live/

## Other sources used in scoring (not stored as files)

- Federal Emergency Management Agency. (n.d.). *National Flood Hazard Layer* [Map viewer]. Retrieved December 8, 2026, from https://www.fema.gov/flood-maps/national-flood-hazard-layer
  - **Used for:** This was used to check the flood risk each site has. It was used specifically for parcels where the city layer had no flood percentage. (See the FEMA Flood Check Log in Final 60 Sites and Vetting Information.)
- Google. (n.d.). *Google Maps* [Satellite imagery]. Retrieved December 8, 2026, from https://www.google.com/maps
  - **Used for:** Aerial review of every parcel (vacancy, tree cover, structures, frontage, adjacent uses), recorded in the Aerial Vetting Log.
- City of Atlanta Department of City Planning. (n.d.-d). *Zoning map* [Interactive map]. Retrieved December 8, 2026, from https://gis.atlantaga.gov/zoningmap/
  - **Used for:** Checking each parcel’s zoning district.
- City of Atlanta. (n.d.). *Code of ordinances, Part III: Land Development Code, Part 16: Zoning* [Municipal code]. Municode. Retrieved December 8, 2026, from https://library.municode.com/ga/atlanta/codes/code_of_ordinances?nodeId=PTIIICOORANDECO
  - **Used for:** To find out what each zoning district is meant to be used for, and how large a building it allows on a lot (the floor-area ratio). Together these showed whether a parcel’s zoning fits housing and roughly how many homes it could hold, which were used in the Constructability index.
- City of Atlanta Department of City Planning. (n.d.-c). *Property information* [Interactive map and data set]. Retrieved December 8, 2026, from https://gis.atlantaga.gov/propinfo/
  - **Used for:** Parcel acreage and boundaries. The acreage for nine sites (Nos. 5, 51, 52, 53, 55, 57, 58, 59 and 60) was taken from this map, because it is not in the raw data files above.
- Gill Group. (2023, September 27). *Market study: Jonesboro North, 2291 Jonesboro Road SE, Atlanta, Georgia 30315* [Report prepared for Conifer Realty, LLC]. Georgia Department of Community Affairs. https://dca.georgia.gov/document/forms/2023-534jonesboromspdf/download
  - **Used for:** Water and sewer confirmation and zoning check for 2291 Jonesboro Rd SE, due to conflicting data in the city layer.
- Russell, D. (2019, November 6). Unregulated landfill bordering Proctor Creek hidden from public in northwest Atlanta neighborhood. *FOX 5 Atlanta*. https://www.fox5atlanta.com/news/unregulated-landfill-bordering-proctor-creek-hidden-from-public-in-northwest-atlanta-neighborhood
  - **Used for:** Landfill information for 0 Gun Club Rd NW, because the area contains a landfill alongside buildable land.
- U.S. Department of Housing and Urban Development. (n.d.). *Multifamily Tax Subsidy Project (MTSP) income limits*. HUD User. Retrieved December 8, 2026, from https://www.huduser.gov/portal/datasets/mtsp.html
  - **Used for:** The $102,100 Area Median Income used in the Need income scale, as a benchmark for comparing each neighborhood’s income.
