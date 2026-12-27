import tempfile
import unittest
from pathlib import Path
import coordination as c
import task_evidence as t
import test_history as h

class Tasks(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.repo=Path(self.temp.name)
        c.git(self.repo,"init","-q","-b","main");c.git(self.repo,"config","user.name","Fixture");c.git(self.repo,"config","user.email","a@example.invalid")
        (self.repo/"src").mkdir();(self.repo/"src"/"one.js").write_text("one\n")
        self.base=self.commit("Base fixture")
    def tearDown(self):self.temp.cleanup()
    def commit(self,msg):
        c.git(self.repo,"add",".");c.git(self.repo,"commit","-qm",msg);return c.sha(self.repo,"HEAD")
    def test_shared_immutable_snapshot(self):
        first=t.read_snapshot(self.repo,"HEAD",["src"])
        second=t.read_snapshot(self.repo,"HEAD",["src"])
        self.assertEqual(first,second)
        (self.repo/"src"/"one.js").write_text("changed");self.commit("Writer changed")
        self.assertTrue(t.validate_snapshot(self.repo,first))
        self.assertNotEqual(t.read_snapshot(self.repo,"HEAD",["src"])["manifest_sha256"],first["manifest_sha256"])
        first["entries"][0]["blob"]="0"*40
        self.assertFalse(t.validate_snapshot(self.repo,first))
    def test_invalid_path_and_symlink(self):
        for p in ("../src","src/*","/tmp","src/.git/objects"):
            with self.assertRaises(ValueError):t.read_snapshot(self.repo,"HEAD",[p])
        (self.repo/"src"/"link").symlink_to("one.js");self.commit("Symlink fixture")
        with self.assertRaises(ValueError):t.read_snapshot(self.repo,"HEAD",["src"])
        with self.assertRaises(ValueError):t.read_snapshot(self.repo,"HEAD",["missing"])
    def card(self):
        return t.make_card(self.repo,self.base,"JOB-1",["src"],["No change outside scope"],["R200-critical"])
    def test_card_scope_head_and_claim(self):
        c.git(self.repo,"checkout","-qb","dot/task")
        (self.repo/"src"/"one.js").write_text("two");head=self.commit("Update scope")
        card=self.card();report={"schema":1,"commit":head,"results":[{"id":"R200-critical","status":"passed"}]}
        claims={"version":1,"claims":{"JOB-1":{"base":self.base,"branch":"dot/task","paths":["src"]}}}
        r=t.inspect_card(self.repo,card,"dot/task",report,claims)
        self.assertTrue(r["evidence_complete"]);self.assertEqual(r["approval"],"not_granted")
        report["commit"]=self.base;self.assertFalse(t.inspect_card(self.repo,card,"dot/task",report,claims)["evidence_complete"])
        report["commit"]=head;claims["claims"]["JOB-1"]["paths"]=["src/missing"]
        self.assertFalse(t.inspect_card(self.repo,card,"dot/task",report,claims)["claim_snapshot_matches"])
    def test_dirty_report_rejected_by_card(self):
        c.git(self.repo,"checkout","-qb","dot/task")
        (self.repo/"src"/"one.js").write_text("two");head=self.commit("Update scope")
        card=self.card();report={"schema":1,"commit":head,"commit_after":head,"worktree_clean":False,
                                 "results":[{"id":"R200-critical","status":"passed"}]}
        claims={"version":1,"claims":{"JOB-1":{"base":self.base,"branch":"dot/task","paths":["src"]}}}
        self.assertFalse(t.inspect_card(self.repo,card,"dot/task",report,claims)["evidence_complete"])
        report["worktree_clean"]=True
        self.assertTrue(t.inspect_card(self.repo,card,"dot/task",report,claims)["evidence_complete"])
    def test_outside_and_missing(self):
        c.git(self.repo,"checkout","-qb","dot/task")
        (self.repo/"out").write_text("outside");head=self.commit("Outside")
        r=t.inspect_card(self.repo,self.card(),"dot/task",{"schema":1,"commit":head,"results":[]},{"version":1,"claims":{}})
        self.assertEqual(r["outside_scope"],["out"]);self.assertEqual(r["missing_or_failed_suites"],["R200-critical"])

def report(values,sha="a"*40,seed=314159,started="2026-12-27T00:01:00Z"):
    return {"schema":1,"commit":sha,"seed":seed,"started":started,"passed":sum(x=="passed" for x in values.values()),"failed":sum(x=="failed" for x in values.values()),"results":[{"id":k,"status":v} for k,v in values.items()]}

class History(unittest.TestCase):
    def test_mixed_not_hidden(self):
        r=h.classify([report({"R":"passed","A":"failed"}),report({"R":"failed","A":"failed"},started="2026-12-27T00:02:00Z")])
        self.assertEqual(r["mixed_count"],1);self.assertTrue(r["has_failure"]);self.assertFalse(r["automatic_quarantine"])
        self.assertEqual(r["tests"][0]["status"],"consistent_failure")
    def test_seeds_commits_distinct(self):
        r=h.classify([report({"R":"passed"}),report({"R":"failed"},seed=2),report({"R":"failed"},sha="b"*40)])
        self.assertEqual(r["mixed_count"],0);self.assertTrue(r["has_failure"])
    def test_selected_missing_failure(self):
        r=h.compare(report({"R":"passed"}),report({"R":"passed","B":"failed"}))
        self.assertEqual(r["missed_reference_failures"],["B"]);self.assertFalse(r["selection_evidence_complete"])
        self.assertTrue(h.compare(report({"R":"passed"}),report({"R":"passed","B":"passed"}))["selection_evidence_complete"])
    def test_same_report_twice_not_extra_observation(self):
        a=report({"R":"failed"});r=h.classify([a,a]);self.assertEqual(r["unique_runs"],1);self.assertEqual(r["tests"][0]["status"],"failure")
        with self.assertRaises(ValueError):h.classify([a,report({"R":"passed"})])
    def test_dirty_and_moved_commit_not_exact(self):
        a=report({"R":"passed"});a.update(worktree_clean=False,commit_after=a["commit"])
        with self.assertRaises(ValueError):h.normalized(a)
        a["worktree_clean"]=True;a["commit_after"]="b"*40
        with self.assertRaises(ValueError):h.normalized(a)
        a["commit_after"]=a["commit"];self.assertEqual(h.normalized(a)[0],a["commit"])
    def test_bad_totals_duplicate_and_mismatch(self):
        a=report({"R":"passed"});a["failed"]=1
        with self.assertRaises(ValueError):h.normalized(a)
        a=report({"R":"passed"});a["results"].append(a["results"][0])
        with self.assertRaises(ValueError):h.normalized(a)
        with self.assertRaises(ValueError):h.compare(report({"R":"passed"}),report({"R":"passed"},seed=2))

if __name__=="__main__":unittest.main()
