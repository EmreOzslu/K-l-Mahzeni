#!/usr/bin/env python3
"""Synthetic real Git histories: no network, no production refs edited."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import hybrid_guard as g


class HybridGuardTest(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory()
        self.addCleanup(t.cleanup)
        self.root = Path(t.name)
        self.git("init", "-q", "-b", "main")
        self.git("config", "user.name", "Fixture")
        self.git("config", "user.email", "fixture@example.invalid")
        self.put("src/js/x/1000_base.js", "base")
        self.put("src/style.css", "base")
        self.put("index.html", "build0")
        self.base = self.commit("base")
        self.git("branch", "candidate")
        self.git("switch", "-qc", "ops")
        self.claims({})
        self.git("switch", "-q", "main")

    def git(self, *args):
        return subprocess.check_output(["git", *args], cwd=self.root, stderr=subprocess.STDOUT).decode().strip()

    def put(self, path, text):
        p = self.root / path
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text, encoding="utf-8")

    def commit(self, msg):
        self.git("add", "-A")
        self.git("commit", "-qm", msg)
        return self.git("rev-parse", "HEAD")

    def claims(self, claims):
        self.put("claims.json", json.dumps({"version": 1, "claims": claims}))
        self.commit("locks")

    def inspect(self, branch="candidate"):
        return g.inspect("main", branch, "ops", self.root)

    def test_divergent_suffix_semantic_overlap_and_equivalent_blob(self):
        self.put("src/js/x/halk1090/1090a_terzi.js", "main feature")
        self.put("docs/plan/sonek/1090.txt", "main feature")
        self.put("src/style.css", "main css")
        self.put("src/js/x/1000_base.js", "equal")
        self.put("index.html", "build1")
        self.commit("main")
        self.git("switch", "-q", "candidate")
        self.put("src/js/x/1090_evrak.js", "different feature")
        self.put("docs/plan/sonek/1090.txt", "other feature")
        self.put("src/style.css", "other css")
        self.put("src/js/x/1000_base.js", "equal")
        self.put("index.html", "build2")
        self.commit("candidate")
        r = self.inspect()
        self.assertEqual(r["status"], "review_required")
        self.assertEqual(r["equivalent_paths"], ["src/js/x/1000_base.js"])
        self.assertEqual(r["generated_paths"], ["index.html"])
        self.assertEqual(r["reservation_conflicts"], ["docs/plan/sonek/1090.txt"])
        self.assertIn("src/style.css", r["overlap_paths"])
        self.assertEqual(r["suffix_review"][0]["suffix"], "1090")

    def test_candidate_lock_and_reservation_only_not_deliverable(self):
        self.git("switch", "-q", "candidate")
        self.put("docs/plan/sonek/1112.txt", "reserved")
        self.commit("reservation")
        self.git("switch", "-q", "ops")
        self.claims({"C": {"branch": "candidate", "paths": ["tools/file.py"]}})
        r = self.inspect()
        self.assertIn("active_branch_claim", r["flags"])
        self.assertIn("reservation_only", r["flags"])
        self.assertEqual(r["status"], "review_required")

    def test_other_lock_case_alias_and_prefix(self):
        self.put("src/js/x/1115_foo.js", "main")
        self.commit("main")
        self.git("switch", "-q", "candidate")
        self.put("src/js/x/1115_Foo.js", "candidate")
        self.put("src/css/test.css", "candidate")
        self.commit("candidate")
        self.git("switch", "-q", "ops")
        self.claims({"LOCK": {"branch": "other", "paths": ["SRC/CSS"]}})
        r = self.inspect()
        self.assertEqual(r["case_aliases"][0]["main"], ["src/js/x/1115_foo.js"])
        self.assertIn("other_lock_overlap", r["flags"])
        self.assertEqual(r["other_claims"][0]["paths"], ["src/css/test.css"])

    def test_ancestor_and_equivalent_and_clean(self):
        self.assertEqual(self.inspect()["status"], "already_in_main")
        self.put("src/css/equal.css", "equal")
        self.commit("main")
        self.git("switch", "-q", "candidate")
        self.put("src/css/equal.css", "equal")
        self.commit("candidate")
        self.assertEqual(self.inspect()["status"], "no_distinct_source")
        self.put("src/css/independent.css", "independent")
        self.commit("candidate")
        self.assertEqual(self.inspect()["status"], "candidate_requires_tests")

    def test_no_common_ancestor_fails_closed(self):
        self.git("switch", "--orphan", "unrelated")
        self.put("unrelated.txt", "unrelated")
        self.commit("unrelated")
        with self.assertRaises(g.GuardError):
            self.inspect("unrelated")

    def test_deleted_vs_changed_is_overlap(self):
        (self.root / "src/style.css").unlink()
        self.commit("delete")
        self.git("switch", "-q", "candidate")
        self.put("src/style.css", "modify")
        self.commit("modify")
        self.assertEqual(self.inspect()["overlap_paths"], ["src/style.css"])


if __name__ == "__main__":
    unittest.main()
