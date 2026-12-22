#!/usr/bin/env python3
"""Regression fixtures for links we use in GitHub entry and handoff docs."""
import contextlib
import io
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from repo_links import main


class RepoLinksTest(unittest.TestCase):
    def run_case(self, content, files=()):
        with tempfile.TemporaryDirectory() as local:
            root = Path(local)
            (root/"README.md").write_text(content, encoding="utf-8")
            for name, body in files:
                f = root/name
                f.parent.mkdir(exist_ok=True, parents=True)
                f.write_text(body, encoding="utf-8")
            out, err = io.StringIO(), io.StringIO()
            with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
                code = main(["--root", local, "README.md"])
            return code, out.getvalue(), err.getvalue()

    def test_percent_encoded_path_and_anchor(self):
        code, out, _ = self.run_case("[bölüm](Başlangıç%20Rehberi.md#k%C3%BCl-kalesi)", [
            ("Başlangıç Rehberi.md", "# Kül Kalesi")])
        self.assertEqual(code, 0)
        self.assertIn("1 bağlantı hedefi", out)

    def test_wrong_case_and_removed_image_are_errors(self):
        code, out, err = self.run_case("[bağlantı](REAdME.md)\n<img src='art/missing.png'>")
        self.assertEqual(code, 1)
        self.assertIn("2 hata", out)
        self.assertIn("README.md:2:", err)

    def test_missing_fragment_is_error(self):
        code, _, err = self.run_case("[kırık](#yok)\n# Var")
        self.assertEqual(code, 1)
        self.assertIn("işareti bulunamadı", err)

    def test_headings_duplicate_and_literal_id(self):
        code, _, err = self.run_case("# Aynı\n## Aynı\n<a id='kanca'></a>\n[a](#aynı-1)\n[b](#kanca)")
        self.assertEqual((code, err), (0, ""))

    def test_skips_code_comments_and_network(self):
        code, _, err = self.run_case('''```md
[sahte](missing.md)
```
`[sahte](missing.md)`
<!-- <img src="missing.png"> -->
[forum](https://example.invalid/no-network)
<a href="//example.invalid/demo">Demo</a>
''')
        self.assertEqual((code, err), (0, ""))

    def test_reference_link_and_parentheses(self):
        code, _, err = self.run_case('''[Hedef][1]
[1]: docs/a(b).md "örnek"
[Doğrudan](docs/a(b).md)
''', [("docs/a(b).md", "# Var")])
        self.assertEqual((code, err), (0, ""))

    def test_html_fragments(self):
        files = [("help.html", "<h1 id='başlık'>Hi</h1><a name='old'></a>")]
        for fragment in ("ba%C5%9Fl%C4%B1k", "old", ":~:text=Hi"):
            self.assertEqual(self.run_case(f"[Link](help.html#{fragment})", files)[0], 0)
        self.assertEqual(self.run_case("[Broken](help.html#none)", files)[0], 1)

    def test_does_not_escape_repo(self):
        code, _, err = self.run_case("[dış](../something.md)")
        self.assertEqual(code, 1)
        self.assertIn("depo dışına çıkıyor", err)


if __name__ == "__main__":
    unittest.main()
