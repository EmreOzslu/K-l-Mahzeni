#!/usr/bin/env python3
import json
import unittest

import workflow_security as w

P = ".github/workflows/main.yml"
SHA = "f" * 40


def audit(body, path=P):
    return w.audit_tree({path: body.encode()})


def rules(out):
    return {i["rule"] for i in out["issues"]}


def flow(event="pull_request", perm="permissions: {contents: read}\n", steps="      - run: echo ok\n"):
    return f"name: test\non: {event}\n{perm}jobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n{steps}"


class Security(unittest.TestCase):
    def test_yaml_on_not_boolean_and_all_triggers(self):
        for event in ("pull_request", "[push, pull_request]", "{push: {}, pull_request: {}}"):
            result = audit(flow(event))
            self.assertEqual(result["parsed_count"], 1)
            self.assertIn("pull_request", result["workflows"][0]["events"])
            self.assertEqual(result["issue_count"], {})

    def test_duplicate_yaml_key_and_no_raw_secret(self):
        text = flow(perm="permissions: {contents: read}\npermissions: {contents: write}\n")
        result = audit(text)
        self.assertIn("yaml_duplicate_key", rules(result))
        self.assertNotIn("contents: write", json.dumps(result))

    def test_anchor_and_cycle(self):
        body = "on: push\npermissions: &least {contents: read}\njobs:\n  a:\n    permissions: *least\n    steps: []\n"
        self.assertEqual(audit(body)["parsed_count"], 1)
        self.assertIn("yaml_alias_cycle", rules(audit("on: push\njobs: &loop {x: *loop}\n")))

    def test_malformed_yaml_redaction(self):
        result = audit("on: push\nprivate: [DO_NOT_RENDER_SENTINEL\n")
        self.assertIn("yaml_parse_error", rules(result))
        self.assertNotIn("DO_NOT_RENDER_SENTINEL", json.dumps(result))

    def test_pins_and_docker_digest(self):
        text = flow(steps=f"      - uses: actions/checkout@{SHA}\n        with:\n          persist-credentials: false\n"
                          f"      - uses: docker://image@sha256:{'a'*64}\n")
        self.assertNotIn("mutable_or_invalid_action", rules(audit(text)))
        self.assertIn("mutable_or_invalid_action", rules(audit(text.replace(SHA, "v4"))))
        self.assertIn("mutable_or_invalid_action", rules(audit(flow(steps="      - uses: docker://node:latest\n"))))
        self.assertIn("mutable_or_invalid_action", rules(audit(flow(steps="      - uses: ./../outside\n"))))

    def test_permissions_job_override(self):
        text = "on: push\npermissions: {contents: write}\njobs:\n  test:\n    permissions: {contents: read}\n    steps: []\n"
        out = audit(text)
        self.assertEqual(out["workflows"][0]["jobs"][0]["write_permissions"], [])
        self.assertIn("job_permissions_inherited_unknown", rules(audit(flow(perm=""))))
        self.assertIn("workflow_write_all", rules(audit(flow(perm="permissions: write-all\n"))))
        self.assertIn("job_effective_write_all", rules(audit(text.replace("{contents: read}", "write-all"))))

    def test_privileged_checkout_and_shell_injection(self):
        text = flow("pull_request_target", steps=f"      - uses: actions/checkout@{SHA}\n"
                    "        with:\n          ref: ${{ github.event.pull_request.head.sha }}\n"
                    "      - run: echo ${{ github.event.pull_request.title }}\n")
        rr = rules(audit(text))
        self.assertIn("privileged_trigger_untrusted_checkout", rr)
        self.assertIn("shell_after_privileged_untrusted_checkout", rr)
        self.assertIn("untrusted_expression_in_shell", rr)

    def test_passing_context_via_env_not_direct_shell(self):
        text = flow("pull_request_target", steps="      - run: printf '%s' \"$TITLE\"\n"
                    "        env:\n          TITLE: ${{ github.event.pull_request.title }}\n")
        self.assertNotIn("untrusted_expression_in_shell", rules(audit(text)))
        self.assertIn("privileged_trigger_requires_review", rules(audit(text)))

    def test_bracket_context_and_workflow_run(self):
        text = flow("workflow_run", steps=f"      - uses: actions/checkout@{SHA}\n"
                    "        with:\n          ref: ${{ github.event['workflow_run']['head_sha'] }}\n"
                    "      - run: echo ${{ github['event']['issue']['body'] }}\n")
        self.assertIn("privileged_trigger_untrusted_checkout", rules(audit(text)))
        self.assertIn("untrusted_expression_in_shell", rules(audit(text)))

    def test_sha_and_pr_number_are_not_shell_title(self):
        text = flow(steps="      - run: echo ${{ github.sha }} ${{ github.event.pull_request.number }}\n")
        self.assertNotIn("untrusted_expression_in_shell", rules(audit(text)))

    def test_secret_scopes_and_no_secret_name_in_report(self):
        text = flow(steps="      - run: echo ${{ secrets.DO_NOT_RENDER_SENTINEL }}\n")
        out = audit(text)
        self.assertIn("secret_expression_in_shell_review", rules(out))
        self.assertNotIn("DO_NOT_RENDER_SENTINEL", json.dumps(out))
        self.assertEqual(out["workflows"][0]["jobs"][0]["secret_reference_count"], 1)

    def test_interpolation_through_tainted_env(self):
        text = flow(steps="      - run: echo ${{ env.TITLE }}\n"
                    "        env:\n          TITLE: ${{ github.event.pull_request.title }}\n")
        self.assertIn("untrusted_expression_in_shell", rules(audit(text)))

    def test_dynamic_output_candidate_and_whole_event(self):
        text = flow(steps="      - run: echo ${{ needs.prepare.outputs.command }}\n")
        self.assertIn("dynamic_output_expression_in_shell_review", rules(audit(text)))
        text = flow(steps="      - run: echo ${{ toJSON(github.event) }}\n")
        self.assertIn("untrusted_expression_in_shell", rules(audit(text)))

    def test_literal_secret_not_reported(self):
        text = flow(steps="      - run: echo OK\n        env:\n          SECRET_TOKEN: DO_NOT_RENDER_SENTINEL\n")
        r = audit(text)
        self.assertIn("literal_sensitive_env_review", rules(r))
        self.assertNotIn("DO_NOT_RENDER_SENTINEL", json.dumps(r))

    def test_external_reusable_secrets_inherit(self):
        text = f"on: push\npermissions: {{contents: read}}\njobs:\n  use:\n    uses: someone/repo/.github/workflows/unit.yml@{SHA}\n    secrets: inherit\n"
        self.assertIn("external_reusable_secrets_inherit", rules(audit(text)))
        self.assertNotIn("mutable_or_invalid_reusable_workflow", rules(audit(text)))

    def test_reusable_contract_and_cycle(self):
        p2 = ".github/workflows/callee.yml"
        caller = "on: push\npermissions: {contents: read}\njobs:\n  use:\n    uses: ./"+p2+"\n"
        callee = "on:\n  workflow_call:\n    secrets:\n      REQ:\n        required: true\npermissions: {contents: read}\njobs:\n  x:\n    steps: []\n"
        out = w.audit_tree({P: caller.encode(), p2: callee.encode()})
        self.assertIn("local_reusable_secret_contract_mismatch", rules(out))
        caller += "    secrets:\n      REQ: ${{ secrets.STILL_NOT_RENDERED }}\n"
        out = w.audit_tree({P: caller.encode(), p2: callee.encode()})
        self.assertNotIn("local_reusable_secret_contract_mismatch", rules(out))
        self.assertNotIn("STILL_NOT_RENDERED", json.dumps(out))
        self.assertIn("local_reusable_target_missing_or_not_callable", rules(audit(caller)))
        loop = "on: workflow_call\npermissions: {}\njobs:\n  run:\n    uses: ./"+P+"\n"
        out = w.audit_tree({P: caller.replace("on: push", "on: workflow_call").encode(), p2: loop.encode()})
        self.assertIn("local_reusable_workflow_cycle", rules(out))

    def test_gate_baseline_line_move_and_new_risk(self):
        old = flow(steps="      - uses: actions/checkout@v4\n")
        moved = "\n# comment\n"+old
        self.assertFalse(w.compare(audit(old), audit(moved)))
        changed = old.replace("v4", "v5")
        self.assertEqual(len(w.compare(audit(old), audit(changed))), 1)
        new = old + "      - uses: another/tool@main\n"
        self.assertEqual(len(w.compare(audit(old), audit(new))), 1)
        repaired = old.replace("v4", SHA)
        self.assertFalse(w.compare(audit(old), audit(repaired)))


if __name__ == "__main__":
    unittest.main()
