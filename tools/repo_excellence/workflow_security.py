#!/usr/bin/env python3
"""Parse and compare GitHub Actions security policy, without running workflows or printing values."""
from __future__ import annotations

import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import subprocess
import sys

import yaml

ROOT = Path(__file__).resolve().parents[2]
WF_PREFIX = ".github/workflows/"
MAX_BYTES = 512 * 1024
MAX_NODES = 50_000
SHA = re.compile(r"[0-9a-fA-F]{40}")
DIGEST = re.compile(r"sha256:[0-9a-fA-F]{64}")
SAFE_ID = re.compile(r"[A-Za-z0-9_-]{1,100}")
SAFE_ACTION = re.compile(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_./-]+")
EXPR = re.compile(r"\$\{\{(.*?)\}\}", re.S)
SECRET = re.compile(r"\bsecrets\s*(?:\.|\[)", re.I)
UNTRUSTED = re.compile(
    r"(?:\bgithub\.(?:head_ref|ref_name)\b|\bgithub\.event\b(?!\.)|"
    r"\bgithub\.event\.(?:inputs\b|client_payload\b|"
    r"(?:pull_request|issue|comment|review|release|discussion|repository|workflow_run|head_commit|commits)"
    r"(?:\.[A-Za-z_]+)*(?:\.(?:title|body|message|name|ref|label|login|head_branch|full_name|description|tag_name|email)\b|\[))|"
    r"\binputs\s*(?:\.|\[))", re.I
)
PR_CHECKOUT = re.compile(
    r"(?:refs/pull/|github\.head_ref\b|github\.event\.pull_request\.(?:head\b|merge_commit_sha\b)|"
    r"github\.event\.workflow_run\.(?:head_(?:sha|branch|repository)\b|pull_requests\b))", re.I
)
PERMISSIONS = {
    "actions", "artifact-metadata", "attestations", "checks", "contents", "deployments", "discussions",
    "id-token", "issues", "models", "packages", "pages", "pull-requests",
    "repository-projects", "security-events", "statuses",
}
PRIVILEGED = {"pull_request_target", "workflow_run"}
ENV_REFERENCE = re.compile(r"\benv\.([A-Za-z_][A-Za-z0-9_-]*)\b", re.I)
DYNAMIC_OUTPUT = re.compile(r"\b(?:needs\.[\w-]+\.outputs\.|steps\.[\w-]+\.outputs\.|matrix\.|env\.)", re.I)
SENSITIVE_ENV_NAME = re.compile(r"(?:TOKEN|SECRET|PASSWORD|PASSWD|API[_-]?KEY|PRIVATE[_-]?KEY|CREDENTIALS?)$", re.I)


class ParseError(ValueError):
    def __init__(self, code, line=1):
        super().__init__(code)
        self.code = code
        self.line = line


