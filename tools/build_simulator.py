#!/usr/bin/env python3
# SPDX-License-Identifier: CC0-1.0
"""Feed the Charter's numbers to the simulator, and build its page.

    python3 tools/build_simulator.py           write simulator/numbers.js and the page
    python3 tools/build_simulator.py --check   exit 1 if either is out of date

numbers.js holds every value in schedules/numbers.yaml, so the simulator always runs on
the Charter's own numbers. The page, simulator/charter-simulator.html, is one file with
the engine, scenarios and experiments inside it, so it opens in any browser with a
double-click and needs no server.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
NUMBERS = ROOT / "schedules" / "numbers.yaml"
SIM = ROOT / "simulator"
MODULES = ("numbers.js", "engine.js", "scenarios.js", "experiments.js", "results.js", "page.js")
IMPORT_RE = re.compile(r"(?ms)^import\s.*?;\s*$\n?")
REEXPORT_RE = re.compile(r"(?m)^export \{[^}]*\};\s*$\n?")
EXPORT_RE = re.compile(r"(?m)^export (?=(?:const|let|function|function\*|class)\b)")


def numbers_js() -> str:
    entries = yaml.safe_load(NUMBERS.read_text(encoding="utf-8"))["numbers"]
    values = {n["id"]: n.get("value") for n in entries}
    shown = {n["id"]: n["show"] for n in entries}
    return (
        "// Generated from schedules/numbers.yaml by tools/build_simulator.py; do not edit by hand.\n"
        f"export const NUMBERS = {json.dumps(values, indent=2, ensure_ascii=False)};\n"
        f"export const SHOWN = {json.dumps(shown, indent=2, ensure_ascii=False)};\n"
    )


def page_html(numbers: str) -> str | None:
    shell = SIM / "page.html"
    if not shell.exists():
        return None
    code = []
    for name in MODULES:
        text = numbers if name == "numbers.js" else (SIM / name).read_text(encoding="utf-8")
        text = EXPORT_RE.sub("", REEXPORT_RE.sub("", IMPORT_RE.sub("", text)))
        code.append(f"// ---- {name} ----\n{text.strip()}\n")
    script = "\n".join(code).replace("</script", "<\\/script")
    html = shell.read_text(encoding="utf-8")
    if html.count("/* CODE */") != 1:
        sys.exit("error: simulator/page.html needs exactly one /* CODE */ marker")
    before, after = html.split("/* CODE */")
    return before + script + after


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--check", action="store_true", help="fail if a generated file is out of date")
    args = parser.parse_args()
    numbers = numbers_js()
    outputs = {SIM / "numbers.js": numbers}
    if (page := page_html(numbers)) is not None:
        outputs[SIM / "charter-simulator.html"] = page
    stale = []
    for path, text in outputs.items():
        if args.check:
            if not path.exists() or path.read_text(encoding="utf-8") != text:
                stale.append(path.relative_to(ROOT).as_posix())
        else:
            path.write_text(text, encoding="utf-8")
    if stale:
        print(f"error: out of date: {', '.join(stale)}; run make simulator", file=sys.stderr)
        return 1
    print(f"ok: the simulator {'has' if args.check else 'now has'} the Charter's current numbers.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
