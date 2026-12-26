import json
import pathlib
import subprocess
import tempfile
import unittest
import health


class Health(unittest.TestCase):
    def test_evidence_validation_and_unknown(self):
        self.assertEqual(health.take_live(None, "a" * 40)["status"], "UNKNOWN")
        self.assertEqual(
            health.take_live({"sha": "a" * 40}, "a" * 40)["status"], "MATCH"
        )
        self.assertEqual(
            health.take_live({"commit": "b" * 40}, "a" * 40)["status"], "MISMATCH"
        )
        with self.assertRaises(ValueError):
            health.take_live({"sha": "a" * 40, "commit": "b" * 40}, "a" * 40)
        self.assertEqual(
            health.take_claims(
                {"version": 1, "claims": {"a": {"paths": ["src/a", "docs/b"]}}}
            )["scope_counts"],
            {"docs": 1, "src": 1},
        )
        self.assertEqual(
            health.take_runs(
                {
                    "workflow_runs": [
                        {"status": "completed", "conclusion": "success"},
                        {"status": "queued"},
                    ]
                }
            )["outcomes"],
            {"queued": 1, "success": 1},
        )
        self.assertEqual(
            health.take_prs(
                {"pull_requests": [{"state": "open"}, {"state": "closed"}]}
            )["open_count"],
            1,
        )

    def test_git_tree_not_ignored_files_dirty_path_metadata_only(self):
        with tempfile.TemporaryDirectory() as td:
            r = pathlib.Path(td)

            def g(*args):
                return subprocess.run(
                    ["git", "-C", td, *args], check=True, capture_output=True
                ).stdout

            g("init", "-b", "main")
            g("config", "user.name", "Test")
            g("config", "user.email", "test@example.invalid")
            (r / "src").mkdir()
            (r / "src" / "a.js").write_bytes(b"abc")
            (r / ".gitignore").write_text("secret.txt\n")
            g("add", ".")
            g("commit", "-m", "initial")
            head = g("rev-parse", "HEAD").decode().strip()
            g("update-ref", "refs/remotes/origin/main", head)
            (r / "secret.txt").write_text("private value")
            (r / "src" / "a.js").write_bytes(b"new")
            d = health.snapshot(r, live={"sha": head})
            self.assertEqual(d["tree"]["file_count"], 2)
            self.assertEqual(d["tree"]["groups"]["src"]["bytes"], 3)
            self.assertEqual(d["tracked_changed_paths"], 1)
            self.assertEqual(d["live"]["status"], "MATCH")
            self.assertNotIn("private value", json.dumps(d))
            self.assertEqual(d["pull_requests"]["status"], "UNKNOWN")
            self.assertIn("Technical debt", health.markdown(d))
            self.assertEqual(health.compare(d, d)["tree_delta"]["file_count"], 0)

    def test_source_report_must_have_kind_and_schema(self):
        with self.assertRaises(ValueError):
            health.take_source({"schema": 1, "kind": "wrong"})
        doc = health.take_source(
            {
                "schema": 1,
                "kind": "ash-source-audit",
                "summary": {
                    "high_issues": 2,
                    "modules": 100,
                    "review_issues": True,
                    "cycles": -1,
                    "private": "no",
                },
            }
        )
        self.assertEqual(doc["metrics"], {"modules": 100, "high_issues": 2})


if __name__ == "__main__":
    unittest.main()
