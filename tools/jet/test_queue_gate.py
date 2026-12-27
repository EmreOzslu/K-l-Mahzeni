import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import queue_gate as gate

c = gate.c
q = gate.sq


class QueueGateTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.repo = Path(self.tmp.name)
        self.git("init", "-q", "-b", "main")
        self.git("config", "user.name", "Fixture")
        self.git("config", "user.email", "fixture@example.invalid")
        self.write("base", "base")
        self.commit()
        self.git("checkout", "-qb", "locks")
        self.write("claims.json", json.dumps({"version": 1, "claims": {
            "A": {"agent": "dot", "branch": "dot/a", "paths": ["scope"]},
            "B": {"agent": "other", "branch": "other/b", "paths": ["other"]}}}))
        self.commit()
        self.git("checkout", "-qb", "dot/a", "main")
        self.write("scope/a", "new")
        self.commit()
        self.main = c.sha(self.repo, "main")
        self.branch = c.sha(self.repo, "dot/a")
        self.locks = c.sha(self.repo, "locks")
        self.tree = self.git("rev-parse", "dot/a^{tree}").stdout.decode().strip()
        self.candidate = self.git("commit-tree", self.tree, "-p", self.main, "-p", self.branch,
                                  "-m", "candidate").stdout.decode().strip()

    def tearDown(self):
        self.tmp.cleanup()

    def git(self, *args):
        return c.git(self.repo, *args)

    def write(self, path, value):
        path = self.repo / path
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(value)

    def commit(self):
        self.git("add", ".")
        self.git("commit", "-qm", "fixture")

    def test_ownership_and_dirty_scope(self):
        self.assertTrue(gate.ownership(self.repo, "main", "dot/a", "locks", "dot", True)["ready"])
        self.assertFalse(gate.ownership(self.repo, "main", "dot/a", "locks", "other")["ready"])
        self.write("scope-other/file", "bad")
        r = gate.ownership(self.repo, "main", "dot/a", "locks", "dot", True)
        self.assertIn("scope-other/file", r["outside"])
        self.assertFalse(r["ready"])
        self.commit()
        r = gate.ownership(self.repo, "main", "dot/a", "locks", "dot")
        self.assertFalse(r["ready"])

    def test_admission_real_objects_and_remote_lease(self):
        state = {"version": 1, "entries": []}
        row = q.add(state, self.repo, "dot/a")
        row.update(state="verified", evidence={"main": self.main, "branch": self.branch,
            "locks_sha": self.locks, "candidate_sha": self.candidate, "candidate_tree": self.tree,
            "remote_verified": True, "release_ready": False, "claim_preserved_ready": True,
            "blockers": [], "checks": [{"command": cmd, "rc": 0} for cmd in gate.mc.TESTS]})
        def remote(repo, ref):
            return {"refs/heads/main": self.main, "refs/heads/dot/a": self.branch,
                    "refs/heads/ops/ajan-kilitleri": self.locks}[ref]
        with patch.object(gate.mc, "remote_ref", side_effect=remote):
            self.assertTrue(gate.admission(state, self.repo, "main", "locks")["ready"])
            row["evidence"]["candidate_sha"] = self.branch
            self.assertEqual(gate.admission(state, self.repo, "main", "locks")["reason"],
                             "candidate_tree_or_parents_mismatch")
            row["evidence"]["candidate_sha"] = self.candidate
            checks = row["evidence"]["checks"]
            row["evidence"]["checks"] = []
            self.assertEqual(gate.admission(state, self.repo, "main", "locks")["reason"],
                             "missing_or_failed_checks")
            row["evidence"]["checks"] = checks
            self.write("scope/b", "moved")
            self.commit()
            self.assertEqual(gate.admission(state, self.repo, "main", "locks")["reason"], "lease_changed")
            self.assertEqual(row["state"], "stale")


if __name__ == "__main__":
    unittest.main()
