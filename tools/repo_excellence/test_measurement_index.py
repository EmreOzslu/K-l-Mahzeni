#!/usr/bin/env python3
"""Negative metadata provenance and comparator fixtures (synthetic)."""
import copy
import json
from pathlib import Path
import tempfile
import unittest

import measurement_index as m

A="a"*40
B="b"*40
D="c"*64
E="d"*64
HOST="e"*64
GPU="f"*64


class FakeGit:
    def __init__(self):
        self.contents={(A,"index.html"):D,(B,"index.html"):E}
    def revision(self,rev):
        m.require(rev in (A,B),"unknown commit")
    def blob_hash(self,rev,path):
        self.revision(rev)
        m.require((rev,path) in self.contents,"unknown asset")
        return self.contents[rev,path]
    def exact(self,rev,path,digest):
        m.require(self.blob_hash(rev,path)==digest,"git artifact mismatch")


def obs(rev=A,build=D,host=HOST,quality="mid",seed=7,viewport=[1280,800,1]):
    return {"revision":rev,"build_sha256":build,"scope":"synthetic","host_fingerprint":host,"browser":"151.0.0.1",
            "renderer_fingerprint":GPU,"quality_profile":[["navigation",quality]],"viewport":viewport,"seed":seed,
            "scenario":"test_scene","physical_device_verified":False}


def expected(rev=A,build=D):return {"revision":rev,"build_sha256":build}


def runner(rev=A):
    return {"schema":1,"commit":rev,"commit_after":rev,"worktree_clean":True,"started":"2026-12-27T00:01:00Z",
            "seed":7,"scope":m.retry.SCOPE,"passed":1,"failed":0,
            "results":[{"id":"R200-test","mode":"host","status":"passed","exit":0,
                        "replay":m.retry.replay_command("R200-test",7,"host")}]}


def prog(label,build=D,quality="mid",host=HOST):
    phases=[{"name":p,"end":{"state":{"calibration":{"kademe":quality,"kayit":{"kart":"ANGLE SwiftShader fixture"}}}}}
            for p in ("navigation","title_to_create","create_to_intro","intro_to_keep","steady_keep")]
    return {"run":label,"html_sha256":build,"browser":"151.0.0.1","production_like":True,"phases":phases,
            "errors":0,"gl_error":0,"blocked":0,"trusted":3,"host_fingerprint":host,"seed":7,"viewport":[1280,800,1]}


def manifest(entries):
    return {"schema":1,"kind":"ashbelow-measurement-index-v1","entries":entries}


