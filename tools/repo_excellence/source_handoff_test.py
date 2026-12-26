import pathlib
import subprocess
import tempfile
import unittest
import source_handoff as h


class Handoff(unittest.TestCase):
    def test_rename_and_spaces(self):
        rows = h.changes(b"M\0src/path name.js\0R100\0docs/a.md\0docs/b.md\0D\0old\0")
        self.assertEqual(rows[0]["path"], "src/path name.js")
        self.assertEqual(rows[1]["old_path"], "docs/a.md")
        self.assertEqual(rows[2]["old_path"], "old")
        with self.assertRaises(ValueError):
            h.changes(b"R100\0old\0")

    def test_links_skip_fences_inline_examples_absolute_and_external(self):
        r = h.docs_links(
            "[a](../src/a.js#L1)\n[b](no.md)\n```\n[x](bad.md)\n```\n`[x](code.md)` [x](https://example.com) [x](/abs)",
            "docs/a.md",
            {"src/a.js"},
        )
        self.assertEqual(
            [(x["path"], x["status"]) for x in r],
            [("src/a.js", "present"), ("docs/no.md", "missing_candidate")],
        )

    def test_real_git_snapshot_reports_exact_changes_no_publish(self):
        with tempfile.TemporaryDirectory() as td:
            r = pathlib.Path(td)

            def g(*args):
                return (
                    subprocess.run(
                        ["git", "-C", td, *args], capture_output=True, check=True
                    )
                    .stdout.decode()
                    .strip()
                )

            g("init", "-b", "main")
            g("config", "user.name", "fixture")
            g("config", "user.email", "fixture@example.invalid")
            (r / "docs").mkdir()
            (r / "src/js").mkdir(parents=True)
            (r / "src/js/a.js").write_text("function a(){}")
            (r / "docs/a.md").write_text("[A](../src/js/a.js)")
            g("add", ".")
            g("commit", "-m", "base")
            base = g("rev-parse", "HEAD")
            (r / "src/js/a.js").write_text("function a(){return 1}")
            (r / "docs/a.md").write_text("[A](../src/js/a.js) [gone](gone.md)")
            g("add", ".")
            g("commit", "-m", "next")
            head = g("rev-parse", "HEAD")
            (r / "docs/a.md").write_text("uncommitted text ignored")
            report = h.handoff(r, base, head)
            self.assertEqual(report["changed_paths"], 2)
            self.assertEqual(report["domain_counts"], {"docs": 1, "game-js": 1})
            self.assertEqual(report["docs"]["missing_total"], 1)
            self.assertEqual(report["test_status"], "NOT_RUN")
            self.assertEqual(report["release_status"], "NOT_PUBLISHED")
            self.assertIn("game-js", report["review_domains"])
            self.assertIn("Devir", h.markdown(report))


if __name__ == "__main__":
    unittest.main()
