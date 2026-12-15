from copy import deepcopy
import unittest
from perf_gate import assess, require_baseline

def sample():
    base = dict(engine="1", seed=55, floor=1, class_id="cadi", layout=[1,2,"hash",55],
                native_at_start=28, render_config={"dpr":1}, spawn_state="spawn-plan", spawned=60, remains=78,
                playerDead=False, assets_sha256="e"*64, missing_assets=0, duration=8010, submitted_over_50ms=0,
                submitted_ms=dict(n=480,p50=16.7,p95=18,p99=22,max=31))
    return {"sample_basis":"renderer-submissions/v2","renderer":"SwiftShader (host only; not a device FPS test)",
        "trials":[dict(deepcopy(base), pair=i, name=name, sha256=h*64)
                  for i in range(1,4) for name,h in [("before","a"),("after","b")]]}

class GateTests(unittest.TestCase):
    def test_valid(self):
        self.assertEqual(assess(sample())[0], "PASS")
    def test_callback_only_is_not_a_pass(self):
        report=sample();report.pop("sample_basis")
        self.assertEqual(assess(report)[0],"INCONCLUSIVE")
    def test_aa_must_repeat_exact_baseline(self):
        report, aa = sample(), sample()
        self.assertEqual(require_baseline(report,aa)[0],"INCONCLUSIVE")
        for row in aa["trials"]: row["sha256"]="a"*64
        self.assertEqual(require_baseline(report,aa)[0],"PASS")
        aa["trials"][1]["spawn_state"]="other"
        self.assertEqual(require_baseline(report,aa)[0],"INCONCLUSIVE")
    def test_incomplete_assets_are_not_a_pass(self):
        report=sample();report["trials"][1]["missing_assets"]=1
        self.assertEqual(assess(report)[0],"INCONCLUSIVE")
    def test_pair_guard(self):
        for prop, val in [("remains",77),("layout",[3]),("sha256","c"*64),("playerDead",True)]:
            report=sample();report["trials"][3][prop]=val
            self.assertEqual(assess(report)[0], "INCONCLUSIVE")
    def test_malformed(self):
        for key,value in [("n",99),("p99",float("nan")),("p95",15),("max",-4)]:
            report=sample();report["trials"][3]["submitted_ms"][key]=value
            self.assertEqual(assess(report)[0], "INCONCLUSIVE")
    def test_reject_missing_and_duplicate(self):
        report=sample()
        report["trials"].pop()
        self.assertEqual(assess(report)[0],"INCONCLUSIVE")
        report["trials"].append(report["trials"][0])
        self.assertEqual(assess(report)[0],"INCONCLUSIVE")
    def test_p99_regression(self):
        report=sample()
        for row in report["trials"][1::2]:
            row["submitted_ms"]["p99"]=27
        self.assertEqual(assess(report),("REGRESSION","p99"))
    def test_one_spike_is_not_repeatable(self):
        report=sample();report["trials"][1]["submitted_ms"]["max"]=85
        self.assertEqual(assess(report)[0],"PASS")
    def test_long_frames(self):
        report=sample()
        for row in report["trials"][1::2]:
            row["submitted_over_50ms"]=8;row["submitted_ms"]["max"]=60
        self.assertIn("long_rate",assess(report)[1])
    def test_duration_and_scope(self):
        report=sample();report["trials"][1]["duration"]=9000
        self.assertEqual(assess(report)[0],"INCONCLUSIVE")
        report=sample();report["renderer"]="Phone"
        self.assertEqual(assess(report)[0],"INCONCLUSIVE")

if __name__=="__main__":
    unittest.main()
