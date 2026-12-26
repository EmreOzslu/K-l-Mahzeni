import unittest

from branch_triage import triage

A,B,C,D,E,F=("a"*40,"b"*40,"c"*40,"d"*40,"e"*40,"f"*40)


def fixture():
    return {"main":A,"locks":B,"refs":{"main":A,"ops/ajan-kilitleri":B,"old":C,"new":D,"work":E,"equal":A,"unknown":F},
            "claims":{"OLD":{"branch":"old","paths":["assets/old"]},"NEW":{"branch":"new","paths":["src/a.js"]},
                      "WORK":{"branch":"work","paths":["src/b.js"]},"MISSING":{"branch":"missing","paths":["assets"]}},
            "compares":{
                "old":{"base_sha":A,"head_sha":C,"merge_base":C,"ahead":0,"behind":10,"status":"behind","files":[]},
                "new":{"base_sha":A,"head_sha":D,"merge_base":A,"ahead":1,"behind":0,"status":"ahead","files":["src/a.js"]},
                "work":{"base_sha":A,"head_sha":E,"merge_base":F,"ahead":2,"behind":3,"status":"diverged","files":["src/a.js","src/b.js","assets/review.glb"]}}}


class BranchTriage(unittest.TestCase):
    def test_states_and_sort(self):
        out=triage(fixture())
        self.assertEqual([r["branch"] for r in out["rows"]],["work","new","missing","equal","old","unknown"])
        self.assertEqual(out["states"]["ancestor_review_archive"],1)
        self.assertFalse(out["auto_release"])
    def test_missing_and_merge_ancestry(self):
        x=fixture();x["compares"]["old"]["merge_base"]=D
        rows={r["branch"]:r for r in triage(x)["rows"]}
        self.assertEqual(rows["old"]["state"],"uncompared")
        self.assertEqual(rows["missing"]["state"],"missing_ref_keep_claim")
    def test_scope_and_foreign_conflict(self):
        row=triage(fixture())["rows"][0]
        self.assertEqual(row["foreign_claims"],["MISSING","NEW"])
        self.assertEqual(row["outside_own_paths"],["assets/review.glb","src/a.js"])
    def test_stale_or_truncated(self):
        x=fixture();x["compares"]["work"]["head_sha"]=D
        x["compares"]["new"]["files"]=["src/a.js"]*300
        rows={r["branch"]:r for r in triage(x)["rows"]}
        self.assertEqual(rows["work"]["state"],"uncompared")
        self.assertFalse(rows["new"]["files_complete"])
    def test_workflow_not_merge_permission(self):
        x=fixture();x["compares"]["new"].update(tip_time="2026-12-01T00:00:00Z",
            workflow_states=[{"status":"completed","conclusion":"success"}])
        row=next(r for r in triage(x)["rows"] if r["branch"]=="new")
        self.assertEqual(row["push_ci"],"success_observed_not_merge_gate")
        self.assertEqual(row["state"],"ahead_requires_tests")
        self.assertIsNotNone(row["tip_time"])
    def test_main_and_lock_mismatch(self):
        x=fixture();x["locks"]=D
        with self.assertRaises(ValueError):triage(x)
    def test_unicode_scope(self):
        x=fixture();x["claims"]["NEW"]["paths"]=["SRC/Çadı"]
        x["compares"]["new"]["files"]=["src/çadı/a.js"]
        row=next(r for r in triage(x)["rows"] if r["branch"]=="new")
        self.assertEqual(row["outside_own_paths"],[])
    def test_no_compare_does_not_clear_claim(self):
        x=fixture();x["compares"]={}
        self.assertEqual(triage(x)["claim_states"],{"missing_ref_keep_claim":1,"uncompared":3})


if __name__=="__main__":
    unittest.main()
