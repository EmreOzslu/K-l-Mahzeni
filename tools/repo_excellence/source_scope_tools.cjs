"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
function parser() {
	const p = require(
		process.env.ASH_ACORN_PATH ||
			path.join(__dirname, "source_tools", "node_modules", "acorn"),
	);
	if (p.version !== "8.15.0") throw Error("Acorn 8.15.0 required");
	return p;
}
function sourceFiles(root) {
	const py =
		'import sys;sys.path.insert(0,sys.argv[1]+"/tools");import srcmap,json;print(json.dumps(srcmap.js_modules(sys.argv[1])))';
	return JSON.parse(
		execFileSync(process.env.PYTHON || "python3", ["-c", py, root], {
			encoding: "utf8",
		}),
	).map((p) => ({
		file: path.relative(root, p).split(path.sep).join("/"),
		load: () => fs.readFileSync(p, "utf8"),
	}));
}
function children(n) {
	return Object.entries(n).flatMap(([k, v]) =>
		Array.isArray(v)
			? v.filter((x) => x && typeof x.type === "string").map((x) => [k, x])
			: v && typeof v.type === "string"
				? [[k, v]]
				: [],
	);
}
function names(n) {
	if (!n) return [];
	switch (n.type) {
		case "Identifier":
			return [n.name];
		case "RestElement":
			return names(n.argument);
		case "AssignmentPattern":
			return names(n.left);
		case "ArrayPattern":
			return n.elements.flatMap(names);
		case "ObjectPattern":
			return n.properties.flatMap((p) =>
				names(p.type === "RestElement" ? p.argument : p.value),
			);
		default:
			return [];
	}
}
const isFn = (n) =>
	n &&
	/^(?:FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/.test(
		n.type,
	);
const string = (n) =>
	n?.type === "Literal" && typeof n.value === "string" ? n.value : null;
const key = (n) =>
	n?.computed ? string(n.property) : n?.property?.name || null;
const propKey = (n) =>
	n?.computed
		? string(n.key)
		: n?.key?.type === "Identifier"
			? n.key.name
			: string(n?.key);
function scopes(ast, file) {
	let seq = 0;
	const make = (parent, kind) => ({
		parent,
		kind,
		id: seq++,
		bindings: new Set(),
	});
	const root = make(null, "program"),
		map = new WeakMap();
	const bind = (scope, n) => {
		for (const name of names(n)) scope.bindings.add(name);
	};
	const varScope = (s) => {
		while (s.parent && s.kind !== "function") s = s.parent;
		return s;
	};
	function visit(n, s) {
		let c = s;
		if (n.type === "FunctionDeclaration" && n.id) bind(s, n.id);
		if (n.type === "ClassDeclaration" && n.id) bind(s, n.id);
		if (isFn(n)) {
			c = make(s, "function");
			if (n.type === "FunctionExpression" && n.id) bind(c, n.id);
			for (const p of n.params) bind(c, p);
		} else if (
			[
				"BlockStatement",
				"CatchClause",
				"SwitchStatement",
				"ForStatement",
				"ForInStatement",
				"ForOfStatement",
				"ClassBody",
			].includes(n.type)
		)
			c = make(s, "block");
		if (n.type === "CatchClause") bind(c, n.param);
		if (n.type === "VariableDeclaration")
			for (const d of n.declarations)
				bind(n.kind === "var" ? varScope(c) : c, d.id);
		if (n.type === "ImportDeclaration")
			for (const spec of n.specifiers) bind(c, spec.local);
		map.set(n, c);
		for (const [, child] of children(n)) visit(child, c);
	}
	visit(ast, root);
	function binding(n, name) {
		let s = map.get(n);
		while (s) {
			if (s.bindings.has(name)) return s;
			s = s.parent;
		}
		return null;
	}
	function symbol(n) {
		if (n?.type === "Identifier") {
			const b = binding(n, n.name);
			return !b || b === root
				? `global:${n.name}`
				: `${file}:scope${b.id}:${n.name}`;
		}
		if (n?.type === "MemberExpression") {
			const p = key(n),
				base = symbol(n.object);
			return p !== null && base ? base + "." + p : null;
		}
		return null;
	}
	function nested(n) {
		let s = map.get(n);
		while (s) {
			if (s.kind === "function") return true;
			s = s.parent;
		}
		return false;
	}
	return { root, binding, symbol, nested };
}
function readModules(input, regex, callback, acorn = parser()) {
	const summary = {
			parsed: 0,
			without_mention: 0,
			skipped_data: 0,
			parse_errors: 0,
		},
		errors = [];
	for (const f of input) {
		if (f.file.startsWith("src/js/veri/") || f.file.includes("/veri/")) {
			summary.skipped_data++;
			continue;
		}
		const code = f.code ?? f.load();
		if (!regex.test(code)) {
			summary.without_mention++;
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
			summary.parse_errors++;
			errors.push({ file: f.file, line: e.loc?.line || null });
			continue;
		}
		summary.parsed++;
		callback({ file: f.file, ast, scope: scopes(ast, f.file) });
	}
	return { summary, errors };
}
function walk(n, fn, parent = null, edge = "") {
	fn(n, parent, edge);
	for (const [k, c] of children(n)) walk(c, fn, n, k);
}
function writeReport(report, out) {
	const text = JSON.stringify(report, null, 2) + "\n";
	if (out) {
		fs.writeFileSync(out, text, { flag: "wx" });
		console.log(JSON.stringify(report.summary));
	} else process.stdout.write(text);
}
function cliArgs(argv, allowed = ["--root", "--out"]) {
	const args = { root: path.resolve(__dirname, "../..") };
	for (let i = 0; i < argv.length; i++) {
		const k = argv[i];
		if (allowed.includes(k)) {
			if (i + 1 === argv.length) throw Error("missing value " + k);
			args[k.slice(2)] = argv[++i];
		} else throw Error("unknown option " + k);
	}
	return args;
}
module.exports = {
	parser,
	sourceFiles,
	children,
	names,
	isFn,
	string,
	key,
	propKey,
	scopes,
	readModules,
	walk,
	writeReport,
	cliArgs,
};
