#!/usr/bin/env python3
from pathlib import Path
import tempfile
import unittest

import cache_key as c

A, B = "a"*40, "b"*40


class Cache(unittest.TestCase):
    def setUp(self):
        self.t = tempfile.TemporaryDirectory()
        self.addCleanup(self.t.cleanup)
        self.root = Path(self.t.name)
        (self.root / "uv.lock").write_text("lock")
        (self.root / "package-lock.json").write_text("{}")
        (self.root / "mise.toml").write_text('[tools]\nnode = "24.24.0"\npython = "3.12.16"\n')

    def key(self, locks=None, **kw):
        args = dict(purpose="deps", runner_os="Linux", arch="X64", event="push",
                    ref="refs/heads/main", sha=A)
        args.update(kw)
        return c.make_key(self.root, locks or ["uv.lock", "package-lock.json"], "mise.toml", **args)

    def test_order_and_unchanged_trusted_commit(self):
        left = self.key()
        right = self.key(["package-lock.json", "uv.lock"], sha=B)
        self.assertEqual(left["key"], right["key"])
        self.assertTrue(left["save_allowed"])
        self.assertEqual(left["restore_keys"], [])

    def test_same_size_lock_change_invalidation(self):
        left = self.key()
        (self.root / "uv.lock").write_text("xxxx")
        right = self.key()
        self.assertNotEqual(left["key"], right["key"])
        self.assertEqual(left["locks"][1]["bytes"], right["locks"][1]["bytes"])

    def test_toolchain_version_and_platform(self):
        left = self.key()
        self.assertNotEqual(left["key"], self.key(arch="ARM64")["key"])
        self.assertNotEqual(left["key"], self.key(runner_os="Windows")["key"])
        (self.root / "mise.toml").write_text('[tools]\nnode = "24.25.0"\npython = "3.12.16"\n')
        self.assertNotEqual(left["key"], self.key()["key"])

    def test_no_pr_or_fork_cache_writes(self):
        trusted = self.key()
        pr = self.key(event="pull_request_target")
        fork = self.key(repository="someone/Fork")
        self.assertFalse(pr["save_allowed"])
        self.assertFalse(fork["save_allowed"])
        self.assertNotEqual(trusted["key"], pr["key"])
        self.assertNotEqual(pr["key"], self.key(event="pull_request_target", sha=B)["key"])
        self.assertFalse(self.key(event="schedule")["save_allowed"])

    def test_runtime_mismatch(self):
        ok = self.key(actual={"python":"3.12.16", "node":"24.24.0"})
        self.assertTrue(ok["runtime_checked"])
        with self.assertRaisesRegex(ValueError,"runtime_version_mismatch"):
            self.key(actual={"python":"3.12.15", "node":"24.24.0"})

    def test_empty_floating_and_unknown_lock(self):
        (self.root/"other.txt").write_text("not a lock")
        with self.assertRaisesRegex(ValueError, "not_a_known_lockfile"):
            self.key(["other.txt"])
        (self.root/"uv.lock").write_text("")
        with self.assertRaisesRegex(ValueError,"empty_lockfile"):
            self.key()
        (self.root/"mise.toml").write_text('[tools]\nnode = "latest"\n')
        with self.assertRaisesRegex(ValueError,"floating_or_invalid"):
            self.key()


if __name__ == "__main__":
    unittest.main()
