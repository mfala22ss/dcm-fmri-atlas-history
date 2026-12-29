#!/usr/bin/env python3
"""Look up every DOI in verified.json on Crossref and compare first author and year.

Run: python3 check_dois.py [key ...]     All records take about 90 seconds.
Exit code 1 if anything new disagrees.
"""
import json
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

RECORDS = Path(__file__).resolve().parent / "verified.json"
KNOWN_FAULTS = {"evans1993", "mcintosh1994", "zang2007", "triarhou2009"}  # right works, incomplete or faulty Crossref records
WORKERS, TRIES, TIMEOUT = 5, 4, 20
DATE_FIELDS = ("published-print", "published-online", "published", "issued", "created")


def plain(text):
    text = unicodedata.normalize("NFKD", text or "").encode("ascii", "ignore").decode()
    return "".join(ch for ch in text.lower() if ch.isalpha())


def fetch(doi):
    url = "https://api.crossref.org/works/" + urllib.parse.quote(doi, safe="")
    request = urllib.request.Request(url, headers={"User-Agent": "doi-check/1.0"})
    for attempt in range(TRIES):
        try:
            with urllib.request.urlopen(request, timeout=TIMEOUT) as reply:
                return json.load(reply)["message"]
        except (urllib.error.URLError, TimeoutError, OSError) as err:
            if getattr(err, "code", None) == 404 or attempt == TRIES - 1:
                raise
            time.sleep(2 ** attempt)


def check(record):
    try:
        found = fetch(record["doi"])
    except OSError as err:
        return record["key"], f"not retrieved ({err})"
    people = found.get("author") or found.get("editor") or [{}]
    names = {plain(p.get("family") or p.get("name")) for p in people}
    years = {found[f]["date-parts"][0][0] for f in DATE_FIELDS if found.get(f, {}).get("date-parts")}
    if not any(plain(record["exp_author"]) in n for n in names):
        return record["key"], f"author {sorted(names)[:3]}, expected {record['exp_author']}"
    if int(record["exp_year"]) not in years:
        return record["key"], f"years {sorted(y for y in years if y)}, expected {record['exp_year']}"
    return record["key"], ""


def main():
    wanted = set(sys.argv[1:])
    records = [r for r in json.loads(RECORDS.read_text()) if not wanted or r["key"] in wanted]
    with ThreadPoolExecutor(WORKERS) as pool:
        results = dict(pool.map(check, records))
    problems = {k: v for k, v in results.items() if v}
    for key, why in problems.items():
        print(f"{'known fault' if key in KNOWN_FAULTS else 'CHECK'}  {key}: {why}")
    print(f"{len(results) - len(problems)} of {len(results)} match")
    sys.exit(1 if set(problems) - KNOWN_FAULTS else 0)


if __name__ == "__main__":
    main()
