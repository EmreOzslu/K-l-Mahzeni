#!/usr/bin/env python3
"""Read-only verification contracts, no checkout files changed."""
import contextlib
import io
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import build
from test_hybrid_guard import HybridGuardTest  # run the read-only Git fixtures in existing CI


class VerifyBuildTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.out = self.root / "index.html"
        self.snd = self.root / "assets/snd"
        self.audio = self.snd / "1234567890abcdef.mp3"
        self.html = f'const tune = "@{self.audio.relative_to(self.root).as_posix()}";'
        mocked = patch.multiple(build, ROOT=str(self.root), OUT=str(self.out), SND=str(self.snd))
        mocked.start()
        self.addCleanup(mocked.stop)

    def test_matches_committed_outputs(self):
        self.audio.parent.mkdir(parents=True)
        self.audio.write_bytes(b"fake-audio")
        self.out.write_text(self.html, encoding="utf-8")
        with contextlib.redirect_stdout(io.StringIO()) as output:
            build.verify_outputs(self.html)
        self.assertIn("1 bağlantılı ses mevcut", output.getvalue())

    def test_missing_generated_audio_is_not_created(self):
        # ID3 prefix and length select the externalization path.
        import base64
        payload = base64.b64encode(b"ID3" + bytes(1500)).decode()
        original = f'const snd = "{payload}";'
        emitted = build.externalize("01b_samples.js", original, set(), write=False)
        self.assertIn("@assets/snd/", emitted)
        self.out.write_text(emitted, encoding="utf-8")
        with contextlib.redirect_stderr(io.StringIO()) as output, self.assertRaises(SystemExit):
            build.verify_outputs(emitted)
        self.assertIn("Eksik veya boş ses dosyası: 1", output.getvalue())
        self.assertFalse(self.snd.exists())

    def test_stale_html_is_rejected_without_overwriting(self):
        self.out.write_text("old", encoding="utf-8")
        with contextlib.redirect_stderr(io.StringIO()) as output, self.assertRaises(SystemExit):
            build.verify_outputs("new")
        self.assertIn("kaynakla uyuşmuyor", output.getvalue())
        self.assertEqual(self.out.read_text(encoding="utf-8"), "old")

    def test_empty_referenced_audio_is_rejected(self):
        self.audio.parent.mkdir(parents=True)
        self.audio.touch()
        self.out.write_text(self.html, encoding="utf-8")
        with contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
            build.verify_outputs(self.html)
        self.assertEqual(self.audio.stat().st_size, 0)

    def test_partial_merge_marker_is_rejected_with_file_and_line(self):
        f = self.root / "style.css"
        for mark in ("=======", "<<<<<<< ours", ">>>>>>> theirs", "||||||| base", "========"):
            f.write_text(".ok{color:red}\n" + mark + "\n.prs20{filter:brightness(1.35)}", encoding="utf-8")
            with self.assertRaisesRegex(SystemExit, "style.css:2"):
                build.merge_markers_check([str(f)])
        f.write_text("/* ======= */\n.normal{color:red}", encoding="utf-8")
        build.merge_markers_check([str(f)])

    def test_verify_and_check_together_validate_editor(self):
        with patch.object(sys, "argv", ["build.py", "--verify", "--check"]), \
             patch.object(build, "build", return_value=("game", self.html)) as assemble, \
             patch.object(build, "check") as game, \
             patch.object(build, "build_editor", return_value="editor") as editor, \
             patch.object(build, "node_check") as syntax, \
             patch.object(build, "verify_outputs") as verify:
            build.main()
        assemble.assert_called_once_with(write_audio=False)
        game.assert_called_once_with("game")
        editor.assert_called_once_with(write=False)
        syntax.assert_called_once_with("editor")
        verify.assert_called_once_with(self.html)


if __name__ == "__main__":
    unittest.main()
