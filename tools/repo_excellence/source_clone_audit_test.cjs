"use strict";
const test = require("node:test"),
	assert = require("node:assert/strict");
const { analyze, unusedCandidates } = require("./source_clone_audit.cjs");
const opts = {
	minTokens: 24,
	seedTokens: 8,
	window: 4,
	maxBucket: 100,
	maxLength: 500,
	maxPairs: 10000,
	maxReports: 100,
	maxTokens: 10000,
};
const code =
	"function run(a,b){let x=a+b; if(x>10){x=x*2;} else {x=x-3;} for(let i=0;i<5;i++){x+=a*i;b+=x;} return [x,b,a];}";
test("exact clones ignore formatting and comments", () => {
	const r = analyze(
		[
			{ file: "a.js", code },
			{ file: "b.js", code: code.replace(/;/g, ";\n/* comment */") },
		],
		opts,
	).report;
	assert(r.matches.some((m) => m.type === "exact_tokens" && m.tokens >= 40));
});
test("renamed and literal variants retain a consistent alpha mapping", () => {
	const variant = code
		.replace(/\brun\b/g, "go")
		.replace(/\ba\b/g, "p")
		.replace(/\bb\b/g, "q")
		.replace(/\bx\b/g, "z")
		.replace(/\bi\b/g, "j")
		.replace(/10/g, "20");
	const r = analyze(
		[
			{ file: "a.js", code },
			{ file: "b.js", code: variant },
		],
		opts,
	).report;
	assert(
		r.matches.some(
			(m) => m.type === "renamed_or_literal_variant" && m.tokens >= 40,
		),
	);
});
test("boilerplate without diverse tokens not claimed as clone", () => {
	const simple = "a++;".repeat(500);
	const r = analyze(
		[
			{ file: "a.js", code: simple },
			{ file: "b.js", code: simple },
		],
		opts,
	).report;
	assert.equal(r.matches.length, 0);
});
test("frequency and pair budgets are explicit and bounded", () => {
	const r = analyze(
		[
			{ file: "a.js", code },
			{ file: "b.js", code },
			{ file: "c.js", code },
		],
		{ ...opts, maxPairs: 1, maxReports: 1 },
	).report;
	assert(r.summary.pair_budget_hit);
	assert.equal(r.summary.pairs_examined, 1);
	assert(r.matches.length <= 1);
	const r2 = analyze(
		[
			{ file: "a.js", code },
			{ file: "b.js", code },
		],
		{ ...opts, maxBucket: 1 },
	).report;
	assert(r2.summary.over_frequency_buckets > 0);
});
test("embedded payload skipped without load; token cap blocks unused certainty", () => {
	const r = analyze(
		[
			{
				file: "src/js/veri/one.js",
				load: () => {
					throw Error("must not open");
				},
			},
			{ file: "a.js", code },
		],
		{ ...opts, maxTokens: 5 },
	);
	assert(r.report.summary.token_budget_hit);
	assert.equal(r.report.skipped[0].reason, "embedded data");
	const u = unusedCandidates(
		{ schema: 1, kind: "ash-source-audit", modules: [] },
		r.tokenData,
	);
	assert.equal(u.status, "UNKNOWN");
});
test("unreferenced candidate excludes strings, references and stale AST sizes", () => {
	const input =
		'function lone(){} function strName(){}; let foo=1;foo++; const s="strName";';
	const r = analyze([{ file: "a.js", code: input }], opts);
	const ast = {
		schema: 1,
		kind: "ash-source-audit",
		modules: [
			{
				file: "a.js",
				bytes: Buffer.byteLength(input),
				top_level: ["lone", "strName", "foo", "s"].map((name) => ({
					name,
					line: 1,
					kind: "declaration",
				})),
			},
		],
	};
	const u = unusedCandidates(ast, r.tokenData);
	assert.deepEqual(
		u.candidates.map((x) => x.symbol),
		["lone", "s"],
	);
	ast.modules[0].bytes++;
	assert.equal(unusedCandidates(ast, r.tokenData).status, "UNKNOWN");
});
test("parse incomplete is not a clean usage report", () => {
	const r = analyze([{ file: "a.js", code: 'const a="oops' }], opts);
	assert.equal(r.report.summary.skipped, 1);
	assert.equal(
		unusedCandidates(
			{ schema: 1, kind: "ash-source-audit", modules: [] },
			r.tokenData,
		).status,
		"UNKNOWN",
	);
});
