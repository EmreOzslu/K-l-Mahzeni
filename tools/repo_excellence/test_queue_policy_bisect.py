import tempfile
import subprocess
import sys
import unittest
from pathlib import Path
from unittest.mock import patch
import coordination as c
import serial_queue as q
import commit_policy as policy
import bisect_driver as b


class Repo(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory()
        self.repo=Path(self.temp.name)/"test"
        self.repo.mkdir()
        c.git(self.repo,"init","-q","-b","main")
        c.git(self.repo,"config","user.name","Fixture")
        c.git(self.repo,"config","user.email","fixture@example.invalid")
        self.write("one.js","one\n")
        self.first=self.commit("Initial tested state")
    def tearDown(self):self.temp.cleanup()
    def write(self,path,data):
        p=self.repo/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(data)
    def commit(self,text):
        c.git(self.repo,"add",".");c.git(self.repo,"commit","-qm",text)
        return c.sha(self.repo,"HEAD")
    def checkout(self,branch):c.git(self.repo,"checkout","-q",branch)
    def branch(self,branch):c.git(self.repo,"checkout","-qb",branch)
    def test_commit_lint(self):
        self.assertEqual(policy.lint_message("Denge ve kayıt düzeltmesi"),[])
        self.assertIn("unfinished_subject",policy.lint_message("fixup! Test"))
        self.assertIn("subject_over_100",policy.lint_message("x"*101))
        self.assertIn("control_character",policy.lint_message("x\t"))
    def test_explicit_revert_reapplication(self):
        self.write("one.js","two\n");original=self.commit("Set two")
        c.git(self.repo,"revert","--no-edit",original)
        self.branch("dot/reapply"); self.write("one.js","two\n");candidate=self.commit("Set two again")
        report=policy.audit(self.repo,"main","dot/reapply")
        self.assertEqual(report["reintroduction_candidates"][0]["candidate"],candidate)
        self.assertEqual(report["reintroduction_candidates"][0]["prior_reverts"][0]["target"],original)
    def test_revert_of_revert_not_false_match(self):
        self.write("one.js","two\n");original=self.commit("Set two")
        c.git(self.repo,"revert","--no-edit",original);revert=c.sha(self.repo,"HEAD")
        c.git(self.repo,"revert","--no-edit",revert)
        self.branch("dot/next");self.write("other.js","three\n");self.commit("Different file")
        self.assertEqual(policy.audit(self.repo,"main","dot/next")["reintroduction_candidates"],[])
    def test_queue_order_stale_and_merge_tree(self):
        c.git(self.repo,"branch","locks")
        self.branch("dot/a");self.write("a.js","a\n");head=self.commit("One candidate")
        self.checkout("main");self.branch("dot/b");self.write("b.js","b\n");self.commit("Other candidate");self.checkout("main")
        state={"version":1,"entries":[]}
        q.add(state,self.repo,"dot/a");q.add(state,self.repo,"dot/b")
        self.assertEqual(q.first(state)["ref"],"dot/a")
        def fake(repo,main,ref,locks,verify,remote):
            return {"plan":{"main":c.sha(repo,main),"branch":c.sha(repo,ref),"locks_sha":c.sha(repo,locks)},
                    "passed":True,"candidate_tree":c.git(repo,"rev-parse",ref+"^{tree}").stdout.decode().strip(),
                    "candidate_sha":head,"remote_verified":True,"release_ready":True,"checks":[]}
        row=q.verify(state,self.repo,"main","locks",True,prepare=fake)
        self.assertEqual(row["state"],"verified")
        self.assertFalse(q.readiness(state,self.repo,"main","locks",False)["ready"])
        with self.assertRaises(ValueError):q.record_merged(state,self.repo,"main","dot/b",True)
        with patch.object(q.mc,"remote_ref",side_effect=lambda repo,ref:c.sha(repo,"locks" if ref=="refs/heads/ops/ajan-kilitleri" else ref)):
            self.assertTrue(q.readiness(state,self.repo,"main","locks",True)["ready"])
            with self.assertRaises(ValueError):q.record_merged(state,self.repo,"main","dot/a",True)
            c.git(self.repo,"merge","--no-ff","-m","Merge tested a","dot/a")
            self.assertEqual(q.record_merged(state,self.repo,"main","dot/a",True)["state"],"merged")
        self.assertEqual(q.first(state)["ref"],"dot/b")
        self.checkout("dot/b");self.write("b.js","changed");self.commit("Move candidate");self.checkout("main")
        self.assertEqual(q.verify(state,self.repo,"main","locks",True,prepare=fake)["state"],"stale")
        self.assertEqual(q.refresh(state,self.repo,"dot/b")["state"],"queued")
    def test_queue_persists_and_lease_invalidates(self):
        location=Path(self.temp.name)/"queue.json"
        c.git(self.repo,"branch","dot/a")
        with q.transaction(location) as state:q.add(state,self.repo,"dot/a")
        with q.transaction(location) as state:self.assertEqual(q.first(state)["head"],self.first)
        self.assertTrue(location.exists())
        with self.assertRaises(ValueError):
            with q.transaction(location) as state:
                state["entries"].clear();raise ValueError("abort")
        with q.transaction(location) as state:self.assertEqual(len(state["entries"]),1)
    def test_real_remote_ref_and_freshness(self):
        bare=Path(self.temp.name)/"remote.git"
        c.git(self.repo,"init","--bare",str(bare))
        c.git(self.repo,"remote","add","origin",str(bare))
        c.git(self.repo,"push","origin","main")
        c.git(self.repo,"branch","ops/ajan-kilitleri")
        c.git(self.repo,"push","origin","ops/ajan-kilitleri")
        self.branch("dot/a");self.write("asset.txt","a");head=self.commit("Candidate A")
        c.git(self.repo,"push","origin","dot/a")
        self.checkout("main")
        state={"version":1,"entries":[]};q.add(state,self.repo,"dot/a")
        def report(repo,main,ref,locks,verify,remote):
            return {"plan":{"main":c.sha(repo,main),"branch":c.sha(repo,ref),"locks_sha":c.sha(repo,locks)},
                    "passed":True,"candidate_tree":c.git(repo,"rev-parse",ref+"^{tree}").stdout.decode().strip(),
                    "candidate_sha":head,"remote_verified":True,"release_ready":True,"checks":[]}
        q.verify(state,self.repo,"main","ops/ajan-kilitleri",True,prepare=report)
        self.assertTrue(q.readiness(state,self.repo,"main","ops/ajan-kilitleri",True)["ready"])
        c.git(self.repo,"merge","--no-ff","-m","Merge candidate","dot/a")
        c.git(self.repo,"push","origin","main")
        self.assertEqual(q.record_merged(state,self.repo,"main","dot/a",True)["state"],"merged")
    def test_queue_ready_with_preserved_claim_and_stale_rejection(self):
        c.git(self.repo,"branch","locks")
        self.branch("dot/owned");self.write("owned.js","x");head=self.commit("Claimed candidate");self.checkout("main")
        state={"version":1,"entries":[]};q.add(state,self.repo,"dot/owned")
        def prepare(repo,main,ref,locks,verify,remote):
            return {"plan":{"main":c.sha(repo,main),"branch":head,"locks_sha":c.sha(repo,locks)},
                    "passed":True,"candidate_tree":c.git(repo,"rev-parse",ref+"^{tree}").stdout.decode().strip(),
                    "candidate_sha":head,"remote_verified":True,"release_ready":False,"claim_preserved_ready":True}
        q.verify(state,self.repo,"main","locks",True,prepare=prepare)
        with patch.object(q.mc,"remote_ref",side_effect=lambda repo,ref:c.sha(repo,"locks" if ref=="refs/heads/ops/ajan-kilitleri" else ref)):
            result=q.readiness(state,self.repo,"main","locks",True)
            self.assertTrue(result["ready"]);self.assertTrue(result["claim_preserved"])
            c.git(self.repo,"checkout","-q","locks");self.write("claims.json","changed");self.commit("Competing claim update");self.checkout("main")
            self.assertEqual(q.readiness(state,self.repo,"main","locks",True)["reason"],"lease_changed")
    def test_parallel_queue_writers_no_lost_entry(self):
        location=Path(self.temp.name)/"queue.json"
        c.git(self.repo,"branch","dot/a");c.git(self.repo,"branch","dot/b")
        script=Path(q.__file__).resolve()
        processes=[subprocess.Popen([sys.executable,str(script),"--repo",str(self.repo),"--queue",str(location),"add",ref],
                                    stdout=subprocess.PIPE,stderr=subprocess.PIPE) for ref in ("dot/a","dot/b")]
        for p in processes:
            out,err=p.communicate(timeout=10);self.assertEqual(p.returncode,0,err)
        with q.transaction(location) as state:
            self.assertEqual({x["ref"] for x in state["entries"]},{"dot/a","dot/b"})
            q.withdraw(state,q.first(state)["ref"]);self.assertIsNotNone(q.first(state))
    def test_bisect_actual_first_bad(self):
        driver="tools/tests/build_verify_test.py"
        self.write(driver,"raise SystemExit(0)\n");good=self.commit("Green fixture")
        self.write("one.js","ok");self.commit("Another good")
        self.write(driver,"raise SystemExit(1)\n");bad=self.commit("Break fixture")
        self.write("one.js","next");tip=self.commit("Later bad")
        r=b.bisect(self.repo,good,tip,"build-fixtures",timeout=8)
        self.assertEqual(r["status"],"found")
        self.assertEqual(r["first_bad"],bad)
        self.assertEqual(c.sha(self.repo,"HEAD"),tip)
        self.assertEqual(b.bisect(self.repo,good,tip,"repo-links",timeout=8)["status"],"endpoints_not_qualified")

if __name__=="__main__":unittest.main()
