import hashlib,json,subprocess,tempfile,unittest
from pathlib import Path
from qa_replay_card import RUNNER,check,read,validate
def git(root,*a):return subprocess.check_output(["git","-C",str(root),*a],stderr=subprocess.DEVNULL).decode().strip()
class TestReplayCard(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.addCleanup(self.tmp.cleanup);self.root=Path(self.tmp.name)
        git(self.root,"init");git(self.root,"config","user.email","fixture@example.invalid");git(self.root,"config","user.name","Fixture")
        (self.root/RUNNER).parent.mkdir(parents=True);(self.root/RUNNER).write_bytes(b"# synthetic runner")
        (self.root/"index.html").write_bytes(b"synthetic index")
        git(self.root,"add",".");git(self.root,"commit","-m","fixture")
        self.card={"schema":"ashbelow-qa-replay-card-v1","scope":"synthetic-health1015","revision":git(self.root,"rev-parse","HEAD"),"build_sha256":hashlib.sha256(b"synthetic index").hexdigest(),"runner_sha256":hashlib.sha256(b"# synthetic runner").hexdigest(),"mode":"mob","floor":5,"seed":123,"failure":"PAGE_ERROR_UPDATE_TELE"}
    def test_exact_ready(self):
        r=check(self.card,self.root);self.assertEqual(r["status"],"READY_LOCAL_SYNTHETIC_QA");self.assertEqual(r["environment"],{"KM_TOHUM":"123"});self.assertEqual(r["argv"][-2:],["mob","5"])
    def test_unknown_private_fields(self):
        for k in ["email","stack","userAgent","url","hero","playerName","save","timestamp","deviceId","accountId"]:
            with self.subTest(k=k),self.assertRaises(ValueError):validate(dict(self.card,**{k:"fixture-secret"}))
    def test_reject_command_and_values(self):
        for change in [{"mode":"mob;echo x"},{"floor":8},{"seed":True},{"seed":2**31},{"seed":"1"},{"failure":"raw stack"},{"revision":"a"*40+";"}]:
            with self.subTest(change=change),self.assertRaises(ValueError):validate(dict(self.card,**change))
    def test_duplicate(self):
        p=self.root/"card.json";p.write_text(json.dumps(self.card)[:-1]+',"seed":123}')
        with self.assertRaises(ValueError):read(p)
    def test_oversize(self):
        p=self.root/"card.json";p.write_bytes(b" "*4097)
        with self.assertRaises(ValueError):read(p)
    def test_wrong_card_hash(self):
        self.assertEqual(check(dict(self.card,build_sha256="0"*64),self.root)["status"],"REJECTED_CARD_HASH")
    def test_dirty_build_or_runner(self):
        (self.root/"index.html").write_text("changed");self.assertEqual(check(self.card,self.root)["status"],"REJECTED_LOCAL_BUILD")
        (self.root/"index.html").write_bytes(b"synthetic index");(self.root/RUNNER).write_text("changed")
        self.assertEqual(check(self.card,self.root)["status"],"REJECTED_LOCAL_BUILD")
    def test_other_dirty_file(self):
        (self.root/"new-file").write_text("dummy")
        self.assertEqual(check(self.card,self.root)["status"],"REJECTED_DIRTY_TREE")
    def test_same_tree_different_revision(self):
        git(self.root,"commit","--allow-empty","-m","next");self.assertEqual(check(self.card,self.root)["status"],"REJECTED_LOCAL_REVISION")
    def test_missing_object(self):
        self.assertEqual(check(dict(self.card,revision="0"*40),self.root)["status"],"UNKNOWN_REVISION_UNAVAILABLE")
if __name__=="__main__":unittest.main()
