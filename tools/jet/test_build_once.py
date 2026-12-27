"""Tiny isolated cache semantics test: python3 tools/jet/test_build_once.py."""
import tempfile
import unittest
from pathlib import Path
import build_once as b

class BuildOnce(unittest.TestCase):
    def test_snapshot_hit_promotion_invalidation_and_tamper(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            root = base / "source"
            for d in b.DIRS:
                (root / d).mkdir(parents=True)
                (root / d / ".test-input").write_text("fixture")
            for file in b.FILES:
                p = root / file
                p.parent.mkdir(parents=True, exist_ok=True)
                p.write_text("")
            source = root / "src/input.txt"
            source.write_text("first")
            (root / "tools/build.py").write_text(
                "from pathlib import Path\n"
                f"for p in {b.OUTPUT_FILES!r}:\n"
                " f=Path(p); f.parent.mkdir(parents=True,exist_ok=True); "
                "f.write_text(Path('src/input.txt').read_text())\n"
            )
            cache = base / "cache"
            entry, result = b.build_once(root, cache)
            self.assertEqual(b.build_once(root, cache), (entry, result))
            self.assertFalse((root / "index.html").exists())
            target = base / "promoted"
            b.promote(root, cache, target)
            self.assertEqual((target / "index.html").read_text(), "first")
            with self.assertRaises(ValueError):
                b.promote(root, cache, target)
            source.write_text("second")
            with self.assertRaises(ValueError):
                b.promote(root, cache, base / "stale")
            second, _ = b.build_once(root, cache)
            self.assertNotEqual(entry, second)
            (second / "artifact/index.html").write_text("tampered")
            with self.assertRaises(ValueError):
                b.build_once(root, cache)

if __name__ == "__main__":
    unittest.main()
