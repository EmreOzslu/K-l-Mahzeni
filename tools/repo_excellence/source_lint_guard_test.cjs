"use strict";
const test = require("node:test"),
	a = require("node:assert/strict"),
	fs = require("node:fs"),
	os = require("node:os"),
	path = require("node:path");
const {
	eslint,
	runBiome,
	duplicateDetails,
	summarize,
	gate,
	VERSION,
	ESLINT_RULES,
	BIOME_RULES,
} = require("./source_lint_guard.cjs");
test("actual eslint selected correctness rules catch overwritten and unreachable code", () => {
	const r = eslint([
		{
			file: "a.js",
			code: "const x={a:1,a:2};function f(){return 1;console.log(2)}",
		},
	]);
	a.equal(r.scanned, 1);
	a(r.rows.some((x) => x.rule === "no-dupe-keys"));
	a(r.rows.some((x) => x.rule === "no-unreachable"));
});
test("actual ESLint does not misclassify shared globals and preserves intentional code", () => {
	const r = eslint([
		{
			file: "b.js",
			code: "function wrapped(){return globalFn(unknownShared,document.body)}; let x = 1;",
		},
	]);
	a.equal(r.rows.length, 0);
	const invalid = eslint([{ file: "bad.js", code: "function broken( {" }]);
	a.equal(invalid.rows[0].fatal, true);
});
test("actual Biome selected rules and completeness count, no write", () => {
	const root = fs.mkdtempSync(path.join(os.tmpdir(), "ash-lint-"));
	try {
		const text = "const x={a:1,a:2};function f(){return 1;console.log(2)}";
		fs.writeFileSync(path.join(root, "a.js"), text);
		const r = runBiome(root, ["a.js"]);
		a.equal(r.complete, true);
		a.equal(r.scanned, 1);
		a(r.rows.some((x) => x.rule.includes("noDuplicateObjectKeys")));
		a(r.rows.some((x) => x.rule.includes("noUnreachable")));
		a.equal(fs.readFileSync(path.join(root, "a.js"), "utf8"), text);
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
});
test("baseline counts additions despite existing same rule; incompatible tools fail", () => {
	const row = {
		engine: "eslint",
		rule: "no-dupe-keys",
		file: "a.js",
		message_id: "unexpected",
	};
	const fixed = {
		kind: "ash-source-lint-guard",
		schema: 1,
		versions: VERSION,
		rules: { eslint: ESLINT_RULES, biome: BIOME_RULES },
		scope: "test",
	};
	const base = { ...fixed, counts: summarize([row]).counts };
	const after = { ...fixed, counts: summarize([row, row]).counts };
	a.equal(gate(after, base)[0].added, 1);
	a.equal(gate(base, base).length, 0);
	a.throws(() => gate(after, { ...base, versions: { eslint: "0" } }));
});

test("Biome temporary game-wrapper accepts legal top-level return and maps source line", () => {
	const root = fs.mkdtempSync(path.join(os.tmpdir(), "ash-lint-return-"));
	try {
		fs.writeFileSync(
			path.join(root, "a.js"),
			"if(!ready){return;}\nconst x={a:1,a:2};",
		);
		const r = runBiome(root, ["a.js"]);
		a.equal(r.complete, true);
		a.equal(r.rows.filter((x) => x.fatal).length, 0);
		a.equal(
			r.rows.find((x) => x.rule.includes("noDuplicateObjectKeys")).line,
			2,
		);
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
});
test("duplicate triage distinguishes exact same source values from different values", () => {
	const r = duplicateDetails(
		[
			{
				file: "a.js",
				code: "const x={a:1,a:1,b:2,b:3,get c(){return 1},set c(v){}};",
			},
		],
		new Set(["a.js"]),
	);
	a.equal(r.length, 2);
	a.deepEqual(
		r.map((x) => [x.key, x.exact_value_source_equal]),
		[
			["a", true],
			["b", false],
		],
	);
});
