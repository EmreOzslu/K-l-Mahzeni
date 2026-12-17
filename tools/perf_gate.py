"""Reject invalid or measurably slower paired perf_compare60.py results."""
import argparse
import json
import math
import statistics
import sys
from pathlib import Path

FIXTURE = ("engine", "seed", "floor", "class_id", "layout", "native_at_start", "build_path",
           "render_config", "spawn_state", "spawned", "remains", "playerDead", "planned_ms")
KEYS = ("p50", "p95", "p99", "max")
MIN_SAMPLES = 300

def assess(report):
    """Return status and diagnostics. PASS is host comparison only."""
    try:
        if "host only" not in report["renderer"]:
            raise ValueError("Expected a host-only Chromium benchmark")
        if report.get('sample_basis') != 'renderer-submissions/v3':
            raise ValueError('Need renderer-submissions/v3, not legacy or callback-only timings')
        if report.get('warmup_diagnostic') is not False:
            raise ValueError('Diagnostic instrumentation cannot pass the performance gate')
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
            asset = row["assets_sha256"]
            if len(asset) != 64 or any(c not in "0123456789abcdef" for c in asset):
                raise ValueError("Invalid asset hash")
            if row["missing_assets"] != 0:
                raise ValueError("Offline fixture omitted requested assets")
            builds[name].add((digest, asset))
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
            if type(a["planned_ms"]) is not int or not 3000 <= a["planned_ms"] <= 120000:
                raise ValueError(f"Invalid planned time window in pair {pair}")
            if a["build_path"] not in ("queued","sync") or a["spawned"] != 60 or a["playerDead"] is not False:
                raise ValueError(f"Wrong workload or player died in pair {pair}")
            rates = []
            for row in (a, b):
                ms = row["submitted_ms"]
                n, long = ms["n"], row["submitted_over_50ms"]
                if type(n) is not int or n < MIN_SAMPLES or type(long) is not int or not 0 <= long <= n:
                    raise ValueError(f"Invalid or insufficient samples in pair {pair}")
                vals = [ms[k] for k in KEYS]
                if any(type(x) not in (int, float) or not math.isfinite(x) or x <= 0 for x in vals) or vals != sorted(vals):
                    raise ValueError(f"Invalid frame times in pair {pair}")
                duration = row["duration"]
                if not math.isfinite(duration) or duration < row["planned_ms"] or not n * ms["p50"] / 2 <= duration <= n * ms["max"] * 1.01:
                    raise ValueError(f"Invalid measurement window in pair {pair}")
                rates.append(long / n)
            if abs(a["duration"] - b["duration"]) > max(100, .025 * a["duration"]):
                raise ValueError(f"Measurement windows differ in pair {pair}")
            for k in ("p95", "p99", "max"):
                x, y = a["submitted_ms"][k], b["submitted_ms"][k]
                deltas[k].append(y - x - max(2, x * .1))
            deltas["long_rate"].append(rates[1] - rates[0] - .01)
        violations = [k for k, values in deltas.items() if statistics.median(values) > 1e-9]
    except (KeyError, TypeError, ValueError, OverflowError) as error:
        return "INCONCLUSIVE", str(error)
    return ("REGRESSION", ", ".join(violations)) if violations else ("PASS", "host comparison only; no device FPS claim")

def validate_aa(baseline):
    """Accept only the same complete artifact, with stable timings both ways."""
    try:
        builds = {(x["sha256"],x["assets_sha256"]) for x in baseline["trials"]}
        if len(builds) != 1:
            raise ValueError("A/A must repeat one exact artifact")
        status, detail = assess(baseline)
        if status != "PASS":
            raise ValueError("A/A is inconclusive or unstable: " + detail)
        flipped = {**baseline, "trials": [
            {**t, "name": "after" if t["name"] == "before" else "before"}
            for t in baseline["trials"]
        ]}
        status, detail = assess(flipped)
        if status != "PASS":
            raise ValueError("A/A is unstable in reverse: " + detail)
    except (KeyError, TypeError, ValueError) as error:
        return "INCONCLUSIVE", str(error)
    return "PASS", "same-build repeatability only; no device FPS claim"


def require_baseline(report, baseline):
    """Require an A/A run of the exact A/B baseline; never infer it from A/B."""
    try:
        primary = {(x["sha256"], x["assets_sha256"]) for x in report["trials"] if x["name"] == "before"}
        repeated = {(x["sha256"], x["assets_sha256"]) for x in baseline["trials"]}
        candidate = {(x["sha256"],x["assets_sha256"]) for x in report["trials"] if x["name"]=="after"}
        if candidate == primary:
            raise ValueError("A/B must use distinct artifacts, not the same baseline twice")
        if len(primary) != 1 or repeated != primary:
            raise ValueError("A/A must repeat the exact A/B baseline")
        r0, a0 = report["trials"][0], baseline["trials"][0]
        if tuple(r0[k] for k in FIXTURE) != tuple(a0[k] for k in FIXTURE):
            raise ValueError("A/A workload is not comparable to A/B")
        same_status, same_detail = validate_aa(baseline)
        if same_status != "PASS":
            raise ValueError(same_detail)
    except (ValueError, KeyError, TypeError, IndexError) as error:
        return "INCONCLUSIVE", str(error)
    return assess(report)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("report", type=Path)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--aa", type=Path, help="Require this same-build rehearsal before comparing A/B")
    mode.add_argument("--same-build", action="store_true", help="Check a standalone A/A report for repeatability")
    args = parser.parse_args()
    try:
        report = json.loads(args.report.read_text(encoding="utf-8"))
        state, detail = (validate_aa(report) if args.same_build else
                         require_baseline(report, json.loads(args.aa.read_text(encoding="utf-8"))))
    except (OSError, ValueError) as error:
        state, detail = "INCONCLUSIVE", str(error)
    print(f"{state}: {detail}")
    return {"PASS": 0, "REGRESSION": 1, "INCONCLUSIVE": 2}[state]

if __name__ == "__main__":
    sys.exit(main())
