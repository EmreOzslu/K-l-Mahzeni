#!/usr/bin/env python3
import hashlib
import json
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import ci_lane as ci


class Lane(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        subprocess.run(["git", "init", "-q", str(self.root)], check=True)
        for key, value in (("user.name", "ci-fixture"), ("user.email", "fixture@example.invalid")):
            subprocess.run(["git", "-C", str(self.root), "config", key, value], check=True)

    def file(self, rel, content):
        path = self.root / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")

    def commit(self):
        subprocess.run(["git", "-C", str(self.root), "add", "."], check=True)
        subprocess.run(["git", "-C", str(self.root), "commit", "-qm", "fixture"], check=True)

    def test_fails_generated_only_edit(self):
        self.file("index.html", "original")
        self.commit()
        base = ci.git(self.root, "rev-parse", "HEAD")
        self.file("index.html", "edited")
        self.assertEqual(ci.generated_only_changes(self.root, base)["outcome"], "fail")
        self.file("src/style.css", "body {}")
        self.assertEqual(ci.generated_only_changes(self.root, base)["outcome"], "pass")

    def test_workflow_gating_new_namespace_only(self):
        self.file(".github/workflows/old.yml", "name: old\nsteps:\n  - uses: actions/checkout@v4\n")
        self.file(".github/workflows/repo-excellence-200.yml", "permissions: {}\nsteps:\n  - uses: actions/checkout@" + "a"*40 + "\n")
        self.commit()
        r = ci.workflow_audit(self.root)
        self.assertEqual(r["outcome"], "pass")
        self.assertEqual(r["workflows"][0]["unpinned_refs"], ["actions/checkout@v4"])
        self.file(".github/workflows/repo-excellence-200.yml", "permissions: {}\nsteps:\n  - uses: actions/checkout@v4")
        self.assertEqual(ci.workflow_audit(self.root)["outcome"], "fail")

    def test_build_manifest_hash_and_size(self):
        self.file("index.html", "abc")
        self.file("assets/snd/x.mp3", "fake")
        self.assertEqual(ci.build_manifest(self.root)["index.html"],
                         {"bytes": 3, "sha256": hashlib.sha256(b"abc").hexdigest()})

    def test_repro_fresh_inputs_and_stale_detection(self):
        self.file("tools/build.py", "from pathlib import Path\nPath('index.html').write_text('new')\n")
        self.file("index.html", "new")
        self.commit()
        result = ci.repro(self.root)
        self.assertEqual(result["outcome"], "pass")
        self.assertEqual(result["different"], [])
        self.file("index.html", "old")
        self.commit()
        result = ci.repro(self.root)
        self.assertEqual(result["outcome"], "fail")
        self.assertEqual(result["stale_committed"], ["index.html"])

    def test_missing_scanners_not_pass(self):
        with patch.object(ci.shutil, "which", return_value=None):
            r = ci.scanners(self.root, self.root)
        self.assertTrue(all(v["outcome"] == "not_run" for v in r.values()))

    def test_osv_zero_coverage_is_review(self):
        class Result:
            returncode = 0
            stdout = json.dumps({"results": []})
        with patch.object(ci.subprocess, "run", return_value=Result()):
            row = ci.scanner_json(self.root, ["osv-scanner"], "osv-scanner")
        self.assertEqual(row["packages"], 0)
        self.assertEqual(row["outcome"], "review")

    def test_semgrep_parse_errors_are_review(self):
        class Result:
            returncode = 0
            stdout = json.dumps({"results": [], "errors": [{"message": "not retained"}]})
        with patch.object(ci.subprocess, "run", return_value=Result()):
            row = ci.scanner_json(self.root, ["semgrep"], "semgrep")
        self.assertEqual(row["parse_errors"], 1)
        self.assertEqual(row["outcome"], "review")
        self.assertNotIn("not retained", repr(row))

    def test_flaky_test_results_are_review(self):
        planned = {"outcome": "pass", "output": "tools/tests/demo.cjs"}
        run = {"outcome": "pass", "output": "~ kararsız demo.cjs"}
        self.file("src/test.js", "")
        self.commit()
        with patch.object(ci, "run", side_effect=[planned, run]):
            result = ci.selection(self.root, execute=True)
        self.assertEqual(result["outcome"], "review")
        self.assertEqual(result["quarantined"], ["~ kararsız demo.cjs"])


if __name__ == "__main__":
    unittest.main()
