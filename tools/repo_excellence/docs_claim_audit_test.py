import json
import unittest
import docs_claim_audit as d


class Docs(unittest.TestCase):
    def test_roles_versions_duplicates_and_local_paths(self):
        sentence = "A reproducible release requires independent evidence and safe isolated verification."
        docs = {
            "README.md": f'<a href="https://example.com/demo?token=private-marker"><img src="docs/a.png" alt="PLAY THE DEMO: two floors"></a>\nthree.js r147\n{sentence}\n[local](docs/missing.md)',
            "docs/WEB_RELEASE.md": f"[Herkese açık demo](https://example.com/demo2)\nthree.js **r148**\n{sentence}\n[local](../README.md)",
        }
        r = d.analyze(docs, {"README.md", "docs/WEB_RELEASE.md", "docs/a.png"})
        self.assertEqual(r["summary"]["role_variants"], 1)
        self.assertEqual(r["summary"]["three_revision_variants"], 2)
        self.assertEqual(r["summary"]["repeated_prose_groups"], 1)
        self.assertEqual(r["summary"]["local_links"], 3)
        self.assertEqual(r["summary"]["missing_local_candidates"], 1)
        self.assertNotIn("private-marker", json.dumps(r))
        self.assertEqual(r["role_variant_candidates"][0]["role"], "demo")

    def test_code_examples_not_treated_as_claims(self):
        docs = {
            "README.md": "```md\n[Public demo](https://a.invalid)\nthree.js r999\n```\n[PLAY THE DEMO](https://real.example/)\n`three.js r123`"
        }
        r = d.analyze(docs, {"README.md"})
        self.assertEqual(r["summary"]["role_variants"], 0)
        self.assertEqual(r["summary"]["three_revision_variants"], 0)
        self.assertEqual(len(r["roles"]["demo"]), 1)

    def test_query_only_differences_and_redirect_not_claimed(self):
        r = d.analyze(
            {
                "README.md": "[Play in browser](https://game.example/?v=1)",
                "README.tr.md": "[Tarayıcıda oyna](https://game.example/?v=2)",
            },
            set(),
        )
        self.assertEqual(r["summary"]["role_variants"], 0)
        self.assertEqual(
            r["roles"]["browser_beta"][0]["target"], "https://game.example/"
        )


if __name__ == "__main__":
    unittest.main()
