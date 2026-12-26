import copy
import hashlib
import subprocess
import tempfile
import unittest
from pathlib import Path
from android_attestation import checked_release,verify_package_file,verify_source,signature_report

def metadata():
    return {"tag_name":"apk-latest","draft":False,"assets":[
        {"name":"KulMahzeni.apk","size":3,"digest":"sha256:"+hashlib.sha256(b"apk").hexdigest(),"id":1},
        {"name":"KulMahzeni.aab","size":3,"digest":"sha256:"+hashlib.sha256(b"aab").hexdigest(),"id":2}]}

class Attestation(unittest.TestCase):
    def test_metadata_reject_draft_duplicates_missing(self):
        for change in ("draft","duplicate","missing","bad_digest"):
            x=metadata()
            if change=="draft":x["draft"]=True
            elif change=="duplicate":x["assets"].append(copy.copy(x["assets"][0]))
            elif change=="missing":x["assets"].pop()
            else:x["assets"][0]["digest"]="sha256:bad"
            with self.assertRaises(ValueError):checked_release(x)
    def test_exact_digest(self):
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)/"test.apk";p.write_bytes(b"apk")
            row=checked_release(metadata())["KulMahzeni.apk"]
            verify_package_file(p,row)
            p.write_bytes(b"bad")
            with self.assertRaises(ValueError):verify_package_file(p,row)
    def test_wrong_signature_tool_rejected_before_execution(self):
        with tempfile.TemporaryDirectory() as td:
            jar=Path(td)/"untrusted.jar";jar.write_bytes(b"wrong")
            with self.assertRaises(ValueError):signature_report("missing.apk","missing.aab",jar)
    def test_checkout_clean_and_diff(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td)
            def g(*a):
                return subprocess.check_output(["git","-C",td,*a],stderr=subprocess.DEVNULL,text=True).strip()
            g("init","-q","-b","main");g("config","user.name","test");g("config","user.email","test@example.invalid")
            (root/"index.html").write_text("a");g("add",".");g("commit","-qm","tag");tag=g("rev-parse","HEAD")
            (root/"README.md").write_text("non-runtime");g("add",".");g("commit","-qm","docs")
            self.assertEqual(verify_source(root,tag),g("rev-parse","HEAD"))
            (root/"index.html").write_text("b")
            with self.assertRaises(ValueError):verify_source(root,tag)
            g("add",".");g("commit","-qm","runtime")
            with self.assertRaises(ValueError):verify_source(root,tag)

if __name__=="__main__":unittest.main()
