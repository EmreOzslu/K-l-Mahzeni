#!/usr/bin/env node
"use strict";
// Read-only unit registry derived from exact source anchors, not variable-name guesses.
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const ROOT = path.resolve(__dirname, "../..");
const parser = () => {
	const a = require(
		process.env.ASH_ACORN_PATH ||
			path.join(__dirname, "source_tools", "node_modules", "acorn"),
	);
	if (a.version !== "8.15.0") throw Error("Acorn 8.15.0 required");
	return a;
};
const CLOCK = "src/js/cekirdek/10_main.js",
	COMBAT = "src/js/oynanis/07_combat.js",
	ENGINE = "src/js/cekirdek/03_engine.js",
	PAD = "src/js/arayuz/11_pad.js",
	TIMERS = "src/js/cekirdek/01_a_zaman700.js";
// Each rule's anchor list includes the consumer's actual arithmetic, clock conversion, or native API boundary.
const SPECS = [
	{
		api: "setTimeout",
		arg: 1,
		unit: "ms",
		anchors: [{ path: TIMERS, fragment: "window.setTimeout.bind(window)" }],
		basis: "browser timer API milliseconds; local alias boundary",
	},
	{
		api: "setInterval",
		arg: 1,
		unit: "ms",
		anchors: [
			{ path: TIMERS, fragment: "window.setInterval=function(f,ms,...a)" },
			{ path: TIMERS, fragment: "},ms);M.set" },
		],
		basis: "native interval passes ms unchanged",
	},
	{
		api: "after",
		arg: 0,
		unit: "s_game",
		anchors: [
			{ path: CLOCK, fragment: "(now-last)/1000" },
			{ path: CLOCK, fragment: "updateTimers(dt)" },
			{ path: COMBAT, fragment: "o.t-=dt" },
		],
		basis: "simulation dt seconds, slowed/paused game clock",
	},
	{
		api: "hitstop",
		arg: 0,
		unit: "s_wall",
		anchors: [
			{ path: CLOCK, fragment: "(now-last)/1000" },
			{ path: CLOCK, fragment: "HS-=raw" },
			{ path: ENGINE, fragment: "function hitstop(t){HS=Math.max(HS,t);}" },
		],
		basis: "raw frame clock seconds, not slowed dt",
	},
	{
		api: "enemyAct",
		arg: 2,
		unit: "s_game",
		anchors: [
			{ path: CLOCK, fragment: "(now-last)/1000" },
			{ path: COMBAT, fragment: "e.actDur=dur" },
			{ path: COMBAT, fragment: "e.actT+=dt;" },
		],
		basis: "action progress consumes simulation dt",
	},
	{
		api: "rumble",
		arg: 2,
		unit: "ms",
		anchors: [
			{ path: PAD, fragment: "function rumble(strong,weak,ms)" },
			{ path: PAD, fragment: "duration:ms||80" },
		],
		basis: "Gamepad vibration duration milliseconds",
	},
	{
		api: "navigator.vibrate",
		arg: 0,
		unit: "ms",
		anchors: [{ path: COMBAT, fragment: "navigator.vibrate(crit?25:10)" }],
		basis: "Vibration API milliseconds; scalar arguments only",
	},
	{
		api: "tele",
		field: "delay",
		unit: "s_game",
		anchors: [
			{ path: CLOCK, fragment: "(now-last)/1000" },
			{ path: COMBAT, fragment: "o.t+=dt;const k=Math.min(1,o.t/o.delay)" },
		],
		basis: "telegraph elapsed seconds / delay",
	},
	{
		api: "tele",
		field: "r",
		unit: "world_unit",
		anchors: [{ path: COMBAT, fragment: "d<o.r+r" }],
		basis: "distance against world coordinates; no physical metre assumption",
	},
	{
		api: "tele",
		field: "r2",
		unit: "world_unit",
		anchors: [{ path: COMBAT, fragment: "d>o.r2-r" }],
		basis: "distance against world coordinates",
	},
	{
		api: "tele",
		field: "w",
		unit: "world_unit",
		anchors: [{ path: COMBAT, fragment: "pe<o.w/2+r" }],
		basis: "world collision width",
	},
	{
		api: "tele",
		field: "len",
		unit: "world_unit",
		anchors: [{ path: COMBAT, fragment: "al<o.len+r" }],
		basis: "world collision length",
	},
	{
		api: "tele",
		field: "ang",
		unit: "rad",
		anchors: [{ path: COMBAT, fragment: "dx*Math.sin(o.ang)" }],
		basis: "trigonometric radian argument",
	},
	{
		api: "tele",
		field: "arc",
		unit: "rad",
		anchors: [
			{
				path: COMBAT,
				fragment: "Math.abs(angDiff(Math.atan2(dx,dz),o.ang))<o.arc/2+.1",
			},
		],
		basis: "angle difference in radians",
	},
	{
		api: "spawnProj",
		field: "life",
		unit: "s_game",
		anchors: [
			{ path: CLOCK, fragment: "(now-last)/1000" },
			{ path: COMBAT, fragment: "p.life-=dt" },
		],
		basis: "projectile lifespan consumes simulation dt",
	},
	{
		api: "spawnProj",
		field: "spd",
		unit: "world_unit_per_s_game",
		anchors: [
			{ path: COMBAT, fragment: "o.vx=Math.sin(o.ang)*o.spd" },
			{ path: COMBAT, fragment: "p.x+=p.vx*dt" },
		],
		basis: "world displacement per simulation second",
	},
	{
		api: "spawnProj",
		field: "ang",
		unit: "rad",
		anchors: [{ path: COMBAT, fragment: "o.vx=Math.sin(o.ang)*o.spd" }],
		basis: "trigonometric radian argument",
	},
	{
		api: "hazard",
		field: "t",
		unit: "s_game",
		anchors: [
			{ path: CLOCK, fragment: "(now-last)/1000" },
			{ path: COMBAT, fragment: "h.age+=dt" },
			{ path: COMBAT, fragment: "h.age>=h.t" },
		],
		basis: "hazard age vs simulation duration",
	},
	{
		api: "hazard",
		field: "dps",
		unit: "damage_points_per_s_game",
		anchors: [
			{ path: COMBAT, fragment: "h.tick=.25" },
			{ path: COMBAT, fragment: "h.dps*.25" },
		],
		basis: "damage scaled by .25 s hazard tick",
	},
	{
		api: "hazard",
		field: "r",
		unit: "world_unit",
		anchors: [{ path: COMBAT, fragment: "dist(P.x,P.z,h.x,h.z)<h.r+.25" }],
		basis: "world-distance comparison",
	},
];
function verify(root, specs = SPECS) {
	const contents = new Map();
	return specs.map((s) => {
		const anchors = s.anchors.map((a) => {
			if (!contents.has(a.path))
				contents.set(a.path, fs.readFileSync(path.join(root, a.path), "utf8"));
			const text = contents.get(a.path),
				at = text.indexOf(a.fragment);
			return {
				path: a.path,
				line: at < 0 ? null : text.slice(0, at).split("\n").length,
				found: at >= 0,
			};
		});
		return { ...s, anchors, verified: anchors.every((a) => a.found) };
	});
}
function sourceFiles(root) {
	const py =
		'import sys;sys.path.insert(0,sys.argv[1]+"/tools");import srcmap,json;print(json.dumps(srcmap.js_modules(sys.argv[1])))';
	return JSON.parse(
		execFileSync(process.env.PYTHON || "python3", ["-c", py, root], {
			encoding: "utf8",
		}),
	).map((f) => ({
		file: path.relative(root, f).split(path.sep).join("/"),
		load: () => fs.readFileSync(f, "utf8"),
	}));
}
const children = (n) =>
	Object.entries(n).flatMap(([, v]) =>
		Array.isArray(v)
			? v.filter((x) => x && typeof x.type === "string")
			: [v && typeof v.type === "string" ? v : null].filter(Boolean),
	);
