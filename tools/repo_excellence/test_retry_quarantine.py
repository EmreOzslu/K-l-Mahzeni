#!/usr/bin/env python3
"""Synthetic negative fixtures for strict review-only quarantine."""
import copy
import json
import pathlib
import subprocess
import sys
import tempfile
import unittest

import retry_quarantine as q

A = "a"*40
B = "b"*40
T1 = "2026-12-27T00:01:00Z"
T2 = "2026-12-27T00:02:00Z"
NOW = q.stamped("2026-12-27T00:03:00Z")


def report(status="failed", *, commit=A, seed=7, started=T1, suite="R200-test", mode="host"):
    return {"schema": 1, "commit": commit, "commit_after": commit, "worktree_clean": True,
            "scope": q.SCOPE, "seed": seed, "started": started,
            "passed": int(status == "passed"), "failed": int(status == "failed"),
            "results": [{"id": suite, "mode": mode, "status": status,
                         "exit": 0 if status == "passed" else 1, "replay": q.replay_command(suite, seed, mode),
                         "diagnostic": "token=SECRET_NOT_OUTPUT"}]}


def complete_review():
    reports = [report(), report("passed", started=T2)]
    output = q.classify(reports, q.empty_manifest(), NOW)
    manifest = q.empty_manifest()
    manifest["entries"] = output["review_manifest_proposals"]
    return reports, manifest


class RetryQuarantine(unittest.TestCase):
    def test_mixed_requires_investigation_red_even_reviewed(self):
        reports, manifest = complete_review()
        self.assertEqual(len(manifest["entries"]), 1)
        result = q.classify(reports, manifest, NOW)
        self.assertEqual(result["mixed_count"], 1)
        self.assertTrue(result["has_failure"])
        self.assertFalse(result["automatic_retry"])
        self.assertFalse(result["automatic_quarantine"])
        self.assertEqual(result["suppressed_failures"], 0)
        self.assertEqual(result["tests"][0]["review"], "active_review")
        self.assertFalse(result["tests"][0]["suppressed"])
        self.assertNotIn("SECRET_NOT_OUTPUT", json.dumps(result))

    def test_expired_review_still_red(self):
        reports, manifest = complete_review()
        future = q.stamped("2026-12-28T00:03:00Z") + q.timedelta(days=7)
        result = q.classify(reports, manifest, future)
        self.assertTrue(result["has_failure"])
        self.assertEqual(result["tests"][0]["review"], "expired_review")

    def test_other_revision_seed_never_flaky(self):
        result = q.classify([report(), report("passed", commit=B), report("passed", seed=8)], q.empty_manifest(), NOW)
        self.assertEqual(result["mixed_count"], 0)
        self.assertEqual(len(result["tests"]), 3)
        self.assertTrue(result["has_failure"])

    def test_exact_duplicate_and_offset_equivalence_not_new_run(self):
        a = report()
        duplicate = report(started="2026-12-27T03:01:00+03:00")
        r = q.classify([a, duplicate], q.empty_manifest(), NOW)
        self.assertEqual(r["unique_runs"], 1)
        self.assertEqual(r["tests"][0]["observations"], 1)
        with self.assertRaises(ValueError):
            q.classify([a, report("passed", started="2026-12-27T03:01:00+03:00")], q.empty_manifest(), NOW)

    def test_legacy_dirty_and_moved_revision_rejected(self):
        for mutation in ({}, {"worktree_clean":False}, {"commit_after":B}):
            a = report()
            if not mutation:
                del a["worktree_clean"]
            else:
                a.update(mutation)
            with self.assertRaises(ValueError):
                q.normalized(a)

    def test_wrong_mode_and_replay_never_equivalent(self):
        with self.assertRaises(ValueError):
            q.classify([report(),report("passed",mode="browser",started=T2)],q.empty_manifest(),NOW)
        a=report()
        a["results"][0]["replay"] += "; anything"
        with self.assertRaises(ValueError):
            q.normalized(a)
        b=report(mode="browser")
        self.assertTrue(q.classify([b],q.empty_manifest(),NOW)["tests"][0]["explicit_retry_command"].endswith("--include-browser"))

    def test_reject_wrong_manifest_proof_identity(self):
        reports, manifest = complete_review()
        for field, invalid in (("commit",B),("seed",8),("suite","R200-other"),("mode","browser"),
                               ("evidence",["0"*64,"1"*64]),("reason","ignore_failure")):
            m=copy.deepcopy(manifest)
            m["entries"][0][field]=invalid
            with self.assertRaises(ValueError):
                q.classify(reports,m,NOW)
        m=copy.deepcopy(manifest)
        m["entries"][0]["evidence"]=[m["entries"][0]["evidence"][0]]*2
        with self.assertRaises(ValueError):
            q.classify(reports,m,NOW)

    def test_manifest_cannot_suppress_or_open_future_review(self):
        reports,manifest=complete_review()
        for mut in ({"suppressed":True},{"opened_at":"2026-12-27T00:04:00Z"},
                    {"opened_at":"2026-12-27T00:01:30Z"},{"expires_at":"2027-03-01T00:00:00Z"}):
            m=copy.deepcopy(manifest);m["entries"][0].update(mut)
            with self.assertRaises(ValueError):
                q.classify(reports,m,NOW)
        manifest["review_only"]=False
        with self.assertRaises(ValueError):
            q.classify(reports,manifest,NOW)

    def test_consistent_failure_is_not_review_candidate(self):
        r=q.classify([report(),report(started=T2)],q.empty_manifest(),NOW)
        self.assertEqual(r["tests"][0]["status"],"consistent_failure")
        self.assertEqual(r["review_manifest_proposals"],[])
        self.assertTrue(r["has_failure"])

    def test_invalid_uint32_totals_scope_status_exit(self):
        for mutation in ({"seed":-1},{"seed":True},{"seed":2**32},{"passed":True},{"scope":"live"}):
            a=report();a.update(mutation)
            with self.assertRaises(ValueError):
                q.normalized(a)
        a=report("passed");a["results"][0]["exit"]=1
        with self.assertRaises(ValueError):
            q.normalized(a)

    def test_cli_active_review_remains_exit_two_duplicate_json_denied(self):
        reports,manifest=complete_review()
        with tempfile.TemporaryDirectory() as td:
            root=pathlib.Path(td)
            paths=[root/"fail.json",root/"pass.json"]
            for p,r in zip(paths,reports):p.write_text(json.dumps(r))
            m=root/"manifest.json";m.write_text(json.dumps(manifest))
            cmd=[sys.executable,str(pathlib.Path(q.__file__)),"--manifest",str(m),"--as-of",q.stamp(NOW)]
            result=subprocess.run(cmd+list(map(str,paths)),capture_output=True,text=True,timeout=10)
            self.assertEqual(result.returncode,2);self.assertTrue(json.loads(result.stdout)["has_failure"])
            self.assertNotIn("SECRET_NOT_OUTPUT",result.stdout+result.stderr)
            # Empty manifest + only a pass exits zero (a different scope).
            m.write_text(json.dumps(q.empty_manifest()))
            passed=subprocess.run(cmd+[str(paths[1])],capture_output=True,text=True,timeout=10)
            self.assertEqual(passed.returncode,0)
            paths[1].write_text('{"schema":1,"schema":1}')
            invalid=subprocess.run(cmd+[str(paths[1])],capture_output=True,text=True,timeout=10)
            self.assertEqual(invalid.returncode,2);self.assertFalse(invalid.stdout)


if __name__=="__main__":
    unittest.main()
