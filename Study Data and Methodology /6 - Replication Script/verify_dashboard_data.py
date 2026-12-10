#!/usr/bin/env python3
"""Check that the dashboard's data matches the published study scores.

    python3 "6 - Replication Script/verify_dashboard_data.py"

Compares "Site Dashboard (Open Source Code Base)/Site Scores and Map Data (Open Source Code Included)/sites.csv" with "4 - All Index Scores" and the component files, site by
site and column by column. Exit status is 0 when they agree, 1 otherwise.
Requires Python 3.8+ only (standard library).
"""
import csv
import pathlib
import sys

STUDY = pathlib.Path(__file__).resolve().parent.parent
DASH = (STUDY.parent / "Site Dashboard (Open Source Code Base)"
        / "Site Scores and Map Data (Open Source Code Included)" / "sites.csv")
SC = STUDY / "4 - All Index Scores"


def table(path, key):
    with open(path, newline="", encoding="utf-8") as fh:
        return {int(float(r[key])): r for r in csv.DictReader(fh)}


def main():
    dash = table(DASH, "Site No.")
    pub = table(SC / "All Index Scores - 60 Sites.csv", "No.")
    cons = table(SC / "Constructability Component Scores - 60 Sites.csv", "No.")
    need = table(SC / "Regional Housing Need Component Scores - 60 Sites.csv", "No.")
    numeric = [
        ("SiteLine LIHTC (of 46)", pub, "SiteLine LIHTC (of 46)"),
        ("Constructability (of 15)", pub, "Constructability (of 15)"),
        ("Regional Housing Need (of 10)", pub, "Regional Housing Need (of 10)"),
        ("Land Size Points (of 6)", pub, "Land Size Points (of 6)"),
        ("Acres", pub, "Acres"),
        ("Zoning (of 6)", cons, "Zoning (of 6)"),
        ("Environmental (of 5)", cons, "Environmental (of 5)"),
        ("Logistics (of 4)", cons, "Logistics (of 4)"),
        ("Income as % of AMI ($102,100)", need, "Income as % of AMI ($102,100)"),
        ("Median Home Value ($)", need, "Median Home Value ($)"),
    ]
    text = [("Address", pub, "Address"), ("Neighborhood", need, "Neighborhood")]
    bad = 0
    print(f"Dashboard sites: {len(dash)}; study sites: {len(pub)}")
    if set(dash) != set(pub):
        print("  MISMATCH: site numbers differ")
        bad += 1
    for col, src, ref in numeric + text:
        diff = []
        for n, row in dash.items():
            a, b = row[col], src[n][ref]
            same = (abs(float(a) - float(b)) <= 1e-9) if (col, src, ref) in numeric else (a == b)
            if not same:
                diff.append(n)
        print(f"  {col:<32} {'OK' if not diff else 'MISMATCH at ' + str(diff)}")
        bad += bool(diff)
    print("RESULT:", "dashboard data matches the study scores" if not bad else "MISMATCH FOUND")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
