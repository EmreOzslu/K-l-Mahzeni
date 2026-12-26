import contextlib
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch
import merge_candidate as m

class CandidateTests(unittest.TestCase):
    def setUp(self):
        self.t=tempfile.TemporaryDirectory();self.addCleanup(self.t.cleanup);self.r=Path(self.t.name)
        self.g("init","-q","-b","main");self.g("config","user.name","test");self.g("config","user.email","test@example.invalid")
        self.w("source.txt","a");self.commit("base")
        self.g("switch","-qc","locks");self.w("claims.json",json.dumps({"version":1,"claims":{}}));self.commit("locks")
        self.g("switch","-q","main");self.g("switch","-qc","feature");self.w("feature.txt","b");self.commit("feature");self.g("switch","-q","main")
    def g(self,*a):return subprocess.check_output(["git","-C",str(self.r),*a],stderr=subprocess.DEVNULL,text=True).strip()
    def w(self,p,s):(self.r/p).write_text(s)
    def commit(self,msg):self.g("add","-A");self.g("commit","-qm",msg)
    def test_plan_only(self):
        x=m.prepare(self.r,"main","feature","locks")
        self.assertEqual(x["mode"],"plan");self.assertEqual(x["checks"],[]);self.assertFalse(x["release_ready"])
    def test_verify_detached(self):
        original=self.g("rev-parse","HEAD")
        with patch.object(m,"TESTS",[["python3","-c","from pathlib import Path; assert Path('feature.txt').read_text()=='b'"]]):
            x=m.prepare(self.r,"main","feature","locks",True)
        self.assertTrue(x["passed"]);self.assertFalse(x["release_ready"])
        self.assertEqual(self.g("rev-parse","HEAD"),original)
        self.assertFalse((self.r/"feature.txt").exists())
        self.assertEqual(len(self.g("worktree","list").splitlines()),1)
    def test_gate_failure(self):
        with patch.object(m,"TESTS",[["python3","-c","raise SystemExit(1)"]]):
            x=m.prepare(self.r,"main","feature","locks",True)
        self.assertFalse(x["passed"]);self.assertIsNone(x["candidate_sha"])
        self.assertEqual(x["checks"][0]["rc"],1)
    def test_stale_lease_fails(self):
        with patch.object(m.c,"lease",return_value=False),patch.object(m,"TESTS",[["python3","-c","pass"]]):
            x=m.prepare(self.r,"main","feature","locks",True)
        self.assertFalse(x["passed"])
    def test_own_scope_violation_stops_before_tests(self):
        self.g("switch","-q","locks")
        self.w("claims.json",json.dumps({"version":1,"claims":{"OWN":{"branch":"feature","paths":["source.txt"],"agent":"codex"}}}))
        self.commit("own claim")
        self.g("switch","-q","main")
        with patch.object(m,"run") as run:
            x=m.prepare(self.r,"main","feature","locks",True)
        self.assertIn("own_claim_scope_violation",x["blockers"])
        run.assert_not_called()
        self.assertFalse(x["passed"])
    def test_valid_own_claim_preserved_through_remote_candidate(self):
        self.g("switch","-q","locks")
        self.w("claims.json",json.dumps({"version":1,"claims":{"OWN":{"branch":"feature","paths":["feature.txt"],"agent":"codex"}}}))
        self.commit("own claim")
        self.g("switch","-q","main")
        refs={"refs/heads/main":self.g("rev-parse","main"),"refs/heads/feature":self.g("rev-parse","feature"),
              "refs/heads/ops/ajan-kilitleri":self.g("rev-parse","locks")}
        with patch.object(m,"TESTS",[["python3","-c","pass"]]),patch.object(m,"remote_ref",side_effect=lambda repo,ref:refs[ref]):
            x=m.prepare(self.r,"main","feature","locks",True,True)
        self.assertTrue(x["passed"]);self.assertTrue(x["claim_preserved_ready"])
        self.assertFalse(x["release_ready"])
        self.assertEqual(self.g("rev-parse","locks"),refs["refs/heads/ops/ajan-kilitleri"])
    def test_candidate_commands_do_not_receive_caller_credentials(self):
        with patch.dict(os.environ,{"KM_PRIVATE_FIXTURE_TOKEN":"not-a-real-token",
                                    "GIT_CONFIG_COUNT":"1","GIT_CONFIG_KEY_0":"core.hooksPath",
                                    "GIT_CONFIG_VALUE_0":"/private/fixture/hooks","PYTHONPATH":"/private/fixture/python"}):
            code=("import os,pathlib; "
                  "assert not any(k in os.environ for k in ('KM_PRIVATE_FIXTURE_TOKEN','GIT_CONFIG_COUNT','PYTHONPATH')); "
                  "assert os.environ['GIT_CONFIG_NOSYSTEM']=='1'; "
                  "assert 'km-r200-check-home-' in os.environ['HOME']; "
                  "assert pathlib.Path(os.environ['HOME']).is_dir()")
            self.assertEqual(m.run(self.r,["python3","-c",code])["rc"],0)
    def test_no_remote_no_release(self):
        with patch.object(m,"TESTS",[["python3","-c","pass"]]):
            x=m.prepare(self.r,"main","feature","locks",True)
        self.assertFalse(x["remote_verified"]);self.assertFalse(x["release_ready"])

if __name__=="__main__":unittest.main()
