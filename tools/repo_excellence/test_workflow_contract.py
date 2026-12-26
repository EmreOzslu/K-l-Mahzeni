#!/usr/bin/env python3
from pathlib import Path
import unittest

import workflow_contract as c

CALLEE = ".github/workflows/callee.yml"
CALLER = ".github/workflows/caller.yml"
BODY = """on:
  workflow_call:
    inputs:
      enabled:
        type: boolean
        required: true
      count:
        type: number
        default: 5
      label:
        type: string
        default: '5'
permissions: {contents: read}
jobs:
  qa:
    steps: []
"""


def caller(with_lines="      enabled: false\n      count: 3\n      label: test\n"):
    return ("on: push\npermissions: {contents: read}\njobs:\n  use:\n    uses: ./"+CALLEE+"\n    with:\n"+with_lines).encode()


def check(data, other=BODY.encode()):
    return c.inspect_files({CALLEE: other, CALLER: data})


def rules(report):
    return {r["rule"] for r in report["issues"]}


class Contract(unittest.TestCase):
    def test_typed_inputs(self):
        self.assertEqual(rules(check(caller())), set())
        self.assertIn("caller_input_type_mismatch", rules(check(caller("      enabled: 'false'\n"))))
        self.assertIn("caller_input_type_mismatch", rules(check(caller("      enabled: false\n      count: '3'\n"))))

    def test_missing_and_unknown(self):
        self.assertIn("caller_missing_required_inputs", rules(check(caller("      count: 1\n"))))
        self.assertIn("caller_unknown_inputs", rules(check(caller("      enabled: true\n      other: 1\n"))))

    def test_default_type(self):
        self.assertIn("workflow_call_default_type_mismatch", rules(check(caller(), BODY.replace("default: 5", "default: '5'").encode())))

    def test_expressions_review_not_fail(self):
        text=caller("      enabled: ${{ inputs.flag }}\n")
        out=check(text)
        self.assertIn("caller_dynamic_input_review", rules(out))
        self.assertFalse(any(r["severity"]=="block" for r in out["issues"]))

    def test_gate_modified_type(self):
        old=check(caller("      enabled: true\n"))
        new=check(caller("      enabled: 'true'\n"))
        self.assertEqual(len(c.compare(old,new)),1)
        self.assertEqual(c.compare(new,new),[])

    def test_template_candidate_read_only(self):
        data=Path(__file__).with_name("quality-reusable.example.yml").read_bytes()
        self.assertEqual(c.template_check(data)["outcome"],"pass")
        self.assertEqual(c.template_check(data.replace(b"contents: read",b"contents: write"))["outcome"],"fail")
        self.assertEqual(c.template_check(data.replace(b"persist-credentials: false",b"persist-credentials: true"))["outcome"],"fail")


if __name__ == "__main__":
    unittest.main()
