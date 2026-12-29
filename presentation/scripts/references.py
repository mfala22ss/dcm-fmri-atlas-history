#!/usr/bin/env python3
"""Write src/references.json: the full reference for every source the slides cite.

Run from anywhere: python3 scripts/references.py
Uses the checked Crossref records of the history document (history/build/verified.json).
"""
import importlib.util
import json
import re
from pathlib import Path

DECK = Path(__file__).resolve().parent.parent
BUILD = DECK.parent / "history" / "build"
MAX_SHOWN = 3

spec = importlib.util.spec_from_file_location("history_build", BUILD / "build.py")
history = importlib.util.module_from_spec(spec)
spec.loader.exec_module(history)


def cited_keys():
    known = json.loads((DECK / "src/cites.json").read_text())
    text = "".join(p.read_text() for p in (DECK / "src/slides").glob("*.jsx"))
    return {k: v for k, v in known.items() if re.search(rf'"{re.escape(k)}"', text)}


def entry(rec, label):
    names = [history.format_author(a) for a in rec["authors"].split("; ") if a]
    who = ", ".join(names[:MAX_SHOWN]) + (", et al." if len(names) > MAX_SHOWN else "")
    volume = f" {rec['volume']}" if rec.get("volume") else ""
    pages = f", {history.clean(rec['page'])}" if rec.get("page") else ""
    return {
        "who": who, "year": label.split(", ")[-1], "title": history.clean(rec["title"]).rstrip("."),
        "where": f"{history.clean(rec['journal'])}{volume}{pages}", "doi": rec["doi"],
    }


def main():
    records = history.load_records()
    labels = {k: v for k, v in cited_keys().items() if k in records}  # web pages are listed on the slide itself
    order = sorted(labels, key=lambda k: labels[k].lower())
    refs = [entry(records[k], labels[k]) for k in order]
    (DECK / "src/references.json").write_text(json.dumps(refs, ensure_ascii=False, indent=1) + "\n")
    print(len(refs), "references")


if __name__ == "__main__":
    main()
