import json,subprocess,tempfile,unittest
from pathlib import Path
from branch_full_inventory import collect,read_refs
class Inventory(unittest.TestCase):
    def fixture(self,td):
        root=Path(td)
        def g(*a):return subprocess.check_output(["git","-C",td,*a],stderr=subprocess.DEVNULL,text=True).strip()
        def commit(msg):g("add","-A");g("commit","-qm",msg);return g("rev-parse","HEAD")
        g("init","-q","-b","main");g("config","user.name","fixture");g("config","user.email","fixture@example.invalid")
        (root/"shared.js").write_text("one");base=commit("base")
        g("branch","old")
        (root/"shared.js").write_text("main");main=commit("new main")
        g("switch","-qc","diverged",base);(root/"shared.js").write_text("branch");diverged=commit("diverged")
        g("switch","-qc","ahead",main);(root/"new.js").write_text("new");ahead=commit("ahead")
        g("switch","-qc","same",main);g("commit","--allow-empty","-qm","same tree");same=g("rev-parse","HEAD")
        g("switch","-qc","ops/ajan-kilitleri",main)
        (root/"claims.json").write_text(json.dumps({"version":1,"claims":{"OWNER":{"branch":"ahead","paths":["shared.js"]},"MISSING":{"branch":"no-remote","paths":["other"]}}}))
        locks=commit("locks")
        heads={f"refs/heads/{n}":s for n,s in (("main",main),("old",base),("diverged",diverged),("ahead",ahead),("same",same),("ops/ajan-kilitleri",locks))}
        for ref,sha in heads.items():g("update-ref","refs/remotes/origin/"+ref.removeprefix("refs/heads/"),sha)
        return root,heads
    def test_exact_graph_and_scope_overlap(self):
        with tempfile.TemporaryDirectory() as td:
            repo,heads=self.fixture(td);r=collect(repo,heads,heads)
            rows={x["branch"]:x for x in r["rows"]}
            self.assertEqual(rows["old"]["state"],"ancestor_review_archive")
            self.assertEqual(rows["ahead"]["state"],"ahead_requires_tests")
            self.assertEqual(rows["same"]["state"],"same_tree_review")
            self.assertEqual(rows["diverged"]["overlap_paths"],["shared.js"])
            self.assertEqual(rows["diverged"]["foreign_claims"],["OWNER"])
            self.assertEqual(r["missing_claim_branches"],["MISSING"])
            self.assertFalse(r["automatic_delete"])
    def test_changed_branch_not_classified_and_main_drift_fails(self):
        with tempfile.TemporaryDirectory() as td:
            repo,heads=self.fixture(td);after=dict(heads,**{"refs/heads/old":heads["refs/heads/main"]})
            r=collect(repo,heads,after)
            self.assertEqual(next(x for x in r["rows"] if x["branch"]=="old")["state"],"changed_or_missing_ref")
            after["refs/heads/main"]=heads["refs/heads/ahead"]
            with self.assertRaises(ValueError):collect(repo,heads,after)
    def test_invalid_duplicate_snapshot(self):
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)/"refs";p.write_text(("a"*40+"\trefs/heads/main\n")*2)
            with self.assertRaises(ValueError):read_refs(p)
if __name__=="__main__":unittest.main()
