#!/usr/bin/env python3
"""Build the history document: resolve {key} citations against verified.json,
append a generated reference list, write the .md, the CSV and the typeset PDF.

Run from anywhere: python3 history/build/build.py
Fails loudly if the source cites a key that was not verified on Crossref.
"""
import csv
import html
import json
import re
import subprocess
import sys
import tempfile
from collections import Counter
from pathlib import Path

BUILD = Path(__file__).resolve().parent
OUT = BUILD.parent
STEM = "dcm-fmri-atlas-history"
DASHES = {"–": "-", "—": ": ", "‒": "-", "−": "-"}
MAX_AUTHORS = 6
MIN_COL, MAX_COL = 8, 60


def clean(text):
    text = html.unescape(re.sub(r"<[^>]+>", "", text or ""))
    for bad, good in DASHES.items():
        text = text.replace(bad, good)
    return re.sub(r"\s+", " ", text).strip()


def surname(author):
    return author.split(",")[0].strip()


def initials(given):
    parts = re.split(r"[\s.]+", given.strip())
    return " ".join(p[0] + "." for p in parts if p)


def load_records():
    records = {r["key"]: r for r in json.load(open(BUILD / "verified.json"))}
    records["buchel1997"]["authors"] = "Büchel, C.; Friston, K. J."  # Crossref lists the first author only
    fixes = {"mcintosh1994": ("McIntosh, A. R.", None), "zang2007": ("Zang, Yu-Feng", None),
             "evans1993": (None, 1993)}
    books = {"triarhou2009": ("von Economo, C.; Koskinas, G.; Triarhou, L. C.",
                              " (1925 original; English translation edited by L. C. Triarhou)"),
             "garey1999": ("Brodmann, K.; Garey, L. J.",
                           " (1909 original; English translation by L. J. Garey)")}
    for key, (names, note) in books.items():
        records[key]["authors"] = names
        records[key]["title"] = clean(records[key]["title"]) + note
    for key, (first_author, year) in fixes.items():
        rec = records[key]
        if first_author:
            rest = rec["authors"].split("; ")[1:]
            rec["authors"] = "; ".join([first_author] + rest)
        if year:
            rec["years"] = [year]
    return records


def year_of(rec):
    return int(rec["exp_year"])


def labels(records, keys):
    base = {}
    for key in keys:
        rec = records[key]
        names = [a for a in rec["authors"].split("; ") if a]
        first = clean(surname(names[0])).title() if names[0].isupper() else clean(surname(names[0]))
        if len(names) == 1:
            who = first
        elif len(names) == 2:
            who = f"{first} & {clean(surname(names[1]))}"
        else:
            who = f"{first} et al."
        base[key] = (who, year_of(rec))
    counts = Counter(base.values())
    seen = Counter()
    out = {}
    for key in sorted(keys, key=lambda k: (base[k], k)):
        who, yr = base[key]
        suffix = ""
        if counts[(who, yr)] > 1:
            suffix = "abcdefghij"[seen[(who, yr)]]
            seen[(who, yr)] += 1
        out[key] = f"{who}, {yr}{suffix}"
    return out


def format_author(author):
    if "," not in author:
        return clean(author)
    fam, giv = author.split(",", 1)
    fam = clean(fam).title() if fam.isupper() else clean(fam)
    return f"{fam}, {initials(clean(giv))}"


def reference(rec, label):
    names = [a for a in rec["authors"].split("; ") if a]
    shown = [format_author(a) for a in names[:MAX_AUTHORS]]
    who = ", ".join(shown) + (", et al." if len(names) > MAX_AUTHORS else "")
    yr = label.split(", ")[-1]
    title = clean(rec["title"]).rstrip(".")
    venue = clean(rec["journal"])
    vol = f" {rec['volume']}" if rec.get("volume") else ""
    iss = f"({rec['issue']})" if rec.get("issue") else ""
    pages = f", {clean(rec['page'])}" if rec.get("page") else ""
    where = f" *{venue}*{vol}{iss}{pages}." if venue else ""
    return f"{who} ({yr}). {title}.{where} <https://doi.org/{rec['doi']}>"


def set_column_widths(md):
    """Rewrite each pipe-table separator so pandoc's relative widths follow content length."""
    lines = md.split("\n")
    for i, line in enumerate(lines):
        if not re.fullmatch(r"\|(\s*:?-+:?\s*\|)+", line.strip()):
            continue
        body = []
        j = i + 1
        while j < len(lines) and lines[j].startswith("|"):
            body.append(lines[j])
            j += 1
        rows = [lines[i - 1]] + body
        ncol = line.count("|") - 1
        widths = [MIN_COL] * ncol
        for row in rows:
            cells = [c.strip() for c in row.strip().strip("|").split("|")]
            for c, cell in enumerate(cells[:ncol]):
                widths[c] = max(widths[c], min(MAX_COL, len(cell)))
        lines[i] = "|" + "|".join("-" * w for w in widths) + "|"
    return "\n".join(lines)


def main():
    records = load_records()
    src = (BUILD / "history.src.md").read_text()
    keys = sorted(set(re.findall(r"\{([a-z0-9]+)\}", src)) - {"REFERENCES"})
    missing = [k for k in keys if k not in records]
    if missing:
        sys.exit(f"Unverified citation keys in source: {missing}")
    lab = labels(records, keys)
    body = re.sub(r"\{([a-z0-9]+)\}", lambda m: f"({lab[m.group(1)]})" if m.group(1) in lab else m.group(0), src)
    refs = sorted(keys, key=lambda k: (lab[k].lower(), k))
    reflist = "\n\n".join(reference(records[k], lab[k]) for k in refs)
    body = body.replace("{REFERENCES}", reflist)
    for bad, good in DASHES.items():
        body = body.replace(bad, good)
    body = body.replace("((", "(").replace("))", ")")
    md_path = OUT / f"{STEM}.md"
    md_path.write_text(body)

    with open(OUT / "references-verified.csv", "w", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(["key", "cited_as", "doi", "crossref_status", "first_author", "year", "title", "journal", "volume", "pages"])
        for k in sorted(records):
            r = records[k]
            w.writerow([k, lab.get(k, "(not cited)"), r["doi"], r["status"], clean(r.get("cr_author", "")),
                        r.get("exp_year"), clean(r.get("title", "")), clean(r.get("journal", "")),
                        r.get("volume", ""), r.get("page", "")])

    tex_md = Path(tempfile.gettempdir()) / "history-pdf-input.md"
    tex_md.write_text(set_column_widths(body))
    cmd = ["pandoc", str(tex_md), "-o", str(OUT / f"{STEM}.pdf"), "--pdf-engine=xelatex",
           "--columns=60", "--toc", "--toc-depth=2", "-H", str(BUILD / "header.tex"),
           "-V", "mainfont=Palatino", "-V", "sansfont=Helvetica Neue", "-V", "monofont=Menlo",
           "-V", "fontsize=10pt", "-V", "geometry:margin=2cm", "-V", "colorlinks=true",
           "-V", "linkcolor=NavyBlue", "-V", "urlcolor=NavyBlue", "-V", "toccolor=black",
           "-V", "documentclass=article", "-V", "papersize=a4"]
    subprocess.run(cmd, check=True)
    print(f"cited {len(keys)} verified papers; wrote {md_path.name}, {STEM}.pdf, references-verified.csv")


if __name__ == "__main__":
    main()
