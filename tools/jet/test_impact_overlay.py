import unittest
from unittest.mock import patch

import impact_plan
import overlay_gate


class ImpactTests(unittest.TestCase):
    def test_known_changed_test(self):
        name = "tools/tests/critical_regression.cjs"
        result = impact_plan.plan([name, name])
        self.assertEqual(result["changed"], [name])
        self.assertIn(name, result["quick"] + result["browser"])
        self.assertTrue(result["release_full_gates_required"])
        self.assertFalse(result["executed"])

    def test_unknown_path(self):
        result = impact_plan.plan(["src/js/unknown/abcdef_non_existent.js"])
        self.assertTrue(result["broader_dev_validation"])
        self.assertIn(impact_plan.CRITICAL, result["quick"] + result["browser"])

    def test_cap_does_not_hide_checks(self):
        names = [f"tools/tests/check{i}.cjs" for i in range(30)]
        with patch.object(impact_plan.dene, "testler", return_value={n: ("", False) for n in names}), \
             patch.object(impact_plan.dene, "ilgili", return_value=names):
            result = impact_plan.plan(["tools/check.cjs"])
        self.assertEqual(result["quick_first_batch"] + result["quick_remaining"], names)
        self.assertTrue(result["broader_dev_validation"])


class OverlayTests(unittest.TestCase):
    def setUp(self):
        self.original = "<html><head></head><body></body></html>"
        self.output = ('<html><head>' + overlay_gate.MARKER +
                       '</head><body><b id="kmBrorest"></b>'
                       "<script>const FB5={apiKey:'',projectId:''};</script>"
                       '<script src="/gameplay-save-canonical.mjs" type="module"></script></body></html>')

    def test_valid(self):
        self.assertTrue(all(overlay_gate.contracts(self.original, self.output).values()))

    def test_duplicate_and_order(self):
        self.assertFalse(overlay_gate.contracts(self.original, self.output + overlay_gate.MARKER)["one_bootstrap"])
        bad = self.output.replace(overlay_gate.MARKER, "").replace("</body>", overlay_gate.MARKER + "</body>")
        self.assertFalse(overlay_gate.contracts(self.original, bad)["head_bootstrap_before_script"])

    def test_parser(self):
        p = overlay_gate.Scripts()
        p.feed(self.output)
        self.assertEqual(len(p.scripts), 2)
        self.assertEqual(p.scripts[1][0]["src"], "/gameplay-save-canonical.mjs")


if __name__ == "__main__":
    unittest.main()
