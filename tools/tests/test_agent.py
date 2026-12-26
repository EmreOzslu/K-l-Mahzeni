"""Ajan kilitlerini geçici, yerel Git deposunda doğrula (ağ ve hesap gerekmez)."""
import concurrent.futures
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / "agent.py"


class AgentLockTest(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.remote = self.root / "remote.git"
        self.git(self.root, "init", "-q", "--bare", "--initial-branch=main", str(self.remote))
        self.seed = self.root / "seed"
        self.git(self.root, "clone", "-q", str(self.remote), str(self.seed))
        self.git(self.seed, "config", "user.name", "Fixture")
        self.git(self.seed, "config", "user.email", "fixture@example.invalid")
        (self.seed / "src").mkdir()
        (self.seed / "src" / "one.js").write_text("// first\n", encoding="utf-8")
        (self.seed / "README.md").write_text("example\n", encoding="utf-8")
        self.git(self.seed, "add", ".")
        self.git(self.seed, "commit", "-qm", "base")
        self.git(self.seed, "push", "-q", "origin", "main")
        self.base = self.git(self.seed, "rev-parse", "HEAD")
        self.work = {}
        for model in ("codex", "opus", "gemini"):
            local = self.root / model
            self.git(self.root, "clone", "-q", str(self.remote), str(local))
            self.git(local, "switch", "-qc", "test/" + model)
            self.work[model] = local

    def git(self, cwd, *args):
        return subprocess.run(["git", *args], cwd=cwd, check=True, text=True,
                              capture_output=True, timeout=15).stdout.strip()

    def agent(self, model, *args):
        return subprocess.run(["python3", str(SCRIPT), *args], cwd=self.work[model],
                              capture_output=True, encoding="utf-8", timeout=25)

    def claim(self, model, code, scope):
        return self.agent(model, "al", code, "--ajan", model, "--yol", scope)

    def race(self, *jobs):
        with concurrent.futures.ThreadPoolExecutor(max_workers=len(jobs)) as pool:
            return [f.result() for f in [pool.submit(self.claim, *job) for job in jobs]]

    def test_parallel_same_task(self):
        rs = self.race(("codex", "V7-04", "src"), ("opus", "V7-04", "tools"))
        self.assertEqual(sorted(r.returncode for r in rs), [0, 2], rs)
        self.assertIn("Görev dolu", next(r.stderr for r in rs if r.returncode))

    def test_parallel_nested_scope(self):
        rs = self.race(("codex", "A", "src"), ("gemini", "B", "./SRC/one.js"))
        self.assertEqual(sorted(r.returncode for r in rs), [0, 2], rs)
        self.assertIn("Yazma alanı dolu", next(r.stderr for r in rs if r.returncode))

    def test_three_disjoint_tasks_and_main_unchanged(self):
        rs = self.race(("codex", "A", "src/one.js"), ("opus", "B", "src/two.js"),
                       ("gemini", "C", "docs"))
        self.assertEqual([r.returncode for r in rs], [0, 0, 0], rs)
        status = self.agent("codex", "durum")
        self.assertEqual(len(status.stdout.splitlines()), 3)
        self.assertEqual(self.git(self.remote, "rev-parse", "main"), self.base)

    def test_check_changed_paths_and_release(self):
        self.assertEqual(self.claim("opus", "V7-07", "src").returncode, 0)
        self.assertNotEqual(self.agent("codex", "birak", "V7-07").returncode, 0)
        self.assertNotEqual(self.claim("opus", "OTHER", "tools").returncode, 0)
        (self.work["opus"] / "src" / "one.js").write_text("// changed\n", encoding="utf-8")
        self.assertEqual(self.agent("opus", "kontrol", "V7-07").returncode, 0)
        (self.work["opus"] / "README.md").write_text("out of scope\n", encoding="utf-8")
        self.assertIn("README.md", self.agent("opus", "kontrol", "V7-07").stderr)
        (self.work["opus"] / "extra.txt").write_text("untracked\n", encoding="utf-8")
        self.assertIn("extra.txt", self.agent("opus", "kontrol", "V7-07").stderr)
        self.assertEqual(self.agent("opus", "birak", "V7-07").returncode, 0)
        self.assertEqual(self.claim("gemini", "NEXT", "src").returncode, 0)

    def test_heartbeat_only_owner_and_no_automatic_release(self):
        self.assertEqual(self.claim("codex", "PULSE", "src").returncode, 0)
        old = json.loads(self.git(self.remote, "show", "ops/ajan-kilitleri:claims.json"))["claims"]["PULSE"]
        self.assertIn("expires_at", old)
        self.assertNotEqual(self.agent("opus", "nabiz", "PULSE").returncode, 0)
        self.assertEqual(self.agent("codex", "nabiz", "PULSE", "--sure", "600").returncode, 0)
        new = json.loads(self.git(self.remote, "show", "ops/ajan-kilitleri:claims.json"))["claims"]["PULSE"]
        self.assertEqual(old["id"], new["id"])
        self.assertNotEqual(old["expires_at"], new["expires_at"])
        self.assertNotEqual(self.agent("codex", "nabiz", "PULSE", "--sure", "1").returncode, 0)
        self.assertNotEqual(self.claim("opus", "PULSE2", "src").returncode, 0)

    def test_invalid_scope_dirty_main_and_offline_fail_closed(self):
        self.assertNotEqual(self.claim("opus", "A", "../outside").returncode, 0)
        self.assertNotEqual(self.claim("opus", "A", "src/*").returncode, 0)
        (self.work["opus"] / "untracked").touch()
        self.assertIn("temiz", self.claim("opus", "A", "src").stderr)
        self.git(self.work["codex"], "switch", "-q", "main")
        self.assertIn("görev dalı", self.claim("codex", "A", "src").stderr)
        self.git(self.work["gemini"], "remote", "set-url", "origin", str(self.root / "unreachable"))
        self.assertNotEqual(self.claim("gemini", "A", "src").returncode, 0)


if __name__ == "__main__":
    unittest.main()
