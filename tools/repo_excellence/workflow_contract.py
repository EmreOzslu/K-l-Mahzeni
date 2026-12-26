#!/usr/bin/env python3
"""Check reusable workflow inputs and identify repeated setup steps from actual YAML."""
from __future__ import annotations

import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
import re
import sys

import yaml
import workflow_security as ws

ROOT = Path(__file__).resolve().parents[2]
INPUT_TYPES = {"boolean", "number", "string"}
NUMBER = re.compile(r"[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?")
SETUP_ACTIONS = {"actions/checkout", "actions/setup-node", "actions/setup-python",
                 "actions/setup-java", "gradle/actions/setup-gradle"}


def scalar_types(data):
    """YAML quotes are meaningful for workflow_call boolean/number input values."""
    root = yaml.compose(data.decode(), Loader=yaml.SafeLoader)
    result = {}

    def walk(node, path, active):
        if id(node) in active or len(path) > 150:
            return
        active = active | {id(node)}
        if isinstance(node, yaml.ScalarNode):
            if ws.EXPR.search(node.value):
                result[path] = "expression"
            elif node.tag.endswith(":bool") and node.value.lower() in ("true", "false"):
                result[path] = "boolean"
            elif node.tag.endswith((":int", ":float")) and NUMBER.fullmatch(node.value):
                result[path] = "number"
            elif node.tag.endswith(":str"):
                result[path] = "string"
            else:
                result[path] = "unknown"
        elif isinstance(node, yaml.SequenceNode):
            for i, child in enumerate(node.value):
                walk(child, path + (i,), active)
        elif isinstance(node, yaml.MappingNode):
            for key, child in node.value:
                if isinstance(key, yaml.ScalarNode):
                    walk(child, path + (key.value,), active)
    if root:
        walk(root, (), set())
    return result


def call_config(wf):
    return ws.mapping(ws.mapping(wf.get("on")).get("workflow_call"))


def inspect_files(files):
    parsed, issues = {}, []
    setup_groups = defaultdict(list)

    def issue(path, rule, location=(), jid=None, severity="block", identity=None, count=None):
        loc = parsed.get(path, ({}, {}, {}))[1]
        line = loc.get(location, 1)
        row = {"path": path, "line": line, "rule": rule, "severity": severity,
               "fingerprint": ws.stable([path, rule, jid, identity])}
        if jid:
            row["job"] = ws.safe_id(jid)
        if count is not None:
            row["count"] = count
        issues.append(row)

    for path, data in files.items():
        try:
            obj, loc = ws.load_workflow(data)
            parsed[path] = (obj, loc, scalar_types(data))
        except (ws.ParseError, yaml.YAMLError, UnicodeError, RecursionError):
            issue(path, "workflow_not_parseable")

    for path, (wf, loc, kinds) in parsed.items():
        declared = call_config(wf).get("inputs", {})
        if not isinstance(declared, dict):
            issue(path, "workflow_call_inputs_not_mapping", ("on", "workflow_call", "inputs"))
            continue
        for name, spec in declared.items():
            location = ("on", "workflow_call", "inputs", name)
            if not isinstance(spec, dict) or spec.get("type") not in INPUT_TYPES:
                issue(path, "workflow_call_input_type_invalid", location, identity=ws.stable(name))
                continue
            if "required" in spec and kinds.get(location + ("required",)) != "boolean":
                issue(path, "workflow_call_required_not_boolean", location + ("required",), identity=ws.stable(name))
            if "default" in spec and kinds.get(location + ("default",)) != spec["type"]:
                issue(path, "workflow_call_default_type_mismatch", location + ("default",), identity=ws.stable(name))
        jobs = ws.mapping(wf.get("jobs"))
        for jid, job in jobs.items():
            if not isinstance(job, dict):
                continue
            for i, step in enumerate(job.get("steps", []) if isinstance(job.get("steps"), list) else []):
                if not isinstance(step, dict):
                    continue
                ref = step.get("uses")
                if not isinstance(ref, str):
                    continue
                action = ref.rpartition("@")[0]
                if action in SETUP_ACTIONS:
                    # Normalize only setup action and literal config into a hash.
                    # A matching fingerprint is a duplication candidate, not proof of interchangeable jobs.
                    fingerprint = ws.stable([action, step.get("with", {}), step.get("if"), step.get("env", {})])
                    setup_groups[(action, fingerprint)].append(path)
            ref = job.get("uses")
            if not isinstance(ref, str) or not ref.startswith("./.github/workflows/"):
                continue
            target = parsed.get(ref[2:])
            if not target or "workflow_call" not in ws.triggers(target[0].get("on")):
                # Existing workflow_security.py owns target-existence policy.
                continue
            target_inputs = ws.mapping(call_config(target[0]).get("inputs"))
            passed = job.get("with", {})
            base = ("jobs", jid, "with")
            if not isinstance(passed, dict):
                issue(path, "caller_inputs_not_mapping", base, jid, identity=ws.stable(ref))
                continue
            required = {k for k, spec in target_inputs.items() if isinstance(spec, dict) and str(spec.get("required", "")).lower() == "true"}
            missing, unknown = required - set(passed), set(passed) - set(target_inputs)
            if missing:
                issue(path, "caller_missing_required_inputs", base, jid, identity=ws.stable([ref, sorted(missing)]), count=len(missing))
            if unknown:
                issue(path, "caller_unknown_inputs", base, jid, identity=ws.stable([ref, sorted(unknown)]), count=len(unknown))
            for name, value in passed.items():
                spec = target_inputs.get(name)
                if not isinstance(spec, dict) or spec.get("type") not in INPUT_TYPES:
                    continue
                kind = kinds.get(base + (name,))
                expected = spec["type"]
                if kind == "expression":
                    issue(path, "caller_dynamic_input_review", base + (name,), jid, "review", ws.stable([ref, name]))
                elif kind != expected:
                    issue(path, "caller_input_type_mismatch", base + (name,), jid, identity=ws.stable([ref, name, expected, kind]))

    repeated = [{"action": action, "fingerprint": fingerprint, "occurrences": len(paths),
                 "workflow_count": len(set(paths))}
                for (action, fingerprint), paths in setup_groups.items() if len(set(paths)) >= 2]
    repeated.sort(key=lambda r: (-r["occurrences"], r["action"], r["fingerprint"]))
    return {"schema": 1, "scope": "static reusable input contract and repeated setup candidates",
            "workflow_count": len(files), "parsed_count": len(parsed),
            "issues": issues, "common_setup_groups": repeated,
            "reusable_call_count": sum(1 for wf, _, _ in parsed.values() for job in ws.mapping(wf.get("jobs")).values()
                                       if isinstance(job, dict) and isinstance(job.get("uses"), str))}