class Metadata(unittest.TestCase):
    def test_exact_metadata_only_never_global_pass(self):
        r=m.compare_metadata(obs(),obs(),expected_a=expected(),expected_b=expected())
        self.assertEqual(r["status"],"MATCHED_METADATA_ONLY")
        self.assertTrue(r["comparable_for_measured_scope"])
        self.assertFalse(r["global_fps_or_release_pass"])

    def test_host_quality_seed_viewport_browser_scope_mismatch(self):
        for k,v in (("host_fingerprint","1"*64),("quality_profile",[["navigation","low"]]),("seed",8),
                    ("viewport",[800,600,1]),("browser","150.1"),("scope","other")):
            b=obs();b[k]=v
            r=m.compare_metadata(obs(),b,expected_a=expected(),expected_b=expected())
            self.assertEqual(r["status"],"MISMATCH");self.assertIn(k,r["mismatches"])
            self.assertFalse(r["comparable_for_measured_scope"])

    def test_unexpected_sha_mismatch_and_explicit_ab(self):
        b=obs(B,E)
        r=m.compare_metadata(obs(),b,expected_a=expected(),expected_b=expected())
        self.assertEqual(r["status"],"MISMATCH");self.assertIn("B.revision",r["mismatches"]);self.assertIn("B.build_sha256",r["mismatches"])
        r=m.compare_metadata(obs(),b,expected_a=expected(),expected_b=expected(B,E))
        self.assertEqual(r["status"],"MATCHED_METADATA_ONLY")
        self.assertFalse(r["global_fps_or_release_pass"])

    def test_missing_metadata_and_unbound_candidate_unknown(self):
        a=obs(host=None,seed=None,viewport=None)
        b=obs(rev=None,build=E,host=None,seed=None,viewport=None)
        r=m.compare_metadata(a,b,expected_a=expected(),expected_b=expected(None,E))
        self.assertEqual(r["status"],"UNKNOWN_METADATA")
        self.assertEqual(set(r["missing"]),{"B.revision","host_fingerprint","seed","viewport"})
        self.assertFalse(r["comparable_for_measured_scope"])

    def test_synthetic_cannot_claim_physical(self):
        a=obs();a["physical_device_verified"]=True
        r=m.compare_metadata(a,a,expected_a=expected(),expected_b=expected())
        self.assertEqual(r["status"],"MISMATCH")
        self.assertIn("physical_attestation_unavailable",r["mismatches"])

    def test_program_adapter_rejects_actual_known_profile_mismatch(self):
        g=FakeGit()
        for kwargs in ({"quality":"low"},{"host":"1"*64},{"build":E}):
            doc={"baseline":A,"runtime_candidate":"REJECTED_NO_PARITY_MEASUREMENT","runs":[prog(1),prog(2,**kwargs)]}
            with self.assertRaises(ValueError):m.programs(doc,A,g,False)
        doc={"baseline":A,"runtime_candidate":"REJECTED_NO_PARITY_MEASUREMENT","runs":[prog(1),prog(2)]}
        r=m.programs(doc,A,g,False)
        self.assertEqual(r["result"],"REJECTED_CANDIDATE")
        self.assertEqual(r["comparison"]["AA"]["status"],"MATCHED_METADATA_ONLY")

    def test_runner_revision_provenance_rejected(self):
        self.assertEqual(m.runner(runner(),A,FakeGit())["result"],"PASS_SCOPED")
        with self.assertRaises(ValueError):m.runner(runner(),B,FakeGit())
        a=runner();a["worktree_clean"]=False
        with self.assertRaises(ValueError):m.runner(a,A,FakeGit())

    def test_contact_blob_mismatch_and_scope(self):
        g=FakeGit();g.contents[A,"assets/test.bin"]=D
        doc={"schema":1,"release":A,"hashes":{"assets/test.bin":D},"classes":{"sovalye":{},"cadi":{}},"runtime_adoptions":0}
        self.assertEqual(m.contact(doc,A,g)["result"],"MEASURED_SCOPED")
        doc["hashes"]["assets/test.bin"]=E
        with self.assertRaises(ValueError):m.contact(doc,A,g)

    def test_android_package_is_not_install_or_physical(self):
        row={"sha256":D,"payload_exact":True,"game_payload_files":2}
        doc={"schema":1,"source_checkout":A,"observed_tag_sha":A,"tag_inputs_match_checkout":True,
             "physical_device":"not_checked","installed":False,"writes":0,"packages":{"KulMahzeni.apk":row,"KulMahzeni.aab":row},
             "apk_signature":{"apk_verified":True,"same_certificate":True}}
        r=m.android(doc,A,FakeGit())
        self.assertEqual(r["result"],"PASS_SCOPED")
        self.assertFalse(r["observations"][0]["physical_device_verified"])
        doc["installed"]=True
        with self.assertRaises(ValueError):m.android(doc,A,FakeGit())

    def test_index_missing_stale_and_tampered_artifact(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td);p=root/"tools/repo_excellence/r.json";p.parent.mkdir(parents=True)
            raw=json.dumps(runner()).encode()
            row={"id":"runner","kind":"runner-v1","path":"tools/repo_excellence/r.json","sha256":m.sha_bytes(raw),"revision":A}
            index=m.build_index(manifest([row]),root,FakeGit(),A)
            self.assertEqual(index["entries"][0]["result"],"UNKNOWN_MISSING_ARTIFACT")
            self.assertFalse(index["global_release_or_fps_pass"])
            p.write_bytes(raw)
            index=m.build_index(manifest([row]),root,FakeGit(),B)
            self.assertFalse(index["entries"][0]["applies_to_expected_revision"])
            self.assertEqual(index["expected_revision_scoped_passes"],0)
            p.write_bytes(raw+b" ")
            with self.assertRaises(ValueError):m.build_index(manifest([row]),root,FakeGit(),A)

    def test_unavailable_historical_git_object_is_unknown_not_pass(self):
        class ShallowGit(FakeGit):
            def revision(self,rev):
                if rev==A:raise m.MissingGitObject("shallow")
                super().revision(rev)
        with tempfile.TemporaryDirectory() as td:
            root=Path(td);p=root/"tools/repo_excellence/r.json";p.parent.mkdir(parents=True)
            raw=json.dumps(runner()).encode();p.write_bytes(raw)
            row={"id":"runner","kind":"runner-v1","path":"tools/repo_excellence/r.json","sha256":m.sha_bytes(raw),"revision":A}
            index=m.build_index(manifest([row]),root,ShallowGit(),A)
            self.assertFalse(index["expected_revision_available"])
            self.assertEqual(index["entries"][0]["result"],"UNKNOWN_GIT_OBJECT")
            self.assertEqual(index["expected_revision_scoped_passes"],0)
            self.assertFalse(index["global_release_or_fps_pass"])

    def test_duplicate_manifest_path_and_unsafe_artifact(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td);rel="tools/repo_excellence/r.json";p=root/rel;p.parent.mkdir(parents=True)
            raw=json.dumps(runner()).encode();p.write_bytes(raw)
            row={"id":"runner","kind":"runner-v1","path":rel,"sha256":m.sha_bytes(raw),"revision":A}
            with self.assertRaises(ValueError):m.build_index(manifest([row,dict(row,id="repeat")]),root,FakeGit(),A)
            with self.assertRaises(ValueError):m.artifact(root,"tools/repo_excellence/../r.json",D)
            p.unlink();p.symlink_to(root/"other.json")
            with self.assertRaises(ValueError):m.artifact(root,rel,D)
            with self.assertRaises(ValueError):m.decode(b'{"scope":"x","scope":"y"}')

    def test_real_axe_scope_required_missing_profile_never_pass(self):
        head={"build":D,"browser":"151.0.0.1"}
        row={"profile":"desktop","stage":"title","scope":"document","status":"audited","axe":"4.14.1","violations":[],"incomplete":[]}
        with self.assertRaises(ValueError):m.axe([head,row,row,row,row],A,FakeGit())


if __name__=="__main__":
    unittest.main()
