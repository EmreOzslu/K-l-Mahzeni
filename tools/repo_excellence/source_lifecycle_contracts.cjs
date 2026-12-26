#!/usr/bin/env node
"use strict";
const path = require("node:path");
const {
	sourceFiles,
	key,
	propKey,
	string,
	isFn,
	children,
	readModules,
	walk,
	writeReport,
	cliArgs,
} = require("./source_scope_tools.cjs");
const TIMER_ADD = new Set([
	"setTimeout",
	"setInterval",
	"requestAnimationFrame",
]);
const TIMER_REMOVE = new Set([
	"clearTimeout",
	"clearInterval",
	"cancelAnimationFrame",
]);
const LIFE = new Set([
	"init",
	"initialize",
	"start",
	"update",
	"tick",
	"stop",
	"reset",
	"dispose",
	"destroy",
	"clear",
	"cancel",
	"teardown",
	"cleanup",
]);
const acquisition = new Set(["init", "initialize", "start"]);
const ticking = new Set(["update", "tick"]);
const release = new Set([
	"stop",
	"reset",
	"dispose",
	"destroy",
	"clear",
	"cancel",
	"teardown",
	"cleanup",
]);
function api(n, scope) {
	if (n?.type === "Identifier") {
		const b = scope.binding(n, n.name);
		return b && b !== scope.root ? null : n.name;
	}
	if (
		n?.type === "MemberExpression" &&
		["global:window", "global:globalThis"].includes(scope.symbol(n.object))
	)
		return key(n);
	return null;
}
function target(n, scope) {
	if (
		n?.type === "Identifier" &&
		["addEventListener", "removeEventListener"].includes(n.name)
	) {
		const b = scope.binding(n, n.name);
		return b && b !== scope.root
			? null
			: { name: n.name, target: "global:window" };
	}
	if (
		n?.type === "MemberExpression" &&
		["addEventListener", "removeEventListener"].includes(key(n))
	)
		return { name: key(n), target: scope.symbol(n.object) };
	return null;
}
function literalBool(n) {
	return n?.type === "Literal" && typeof n.value === "boolean" ? n.value : null;
}
function options(n, scope) {
	if (!n) return { capture: false, once: false, signal: false };
	const b = literalBool(n);
	if (b !== null) return { capture: b, once: false, signal: false };
	if (
		n.type === "ObjectExpression" &&
		!n.properties.some(
			(p) =>
				p.type === "SpreadElement" || (p.computed && p.key.type !== "Literal"),
		)
	) {
		const p = new Map(
			n.properties
				.filter((p) => p.type === "Property")
				.map((p) => [propKey(p), p.value]),
		);
		return {
			capture: p.has("capture") ? literalBool(p.get("capture")) : false,
			once: p.has("once") ? literalBool(p.get("once")) : false,
			signal: p.has("signal")
				? !(
						["Literal", "Identifier"].includes(p.get("signal")?.type) &&
						(p.get("signal")?.value === null ||
							p.get("signal")?.name === "undefined")
					)
				: false,
		};
	}
	return {
		capture: null,
		once: null,
		signal: null,
		options_symbol: scope.symbol(n),
	};
}
function timerHandle(parent, edge, scope) {
	if (parent?.type === "VariableDeclarator" && edge === "init")
		return scope.symbol(parent.id);
	if (
		parent?.type === "AssignmentExpression" &&
		edge === "right" &&
		parent.operator === "="
	)
		return scope.symbol(parent.left);
	return null;
}
function lifecycleObjects(n) {
	if (n?.type === "ObjectExpression") return [n];
	if (n?.type !== "CallExpression" || !isFn(n.callee)) return [];
	if (n.callee.body?.type === "ObjectExpression") return [n.callee.body];
	const ret = [];
	const visit = (x) => {
		if (x !== n.callee && isFn(x)) return;
		if (x.type === "ReturnStatement" && x.argument?.type === "ObjectExpression")
			ret.push(x.argument);
		for (const [, c] of children(x)) visit(c);
	};
	visit(n.callee);
	return ret;
}
function matchingTimer(add, rem) {
	if (add.api === "requestAnimationFrame")
		return rem.api === "cancelAnimationFrame";
	return rem.api === "clearInterval" || rem.api === "clearTimeout";
}
function listenerBase(x) {
	return x.target && x.event !== null && x.handler
		? JSON.stringify([x.target, x.event, x.handler])
		: null;
}
function analyze(input) {
	const listenerAdds = [],
		listenerRemoves = [],
		timerAdds = [],
		timerRemoves = [],
		objects = [],
		parameterAliases = new Map(),
		dynamic = {
			event_name: 0,
			listener_target: 0,
			handler_identity: 0,
			capture: 0,
			timer_add_no_handle: 0,
			timer_remove_no_handle: 0,
		};
	const inv = readModules(
		input,
		/\b(?:addEventListener|removeEventListener|setTimeout|setInterval|clearTimeout|clearInterval|requestAnimationFrame|cancelAnimationFrame|init|initialize|start|dispose|reset|cleanup|teardown|destroy|cancel|stop)\b/,
		({ file, ast, scope }) => {
			const defs = new Map(),
				calls = [];
			walk(ast, (n, parent, edge) => {
				const named =
					n.type === "FunctionDeclaration" && n.id
						? [scope.symbol(n.id), n]
						: n.type === "VariableDeclarator" &&
								n.id?.type === "Identifier" &&
								isFn(n.init)
							? [scope.symbol(n.id), n.init]
							: null;
				if (named?.[0])
					defs.set(
						named[0],
						named[1].params.map((p) =>
							p.type === "Identifier" ? scope.symbol(p) : null,
						),
					);
				if (n.type === "CallExpression" && n.callee?.type === "Identifier")
					calls.push({
						callee: scope.symbol(n.callee),
						args: n.arguments.map((a) => scope.symbol(a)),
					});
				if (n.type === "VariableDeclarator" && n.id?.type === "Identifier")
					for (const obj of lifecycleObjects(n.init)) {
						const props = obj.properties
							.filter((p) => p.type === "Property")
							.map((p) => ({
								name: propKey(p),
								line: p.loc.start.line,
								shape: isFn(p.value)
									? "function"
									: p.value.type === "Identifier"
										? "reference"
										: "expression",
							}))
							.filter((p) => LIFE.has(p.name) && p.shape !== "expression");
						if (props.length > 0) {
							const names = props.map((p) => p.name);
							objects.push({
								file,
								line: n.loc.start.line,
								owner: n.id.name,
								methods: props,
								has_acquire: names.some((k) => acquisition.has(k)),
								has_tick: names.some((k) => ticking.has(k)),
								has_release: names.some((k) => release.has(k)),
							});
						}
					}
				if (n.type !== "CallExpression") return;
				const row = { file, line: n.loc.start.line, nested: scope.nested(n) };
				const a = api(n.callee, scope);
				if (TIMER_ADD.has(a)) {
					const handle = timerHandle(parent, edge, scope);
					if (!handle) dynamic.timer_add_no_handle++;
					timerAdds.push({ ...row, api: a, handle });
				} else if (TIMER_REMOVE.has(a)) {
					const handle = scope.symbol(n.arguments[0]);
					if (!handle) dynamic.timer_remove_no_handle++;
					timerRemoves.push({ ...row, api: a, handle });
				}
				const t = target(n.callee, scope);
				if (!t) return;
				const event = string(n.arguments[0]),
					handler = scope.symbol(n.arguments[1]),
					o = options(n.arguments[2], scope);
				if (event === null) dynamic.event_name++;
				if (!t.target) dynamic.listener_target++;
				if (!handler) dynamic.handler_identity++;
				if (o.capture === null) dynamic.capture++;
				const entry = {
					...row,
					target: t.target,
					event,
					handler,
					handler_shape: isFn(n.arguments[1])
						? "inline"
						: handler
							? "reference"
							: "dynamic",
					...o,
				};
				if (t.name === "addEventListener") listenerAdds.push(entry);
				else listenerRemoves.push(entry);
			});
			for (const call of calls) {
				const ps = defs.get(call.callee);
				if (!ps) continue;
				for (let i = 0; i < ps.length; i++) {
					const p = ps[i],
						arg = call.args[i];
					if (!p || !arg || p === arg) continue;
					const a = parameterAliases.get(p) || new Set();
					if (a.size < 16) a.add(arg);
					parameterAliases.set(p, a);
				}
			}
		},
	);
	const variantSymbols = (symbol) => {
		const out = [];
		if (!symbol) return out;
		for (const [param, args] of parameterAliases) {
			if (symbol === param || symbol.startsWith(param + "."))
				for (const arg of args) out.push(arg + symbol.slice(param.length));
			if (out.length > 32) return out.slice(0, 32);
		}
		return [...new Set(out)];
	};
	const listeners = [];
	const timerRows = [];
	const mismatches = [];
	// Exact same lexical/global symbol and event/target/capture. Static co-presence, not executed ordering.
	const remIndex = new Map();
	for (const r of listenerRemoves) {
		const variants = [r];
		for (const h of variantSymbols(r.handler))
			variants.push({ ...r, handler: h, via_parameter: true });
		for (const t of variantSymbols(r.target))
			variants.push({ ...r, target: t, via_parameter: true });
		for (const v of variants) {
			const k = listenerBase(v);
			if (!k) continue;
			const list = remIndex.get(k) || [];
			list.push(v);
			remIndex.set(k, list);
		}
	}
	for (const add of listenerAdds) {
		const k = listenerBase(add),
			rem = k ? remIndex.get(k) || [] : [],
			same = rem.filter(
				(r) =>
					r.capture !== null &&
					add.capture !== null &&
					r.capture === add.capture &&
					r.file === add.file,
			),
			cross = rem.filter(
				(r) =>
					r.capture !== null &&
					add.capture !== null &&
					r.capture === add.capture &&
					r.file !== add.file,
			),
			wrong = rem.filter(
				(r) =>
					r.file === add.file &&
					r.capture !== null &&
					add.capture !== null &&
					r.capture !== add.capture,
			);
		let status = "unresolved_registration";
		if (add.once === true) status = "once_option";
		else if (add.signal) status = "signal_option";
		else if (same.some((r) => !r.via_parameter))
			status = "same_file_remove_candidate";
		else if (same.length) status = "parameter_alias_remove_candidate";
		else if (cross.length) status = "cross_file_remove_candidate";
		else if (wrong.length) {
			status = "capture_mismatch_candidate";
			mismatches.push({
				file: add.file,
				line: add.line,
				event: add.event,
				add_capture: add.capture,
				removals: wrong.map((r) => ({
					line: r.line,
					capture: r.capture,
					via_parameter: !!r.via_parameter,
				})),
			});
		} else if (add.handler_shape === "inline")
			status = "inline_lifetime_unknown";
		else if (k && add.capture !== null) status = "no_static_remove_seen";
		listeners.push({
			...add,
			status,
			matching_removals: [...same, ...cross].map((r) => ({
				file: r.file,
				line: r.line,
				capture: r.capture,
				via_parameter: !!r.via_parameter,
			})),
		});
	}
	const timerIndex = new Map();
	for (const r of timerRemoves) {
		if (!r.handle) continue;
		for (const v of [
			r,
			...variantSymbols(r.handle).map((h) => ({
				...r,
				handle: h,
				via_parameter: true,
			})),
		]) {
			const l = timerIndex.get(v.handle) || [];
			l.push(v);
			timerIndex.set(v.handle, l);
		}
	}
	for (const add of timerAdds) {
		const rs = add.handle
				? (timerIndex.get(add.handle) || []).filter((r) =>
						matchingTimer(add, r),
					)
				: [],
			same = rs.filter((r) => r.file === add.file),
			cross = rs.filter((r) => r.file !== add.file);
		const status = same.some((r) => !r.via_parameter)
			? "same_file_cancel_candidate"
			: same.length
				? "parameter_alias_cancel_candidate"
				: cross.length
					? "cross_file_cancel_candidate"
					: add.api === "setTimeout"
						? "one_shot_no_static_cancel"
						: add.api === "requestAnimationFrame"
							? "frame_lifetime_unknown"
							: add.handle
								? "interval_no_static_cancel"
								: "interval_handle_unknown";
		timerRows.push({
			...add,
			status,
			cancel_sites: rs.map((r) => ({
				file: r.file,
				line: r.line,
				api: r.api,
				via_parameter: !!r.via_parameter,
			})),
		});
	}
	const histogram = (rows) => {
		const c = {};
		for (const row of rows) c[row.status] = (c[row.status] || 0) + 1;
		return c;
	};
	return {
		schema: 1,
		kind: "ash-source-lifecycle-contracts",
		status: inv.summary.parse_errors
			? "INCOMPLETE"
			: "STATIC_LIFECYCLE_INVENTORY",
		summary: {
			...inv.summary,
			listener_adds: listenerAdds.length,
			listener_removes: listenerRemoves.length,
			timer_adds: timerAdds.length,
			timer_removes: timerRemoves.length,
			listener_status: histogram(listeners),
			timer_status: histogram(timerRows),
			lifecycle_objects: objects.length,
			acquire_and_release: objects.filter((x) => x.has_acquire && x.has_release)
				.length,
			acquire_without_static_release: objects.filter(
				(x) => x.has_acquire && !x.has_release,
			).length,
			capture_mismatch_candidates: mismatches.length,
			parameter_aliases: parameterAliases.size,
			dynamic,
		},
		listeners,
		timers: timerRows,
		listener_remove_sites: listenerRemoves,
		timer_remove_sites: timerRemoves,
		lifecycle_objects: objects,
		capture_mismatch_candidates: mismatches,
		parse_errors: inv.errors,
		limits: [
			"Static source co-presence only, not proof of execution order, event registration count, leaks, or cleanup. One-shot timers, signals, page-lifetime listeners and RAF loops can be intentional.",
			"Timer handles and callbacks are exact lexical binding or one-level direct-call parameter alias candidates. Dynamic callback generation, aliases, dynamic targets, spreads, returned/distributed registrations and runtime AbortController behavior are unknown.",
			"Lifecycle object method names/returned object shape are advisory, not injected mandatory game lifecycle contracts. No runtime source mutation.",
		],
	};
}
function main(argv) {
	const a = cliArgs(argv);
	const r = analyze(sourceFiles(path.resolve(a.root)));
	writeReport(r, a.out);
	return r.status === "INCOMPLETE" ? 1 : 0;
}
module.exports = { analyze, options, matchingTimer };
if (require.main === module) {
	try {
		process.exitCode = main(process.argv.slice(2));
	} catch (e) {
		console.error(e.message);
		process.exitCode = 2;
	}
}