def compare(before, after):
    old = Counter(row["fingerprint"] for row in before["issues"] if row["severity"] == "block")
    seen = Counter()
    new = []
    for row in after["issues"]:
        if row["severity"] == "block":
            key = row["fingerprint"]
            seen[key] += 1
            if seen[key] > old[key]:
                new.append(row)
    return new


def template_check(data):
    path = ".github/workflows/repo-quality-reusable.yml"
    security = ws.audit_tree({path: data})
    contracts = inspect_files({path: data})
    wf, _ = ws.load_workflow(data)
    problems = []
    if ws.triggers(wf.get("on")) != {"workflow_call"}:
        problems.append("template_must_only_be_callable")
    if wf.get("permissions") != {"contents": "read"}:
        problems.append("template_requires_read_only_permissions")
    if ws.secret_refs(wf):
        problems.append("template_must_not_reference_secrets")
    for job in ws.mapping(wf.get("jobs")).values():
        if not isinstance(job, dict):
            continue
        if "environment" in job or "secrets" in job or "uses" in job:
            problems.append("template_must_not_deploy_or_delegate")
        try:
            timeout = int(job.get("timeout-minutes", "0"))
            if not 1 <= timeout <= 60:
                raise ValueError()
        except (TypeError, ValueError):
            problems.append("template_timeout_missing_or_outside_budget")
    if any(i["severity"] == "block" or i["rule"] == "checkout_persists_credentials_review"
           for i in security["issues"]):
        problems.append("template_security_policy")
    if any(i["severity"] == "block" for i in contracts["issues"]):
        problems.append("template_input_contract")
    return {"outcome": "pass" if not problems else "fail", "problems": sorted(set(problems)),
            "job_count": security["job_count"]}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root", type=Path, default=ROOT)
    p.add_argument("--base")
    p.add_argument("--gate", action="store_true")
    p.add_argument("--template", type=Path)
    p.add_argument("--out", type=Path)
    a = p.parse_args()
    if a.gate and not a.base:
        p.error("--gate requires --base")
    report = inspect_files(ws.workflow_files(a.root))
    if a.base:
        report["new_blocks"] = compare(inspect_files(ws.workflow_files(a.root, a.base)), report)
    if a.template:
        report["template"] = template_check(a.template.read_bytes())
    if a.out:
        with a.out.open("x", encoding="utf-8") as out:
            json.dump(report, out, indent=2)
            out.write("\n")
    print(json.dumps({"workflows": report["workflow_count"], "parsed": report["parsed_count"],
                      "repeated_setup_groups": len(report["common_setup_groups"]),
                      "reusable_calls": report["reusable_call_count"],
                      "new_blocks": len(report.get("new_blocks", [])), "template": report.get("template")}))
    return 1 if a.gate and report["new_blocks"] or a.template and report["template"]["outcome"] != "pass" else 0


if __name__ == "__main__":
    sys.exit(main())
