import subprocess,tempfile,unittest
from pathlib import Path
from docs_inventory_links import audit,compare_issues
class InventoryLinks(unittest.TestCase):
    def test_exact_tree_ignores_dirty_and_untracked(self):
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)
            def g(*a):return subprocess.check_output(["git","-C",td,*a],stderr=subprocess.DEVNULL,text=True).strip()
            g("init","-q","-b","main");g("config","user.name","fixture");g("config","user.email","fixture@example.invalid")
            (p/"docs").mkdir();(p/"docs"/"A.md").write_text("# Real heading\n")
            (p/"README.md").write_text("[real](docs/A.md#real-heading) [case](docs/a.md) [missing](docs/untracked.md) [anchor](docs/A.md#wrong) [external](https://example.invalid)\n```\n[ignored](broken.md)\n```")
            g("add",".");g("commit","-qm","docs");sha=g("rev-parse","HEAD")
            (p/"docs"/"untracked.md").write_text("not committed")
            (p/"docs"/"A.md").write_text("# Wrong\n")
            r=audit(p,sha)
            self.assertEqual(r["tracked_markdown"],2);self.assertEqual(r["counts"]["valid"],1)
            self.assertEqual(r["counts"]["missing_or_case"],2);self.assertEqual(r["counts"]["anchor_missing"],1)
            self.assertEqual(r["external_requests"],0)
    def test_new_link_failure_does_not_hide_with_old_line_move(self):
        def row(sha,issues):return {"commit":sha,"issues":issues,"skipped_docs":[]}
        old={"doc":"a.md","state":"missing_or_case","target":"b.md","line":1}
        moved=dict(old,line=8)
        extra={"doc":"a.md","state":"missing_or_case","target":"new.md","line":2}
        anchor={"doc":"a.md","state":"anchor_missing","target":"a.md","line":3}
        a=compare_issues(row("old",[old]),row("new",[moved,extra,anchor]))
        self.assertEqual(a["new_path_errors"],1)
        self.assertEqual(a["new_anchor_reviews"],1)
    def test_reject_symbolic_ref(self):
        with self.assertRaises(ValueError):audit(Path("."),"HEAD")
if __name__=="__main__":unittest.main()
