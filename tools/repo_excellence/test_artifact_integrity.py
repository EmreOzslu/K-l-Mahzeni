#!/usr/bin/env python3
import hashlib
from pathlib import Path
import tempfile
import unittest

import artifact_integrity as a

SHA = "a"*40


class Release(unittest.TestCase):
    def setUp(self):
        self.t = tempfile.TemporaryDirectory()
        self.addCleanup(self.t.cleanup)
        self.root = Path(self.t.name)
        (self.root / "page.html").write_bytes(b"abc")
        (self.root / "apk.bin").write_bytes(b"xyz")

    def test_deterministic_and_actual_hash(self):
        left = a.make_manifest(self.root, SHA, ["page.html", "apk.bin"])
        right = a.make_manifest(self.root, SHA, ["apk.bin", "page.html"])
        self.assertEqual(left, right)
        self.assertEqual(left["artifacts"][1]["sha256"], hashlib.sha256(b"abc").hexdigest())
        self.assertEqual(a.verify_manifest(self.root, left, SHA, exact=True)["outcome"], "pass")

    def test_tamper_and_missing(self):
        manifest = a.make_manifest(self.root, SHA, ["page.html", "apk.bin"])
        (self.root / "page.html").write_bytes(b"abx")
        (self.root / "apk.bin").unlink()
        result = a.verify_manifest(self.root, manifest, SHA)
        self.assertEqual(result["outcome"], "fail")
        self.assertEqual({e["reason"] for e in result["errors"]}, {"checksum_or_size_mismatch", "missing"})

    def test_wrong_source_sha(self):
        manifest = a.make_manifest(self.root, SHA, ["page.html"])
        with self.assertRaisesRegex(ValueError, "source_commit_mismatch"):
            a.verify_manifest(self.root, manifest, "b"*40)

    def test_paths_duplicate_and_escape(self):
        for name in ("../x", "/x", "x/../y", "x//y", "C:x", "x\\y"):
            with self.assertRaises(ValueError):
                a.make_manifest(self.root, SHA, [name])
        with self.assertRaisesRegex(ValueError, "duplicate"):
            a.make_manifest(self.root, SHA, ["page.html", "PAGE.HTML"])

    def test_symlink_rejected_and_exact_extra_file(self):
        (self.root / "alias").symlink_to(self.root / "page.html")
        with self.assertRaisesRegex(ValueError, "symlink_artifact"):
            a.make_manifest(self.root, SHA, ["alias"])
        manifest = a.make_manifest(self.root, SHA, ["page.html", "apk.bin"])
        report = a.verify_manifest(self.root, manifest, SHA, exact=True)
        self.assertEqual(report["errors"], [{"path": "alias", "reason": "unlisted_artifact"}])

    def test_invalid_entry_fails(self):
        manifest = a.make_manifest(self.root, SHA, ["page.html"])
        manifest["artifacts"][0]["bytes"] = True
        self.assertEqual(a.verify_manifest(self.root, manifest, SHA)["outcome"], "fail")


if __name__ == "__main__":
    unittest.main()
