"""Offline CLI checks: python3 tools/tests/package_release_preflight.py."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

PACKAGER = Path(__file__).resolve().parents[2] / 'ops/cloudflare/package-release.py'
# The optional first argument makes this script runnable in a sparse source export.
if len(sys.argv) > 1 and not sys.argv[1].startswith('-'):
    PACKAGER = Path(sys.argv.pop(1)).resolve()
RELEASE = 'a' * 40


class PackagingPreflight(unittest.TestCase):
    def test_late_oversize_rejection_keeps_destination_reusable(self):
        with tempfile.TemporaryDirectory() as location:
            root = Path(location)
            subprocess.run(['git', 'init', '-q', str(root)], check=True)
            (root / 'assets').mkdir()
            (root / 'index.html').write_text('<body>Kontrol</body>', encoding='utf-8')
            asset = root / 'assets/size.bin'
            asset.write_bytes(b'ok')
            subprocess.run(['git', '-C', str(root), 'add', 'index.html', 'assets/size.bin'], check=True)
            allow = root / 'allowlist'
            allow.write_text('index.html\nassets/size.bin\n', encoding='utf-8')
            out = root / 'out'
            command = [sys.executable, str(PACKAGER), str(root), str(out), str(allow), 'beta', RELEASE]
            with asset.open('r+b') as f:
                f.truncate(25 * 1024 * 1024 + 1)
            bad = subprocess.run(command, capture_output=True, text=True)
            self.assertNotEqual(bad.returncode, 0)
            self.assertIn('assets/size.bin', bad.stderr)
            self.assertFalse(out.exists(), 'failure must leave the destination reusable')
            asset.write_bytes(b'ok')
            good = subprocess.run(command, capture_output=True, text=True)
            self.assertEqual(good.returncode, 0, good.stderr)
            self.assertEqual((out / 'assets/size.bin').read_bytes(), b'ok')
            self.assertIn('data-release="' + RELEASE + '"', (out / 'index.html').read_text(encoding='utf-8'))
            self.assertEqual(json.loads((out / 'version.json').read_text())['release'], RELEASE)


if __name__ == '__main__':
    unittest.main()
