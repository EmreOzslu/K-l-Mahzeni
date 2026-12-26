"use strict";
const test = require("node:test"),
	a = require("node:assert/strict");
const { analyze } = require("./source_settings_audit.cjs");
const run = (code) => analyze([{ file: "a.js", code }]);
test("initial defaults and direct types, no literal values leaked", () => {
	const r = run(
		"const SET={quality:'secret-sentinel',fps:60,enabled:true};SET.fps=30;SET.enabled=false;const v=SET.quality;",
	);
	a.equal(r.status, "SCHEMA_DRAFT_ONLY");
	a.equal(r.summary.with_defaults, 3);
	const fps = r.properties.find((x) => x.name === "fps");
	a.deepEqual(fps.default_types, ["number"]);
	a.deepEqual(fps.write_types, ["number"]);
	a.equal(fps.writes, 1);
	a(!JSON.stringify(r).includes("secret-sentinel"));
});
test("computed string keys, type variants, conditional union and compound write", () => {
	const r = run(
		"const SET={fps:60}; SET['fps']=flag?30:'auto';SET.fps+=1;SET.fps++;delete SET.fps;",
	);
	const fps = r.properties[0];
	a.equal(fps.writes, 3);
	a.deepEqual(fps.write_types, ["number", "string", "unknown"]);
	a.equal(fps.deletes, 1);
	a.equal(fps.review_type_variants, true);
});
test("Object.assign static keys and dynamic persisted JSON are distinguished", () => {
	const r = run(
		"const SET={};Object.assign(SET,{q:'mid',v:{},a:[1]});Object.assign(SET,JSON.parse(raw));SET[key]=value;const z=SET[key];delete SET[key];",
	);
	a.equal(r.summary.keys, 3);
	a.equal(r.dynamic.assign, 1);
	a.equal(r.dynamic.write, 1);
	a.equal(r.dynamic.read, 1);
	a.equal(r.dynamic.delete, 1);
});
test("parse failure and duplicate default declarations never clean", () => {
	const r = analyze([
		{ file: "a.js", code: "const SET={q:1}" },
		{ file: "b.js", code: "let SET={}" },
		{ file: "c.js", code: "SET.a=(;" },
	]);
	a.equal(r.status, "INCOMPLETE_DRAFT");
	a.equal(r.summary.parse_errors, 1);
	a.equal(r.definitions.length, 2);
});
test("skip embedded payload and module without reference", () => {
	const r = analyze([
		{
			file: "src/js/veri/data.js",
			load: () => {
				throw Error("never open");
			},
		},
		{ file: "a.js", code: "const x=0;" },
		{ file: "b.js", code: "const SET={};" },
	]);
	a.equal(r.summary.skipped_data, 1);
	a.equal(r.summary.no_set_mention, 1);
	a.equal(r.summary.parsed, 1);
});