def stable(value):
    """Values are hashed, never emitted (they may contain embedded credentials)."""
    return hashlib.sha256(json.dumps(value, sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:20]


def safe_id(value):
    text = str(value)
    return text if SAFE_ID.fullmatch(text) else "id-" + stable(text)


def load_workflow(data):
    if len(data) > MAX_BYTES:
        raise ParseError("yaml_size_limit")
    try:
        root = yaml.compose(data.decode("utf-8"), Loader=yaml.BaseLoader)
    except (UnicodeError, yaml.YAMLError, RecursionError) as exc:
        # PyYAML exception strings include nearby source lines. Do not expose them.
        raise ParseError("yaml_parse_error", getattr(getattr(exc, "problem_mark", None), "line", 0) + 1) from None
    loc = {}
    count = 0

    def unpack(node, path, active):
        nonlocal count
        count += 1
        if count > MAX_NODES or len(path) > 150:
            raise ParseError("yaml_node_limit", node.start_mark.line + 1)
        if id(node) in active:
            raise ParseError("yaml_alias_cycle", node.start_mark.line + 1)
        loc[path] = node.start_mark.line + 1
        next_active = active | {id(node)}
        if isinstance(node, yaml.ScalarNode):
            return node.value
        if isinstance(node, yaml.SequenceNode):
            return [unpack(x, path + (i,), next_active) for i, x in enumerate(node.value)]
        if isinstance(node, yaml.MappingNode):
            values = {}
            for key, val in node.value:
                if not isinstance(key, yaml.ScalarNode):
                    raise ParseError("yaml_non_scalar_key", key.start_mark.line + 1)
                k = key.value
                if k in values:
                    raise ParseError("yaml_duplicate_key", key.start_mark.line + 1)
                # GitHub Actions supports YAML anchors, but an implicit merge changes effective
                # settings. Refuse the ambiguous workflow rather than silently overlooking them.
                if k == "<<":
                    raise ParseError("yaml_merge_key_unsupported", key.start_mark.line + 1)
                values[k] = unpack(val, path + (k,), next_active)
            return values
        raise ParseError("yaml_unknown_node", node.start_mark.line + 1)

    if root is None:
        raise ParseError("yaml_empty")
    value = unpack(root, (), set())
    if not isinstance(value, dict):
        raise ParseError("yaml_top_level_not_mapping")
    return value, loc


def mapping(value):
    return value if isinstance(value, dict) else {}


def triggers(value):
    if isinstance(value, dict):
        return set(value)
    if isinstance(value, list):
        return {x for x in value if isinstance(x, str)}
    return {value} if isinstance(value, str) and value else set()


def strings(value):
    if isinstance(value, str):
        yield value
    if isinstance(value, list):
        for x in value:
            yield from strings(x)
    if isinstance(value, dict):
        for x in value.values():
            yield from strings(x)


def secret_refs(value):
    return sum(1 for s in strings(value) for exp in EXPR.findall(s) if SECRET.search(exp))


def expression_flags(value, regex):
    return {stable(exp.strip()) for s in strings(value) for exp in EXPR.findall(s) if regex.search(exp)}


def normalize_expr(value):
    # Match bracket and dot forms of untrusted contexts without displaying either.
    value = re.sub(r"\[\s*['\"]([A-Za-z_][A-Za-z0-9_-]*)['\"]\s*\]", r".\1", value)
    return value


def shell_untrusted(script):
    return {stable(exp.strip()) for exp in EXPR.findall(script)
            if UNTRUSTED.search(normalize_expr(exp))}


def env_shell_flags(script, *scopes):
    env = {}
    for scope in scopes:
        env.update(mapping(scope))
    tainted, secret, unknown = set(), set(), set()
    for exp in EXPR.findall(script):
        normalized = normalize_expr(exp)
        for name in ENV_REFERENCE.findall(normalized):
            value = env.get(name)
            if isinstance(value, str):
                if shell_untrusted(value):
                    tainted.add(stable(exp.strip()))
                if expression_flags(value, SECRET):
                    secret.add(stable(exp.strip()))
        if DYNAMIC_OUTPUT.search(normalized):
            unknown.add(stable(exp.strip()))
    return tainted, secret, unknown


def literal_sensitive_env(value):
    # A raw literal in a sensitive-looking env field may be a harmless fake or public key.
    return sum(1 for name, val in mapping(value).items() if SENSITIVE_ENV_NAME.search(name)
               and isinstance(val, str) and val.strip() and not EXPR.search(val))


def action_kind(ref):
    if not isinstance(ref, str):
        return "invalid", None, False
    if ref.startswith("./"):
        path = PurePosixPath(ref)
        valid = not path.is_absolute() and ".." not in path.parts and not EXPR.search(ref)
        return "local", None, valid
    if ref.startswith("docker://"):
        _, sep, digest = ref.rpartition("@")
        return "docker", None, bool(sep and DIGEST.fullmatch(digest))
    name, sep, version = ref.rpartition("@")
    valid_name = bool(SAFE_ACTION.fullmatch(name))
    return "external", name if valid_name else None, bool(sep and valid_name and SHA.fullmatch(version))


def perm_shape(value):
    if value is None:
        return "inherited_unknown", {}, False
    if not isinstance(value, dict):
        if value in ("read-all", "write-all"):
            return value, {}, True
        return "invalid", {}, False
    invalid = {k for k, v in value.items() if k not in PERMISSIONS or v not in ("none", "read", "write")}
    return ("mapping" if not invalid else "invalid"), {k: v for k, v in value.items() if k in PERMISSIONS}, not invalid


def audit_one(path, data):
    issues, calls = [], []

    def issue(rule, severity, locpath=(), identity=None, job=None, action=None, details=None):
        keypath = locpath
        while keypath not in loc and keypath:
            keypath = keypath[:-1]
        row = {"rule": rule, "severity": severity, "path": path,
               "line": loc.get(keypath, 1), "scope": "job" if job is not None else "workflow",
               "fingerprint": stable([rule, path, job, identity])}
        if job is not None:
            row["job"] = safe_id(job)
        if action and SAFE_ACTION.fullmatch(action):
            row["action"] = action
        if details:
            row["details"] = details
        issues.append(row)

    try:
        wf, loc = load_workflow(data)
    except ParseError as exc:
        loc = {(): exc.line}
        issue(exc.code, "block")
        return {"path": path, "parsed": False, "issues": issues, "calls": calls,
                "jobs": [], "events": []}

    events = triggers(wf.get("on"))
    privileged = bool(events & PRIVILEGED)
    if not events:
        issue("missing_or_invalid_trigger", "block", ("on",))
    if privileged:
        issue("privileged_trigger_requires_review", "review", ("on",), sorted(events & PRIVILEGED))
    root_shape, root_perm, root_valid = perm_shape(wf.get("permissions"))
    if "permissions" in wf and not root_valid:
        issue("invalid_workflow_permissions", "block", ("permissions",))
    if root_shape == "write-all":
        issue("workflow_write_all", "block", ("permissions",))
    elif root_shape == "read-all":
        issue("workflow_read_all_review", "review", ("permissions",))
    if secret_refs(wf.get("env")):
        issue("workflow_wide_secret_env", "review", ("env",), details={"reference_count": secret_refs(wf.get("env"))})
    if literal_sensitive_env(wf.get("env")):
        issue("literal_sensitive_env_review", "review", ("env",), details={"literal_count": literal_sensitive_env(wf.get("env"))})
    jobs = wf.get("jobs")
    if not isinstance(jobs, dict) or not jobs:
        issue("missing_or_invalid_jobs", "block", ("jobs",))
        jobs = {}
    summaries = []

    for jid, job in jobs.items():
        base = ("jobs", jid)
        if not isinstance(job, dict):
            issue("job_not_mapping", "block", base, job=jid)
            continue
        shape, permissions, valid = perm_shape(job.get("permissions")) if "permissions" in job else (root_shape, root_perm, root_valid)
        if "permissions" in job and not valid:
            issue("invalid_job_permissions", "block", base + ("permissions",), job=jid)
        if shape == "inherited_unknown":
            issue("job_permissions_inherited_unknown", "block", base, job=jid)
        elif shape == "write-all":
            issue("job_effective_write_all", "block", base + ("permissions",), job=jid)
        elif shape == "read-all":
            issue("job_effective_read_all_review", "review", base + ("permissions",), job=jid)
        write = sorted(k for k, v in permissions.items() if v == "write")
        if write:
            issue("explicit_write_permissions_review", "review", base + ("permissions",), write, job=jid,
                  details={"writes": write})
        if "id-token" in write and not job.get("environment"):
            issue("oidc_token_without_environment_review", "review", base + ("permissions",), job=jid)
        if "secrets" in job and not job.get("uses"):
            issue("job_secrets_without_reusable_call", "block", base + ("secrets",), job=jid)
        if secret_refs(job.get("env")):
            issue("job_wide_secret_env", "review", base + ("env",), job=jid,
                  details={"reference_count": secret_refs(job.get("env"))})
        if literal_sensitive_env(job.get("env")):
            issue("literal_sensitive_env_review", "review", base + ("env",), job=jid,
                  details={"literal_count": literal_sensitive_env(job.get("env"))})
        job_secrets = secret_refs(job) + secret_refs(wf.get("env"))
        if job.get("secrets") == "inherit":
            job_secrets += 1
        steps = job.get("steps", [])
        if "uses" in job:
            ref = job["uses"]
            kind, action, pin = action_kind(ref)
            if kind == "local":
                if not pin or not (isinstance(ref, str) and ref.startswith("./.github/workflows/")
                                  and PurePosixPath(ref).suffix in (".yaml", ".yml")):
                    issue("invalid_local_reusable_workflow", "block", base + ("uses",), stable(ref), job=jid)
                else:
                    calls.append({"job": safe_id(jid), "target": ref[2:], "line": loc.get(base + ("uses",), 1),
                                  "_passed": list(mapping(job.get("secrets"))), "_inherit": job.get("secrets") == "inherit"})
            elif kind != "external" or not pin:
                issue("mutable_or_invalid_reusable_workflow", "block", base + ("uses",), stable(ref), job=jid, action=action)
            if job.get("secrets") == "inherit":
                issue("external_reusable_secrets_inherit" if kind == "external" else "local_reusable_secrets_inherit",
                      "block" if kind == "external" else "review", base + ("secrets",), stable(ref), job=jid, action=action)
            literal_count = sum(1 for val in mapping(job.get("secrets")).values()
                                if isinstance(val, str) and val.strip() and not EXPR.search(val))
            if literal_count:
                issue("literal_reusable_secret_review", "review", base + ("secrets",), job=jid,
                      details={"literal_count": literal_count})
            if job.get("secrets") not in (None, "inherit") and not isinstance(job.get("secrets"), dict):
                issue("invalid_reusable_secrets_mapping", "block", base + ("secrets",), job=jid)
            if steps:
                issue("reusable_job_has_steps", "block", base + ("steps",), job=jid)
        if not isinstance(steps, list):
            issue("steps_not_sequence", "block", base + ("steps",), job=jid)
            steps = []
        untrusted_checkouts = []
        artifact_download = False
        for i, step in enumerate(steps):
            sp = base + ("steps", i)
            if not isinstance(step, dict):
                issue("step_not_mapping", "block", sp, i, job=jid)
                continue
            # A changed unsafe expression/ref yields a different fingerprint; a line shift alone does not.
            label = step.get("id", step.get("name", ""))
            if literal_sensitive_env(step.get("env")):
                issue("literal_sensitive_env_review", "review", sp + ("env",), stable(label), job=jid,
                      details={"literal_count": literal_sensitive_env(step.get("env"))})
            if "uses" in step and "run" in step:
                issue("step_uses_and_run", "block", sp, stable(label), job=jid)
            if "uses" in step:
                ref = step["uses"]
                kind, action, pin = action_kind(ref)
                if not pin:
                    issue("mutable_or_invalid_action", "block", sp + ("uses",), stable([label, ref]),
                          job=jid, action=action)
                if action and action.lower() == "actions/checkout":
                    inputs = mapping(step.get("with"))
                    checkout_ref = [inputs.get("ref", ""), inputs.get("repository", "")]
                    checkout_untrusted = any(PR_CHECKOUT.search(normalize_expr(s)) for s in strings(checkout_ref))
                    if str(inputs.get("persist-credentials", "true")).lower() != "false":
                        issue("checkout_persists_credentials_review", "review", sp + ("with", "persist-credentials"),
                              stable(label), job=jid, action=action)
                    if privileged and checkout_untrusted:
                        untrusted_checkouts.append(i)
                        issue("privileged_trigger_untrusted_checkout", "block", sp + ("with", "ref"),
                              stable([label, checkout_ref]), job=jid, action=action,
                              details={"secret_reference_present": bool(job_secrets), "write_permission_declared": bool(write) or shape == "write-all"})
                if privileged and action and action.lower() == "actions/download-artifact":
                    artifact_download = True
                    issue("privileged_artifact_download_review", "review", sp + ("uses",), stable(label), job=jid, action=action)
            run = step.get("run")
            if isinstance(run, str):
                tainted_env, secret_env, dynamic = env_shell_flags(run, wf.get("env"), job.get("env"), step.get("env"))
                found = shell_untrusted(run) | tainted_env
                if found:
                    # Expressions are interpolated before the shell executes. This is a policy
                    # block, not proof that this exact text can execute an attacker command.
                    issue("untrusted_expression_in_shell", "block", sp + ("run",),
                          stable([label, sorted(found)]), job=jid,
                          details={"expression_count": len(found), "privileged_trigger": privileged})
                secret_expr = expression_flags(run, SECRET) | secret_env
                if secret_expr:
                    issue("secret_expression_in_shell_review", "review", sp + ("run",),
                          stable([label, sorted(secret_expr)]), job=jid)
                if dynamic - tainted_env - secret_env:
                    issue("dynamic_output_expression_in_shell_review", "review", sp + ("run",),
                          stable([label, sorted(dynamic - tainted_env - secret_env)]), job=jid)
                if untrusted_checkouts and privileged:
                    issue("shell_after_privileged_untrusted_checkout", "block", sp + ("run",),
                          stable([label, [v for v in untrusted_checkouts]]), job=jid)
                if artifact_download and privileged:
                    issue("shell_after_privileged_artifact_download_review", "review", sp + ("run",), stable(label), job=jid)
                if re.search(r"\b(?:eval|(?:bash|sh|pwsh|powershell)\s+-(?:c|command))\b", run, re.I):
                    if any(shell_untrusted(s) for s in strings([job.get("env"), step.get("env"), wf.get("env")])):
                        issue("dynamic_shell_with_untrusted_env_review", "review", sp + ("run",), stable(label), job=jid)
        summaries.append({"id": safe_id(jid), "effective_permission_mode": shape, "write_permissions": write,
                          "secret_reference_count": job_secrets, "steps": len(steps),
                          "reusable_call": "uses" in job})
    declaration = mapping(mapping(mapping(wf.get("on")).get("workflow_call")).get("secrets"))
    required = {name for name, spec in declaration.items() if str(mapping(spec).get("required", "false")).lower() == "true"}
    return {"path": path, "parsed": True, "issues": issues, "calls": calls,
            "events": sorted(events), "jobs": summaries, "workflow_call": "workflow_call" in events,
            "_declared": list(declaration), "_required": list(required),
            "declared_secret_count": len(declaration), "required_secret_count": len(required)}


def audit_tree(files):
    rows = {path: audit_one(path, data) for path, data in sorted(files.items())}
    graph = {}
    for path, row in rows.items():
        graph[path] = []
        for call in row["calls"]:
            target = rows.get(call["target"])
            if target is None or not target.get("workflow_call"):
                rule = "local_reusable_target_missing_or_not_callable"
                row["issues"].append({"rule": rule, "severity": "block", "path": path,
                                      "line": call["line"], "scope": "job", "job": call["job"],
                                      "fingerprint": stable([rule, path, call["job"], call["target"]])})
            else:
                graph[path].append(call["target"])
                passed = set(call.get("_passed", []))
                declared = set(target.get("_declared", []))
                required = set(target.get("_required", []))
                if not call.get("_inherit"):
                    mismatch = {"missing_required": len(required - passed), "undeclared": len(passed - declared)}
                    if any(mismatch.values()):
                        rule = "local_reusable_secret_contract_mismatch"
                        row["issues"].append({"rule": rule, "severity": "block", "path": path,
                                              "line": call["line"], "scope": "job", "job": call["job"],
                                              "fingerprint": stable([rule, path, call["job"], call["target"], mismatch]),
                                              "details": mismatch})
    for row in rows.values():
        row.pop("_declared", None)
        row.pop("_required", None)
        for call in row["calls"]:
            call.pop("_passed", None)
            call.pop("_inherit", None)
    done, active, cycles = set(), [], set()

    def visit(node):
        if node in active:
            cycle = frozenset(active[active.index(node):])
            cycles.add(cycle)
            return
        if node in done:
            return
        active.append(node)
        for target in graph[node]:
            visit(target)
        active.pop()
        done.add(node)
    for path in graph:
        visit(path)
    for cycle in cycles:
        for path in cycle:
            rule = "local_reusable_workflow_cycle"
            rows[path]["issues"].append({"rule": rule, "severity": "block", "path": path,
                                         "line": 1, "scope": "workflow", "fingerprint": stable([rule, sorted(cycle)])})
    issues = [issue for row in rows.values() for issue in row["issues"]]
    return {"schema": 1, "kind": "workflow-security-audit",
            "scope": "static policy candidates; no action execution, no repo settings or secret values inspected",
            "workflow_count": len(rows), "parsed_count": sum(row["parsed"] for row in rows.values()),
            "job_count": sum(len(row["jobs"]) for row in rows.values()),
            "issue_count": dict(Counter(issue["severity"] for issue in issues)),
            "rule_count": dict(sorted(Counter(issue["rule"] for issue in issues).items())),
            "workflows": list(rows.values()), "issues": issues}


def compare(before, after):
    previous = Counter(i["fingerprint"] for i in before["issues"] if i["severity"] == "block")
    seen = Counter()
    new_blocks = []
    for i in after["issues"]:
        if i["severity"] != "block":
            continue
        key = i["fingerprint"]
        seen[key] += 1
        if seen[key] > previous[key]:
            new_blocks.append(i)
    return new_blocks


def workflow_files(root, ref=None):
    if ref:
        p = subprocess.run(["git", "-C", str(root), "ls-tree", "-r", "--name-only", "-z", ref, "--", WF_PREFIX],
                           capture_output=True, check=True)
        files = {}
        for item in p.stdout.decode().split("\0"):
            if item.endswith((".yml", ".yaml")):
                data = subprocess.run(["git", "-C", str(root), "show", f"{ref}:{item}"], capture_output=True, check=True)
                files[item] = data.stdout
        return files
    directory = root / WF_PREFIX
    return {path.relative_to(root).as_posix(): path.read_bytes()
            for path in sorted(directory.iterdir()) if path.is_file() and path.suffix in (".yml", ".yaml")} if directory.exists() else {}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--base", help="Git ref containing baseline workflows")
    parser.add_argument("--gate", action="store_true", help="Fail only newly introduced block-level candidates")
    parser.add_argument("--out", type=Path)
    a = parser.parse_args()
    if a.gate and not a.base:
        parser.error("--gate needs --base")
    root = a.root.resolve()
    report = audit_tree(workflow_files(root))
    if a.base:
        before = audit_tree(workflow_files(root, a.base))
        report["new_blocks"] = compare(before, report)
    if a.out:
        a.out.parent.mkdir(parents=True, exist_ok=True)
        a.out.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    summary = {key: report[key] for key in ("workflow_count", "parsed_count", "job_count", "issue_count")}
    summary["new_blocks"] = len(report.get("new_blocks", []))
    print(json.dumps(summary))
    return 1 if a.gate and report["new_blocks"] else 0


if __name__ == "__main__":
    sys.exit(main())
