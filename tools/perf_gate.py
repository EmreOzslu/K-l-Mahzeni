"""Reject invalid or measurably slower paired perf_compare60.py results."""
import argparse
import json
import math
import statistics
import sys
from pathlib import Path

FIXTURE = ("engine", "seed", "floor", "class_id", "layout", "native_at_start",
           "render_config", "spawned", "remains", "playerDead")
KEYS = ("p50", "p95", "p99", "max")
MIN_SAMPLES = 300

def assess(report):
    """Return status and diagnostics. PASS is host comparison only."""
    try:
        if "host only" not in report["renderer"]:
            raise ValueError("Expected a host-only Chromium benchmark")
        pairs = {}
        builds = {"before": set(), "after": set()}
        for row in report["trials"]:
            pair, name = row["pair"], row["name"]
            if type(pair) is not int or pair < 1 or name not in builds:
                raise ValueError("Invalid trial identity")
            block = pairs.setdefault(pair, {})
            if name in block:
                raise ValueError(f"Duplicate {name} in pair {pair}")
            digest = row["sha256"]
            if len(digest) != 64 or any(c not in "0123456789abcdef" for c in digest):
                raise ValueError("Invalid build hash")
            builds[name].add(digest)
            block[name] = row
        if len(pairs) < 3 or any(len(ids) != 1 for ids in builds.values()):
            raise ValueError("Need three matched pairs and one fixed build per side")
        deltas = {k: [] for k in ("p95", "p99", "max", "long_rate")}
        first = None
        for pair, block in sorted(pairs.items()):
            a, b = block["before"], block["after"]
            fixture = tuple(a[k] for k in FIXTURE)
            if first is None:
                first = fixture
            if fixture != first or fixture != tuple(b[k] for k in FIXTURE):
                raise ValueError(f"Fixture diverged in pair {pair}")
            if a["spawned"] != 60 or a["playerDead"] is not False:
                raise ValueError(f"Wrong workload or player died in pair {pair}")
            rates = []
            for row in (a, b):
                ms = row["raw_ms"]
                n, long = ms["n"], row["over_50ms"]
                if type(n) is not int or n < MIN_SAMPLES or type(long) is not int or not 0 <= long <= n:
                    raise ValueError(f"Invalid or insufficient samples in pair {pair}")
                vals = [ms[k] for k in KEYS]
                if any(type(x) not in (int, float) or not math.isfinite(x) or x <= 0 for x in vals) or vals != sorted(vals):
                    raise ValueError(f"Invalid frame times in pair {pair}")
                duration = row["duration"]
                if not math.isfinite(duration) or duration < 3000 or not n * ms["p50"] / 2 <= duration <= n * ms["max"] * 1.01:
                    raise ValueError(f"Invalid measurement window in pair {pair}")
                rates.append(long / n)
            if abs(a["duration"] - b["duration"]) > max(100, .025 * a["duration"]):
                raise ValueError(f"Measurement windows differ in pair {pair}")
            for k in ("p95", "p99", "max"):
                x, y = a["raw_ms"][k], b["raw_ms"][k]
                deltas[k].append(y - x - max(2, x * .1))
            deltas["long_rate"].append(rates[1] - rates[0] - .01)
        violations = [k for k, values in deltas.items() if statistics.median(values) > 1e-9]
    except (KeyError, TypeError, ValueError, OverflowError) as error:
        return "INCONCLUSIVE", str(error)
    return ("REGRESSION", ", ".join(violations)) if violations else ("PASS", "host comparison only; no device FPS claim")

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("report", type=Path)
    args = parser.parse_args()
    try:
        state, detail = assess(json.loads(args.report.read_text(encoding="utf-8")))
    except (OSError, ValueError) as error:
        state, detail = "INCONCLUSIVE", str(error)
    print(f"{state}: {detail}")
    return {"PASS": 0, "REGRESSION": 1, "INCONCLUSIVE": 2}[state]

if __name__ == "__main__":
    sys.exit(main())
