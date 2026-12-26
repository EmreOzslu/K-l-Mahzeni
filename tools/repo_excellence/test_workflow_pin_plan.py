#!/usr/bin/env python3
import unittest
from unittest.mock import patch
import workflow_pin_plan as p

A,B="a"*40,"b"*40
PATH=".github/workflows/x.yml"


def flow(ref):
    return f"on: push\npermissions: {{contents: read}}\njobs:\n  x:\n    steps:\n      - uses: '{ref}' # comment\n".encode()


class Pin(unittest.TestCase):
    def test_annotated_tag_prefers_verified_commit(self):
        result=p.refs_from_git(f"{A}\trefs/tags/v4\n{B}\trefs/tags/v4^{{}}\n","v4")
        self.assertEqual(result["commit"],B)

    def test_branch_ambiguity_not_candidate(self):
        result=p.refs_from_git(f"{A}\trefs/tags/v4\n{B}\trefs/heads/v4\n","v4")
        self.assertEqual(result["outcome"],"ambiguous_branch_and_tag")

    def test_exact_scalar_only_no_file_write(self):
        files={PATH:flow("actions/checkout@v4")}
        plan=p.make_plan(files,lambda repo,tag:{"outcome":"verified_official_commit","commit":A})
        result=p.render(files,plan)
        self.assertEqual(result[PATH],files[PATH].replace(b"@v4",("@"+A).encode()))
        self.assertIn(b"@v4",files[PATH])
        self.assertEqual(plan["verified_reference_count"],1)

    def test_unknown_ref_no_lookup(self):
        with patch.object(p.subprocess,"run") as run:
            plan=p.make_plan({PATH:flow("other/unreviewed@main")},p.resolve)
        run.assert_not_called()
        self.assertEqual(plan["verified_reference_count"],0)

    def test_pinned_ref_not_planned(self):
        plan=p.make_plan({PATH:flow("actions/checkout@"+A)})
        self.assertEqual(plan["mutable_reference_count"],0)

    def test_no_tag_only_candidate(self):
        plan=p.make_plan({PATH:flow("actions/checkout@v4")},lambda *_:{"outcome":"tag_only_not_commit_verified","commit":A})
        self.assertEqual(plan["verified_reference_count"],0)


if __name__=="__main__":
    unittest.main()