const memberKey = (n) =>
	n?.computed
		? n.property?.type === "Literal" && typeof n.property.value === "string"
			? n.property.value
			: null
		: n?.property?.name;
function calleeName(n) {
	if (n?.type === "Identifier") return n.name;
	if (n?.type === "MemberExpression" && n.object?.type === "Identifier") {
		const k = memberKey(n);
		if (n.object.name === "window" || n.object.name === "globalThis") return k;
		if (n.object.name === "navigator" && k === "vibrate")
			return "navigator.vibrate";
	}
	return null;
}
function numeric(n) {
	if (!n) return undefined;
	if (n.type === "Literal" && typeof n.value === "number") return n.value;
	if (n.type === "UnaryExpression" && ["+", "-"].includes(n.operator)) {
		const v = numeric(n.argument);
		return v === undefined ? undefined : n.operator === "-" ? -v : v;
	}
	if (
		n.type === "MemberExpression" &&
		n.object?.name === "Math" &&
		memberKey(n) === "PI"
	)
		return Math.PI;
	if (
		n.type === "BinaryExpression" &&
		["+", "-", "*", "/", "%", "**"].includes(n.operator)
	) {
		const a = numeric(n.left),
			b = numeric(n.right);
		if (a === undefined || b === undefined) return undefined;
		switch (n.operator) {
			case "+":
				return a + b;
			case "-":
				return a - b;
			case "*":
				return a * b;
			case "/":
				return a / b;
			case "%":
				return a % b;
			case "**":
				return a ** b;
		}
	}
	return undefined;
}
function candidates(n) {
	if (!n) return [];
	if (n.type === "ConditionalExpression")
		return [...candidates(n.consequent), ...candidates(n.alternate)];
	const v = numeric(n);
	return v === undefined ? [] : [v];
}
function fullNumeric(n) {
	if (!n) return false;
	if (n.type === "ConditionalExpression")
		return fullNumeric(n.consequent) && fullNumeric(n.alternate);
	return numeric(n) !== undefined;
}
function staticField(n, field) {
	if (n?.type !== "ObjectExpression") return undefined;
	const found = n.properties.filter(
		(p) =>
			p.type === "Property" &&
			((!p.computed && p.key.type === "Identifier" && p.key.name === field) ||
				(p.key.type === "Literal" && p.key.value === field)),
	);
	if (
		n.properties.some(
			(p) =>
				p.type === "SpreadElement" || (p.computed && p.key?.type !== "Literal"),
		)
	)
		return undefined;
	return found.at(-1)?.value;
}
function review(unit, value) {
	if (!Number.isFinite(value)) return "non_finite";
	if (value < 0 && unit !== "rad") return "negative";
	if (unit.startsWith("s_") && value > 60) return "long_seconds_review";
	if (unit === "ms" && value > 0 && value < 1) return "sub_millisecond_review";
	if (unit === "ms" && value > 300000) return "long_milliseconds_review";
	if (unit === "rad" && Math.abs(value) > Math.PI * 4)
		return "large_angle_review";
	return null;
}
function analyze(input, contracts, acorn = parser()) {
	const groups = new Map(),
		stats = {
			files_parsed: 0,
			files_without_api_mention: 0,
			skipped_data: 0,
			parse_errors: 0,
		},
		parseErrors = [];
	const apiSet = new Set(contracts.map((c) => c.api));
	const sourceNames = [...apiSet].map((x) =>
		x.includes(".") ? x.split(".").at(-1) : x,
	);
	const re = new RegExp("\\b(?:" + sourceNames.join("|") + ")\\b");
	for (const c of contracts) {
		const key = c.api + (c.field ? "." + c.field : "[" + c.arg + "]");
		groups.set(key, {
			contract: c,
			calls: 0,
			static_calls: 0,
			partial_calls: 0,
			dynamic_calls: 0,
			missing_or_spread: 0,
			static_values: 0,
			min: null,
			max: null,
			review_count: 0,
			review_samples: [],
			samples: [],
		});
	}
	for (const item of input) {
		if (item.file.startsWith("src/js/veri/") || item.file.includes("/veri/")) {
			stats.skipped_data++;
			continue;
		}
		const code = item.code ?? item.load();
		if (!re.test(code)) {
			stats.files_without_api_mention++;
			continue;
		}
		let ast;
		try {
			ast = acorn.parse(code, {
				ecmaVersion: "latest",
				sourceType: "script",
				locations: true,
				allowReturnOutsideFunction: true,
			});
		} catch (e) {
			stats.parse_errors++;
			parseErrors.push({ file: item.file, line: e.loc?.line || null });
			continue;
		}
		stats.files_parsed++;
		const visit = (n) => {
			if (n.type === "CallExpression") {
				const api = calleeName(n.callee);
				if (apiSet.has(api))
					for (const g of groups.values()) {
						const c = g.contract;
						if (c.api !== api) continue;
						g.calls++;
						const expr = c.field
							? staticField(n.arguments[0], c.field)
							: n.arguments[c.arg];
						if (!expr) {
							g.missing_or_spread++;
							continue;
						}
						const full = fullNumeric(expr),
							values = candidates(expr);
						if (full) g.static_calls++;
						else if (values.length) g.partial_calls++;
						else g.dynamic_calls++;
						for (const v of values) {
							g.static_values++;
							if (Number.isFinite(v)) {
								g.min = g.min === null ? v : Math.min(g.min, v);
								g.max = g.max === null ? v : Math.max(g.max, v);
							}
							const finding = review(c.unit, v);
							const row = {
								file: item.file,
								line: expr.loc.start.line,
								value: Number.isFinite(v) ? v : String(v),
								proof: c.verified ? "source_anchored" : "anchor_unverified",
								conditional: expr.type === "ConditionalExpression",
							};
							if (g.samples.length < 12) g.samples.push(row);
							if (finding) {
								g.review_count++;
								if (g.review_samples.length < 20)
									g.review_samples.push({ ...row, reason: finding });
							}
						}
					}
			}
			for (const node of children(n)) visit(node);
		};
		visit(ast);
	}
	const results = [...groups.values()];
	return {
		schema: 1,
		kind: "ash-source-units",
		status:
			stats.parse_errors || contracts.some((c) => !c.verified)
				? "INCOMPLETE"
				: "SOURCE_ANCHORED_INVENTORY",
		summary: {
			...stats,
			contracts: contracts.length,
			verified_contracts: contracts.filter((c) => c.verified).length,
			calls: results.reduce((n, g) => n + g.calls, 0),
			numeric_values: results.reduce((n, g) => n + g.static_values, 0),
			review_candidates: results.reduce((n, g) => n + g.review_count, 0),
		},
		groups: results,
		parse_errors: parseErrors,
		limits: [
			"Only explicit API names and direct object-literal parameters; shadowed names, aliases and dynamic construction require review.",
			"Source anchors establish intended boundary units, not all runtime paths. s_game can pause or slow; s_wall is frame raw seconds; spatial units are not physical metres.",
			"Magnitude candidates are heuristics, not bugs. Existing literal values untouched. No FPS/behavior change.",
		],
	};
}
function main(argv) {
	const args = { root: ROOT };
	for (let i = 0; i < argv.length; i++) {
		const k = argv[i];
		if (["--root", "--out"].includes(k)) args[k.slice(2)] = argv[++i];
		else throw Error("unknown option " + k);
	}
	const root = path.resolve(args.root);
	const doc = analyze(sourceFiles(root), verify(root));
	const text = JSON.stringify(doc, null, 2) + "\n";
	if (args.out) {
		fs.writeFileSync(args.out, text, { flag: "wx" });
		console.log(JSON.stringify(doc.summary));
	} else process.stdout.write(text);
	return doc.status === "INCOMPLETE" ? 1 : 0;
}
module.exports = { SPECS, verify, analyze, numeric, candidates, review };
if (require.main === module) {
	try {
		process.exitCode = main(process.argv.slice(2));
	} catch (e) {
		console.error(e.message);
		process.exitCode = 2;
	}
}
