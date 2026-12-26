import importlib.util
import json
import subprocess
import tempfile
import unittest
from pathlib import Path
from datetime import datetime
import coordination as c

class CoordinationTests(unittest.TestCase):
    def setUp(self):
        self.t=tempfile.TemporaryDirectory()
        self.addCleanup(self.t.cleanup)
        self.r=Path(self.t.name)
        self.g("init","-q","-b","main")
        self.g("config","user.name","test")
        self.g("config","user.email","test@example.invalid")
        self.write("src/js/x/100_test.js","function attack(){\n let a=1;\n let b=2;\n return a+b;\n}\nfunction defense(){\n return 8;\n}\n")
        self.write("index.html","base")
        self.commit("base")
        self.base=self.g("rev-parse","HEAD")
        self.g("switch","-q","-c","locks")
        self.write("claims.json",json.dumps({"version":1,"claims":{"OTHER":{"branch":"other","paths":["src/js/x/100_test.js"],"agent":"opus"}}}))
        self.commit("lock")
        self.g("switch","-q","main")

    def g(self,*args):
        return subprocess.check_output(["git","-C",str(self.r),*args],stderr=subprocess.DEVNULL,text=True).strip()
    def write(self,p,s):
        p=self.r/p;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s)
    def commit(self,msg):
        self.g("add","-A");self.g("commit","-qm",msg)
    def branch(self,name,replacements):
        self.g("switch","-q","-c",name,self.base)
        for a,b in replacements.items():
            self.write(a,b)
        self.commit(name)
        self.g("switch","-q","main")
    def test_generated_only(self):
        self.branch("generated",{"index.html":"new generated"})
        x=c.analyze(self.r,"main","generated","locks")
        self.assertEqual(x["status"],"no_distinct_source");self.assertFalse(x["needs_tests"])
    def test_non_overlapping(self):
        self.branch("feature",{"tools/new.py":"print(1)"})
        self.write("docs/doc.md","update");self.commit("main advance")
        x=c.analyze(self.r,"main","feature","locks")
        self.assertTrue(x["merge_tree"]["clean"]);self.assertEqual(x["status"],"candidate_requires_tests")
        self.assertTrue(c.lease(self.r,x,"main","feature","locks"))
        self.assertEqual((x["behind"],x["ahead"]),(1,1))
        self.write("docs/doc.md","next");self.commit("main advance2")
        self.assertFalse(c.lease(self.r,x,"main","feature","locks"))
    def test_overlap_same_function_different_lines(self):
        path="src/js/x/100_test.js"
        val=(self.r/path).read_text()
        self.branch("feature",{path:val.replace("let b=2","let b=3")})
        self.write(path,val.replace("let a=1","let a=4"));self.commit("main change")
        x=c.analyze(self.r,"main","feature","locks")
        self.assertEqual(x["status"],"review_required")
        self.assertIn("attack",x["overlap_detail"][0]["possible_symbol_overlap"])
        self.assertEqual(x["other_claims"][0]["claim"],"OTHER")
    def test_same_patch(self):
        self.branch("candidate",{"note.txt":"same\n"})
        self.write("note.txt","same\n");self.commit("another commit")
        x=c.analyze(self.r,"main","candidate","locks",True)
        self.assertEqual(x["status"],"no_distinct_source")
        self.assertEqual(len(x["equivalent_source_patches"]),1)
    def test_lock_inventory_never_releases(self):
        x=c.lock_inventory(self.r,"locks","main")
        self.assertFalse(x["automatic_release"])
        self.assertEqual(x["claims"][0]["state"],"branch_not_fetched")
    def test_merge_conflict_flag(self):
        path="src/js/x/100_test.js";s=(self.r/path).read_text()
        self.branch("candidate",{path:s.replace("let a=1","let a=8")})
        self.write(path,s.replace("let a=1","let a=9"));self.commit("conflict")
        x=c.analyze(self.r,"main","candidate","locks")
        self.assertFalse(x["merge_tree"]["clean"])
        self.assertTrue(x["overlap_detail"][0]["line_overlap"])
    def own_claims(self,*paths):
        self.g("switch","-q","locks")
        d=json.loads((self.r/"claims.json").read_text())
        for i,p in enumerate(paths):
            d["claims"]["OWN"+str(i)]={"branch":"candidate","paths":[p],"agent":"codex"}
        self.write("claims.json",json.dumps(d));self.commit("own claims")
        self.g("switch","-q","main")
    def test_own_claim_scope_violation(self):
        self.branch("candidate",{"tools/ok.py":"ok","tools/unclaimed.py":"outside","index.html":"generated"})
        self.own_claims("tools/ok.py")
        x=c.analyze(self.r,"main","candidate","locks")
        self.assertIn("own_claim_scope_violation",x["flags"])
        self.assertEqual(x["own_scope"]["outside"],["tools/unclaimed.py"])
    def test_union_claims_allow_nested_but_not_parent(self):
        self.branch("candidate",{"tools/a/ok.py":"ok","docs/readme.md":"ok"})
        self.own_claims("tools/a","docs/readme.md")
        x=c.analyze(self.r,"main","candidate","locks")
        self.assertEqual(x["own_scope"]["status"],"covered")
        self.assertEqual(x["own_scope"]["outside"],[])
    def test_own_claim_does_not_authorize_ancestor(self):
        self.branch("candidate",{"tools":"file"})
        self.own_claims("tools/a.py")
        self.assertEqual(c.analyze(self.r,"main","candidate","locks")["own_scope"]["outside"],["tools"])
    def test_equal_main_change_not_claim_violation(self):
        self.branch("candidate",{"tools/ok.py":"ok","docs/main.md":"same"})
        self.write("docs/main.md","same");self.commit("main concurrent")
        self.own_claims("tools")
        x=c.analyze(self.r,"main","candidate","locks")
        self.assertIn("docs/main.md",x["equivalent_paths"])
        self.assertEqual(x["own_scope"]["status"],"covered")
    def test_lease_changed_lock(self):
        self.branch("candidate",{"note.txt":"some"})
        x=c.analyze(self.r,"main","candidate","locks")
        self.g("switch","-q","locks");self.write("claims.json",json.dumps({"version":1,"claims":{}}));self.commit("new claim")
        self.assertFalse(c.lease(self.r,x,"main","candidate","locks"))

if __name__=="__main__":
    unittest.main()
