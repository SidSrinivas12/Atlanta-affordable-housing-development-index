#!/usr/bin/env python3
"""Replicate the study's score calculations from the raw data files.

This replicates the calculations used to compute the index scores. Starting from the
files in "1 - Raw Data" and the component points recorded in "4 - All Index Scores", it
recomputes every score and checks it against the published table
"4 - All Index Scores/All Index Scores - 60 Sites.csv".

Run (from any folder):

    python3 "6 - Replication Script/replicate_scores.py"

Steps (the rules are in "3 - Rubrics Used for Scoring" and in Methodology.docx):
  1. Acres      <- Fulton County tax-parcel queries and the City of Atlanta dataset
                   (matched on Parcel ID); the published acreage is used for any
                   parcel that is not in those files (reported in the output)
  2. Land size  <- six acreage bands (1-6)
  3. Need       <- Niche neighborhood median income as a share of AMI (0-6)
                   + Niche median home value (0-4)
  4. SiteLine   <- "SiteLine LIHTC Scores - 60 Sites.csv" (tool output, 0-46)
  5. Constructability <- zoning (0-6) + environmental (0-5) + logistics (0-4), as scored
                   with the Constructability Rubric
  6. Composite (0-100) = SiteLine/46*35 + Constructability/15*30 + Need/10*25 + Land/6*10

Exit status is 0 when every recomputed value matches the published table, 1 otherwise.
Requires Python 3.8+ only (standard library; nothing to install).
"""
import csv
import json
import pathlib
import re
import sys

STUDY = pathlib.Path(__file__).resolve().parent.parent
SCORES = STUDY / "4 - All Index Scores"
RAW = STUDY / "1 - Raw Data"

AMI = 102_100  # Atlanta-area 4-person 100% AMI limit used in the study (USD)
WEIGHTS = {"siteline": 35, "constructability": 30, "need": 25, "land": 10}
MAXES = {"siteline": 46, "constructability": 15, "need": 10, "land": 6}

FULTON_FILES = [
    "Fulton County Tax Parcels Query - Vacant Exempt Land (Land Use Code 600, 1744 parcels).json",
    "Fulton County Tax Parcels Query - Improved Government-Owned (Land Use Code 699, 228 parcels).json",
]
CITY_FILE = "City of Atlanta Publicly Owned Property Dataset.csv"
SITELINE_FILE = "SiteLine LIHTC Scores - 60 Sites.csv"
NICHE_FILE = "Niche Neighborhood Income and Home Value - Inputs.csv"


# ---------------------------------------------------------------- scoring rules
def land_points(acres):
    """Land-size points: <0.5 ac=1, 0.5-<1=2, 1-<2=3, 2-<5=4, 5-<10=5, 10+=6."""
    for upper, pts in ((0.5, 1), (1, 2), (2, 3), (5, 4), (10, 5)):
        if acres < upper:
            return pts
    return 6


def income_points(median_income):
    """Income points from median household income as a share of AMI (lower income = more need)."""
    share = median_income / AMI
    for limit, pts in ((0.30, 6), (0.50, 5), (0.60, 4), (0.80, 3), (1.00, 2), (1.20, 1)):
        if share <= limit:
            return pts
    return 0


def home_value_points(median_home_value):
    """Home-value points from neighborhood median home value (higher value = more cost pressure)."""
    thousands = median_home_value / 1000
    for floor, pts in ((750, 4), (450, 3), (300, 2), (200, 1)):
        if thousands >= floor:
            return pts
    return 0


def composite(siteline, constructability, need, land):
    """Composite Housing Development Index (0-100), unrounded."""
    return (siteline / MAXES["siteline"] * WEIGHTS["siteline"]
            + constructability / MAXES["constructability"] * WEIGHTS["constructability"]
            + need / MAXES["need"] * WEIGHTS["need"]
            + land / MAXES["land"] * WEIGHTS["land"])


# ------------------------------------------------------------------ data loading
def norm_id(parcel_id):
    """Parcel IDs differ in internal spacing between sources; compare with spaces collapsed."""
    return re.sub(r"\s+", " ", str(parcel_id)).strip()


def read_csv(path):
    with open(path, newline="", encoding="utf-8") as fh:
        return list(csv.DictReader(fh))


