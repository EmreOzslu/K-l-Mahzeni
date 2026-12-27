#!/usr/bin/env python3
import unittest,copy
from assets_bitmap_decode_report import summarize,METHODS,CASES
def fixture():
    cmp={"channels":4,"different":0,"max":0,"alphaDifferent":0,"gl":[],"dimensions":True}
    views=[{"case":c,"sourceGL":[],"repeatGL":[],"repeat":cmp,**{m:cmp for m in METHODS},**({"naive":cmp} if c==CASES[0] else {})} for c in CASES]
    profile={"status":"measured","revision":"147","worker_supported":True,"main_supported":True,"rows":[{"path":"a","status":"measured","views":views}],"fallback":{"unsupported":True,"rejected":True}}
    timing=[{"mode":m,"round":i,"images":1,"elapsed_ms":1,"sync_submit_ms":1,"timer_gap_max_ms":1,"raf_gap_max_ms":1,"longtasks_ms":[]} for i in range(6) for m in ("html","main","worker")]
    return {"schema":1,"release":"x","vendor_sha256":"a","credits_sha256":"b","assets":[{"path":"a"}],
       "profiles":[{"profile":"webgl2",**profile,"timing":timing},{"profile":"webgl",**profile}]}
class Test(unittest.TestCase):
    def test_exact(self):
        r=summarize(fixture());self.assertEqual(r["profiles"]["webgl2"]["comparisons"]["worker-none"]["exact"],6);self.assertEqual(r["runtime_adoptions"],0)
    def test_visual_diff(self):
        d=copy.deepcopy(fixture());v=d["profiles"][0]["rows"][0]["views"][0];v["worker-none"]={**v["worker-none"],"different":1,"max":1}
        self.assertEqual(summarize(d)["profiles"]["webgl2"]["comparisons"]["worker-none"]["exact"],5)
    def test_missing_profile(self):
        d=fixture();d["profiles"].pop()
        with self.assertRaises(ValueError):summarize(d)
    def test_bad_timing(self):
        d=fixture();d["profiles"][0]["timing"].pop()
        with self.assertRaises(ValueError):summarize(d)
    def test_missing_case(self):
        d=fixture();d["profiles"][0]["rows"][0]["views"].pop()
        with self.assertRaises(ValueError):summarize(d)
if __name__=="__main__":unittest.main()
