#!/usr/bin/env node
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const {
	parser,
	sourceFiles,
	isFn,
	string,
	key,
	propKey,
	readModules,
	walk,
	writeReport,
	cliArgs,
} = require("./source_scope_tools.cjs");
const CORE = "src/js/cekirdek/99zzzzzz_on.js";
const sha = (x) => crypto.createHash("sha256").update(x).digest("hex");
const id = (n, name) => n?.type === "Identifier" && n.name === name;
const num = (n) =>
	n?.type === "Literal" && typeof n.value === "number"
		? n.value
		: n?.type === "UnaryExpression" &&
				n.operator === "-" &&
				n.argument?.type === "Literal" &&
				typeof n.argument.value === "number"
			? -n.argument.value
			: null;
function coreDefinition(code, acorn = parser()) {
	const ast = acorn.parse(code, {
		ecmaVersion: "latest",
		sourceType: "script",
		locations: true,
	});
	let on = null;
	for (const n of ast.body)
		if (n.type === "VariableDeclaration")
			for (const d of n.declarations)
				if (id(d.id, "ON") && d.init?.type === "ObjectExpression") on = d.init;
	if (!on) throw Error("ON core object missing");
	const methods = {};
	for (const p of on.properties) {
		const name = propKey(p);
		if (!["emit", "reduce", "first"].includes(name)) continue;
		const calls = [];
		walk(p.value, (n) => {
			if (
				n.type === "CallExpression" &&
				n.callee.type === "MemberExpression" &&
				id(n.callee.object, "h") &&
				key(n.callee) === "fn"
			)
				calls.push(n.arguments);
		});
		if (calls.length !== 1 || calls[0].some((a) => a.type === "SpreadElement"))
			throw Error("unknown ON dispatch shape: " + name);
		methods[name] = {
			capacity: calls[0].length,
			dispatch_params: calls[0].map((a) =>
				a.type === "Identifier" ? a.name : "expression",
			),
			line: p.loc.start.line,
		};
	}
	if (Object.keys(methods).length !== 3) throw Error("incomplete ON methods");
	const literal = code.slice(on.start, on.end);
	return {
		methods,
		object_source: literal,
		hash: sha(literal),
		dedupe_by_event_id: literal.includes(
			"if(id&&L.some(h=>h.id===id))return fn",
		),
		descending_priority: literal.includes("L.sort((a,b)=>b.p-a.p)"),
		off_id_or_handler: literal.includes("h.id===k||h.fn===k"),
	};
}
function shape(n, depth = 0) {
	if (!n) return { type: "undefined_or_missing" };
	switch (n.type) {
		case "Literal":
			return {
				type: n.value === null ? "null" : n.regex ? "regexp" : typeof n.value,
			};
		case "Identifier":
			return {
				type: n.name === "undefined" ? "undefined" : "identifier",
				name: n.name === "undefined" ? undefined : n.name,
			};
		case "ObjectExpression":
			return {
				type: "object",
				fields:
					depth < 2
						? n.properties
								.slice(0, 20)
								.map((p) =>
									p.type === "SpreadElement"
										? { name: "…", type: "spread" }
										: {
												name: propKey(p) || "<dynamic>",
												...shape(p.value, depth + 1),
											},
								)
						: [],
			};
		case "ArrayExpression":
			return { type: "array", length: n.elements.length };
		case "UnaryExpression":
			return {
				type:
					n.operator === "!"
						? "boolean"
						: ["-", "+", "~"].includes(n.operator)
							? "number"
							: "expression",
			};
		case "ConditionalExpression":
			return {
				type: "conditional",
				branches: [
					shape(n.consequent, depth + 1),
					shape(n.alternate, depth + 1),
				],
			};
		case "TemplateLiteral":
			return { type: "string" };
		case "SpreadElement":
			return { type: "spread" };
		default:
			return { type: "expression" };
	}
}
function params(fn, scope) {
	if (!isFn(fn)) return null;
	const out = fn.params.map((p) => {
		const optional = p.type === "AssignmentPattern",
			rest = p.type === "RestElement",
			q = optional ? p.left : rest ? p.argument : p;
		return {
			name: q.type === "Identifier" ? q.name : null,
			shape:
				q.type === "ObjectPattern"
					? "object_pattern"
					: q.type === "ArrayPattern"
						? "array_pattern"
						: "opaque",
			fields:
				q.type === "ObjectPattern"
					? q.properties.map((x) =>
							x.type === "RestElement" ? "…" : propKey(x) || "<dynamic>",
						)
					: [],
			optional,
			rest,
		};
	});
	const required = out.reduce(
		(last, x, i) => (!x.optional && !x.rest ? i + 1 : last),
		0,
	);
	let usedRequired = 0;
	for (let i = 0; i < out.length; i++) {
		const x = out[i];
		if (x.optional || x.rest) continue;
		let used = x.shape !== "opaque" || !scope;
		if (x.name && scope) {
			const p = fn.params[i],
				binding = scope.binding(p, x.name);
			walk(fn.body, (n, parent, edge) => {
				if (
					n.type !== "Identifier" ||
					n.name !== x.name ||
					scope.binding(n, x.name) !== binding
				)
					return;
				if (
					parent?.type === "MemberExpression" &&
					edge === "property" &&
					!parent.computed
				)
					return;
				if (
					parent?.type === "Property" &&
					edge === "key" &&
					!parent.computed &&
					!parent.shorthand
				)
					return;
				if (parent?.type === "VariableDeclarator" && edge === "id") return;
				if (
					(parent?.type === "FunctionDeclaration" ||
						parent?.type === "FunctionExpression") &&
					edge === "id"
				)
					return;
				used = true;
			});
		}
		x.required_use = used;
		if (used) usedRequired = i + 1;
	}
	return {
		required_prefix: required,
		used_required_prefix: usedRequired,
		declared: out.length,
		rest: out.some((x) => x.rest),
		params: out,
	};
}
function analyze(input, core, acorn = parser()) {
	const eventMap = new Map(),
		dynamic = {
			event_names: 0,
			listener_ids: 0,
			listener_callbacks: 0,
			priority_values: 0,
			spread_payload: 0,
			shadowed_ON: 0,
		},
		findings = [];
	const event = (name) => {
		let r = eventMap.get(name);
		if (!r) {
			r = { name, emitters: [], listeners: [], removals: [], queries: [] };
			eventMap.set(name, r);
		}
		return r;
	};
	const inventory = readModules(
		input,
		/\bON\b/,
		({ file, ast, scope }) => {
			walk(ast, (n) => {
				if (
					n.type !== "CallExpression" ||
					n.callee?.type !== "MemberExpression" ||
					!id(n.callee.object, "ON")
				)
					return;
				const method = key(n.callee);
				if (!["add", "off", "has", "emit", "reduce", "first"].includes(method))
					return;
				const binding = scope.binding(n.callee.object, "ON");
				if (binding && binding !== scope.root) {
					dynamic.shadowed_ON++;
					return;
				}
				const name = string(n.arguments[0]);
				if (name === null) {
					dynamic.event_names++;
					return;
				}
				const row = { file, line: n.loc.start.line, nested: scope.nested(n) },
					r = event(name);
				if (method === "add") {
					const callback = params(n.arguments[1], scope),
						priority = num(n.arguments[2]),
						identity = string(n.arguments[3]);
					if (!callback) dynamic.listener_callbacks++;
					if (n.arguments[2] && priority === null) dynamic.priority_values++;
					if (n.arguments[3] && identity === null) dynamic.listener_ids++;
					r.listeners.push({
						...row,
						id: identity,
						id_kind:
							identity !== null
								? "literal"
								: n.arguments[3]
									? "dynamic"
									: "absent",
						priority,
						priority_kind:
							priority !== null
								? "literal"
								: n.arguments[2]
									? "dynamic"
									: "default",
						callback,
					});
				} else if (method === "off")
					r.removals.push({
						...row,
						id: string(n.arguments[1]),
						handler: scope.symbol(n.arguments[1]),
					});
				else if (method === "has") r.queries.push(row);
				else {
					const args = n.arguments.slice(1),
						spread = args.some((x) => x.type === "SpreadElement");
					if (spread) dynamic.spread_payload++;
					r.emitters.push({
						...row,
						method,
						arity: spread ? null : args.length,
						payload: args.map((x) => shape(x)),
					});
				}
			});
		},
		acorn,
	);
	for (const r of eventMap.values()) {
		const ownership = new Map();
		for (const l of r.listeners)
			if (l.id) {
				const entries = ownership.get(l.id) || [];
				entries.push(l);
				ownership.set(l.id, entries);
			}
		r.owners = [...ownership]
			.map(([id, entries]) => ({
				id,
				files: [...new Set(entries.map((x) => x.file))].sort(),
				registrations: entries.length,
				explicit_removal_seen: r.removals.some((x) => x.id === id),
			}))
			.sort((a, b) => a.id.localeCompare(b.id));
		for (const o of r.owners)
			if (o.files.length > 1)
				findings.push({
					kind: "duplicate_id_candidate",
					event: r.name,
					id: o.id,
					files: o.files,
					severity: "review",
					reason:
						"same event literal ID across modules; mutually exclusive paths remain possible",
				});
		const capacities = [
			...new Set(
				r.emitters
					.map((e) => core.methods[e.method]?.capacity)
					.filter((n) => typeof n === "number"),
			),
		];
		const staticArities = [
			...new Set(
				r.emitters.map((e) => e.arity).filter((n) => typeof n === "number"),
			),
		].sort((a, b) => a - b);
		r.dispatch_capacities = capacities.sort((a, b) => a - b);
		r.observed_payload_arities = staticArities;
		if (staticArities.length > 1)
			findings.push({
				kind: "payload_arity_variants",
				event: r.name,
				arities: staticArities,
				severity: "review",
				files: [...new Set(r.emitters.map((x) => x.file))].sort(),
			});
		for (const e of r.emitters)
			if (e.arity !== null && e.arity > core.methods[e.method].capacity)
				findings.push({
					kind: "emitter_exceeds_dispatch_capacity",
					event: r.name,
					file: e.file,
					line: e.line,
					method: e.method,
					arity: e.arity,
					capacity: core.methods[e.method].capacity,
					severity: "high",
				});
		if (capacities.length)
			for (const l of r.listeners) {
				if (
					l.callback &&
					l.callback.used_required_prefix > Math.max(...capacities)
				)
					findings.push({
						kind: "listener_exceeds_all_dispatch_capacities",
						event: r.name,
						file: l.file,
						line: l.line,
						id: l.id,
						required: l.callback.used_required_prefix,
						capacities,
						severity: "review",
					});
				else if (
					l.callback &&
					staticArities.length &&
					l.callback.used_required_prefix > Math.min(...staticArities)
				)
					findings.push({
						kind: "listener_may_receive_missing_argument",
						event: r.name,
						file: l.file,
						line: l.line,
						id: l.id,
						required: l.callback.used_required_prefix,
						observed_arities: staticArities,
						severity: "review",
					});
			}
	}
	const declaredUnused = [];
	for (const r of eventMap.values()) {
		const ar = r.observed_payload_arities;
		if (ar.length)
			for (const l of r.listeners) {
				if (
					l.callback &&
					l.callback.required_prefix > Math.min(...ar) &&
					l.callback.used_required_prefix <= Math.min(...ar)
				)
					declaredUnused.push({
						event: r.name,
						file: l.file,
						line: l.line,
						id: l.id,
						declared: l.callback.required_prefix,
						used: l.callback.used_required_prefix,
						observed_arities: ar,
					});
			}
	}
	const events = [...eventMap.values()].sort((a, b) =>
		a.name.localeCompare(b.name),
	);
	findings.sort((a, b) =>
		(a.kind + " " + a.event + " " + (a.file || "")).localeCompare(
			b.kind + " " + b.event + " " + (b.file || ""),
		),
	);
	return {
		schema: 1,
		kind: "ash-event-contracts",
		status: inventory.summary.parse_errors
			? "INCOMPLETE"
			: "STATIC_CONTRACT_INVENTORY",
		core: {
			methods: core.methods,
			sha256: core.hash,
			dedupe_by_event_id: core.dedupe_by_event_id,
			descending_priority: core.descending_priority,
			off_id_or_handler: core.off_id_or_handler,
		},
		summary: {
			...inventory.summary,
			events: events.length,
			listeners: events.reduce((n, r) => n + r.listeners.length, 0),
			emitters: events.reduce((n, r) => n + r.emitters.length, 0),
			removals: events.reduce((n, r) => n + r.removals.length, 0),
			queries: events.reduce((n, r) => n + r.queries.length, 0),
			literal_owners: events.reduce((n, r) => n + r.owners.length, 0),
			high_findings: findings.filter((x) => x.severity === "high").length,
			review_findings: findings.filter((x) => x.severity === "review").length,
			declared_extra_unused: declaredUnused.length,
			dynamic,
		},
		events,
		findings,
		declared_extra_unused: declaredUnused,
		parse_errors: inventory.errors,
		limits: [
			"Static direct ON calls only. Dynamic event names, IDs, callbacks and spread payloads are separately unknown.",
			"Priority and event-local identity ownership are inventory, not distributed file/symbol lock or runtime registration policy.",
			"Payload arity/type shape does not validate object field semantics or listener side effects. Review variants before modification.",
			"No game mutation; no live telemetry or FPS claim.",
		],
	};
}
function main(argv) {
	const a = cliArgs(argv);
	const root = path.resolve(a.root);
	const core = coreDefinition(fs.readFileSync(path.join(root, CORE), "utf8"));
	const report = analyze(sourceFiles(root), core);
	writeReport(report, a.out);
	return report.status === "INCOMPLETE" ? 1 : 0;
}
module.exports = { CORE, coreDefinition, analyze, params, shape };
if (require.main === module) {
	try {
		process.exitCode = main(process.argv.slice(2));
	} catch (e) {
		console.error(e.message);
		process.exitCode = 2;
	}
}
