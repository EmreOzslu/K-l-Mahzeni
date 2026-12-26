"use strict";
const test = require("node:test"),
	a = require("node:assert/strict"),
	fs = require("node:fs"),
	os = require("node:os"),
	path = require("node:path");
const { analyze, verify } = require("./source_units_audit.cjs");
const rule = (api, arg, unit) => ({
	api,
	arg,
	unit,
	verified: true,
	anchors: [],
});
test("explicit milliseconds and game seconds are kept distinct", () => {
	const r = analyze(
		[
			{
				file: "a.js",
				code: "setTimeout(fn,1000); after(1,fn);window.setInterval(fn,2*500)",
			},
		],
		[
			rule("setTimeout", 1, "ms"),
			rule("after", 0, "s_game"),
			rule("setInterval", 1, "ms"),
		],
	);
	a.equal(r.status, "SOURCE_ANCHORED_INVENTORY");
	a.deepEqual(
		r.groups.map((g) => [g.contract.unit, g.min]),
		[
			["ms", 1000],
			["s_game", 1],
			["ms", 1000],
		],
	);
});
test("object fields, conditional literal branches and dynamic spreads", () => {
	const r = analyze(
		[
			{
				file: "a.js",
				code: "tele({delay:fast?.2:.6});tele({delay:v});tele({...base,delay:1});tele({r:2});",
			},
		],
		[
			{
				api: "tele",
				field: "delay",
				unit: "s_game",
				verified: true,
				anchors: [],
			},
		],
	);
	const g = r.groups[0];
	a.equal(g.calls, 4);
	a.equal(g.static_calls, 1);
	a.equal(g.dynamic_calls, 1);
	a.equal(g.missing_or_spread, 2);
	a.equal(g.static_values, 2);
	a.equal(g.min, 0.2);
	a.equal(g.max, 0.6);
});
test("negative/nonfinite and magnitude review heuristic not automatic runtime fix", () => {
	const r = analyze(
		[
			{
				file: "a.js",
				code: "after(-1,fn);after(1/0,fn);after(99,fn);navigator.vibrate(12)",
			},
		],
		[rule("after", 0, "s_game"), rule("navigator.vibrate", 0, "ms")],
	);
	const g = r.groups[0];
	a.equal(g.review_count, 3);
	a.deepEqual(
		g.review_samples.map((x) => x.reason),
		["negative", "non_finite", "long_seconds_review"],
	);
	a.equal(r.groups[1].min, 12);
});
test("anchor verification fails closed and parse errors mark incomplete", () => {
	const root = fs.mkdtempSync(path.join(os.tmpdir(), "ash-unit-"));
	try {
		fs.writeFileSync(path.join(root, "src.js"), "const raw=(now-last)/1000;");
		const specs = [
			{
				api: "after",
				arg: 0,
				unit: "s_game",
				anchors: [{ path: "src.js", fragment: "/1000" }],
			},
		];
		a.equal(verify(root, specs)[0].verified, true);
		specs[0].anchors[0].fragment = "changed";
		const c = verify(root, specs);
		a.equal(c[0].verified, false);
		const r = analyze([{ file: "a.js", code: "after(1,fn)" }], c);
		a.equal(r.status, "INCOMPLETE");
		const bad = analyze(
			[{ file: "b.js", code: "after(;" }],
			[rule("after", 0, "s_game")],
		);
		a.equal(bad.summary.parse_errors, 1);
		a.equal(bad.status, "INCOMPLETE");
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
});
test("embedded payload not opened and unrelated strings not calls", () => {
	const r = analyze(
		[
			{
				file: "src/js/veri/embedded.js",
				load: () => {
					throw Error("do not open");
				},
			},
			{ file: "a.js", code: 'const x="after(5)"; function other(){}' },
		],
		[rule("after", 0, "s_game")],
	);
	a.equal(r.summary.skipped_data, 1);
	a.equal(r.summary.calls, 0);
});
