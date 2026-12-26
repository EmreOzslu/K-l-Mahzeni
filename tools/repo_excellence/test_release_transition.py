#!/usr/bin/env python3
import json
from pathlib import Path
import tempfile
import unittest

import artifact_integrity as ai
import release_transition as r

A,B="a"*40,"b"*40


def config(name, beta=False):
    result={"name":name,"preview_urls":False,"assets":{"run_worker_first":True},
            "d1_databases":[{"binding":"ASKS","database_id":"ask-id"}]}
    if beta:
        result["d1_databases"].append({"binding":"SAVES","database_id":"save-id"})
    return result


def plan(changed=None, edit=None):
    d,b=config("demo"),config("beta",True)
    new_b=json.loads(json.dumps(b))
    if edit:
        edit(new_b)
    configs={"demo":(d,d),"beta":(b,new_b)}
    allow={"demo":({"demo/index.html"},{"demo/index.html"}),"beta":({"index.html"},{"index.html"})}
    return r.classify(set(changed or []),configs,allow)


class Transition(unittest.TestCase):
    def test_jsonc_string_and_duplicate_key(self):
        obj=r.parse_config(b'{"name":"x","assets":{},"url":"https://a/b",/* hi */"x":1}// trailing')
        self.assertEqual(obj["url"],"https://a/b")
        with self.assertRaises(ValueError):
            r.parse_config(b'{"name":"x","name":"y"}')

    def test_unchanged_configs_are_not_live_safety(self):
        x=plan(["tools/test.py"])
        self.assertEqual(x["decision"],"local_transition_candidate_only")
        self.assertFalse(x["live_safe"])
        self.assertFalse(x["package_content_change_candidate"])

    def test_db_id_and_migration_block(self):
        x=plan(edit=lambda b:b["d1_databases"][1].update(database_id="other-id"))
        self.assertEqual(x["decision"],"block_until_data_schema_backup_and_compatibility_proven")
        self.assertNotIn("other-id",json.dumps(x))
        y=plan(["ops/cloudflare/account/migrations/01.sql"])
        self.assertTrue(y["decision"].startswith("block"))

    def test_access_boundary_and_server_review(self):
        x=plan(edit=lambda b:b["assets"].update(run_worker_first=False))
        self.assertEqual(x["decision"],"block_worker_boundary_or_identity_review")
        self.assertEqual(plan(["ops/cloudflare/account/firebase-worker.mjs"])["decision"],
                         "review_worker_code_and_access_before_rollback")

    def test_release_workflow_change_and_missing_application_boundary(self):
        self.assertEqual(plan([".github/workflows/km-beta-stage.yml"])["decision"],
                         "review_worker_code_and_access_before_rollback")
        x=plan(edit=lambda b:b["d1_databases"].pop(0))
        self.assertEqual(x["decision"],"block_worker_boundary_or_identity_review")

    def test_real_allowlist_change_count(self):
        x=plan(["index.html"])
        self.assertTrue(x["package_content_change_candidate"])
        self.assertEqual(x["allowlist_changes"]["beta"]["changed_allowlisted_files"],1)

    def test_local_pointer_rehearsal_and_tampering(self):
        with tempfile.TemporaryDirectory() as temp:
            dirs=[]
            manifests=[]
            for sha in (A,B):
                d=Path(temp)/sha[0]
                d.mkdir()
                (d/"index.html").write_text(sha)
                (d/"version.json").write_text(json.dumps({"release":sha}))
                manifests.append(ai.make_manifest(d,sha,["index.html","version.json"]))
                dirs.append(d)
            out=r.rehearse(dirs[0],manifests[0],A,dirs[1],manifests[1],B)
            self.assertEqual(out["observed_sequence"],[A,B,A])
            self.assertFalse(out["data_rollback_tested"])
            (dirs[1]/"index.html").write_text("tampered")
            with self.assertRaisesRegex(ValueError,"release_package"):
                r.rehearse(dirs[0],manifests[0],A,dirs[1],manifests[1],B)


if __name__ == "__main__":
    unittest.main()
