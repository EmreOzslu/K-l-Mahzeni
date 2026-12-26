#!/usr/bin/env node
"use strict";
// Offline, read-only AST inventory for Ashbelow's single concatenated JS scope.
// Acorn is deliberately an optional, pinned development-only parser, never bundled into the game.
const fs = require("node:fs"),
	path = require("node:path"),
	crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");
const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");
const isFn = (n) =>
	n &&
	/^(?:FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/.test(
		n.type,
	);
const kids = (n) =>
	Object.entries(n).flatMap(([k, v]) =>
		Array.isArray(v)
			? v.filter((x) => x && typeof x.type === "string").map((x) => [k, x])
			: v && typeof v.type === "string"
				? [[k, v]]
				: [],
	);
const str = (n) =>
	n?.type === "Literal" && typeof n.value === "string" ? n.value : null;
const member = (n, a, b) =>
	n?.type === "MemberExpression" &&
	n.object.type === "Identifier" &&
	n.object.name === a &&
	(n.computed ? str(n.property) : n.property.name) === b;
function pattern(n) {
	if (!n) return [];
	switch (n.type) {
		case "Identifier":
			return [n.name];
		case "RestElement":
			return pattern(n.argument);
		case "AssignmentPattern":
			return pattern(n.left);
		case "ArrayPattern":
			return n.elements.flatMap(pattern);
		case "ObjectPattern":
			return n.properties.flatMap((p) =>
				p.type === "RestElement" ? pattern(p.argument) : pattern(p.value),
			);
		default:
			return [];
	}
}
function parser() {
	const acorn = require(
		process.env.ASH_ACORN_PATH ||
			path.join(__dirname, "source_tools", "node_modules", "acorn"),
	);
	if (acorn.version !== "8.15.0")
		throw Error(
			"Acorn 8.15.0 gerekli; ASH_ACORN_PATH ile sabitlenmiş modülü gösterin",
		);
	return acorn;
}
function sourceList(root) {
	const py =
		'import sys;sys.path.insert(0,sys.argv[1]+"/tools");import srcmap;import json;print(json.dumps(srcmap.js_modules(sys.argv[1])))';
	return JSON.parse(
		execFileSync(process.env.PYTHON || "python3", ["-c", py, root], {
			encoding: "utf8",
		}),
	);
}
function analyze(input, acorn = parser()) {
	const mods = [],
		global = new Map(),
		issues = [],
		events = [],
		mutations = [],
		duplicate = new Map(),
		skipped = [];
	const loc = (m, n) => ({ file: m.file, line: n.loc.start.line });
	const issue = (kind, severity, symbol, where, detail) =>
		issues.push({ kind, severity, symbol, where, detail });
	const own = (scope, name, decl) => {
		const a = scope.bindings.get(name) || [];
		a.push(decl);
		scope.bindings.set(name, a);
	};
	function scopeOf(parent, kind, node) {
		return { parent, kind, node, bindings: new Map() };
	}
	function nearestVar(s) {
		while (s.parent && s.kind !== "function") s = s.parent;
		return s;
	}
	function resolve(s, name) {
		while (s) {
			if (s.bindings.has(name))
				return { scope: s, decls: s.bindings.get(name) };
			s = s.parent;
		}
		return null;
	}
	function ancestorScope(s, t) {
		while (s) {
			if (s === t) return true;
			s = s.parent;
		}
		return false;
	}
	function initScopes(m) {
		const root = scopeOf(null, "program", m.ast),
			scopes = new WeakMap(),
			declarations = new Set();
		function bind(p, s, d) {
			for (const id of pattern(p)) own(s, id, d);
			function tag(n) {
				if (!n) return;
				switch (n.type) {
					case "Identifier":
						declarations.add(n);
						break;
					case "RestElement":
						tag(n.argument);
						break;
					case "AssignmentPattern":
						tag(n.left);
						break;
					case "ArrayPattern":
						n.elements.forEach(tag);
						break;
					case "ObjectPattern":
						n.properties.forEach((p) => {
							tag(p.type === "RestElement" ? p.argument : p.value);
						});
						break;
				}
			}
			tag(p);
		}
		function visit(n, s) {
			let cur = s;
			if (n.type === "FunctionDeclaration" && n.id) bind(n.id, s, n);
			if (n.type === "ClassDeclaration" && n.id) bind(n.id, s, n);
			if (isFn(n)) {
				cur = scopeOf(s, "function", n);
				if (n.type === "FunctionExpression" && n.id) bind(n.id, cur, n);
				for (const p of n.params) bind(p, cur, n);
			} else if (
				n.type === "BlockStatement" ||
				n.type === "CatchClause" ||
				n.type === "SwitchStatement" ||
				/^For(?:In|Of)?Statement$/.test(n.type) ||
				n.type === "ClassBody"
			)
				cur = scopeOf(s, "block", n);
			if (n.type === "CatchClause") bind(n.param, cur, n);
			if (n.type === "VariableDeclaration")
				for (const d of n.declarations)
					bind(d.id, n.kind === "var" ? nearestVar(cur) : cur, d);
			if (n.type === "ImportDeclaration")
				for (const spec of n.specifiers) bind(spec.local, cur, spec);
			scopes.set(n, cur);
			for (const [, c] of kids(n)) visit(c, cur);
		}
		visit(m.ast, root);
		m.root = root;
		m.scopes = scopes;
		m.declarations = declarations;
	}
	for (const { file, code } of input) {
		if (file.startsWith("src/js/veri/") || file.includes("/veri/")) {
			skipped.push({ file, reason: "embedded data module" });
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
		} catch (scriptErr) {
			try {
				ast = acorn.parse(code, {
					ecmaVersion: "latest",
					sourceType: "module",
					locations: true,
				});
			} catch {
				issue(
					"parse_error",
					"high",
					file,
					[{ file, line: scriptErr.loc?.line || 0 }],
					"Both script and module parsing failed",
				);
				continue;
			}
		}
		const m = {
			file,
			code,
			ast,
			bytes: Buffer.byteLength(code),
			dependencies: new Map(),
			explicitImports: [],
			topLevel: [],
			lifecycle: [],
		};
		initScopes(m);
		mods.push(m);
		for (const [name, decls] of m.root.bindings) {
			for (const d of decls) {
				const item = { name, ...loc(m, d), kind: d.type };
				m.topLevel.push(item);
				const a = global.get(name) || [];
				a.push(item);
				global.set(name, a);
			}
		}
	}
	for (const [name, decls] of global) {
		if (new Set(decls.map((d) => d.file)).size > 1)
			issue(
				"duplicate_top_level",
				"high",
				name,
				decls,
				"Concatenated shared scope: multiple modules own this declaration",
			);
	}
	function reference(n, p, key, m) {
		if (n.type !== "Identifier" || m.declarations.has(n) || !p) return false;
		if (
			(p.type === "MemberExpression" ||
				p.type === "OptionalMemberExpression") &&
			key === "property" &&
			!p.computed
		)
			return false;
		if (
			/^(?:Property|MethodDefinition|PropertyDefinition)$/.test(p.type) &&
			key === "key" &&
			!p.computed &&
			!p.shorthand
		)
			return false;
		if (
			/^(?:LabeledStatement|BreakStatement|ContinueStatement)$/.test(p.type) &&
			key === "label"
		)
			return false;
		if (p.type.startsWith("Import") || p.type === "ExportSpecifier")
			return false;
		return true;
	}
	function normalized(n) {
		if (Array.isArray(n)) return n.map(normalized);
		if (n && typeof n === "object")
			return Object.fromEntries(
				Object.entries(n)
					.filter(([k]) => !["start", "end", "loc", "raw"].includes(k))
					.map(([k, v]) => [k, normalized(v)]),
			);
		if (typeof n === "bigint") return String(n) + "n";
		if (typeof n === "string" && n.length > 1024) return sha(n);
		return n;
	}
	function staticTarget(n) {
		if (n?.type === "Identifier") return n.name;
		if (
			n?.type === "MemberExpression" &&
			["window", "globalThis"].includes(n.object.name)
		)
			return n.computed ? str(n.property) : n.property.name;
		return null;
	}
	function aliasOf(n, target) {
		if (n?.type === "Identifier") return n.name === target;
		if (n?.type === "ConditionalExpression")
			return aliasOf(n.consequent, target) || aliasOf(n.alternate, target);
		return false;
	}
	function hasFnScope(s) {
		while (s) {
			if (s.kind === "function") return true;
			s = s.parent;
		}
		return false;
	}
	for (const m of mods) {
		const writes = [];
		const use = (n, parent, key) => {
			const s = m.scopes.get(n);
			if (reference(n, parent, key, m)) {
				const binding = resolve(s, n.name),
					owners = global.get(n.name) || [];
				if (!binding || binding.scope === m.root) {
					for (const o of owners) {
						if (o.file === m.file) continue;
						const d = m.dependencies.get(o.file) || {
							symbols: new Set(),
							initialization: false,
						};
						d.symbols.add(n.name);
						if (!hasFnScope(s)) d.initialization = true;
						m.dependencies.set(o.file, d);
					}
				}
			}
			if (n.type === "ImportDeclaration")
				m.explicitImports.push({ path: str(n.source), line: n.loc.start.line });
			if (n.type === "AssignmentExpression" || n.type === "UpdateExpression") {
				const lhs = n.left || n.argument,
					target = staticTarget(lhs);
				if (target) {
					const binding = resolve(s, target),
						explicit = lhs.type === "MemberExpression";
					if (explicit || !binding || binding.scope === m.root) {
						const owners = global.get(target) || [];
						const item = {
							target,
							...loc(m, n),
							nested: hasFnScope(s),
							type: n.type,
							explicit,
							known: owners.length > 0,
							kind: null,
						};
						writes.push(item);
						if (
							n.operator === "=" &&
							isFn(n.right) &&
							owners.some((o) => o.file !== m.file)
						) {
							let retained = false;
							const search = (x, p, k) => {
								if (reference(x, p, k, m)) {
									const b = resolve(m.scopes.get(x), x.name);
									if (
										b &&
										ancestorScope(s, b.scope) &&
										b.decls.some(
											(d) =>
												d.type === "VariableDeclarator" &&
												d.start < n.start &&
												aliasOf(d.init, target),
										)
									)
										retained = true;
								}
								for (const [ck, c] of kids(x)) search(c, x, ck);
							};
							search(n.right, null, "");
							const lineStart = m.code.lastIndexOf(
									"\n",
									m.code.lastIndexOf("\n", n.start - 1) - 1,
								),
								lineEnd = m.code.indexOf("\n", n.end);
							const intentional = m.code
								.slice(
									Math.max(0, lineStart),
									lineEnd < 0 ? m.code.length : lineEnd,
								)
								.includes("hooks:kasıtlı");
							item.kind = retained
								? "wrapper"
								: intentional
									? "intentional_replacement"
									: "replacement_candidate";
							if (!retained && !intentional)
								issue(
									"function_replacement_candidate",
									"review",
									target,
									[...owners.filter((o) => o.file !== m.file), loc(m, n)],
									"No prior implementation alias referenced in replacement; review IIFE/dynamic control flow before action",
								);
						} else if (!item.known && !explicit && !item.nested)
							issue(
								"unknown_top_level_write",
								"review",
								target,
								[loc(m, n)],
								"No declaration in parsed source set; may be an external/vendor or skipped data symbol",
							);
					}
				}
			}
			if (n.type === "CallExpression") {
				const method = ["add", "off", "emit", "reduce", "first"].find((x) =>
					member(n.callee, "ON", x),
				);
				if (method) {
					const event = str(n.arguments[0]);
					if (event !== null) {
						const id =
							method === "add"
								? str(n.arguments[3])
								: method === "off"
									? str(n.arguments[1])
									: null;
						const priority =
							method === "add" &&
							n.arguments[2]?.type === "Literal" &&
							typeof n.arguments[2].value === "number"
								? n.arguments[2].value
								: null;
						events.push({ method, event, id, priority, ...loc(m, n) });
					}
				}
			}
			if (isFn(n) && n.body && n.body.end - n.body.start >= 420) {
				const form = JSON.stringify(normalized(n.body)),
					h = sha(form),
					a = duplicate.get(h) || [];
				a.push({
					...loc(m, n),
					name:
						n.id?.name ||
						parent?.id?.name ||
						parent?.key?.name ||
						"(anonymous)",
				});
				duplicate.set(h, a);
			}
			for (const [ck, c] of kids(n)) use(c, n, ck);
		};
		use(m.ast, null, "");
		mutations.push(...writes);
		m.lifecycle = m.topLevel
			.filter((x) => /^(?:init|update|reset|dispose)/i.test(x.name))
			.map((x) => x.name);
	}
	const eventOwners = new Map();
	for (const e of events) {
		if (e.method === "add" && e.id) {
			const key = e.event + "\0" + e.id;
			const a = eventOwners.get(key) || [];
			a.push(e);
			eventOwners.set(key, a);
		}
	}
	for (const a of eventOwners.values())
		if (new Set(a.map((x) => x.file)).size > 1)
			issue(
				"duplicate_event_id",
				"review",
				a[0].event + ":" + a[0].id,
				a,
				"Runtime ON.add deduplicates ID: confirm multiple modules are intentionally mutually exclusive",
			);
	const exactCopies = [];
	for (const [hash, where] of duplicate)
		if (new Set(where.map((x) => x.file)).size > 1)
			exactCopies.push({ hash, where });
	const modules = mods.map((m) => ({
		file: m.file,
		bytes: m.bytes,
		top_level: m.topLevel,
		explicit_imports: m.explicitImports,
		dependencies: [...m.dependencies]
			.map(([file, d]) => ({
				file,
				symbols: [...d.symbols].sort(),
				initialization: d.initialization,
			}))
			.sort((a, b) => a.file.localeCompare(b.file)),
		lifecycle_candidates: m.lifecycle,
	}));
	// Strongly-connected components over static symbol reference edges; advisory for shared scope.
	const graph = new Map(
			modules.map((m) => [m.file, m.dependencies.map((d) => d.file)]),
		),
		stack = [],
		index = new Map(),
		low = new Map(),
		on = new Set(),
		cycles = [];
	let seq = 0;
	function visit(v) {
		index.set(v, seq);
		low.set(v, seq++);
		stack.push(v);
		on.add(v);
		for (const w of graph.get(v) || []) {
			if (!index.has(w)) {
				visit(w);
				low.set(v, Math.min(low.get(v), low.get(w)));
			} else if (on.has(w)) low.set(v, Math.min(low.get(v), index.get(w)));
		}
		if (low.get(v) === index.get(v)) {
			let w,
				c = [];
			do {
				w = stack.pop();
				on.delete(w);
				c.push(w);
			} while (w !== v);
			if (c.length > 1) cycles.push(c.sort());
		}
	}
	for (const v of graph.keys()) if (!index.has(v)) visit(v);
	issues.sort((a, b) =>
		(a.kind + " " + a.symbol).localeCompare(b.kind + " " + b.symbol),
	);
	return {
		schema: 1,
		kind: "ash-source-audit",
		parser: "acorn " + acorn.version,
		scope: "static candidates; no source or game mutation",
		summary: {
			modules: modules.length,
			skipped: skipped.length,
			global_symbols: global.size,
			events: events.length,
			global_writes: mutations.length,
			wrappers: mutations.filter((x) => x.kind === "wrapper").length,
			replacement_candidates: mutations.filter(
				(x) => x.kind === "replacement_candidate",
			).length,
			exact_copy_groups: exactCopies.length,
			cycles: cycles.length,
			high_issues: issues.filter((x) => x.severity === "high").length,
			review_issues: issues.filter((x) => x.severity === "review").length,
		},
		skipped,
		issues,
		modules,
		events,
		mutations,
		exact_copy_groups: exactCopies,
		cycles,
	};
}
function fingerprint(i) {
	return JSON.stringify([
		i.kind,
		i.symbol,
		[...new Set(i.where.map((x) => x.file))].sort(),
	]);
}
function gate(report, base) {
	if (
		base.schema !== 1 ||
		base.kind !== report.kind ||
		base.parser !== report.parser ||
		!Array.isArray(base.issues)
	)
		throw Error("Eşdeğer şema/araç sürümünde taban raporu gerekli");
	const old = new Set(base.issues.map(fingerprint));
	return report.issues.filter(
		(i) => i.severity === "high" && !old.has(fingerprint(i)),
	);
}
function main(argv) {
	const args = { root: path.resolve(__dirname, "../..") };
	for (let i = 0; i < argv.length; i++) {
		const a = argv[i];
		if (a === "--gate") args.gate = true;
		else if (["--root", "--out", "--baseline"].includes(a))
			args[a.slice(2)] = argv[++i];
		else throw Error("Bilinmeyen seçenek: " + a);
	}
	if (args.gate && !args.baseline)
		throw Error("--gate için --baseline gerekli");
	const root = path.resolve(args.root);
	const files = sourceList(root).map((f) => {
		const file = path.relative(root, f).split(path.sep).join("/");
		return {
			file,
			code: file.startsWith("src/js/veri/") ? "" : fs.readFileSync(f, "utf8"),
		};
	});
	const r = analyze(files);
	if (args.baseline)
		r.new_high_issues = gate(
			r,
			JSON.parse(fs.readFileSync(args.baseline, "utf8")),
		);
	const out = JSON.stringify(r, null, 2) + "\n";
	if (args.out) {
		fs.writeFileSync(args.out, out, { flag: "wx" });
		console.log(JSON.stringify(r.summary));
	} else process.stdout.write(out);
	return args.gate && r.new_high_issues.length ? 1 : 0;
}
module.exports = { analyze, gate, fingerprint };
if (require.main === module) {
	try {
		process.exitCode = main(process.argv.slice(2));
	} catch (e) {
		console.error(e.message);
		process.exitCode = 2;
	}
}
