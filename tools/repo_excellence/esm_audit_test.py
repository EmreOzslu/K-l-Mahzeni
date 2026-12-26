import pathlib
import tempfile
import unittest
import xml.etree.ElementTree as ET
import esm_audit as e


class ESM(unittest.TestCase):
    def fixture(self, source):
        td = tempfile.TemporaryDirectory()
        self.addCleanup(td.cleanup)
        root = pathlib.Path(td.name)
        for name, code in source.items():
            p = root / name
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(code)
        return root

    def test_real_tools_clean_graph_and_advisory_unused(self):
        source = {
            "ops/cloudflare/assemble.mjs": "import { used } from './account/lib.mjs'; console.log(used());",
            "ops/cloudflare/account/lib.mjs": "export function used(){return 1} export function neverUsed(){return 2}",
            "ops/cloudflare/account/orphan.mjs": "export const orphan=1;",
        }
        root = self.fixture(source)
        r = e.audit(root, entries=["ops/cloudflare/assemble.mjs"], names=list(source))
        self.assertEqual(r["dependency_cruiser"]["errors"], 0)
        self.assertEqual(r["knip"]["status"], "ADVISORY")
        self.assertGreaterEqual(r["knip"]["issue_counts"]["files"], 1)
        self.assertGreaterEqual(r["knip"]["issue_counts"]["exports"], 1)
        self.assertIn("static", e.mermaid(r["architecture"]))
        cells = ET.fromstring(e.drawio(r["architecture"])).findall(".//mxCell")
        ids = {x.get("id") for x in cells}
        self.assertTrue(
            all(
                x.get("source") in ids and x.get("target") in ids
                for x in cells
                if x.get("edge") == "1"
            )
        )

    def test_real_dependency_cruiser_rejects_cycle_unresolved_and_test_import(self):
        source = {
            "ops/cloudflare/assemble.mjs": "import './account/lib.mjs';import './missing.mjs';import './account/a.test.mjs'",
            "ops/cloudflare/account/lib.mjs": "import '../assemble.mjs'",
            "ops/cloudflare/account/a.test.mjs": "export const ok=1;",
        }
        root = self.fixture(source)
        r = e.audit(root, entries=["ops/cloudflare/assemble.mjs"], names=list(source))
        rules = {v["rule"] for v in r["dependency_cruiser"]["violations"]}
        self.assertTrue(
            {
                "no-circular",
                "no-unresolved",
                "runtime-must-not-import-tests",
                "account-must-not-import-release-entry",
            }
            <= rules
        )

    def test_snapshot_escapes_rejected(self):
        root = self.fixture({"ops/cloudflare/assemble.mjs": "export const x=1"})
        dst = self.fixture({})
        with self.assertRaises(ValueError):
            e.copy_scope(root, dst, ["ops/cloudflare/../../outside.js"])
        with self.assertRaises(ValueError):
            e.audit(
                root,
                entries=["ops/cloudflare/missing.mjs"],
                names=["ops/cloudflare/assemble.mjs"],
            )


if __name__ == "__main__":
    unittest.main()