def raw_acres():
    """Parcel ID -> acres from the raw county and city files (county first)."""
    acres = {}
    for name in FULTON_FILES:
        with open(RAW / name, encoding="utf-8") as fh:
            for feat in json.load(fh)["features"]:
                a = feat["attributes"]
                if a.get("LandAcres") is None:  # some county records carry no acreage
                    continue
                acres.setdefault(norm_id(a["ParcelID"]), float(a["LandAcres"]))
    for row in read_csv(RAW / CITY_FILE):
        if row["ACRES"].strip():
            acres.setdefault(norm_id(row["PARCELID"]), float(row["ACRES"]))
    return acres


def by_no(path):
    return {int(r["No."]): r for r in read_csv(path)}


# -------------------------------------------------------------------------- main
def rebuild():
    """Return (rebuilt, published, not_raw).

    rebuilt and published map site number -> dict; not_raw lists (No., address) for parcels
    whose acres are not in the raw files.
    """
    published = by_no(SCORES / "All Index Scores - 60 Sites.csv")
    cons = by_no(SCORES / "Constructability Component Scores - 60 Sites.csv")
    need = by_no(SCORES / "Regional Housing Need Component Scores - 60 Sites.csv")
    siteline = by_no(RAW / SITELINE_FILE)
    niche = {r["Neighborhood"]: r for r in read_csv(RAW / NICHE_FILE)}
    lookup = raw_acres()

    rebuilt, not_raw = {}, []
    for n, pub in published.items():
        pub_acres = float(pub["Acres"])
        raw = lookup.get(norm_id(pub["Parcel ID"]))
        # a raw value counts as a match when it equals the published acreage to 2 decimals
        if raw is not None and abs(round(raw + 1e-9, 2) - pub_acres) < 0.005 + 1e-9:
            acres = raw
        else:
            acres = pub_acres
            not_raw.append((n, pub["Address"]))
        hood = niche[need[n]["Neighborhood"]]
        r = {
            "acres": acres,
            "land": land_points(acres),
            "need": income_points(float(hood["Median Household Income ($)"]))
                    + home_value_points(float(hood["Median Home Value ($)"])),
            "siteline": float(siteline[n]["SiteLine Score (of 46)"]),
            "constructability": int(cons[n]["Zoning (of 6)"]) + int(cons[n]["Environmental (of 5)"])
                                + int(cons[n]["Logistics (of 4)"]),
        }
        r["composite"] = composite(r["siteline"], r["constructability"], r["need"], r["land"])
        rebuilt[n] = r
    return rebuilt, published, not_raw


def main():
    rebuilt, published, not_raw = rebuild()
    checks = [
        ("Land size points", "land", "Land Size Points (of 6)"),
        ("SiteLine (of 46)", "siteline", "SiteLine LIHTC (of 46)"),
        ("Need points", "need", "Regional Housing Need (of 10)"),
        ("Constructability", "constructability", "Constructability (of 15)"),
        ("Composite (2 dp)", "composite", "Composite Index (of 100)"),
    ]
    failed = False
    print("Recomputed from 1 - Raw Data and compared with 'All Index Scores - 60 Sites.csv'\n")
    for label, key, col in checks:
        bad = []
        for n, r in rebuilt.items():
            mine = round(r[key], 2) if key == "composite" else r[key]
            if abs(mine - float(published[n][col])) > 1e-9:
                bad.append(n)
        failed |= bool(bad)
        print(f"  {label:<18} {len(rebuilt)} sites  " + ("OK" if not bad else f"MISMATCH at No. {bad}"))

    order = sorted(rebuilt, key=lambda n: -rebuilt[n]["composite"])
    ranks = {n: 1 + sum(rebuilt[m]["composite"] > rebuilt[n]["composite"] for m in rebuilt) for n in rebuilt}
    rank_ok = all(ranks[n] == int(published[n]["Composite Rank"]) for n in rebuilt)
    failed |= not rank_ok
    print(f"  {'Composite rank':<18} {len(ranks)} sites  {'OK' if rank_ok else 'MISMATCH'}")

    print(f"\nAcres matched to the raw parcel files: {len(rebuilt) - len(not_raw)} of {len(rebuilt)}")
    if not_raw:
        print("Acres taken from the published table (parcel not in the included raw files):")
        for n, addr in not_raw:
            print(f"  No. {n:>2}  {addr}")

    print("\nTop 10 by composite:")
    for rank, n in enumerate(order[:10], 1):
        print(f"  {rank:>2}. {published[n]['Address']:<28} {rebuilt[n]['composite']:6.2f}")
    print("\nRESULT:", "all scores reproduced" if not failed else "MISMATCH FOUND")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
