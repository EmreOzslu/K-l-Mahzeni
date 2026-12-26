"use strict";
const test = require("node:test"),
	a = require("node:assert/strict");
const { analyze, gate } = require("./source_audit.cjs");
const analyzeFiles = (...files) =>
	analyze(files.map(([file, code]) => ({ file, code })));
test("global declarations, scopes, comments, strings, data skip", () => {
	const d = analyzeFiles(
		["a.js", 'function hit(){}; let shared=1; const m="function hit(){}";'],
		[
			"b.js",
			"{const shared=2; function hit(){ return shared; }}; function other(){return shared;}",
		],
		["src/js/veri/embedded.js", "invalid $%"],
	);
	a.equal(d.summary.modules, 2);
	a.equal(d.summary.skipped, 1);
	a.equal(d.summary.high_issues, 0);
	a.equal(d.modules[1].dependencies[0].file, "a.js");
	a.deepEqual(d.modules[1].dependencies[0].symbols, ["shared"]);
});
test("duplicate cross-module declaration, baseline and regression gate", () => {
	const base = analyzeFiles(
		["a.js", "function hit(){}"],
		["b.js", "function hit(){}"],
	);
	a.equal(base.issues[0].kind, "duplicate_top_level");
	const after = analyzeFiles(
		["a.js", "\nfunction hit(){}; let more=1"],
		["b.js", "function hit(){}; let more=2"],
	);
	a.deepEqual(
		gate(after, base).map((x) => x.symbol),
		["more"],
	);
	a.throws(() => gate(after, { schema: 2 }));
});
test("retained wrapper, shadowed alias, explicit replacement, intentional annotation", () => {
	const r = analyzeFiles(
		["a.js", "function hit(){}"],
		["b.js", "{const old=hit;hit=(...args)=>old(...args)}"],
		["c.js", "{const old=hit;hit=function(old){return old()}}"],
		["d.js", "// hooks:kasıtlı\nhit=function(){return 9}"],
	);
	a.deepEqual(
		r.mutations.filter((x) => x.kind).map((x) => x.kind),
		["wrapper", "replacement_candidate", "intentional_replacement"],
	);
	a.equal(r.summary.replacement_candidates, 1);
});
test("event IDs, literal priority, dynamic omission and cycle report", () => {
	const r = analyzeFiles(
		[
			"a.js",
			"function alpha(){return beta()}; ON.add('kill',()=>{},5,'same');",
		],
		[
			"b.js",
			"function beta(){return alpha()}; ON.add('kill',()=>{},0,'same');ON.add(dynamic,()=>{},0,'skip')",
		],
	);
	a.equal(r.summary.events, 2);
	a.equal(r.events[0].priority, 5);
	a.equal(r.issues.filter((i) => i.kind === "duplicate_event_id").length, 1);
	a.deepEqual(r.cycles, [["a.js", "b.js"]]);
});
test("property keys not false global refs; object shorthand is a reference", () => {
	const r = analyzeFiles(
		["a.js", "let hidden=1; let actual=2;"],
		["b.js", "const obj={hidden:3,actual}; obj.hidden;"],
	);
	a.deepEqual(r.modules[1].dependencies[0].symbols, ["actual"]);
});
test("unresolved assignments are advisory, explicit external assignments inventory only", () => {
	const r = analyzeFiles([
		"a.js",
		"phantom=2;window.flag=3;function inner(){dynamic=4}",
	]);
	a.equal(
		r.issues.filter((x) => x.kind === "unknown_top_level_write").length,
		1,
	);
	a.equal(r.summary.high_issues, 0);
	a.equal(r.mutations.length, 3);
});
test("parse failures cannot silently pass new high gate", () => {
	const base = analyzeFiles(["a.js", "let x=1;"]);
	const r = analyzeFiles(["a.js", "let x=1;"], ["b.js", "function broken( {"]);
	a.equal(gate(r, base)[0].kind, "parse_error");
});
