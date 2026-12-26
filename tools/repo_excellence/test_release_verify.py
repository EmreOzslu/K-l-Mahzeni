import json
from pathlib import Path
import tempfile
import unittest
import release_verify as r
class TestRelease(unittest.TestCase):
    def test_live(self):
        sha="a"*40
        def fake(url):
            if url==r.PUBLIC_VERSION:return 200,json.dumps({"release":sha}).encode()
            if url==r.READY:return 200,b"ready"
            if url==r.PROTECTED_READY:return 401,b'{"error":"unauthenticated"}'
            return 200,b''
        self.assertTrue(r.live(sha,fake)["pass"])
        self.assertFalse(r.live("b"*40,fake)["pass"])
        self.assertEqual(r.live(sha,fake)["apk"],"not_checked")
    def test_bad_version(self):
        for body in [b'[]',b'{"release":"not_sha"}',json.dumps({"release":"a"*40,"sha":"b"*40}).encode()]:
            with self.assertRaises(ValueError):r.version_sha(body)
    def test_manifest(self):
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)
            (p/"a").write_text("test");(p/"b").write_bytes(b"other")
            m=r.manifest(p);self.assertTrue(r.verify_manifest(p,m)["match"])
            (p/"a").write_text("changed");self.assertFalse(r.verify_manifest(p,m)["match"])
    def test_symlink(self):
        with tempfile.TemporaryDirectory() as td:
            p=Path(td);(p/"a").symlink_to("/etc/passwd")
            with self.assertRaises(ValueError):r.manifest(p)
if __name__=="__main__":unittest.main()
