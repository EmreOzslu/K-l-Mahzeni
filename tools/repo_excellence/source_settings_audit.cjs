#!/usr/bin/env node
"use strict";
// Static, read-only schema draft for the game's shared SET object. No runtime defaults changed.
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const parser = () => {
	const a = require(
		process.env.ASH_ACORN_PATH ||
			path.join(__dirname, "source_tools", "node_modules", "acorn"),
	);
	if (a.version !== "8.15.0") throw Error("Acorn 8.15.0 required");
	return a;
};
function files(root) {
	const python =
		'import sys;sys.path.insert(0,sys.argv[1]+"/tools");import srcmap,json;print(json.dumps(srcmap.js_modules(sys.argv[1])))';
	return JSON.parse(
		execFileSync(process.env.PYTHON || "python3", ["-c", python, root], {
			encoding: "utf8",
		}),
	).map((f) => ({
		file: path.relative(root, f).split(path.sep).join("/"),
		load: () => fs.readFileSync(f, "utf8"),
	}));
}
const children = (n) =>
	Object.entries(n).flatMap(([k, v]) =>
		Array.isArray(v)
			? v.filter((x) => x && typeof x.type === "string").map((x) => [k, x])
			: v && typeof v.type === "string"
				? [[k, v]]
				: [],
	);
const id = (n, name) => n?.type === "Identifier" && n.name === name;
function key(n, computed) {
	if (!computed && n?.type === "Identifier") return n.name;
	if (n?.type === "Literal" && typeof n.value === "string") return n.value;
	return null;
}
function types(n) {
	if (!n) return ["unknown"];
	switch (n.type) {
		case "Literal":
			if (n.value === null) return ["null"];
			if (n.regex) return ["regexp"];
			return [typeof n.value];
		case "ObjectExpression":
			return ["object"];
		case "ArrayExpression":
			return ["array"];
		case "TemplateLiteral":
			return ["string"];
		case "FunctionExpression":
		case "ArrowFunctionExpression":
			return ["function"];
		case "ConditionalExpression":
			return [...new Set([...types(n.consequent), ...types(n.alternate)])];
		case "LogicalExpression":
			return [...new Set([...types(n.left), ...types(n.right)])];
		case "UnaryExpression":
			if (n.operator === "!") return ["boolean"];
			if (["+", "-", "~"].includes(n.operator)) return ["number"];
			if (n.operator === "typeof") return ["string"];
			if (n.operator === "void") return ["undefined"];
			return ["unknown"];
		case "BinaryExpression":
			if (
				[
					"===",
					"!==",
					"==",
					"!=",
					"<",
					">",
					"<=",
					">=",
					"in",
					"instanceof",
				].includes(n.operator)
			)
				return ["boolean"];
			if (
				["-", "*", "/", "%", "**", "&", "|", "^", "<<", ">>", ">>>"].includes(
					n.operator,
				)
			)
				return ["number"];
			return ["unknown"];
		default:
			return ["unknown"];
	}
}
const COLLECTION_LIMIT = 5;
function analyze(input, acorn = parser()) {
	const rows = new Map(),
		skipped = [],
		parseErrors = [],
		definitions = [],
		dynamic = { read: 0, write: 0, delete: 0, assign: 0, unknown_object: 0 },
		stats = { parsed: 0, no_set_mention: 0 };
	function slot(k) {
		let r = rows.get(k);
		if (!r) {
			r = {
				name: k,
				reads: 0,
				writes: 0,
				deletes: 0,
				defaults: 0,
				defaultTypes: new Set(),
				writeTypes: new Set(),
				samples: [],
			};
			rows.set(k, r);
		}
		return r;
	}
	function record(k, kind, ts, file, line) {
		if (k === null) {
			dynamic[kind] = (dynamic[kind] || 0) + 1;
			return;
		}
		const r = slot(k);
		if (kind === "read") r.reads++;
		if (kind === "write") {
			r.writes++;
			for (const t of ts) r.writeTypes.add(t);
		}
		if (kind === "delete") r.deletes++;
		if (kind === "default") {
			r.defaults++;
			for (const t of ts) r.defaultTypes.add(t);
		}
		if (r.samples.length < COLLECTION_LIMIT)
			r.samples.push({ file, line, kind });
	}
	function obj(n, kind, file) {
		if (n?.type !== "ObjectExpression") {
			dynamic.assign++;
			return;
		}
		for (const prop of n.properties) {
			if (prop.type !== "Property") {
				dynamic.assign++;
				continue;
			}
			const k = key(prop.key, prop.computed);
			if (k === null) {
				dynamic.assign++;
				continue;
			}
			record(k, kind, types(prop.value), file, prop.loc.start.line);
		}
	}
	for (const item of input) {
		if (item.file.startsWith("src/js/veri/") || item.file.includes("/veri/")) {
			skipped.push(item.file);
			continue;
		}
		const code = item.code ?? item.load();
		if (!/\bSET\b/.test(code)) {
			stats.no_set_mention++;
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
			parseErrors.push({ file: item.file, line: e.loc?.line || null });
			continue;
		}
		stats.parsed++;
		const visit = (n, parent, edge) => {
			if (n.type === "VariableDeclarator" && id(n.id, "SET")) {
				definitions.push({
					file: item.file,
					line: n.loc.start.line,
					kind: n.init?.type || null,
				});
				obj(n.init, "default", item.file);
			}
			if (n.type === "MemberExpression" && id(n.object, "SET")) {
				const k = key(n.property, n.computed),
					line = n.loc.start.line;
				let kind = "read",
					ts = [];
				if (parent?.type === "AssignmentExpression" && edge === "left") {
					kind = "write";
					ts = parent.operator === "=" ? types(parent.right) : ["unknown"];
					if (parent.operator !== "=") record(k, "read", [], item.file, line);
				} else if (parent?.type === "UpdateExpression") {
					kind = "write";
					ts = ["number"];
					record(k, "read", [], item.file, line);
				} else if (
					parent?.type === "UnaryExpression" &&
					parent.operator === "delete"
				) {
					kind = "delete";
				}
				record(k, kind, ts, item.file, line);
			}
			if (
				n.type === "CallExpression" &&
				n.callee.type === "MemberExpression" &&
				id(n.callee.object, "Object") &&
				key(n.callee.property, n.callee.computed) === "assign" &&
				id(n.arguments[0], "SET")
			) {
				for (const a of n.arguments.slice(1)) obj(a, "write", item.file);
			}
			if (
				id(n, "SET") &&
				parent &&
				!(parent.type === "MemberExpression" && edge === "object") &&
				!(parent.type === "VariableDeclarator" && edge === "id") &&
				!(parent.type === "Property" && edge === "key" && !parent.computed)
			) {
				dynamic.unknown_object++;
			}
			for (const [k, c] of children(n)) visit(c, n, k);
		};
		visit(ast, null, "");
	}
	const properties = [...rows.values()]
		.map((r) => {
			const default_types = [...r.defaultTypes].sort(),
				write_types = [...r.writeTypes].sort(),
				known = write_types.filter((t) => t !== "unknown");
			const variants =
				default_types.length > 0 &&
				known.some((t) => !default_types.includes(t));
			return {
				name: r.name,
				reads: r.reads,
				writes: r.writes,
				deletes: r.deletes,
				defaults: r.defaults,
				default_types,
				write_types,
				review_type_variants: variants,
				samples: r.samples,
			};
		})
		.sort((a, b) => a.name.localeCompare(b.name));
	return {
		schema: 1,
		kind: "ash-settings-inventory",
		status:
			parseErrors.length === 0 && definitions.length === 1
				? "SCHEMA_DRAFT_ONLY"
				: "INCOMPLETE_DRAFT",
		definitions,
		summary: {
			...stats,
			keys: properties.length,
			with_defaults: properties.filter((r) => r.defaults > 0).length,
			without_initial_default: properties.filter((r) => !r.defaults).length,
			type_variant_candidates: properties.filter((r) => r.review_type_variants)
				.length,
			parse_errors: parseErrors.length,
			skipped_data: skipped.length,
		},
		dynamic,
		properties,
		parse_errors: parseErrors,
		skipped,
		limits: [
			"Static direct SET access and literal declarations/writes only; runtime values not evaluated.",
			"Dynamic property names, aliases, object mutations, persisted JSON and shadowed bindings prevent authoritative type or removal decisions.",
			"No secret setting values emitted: types, keys, counts and locations only. No runtime schema enforcement.",
		],
	};
}
function main(argv) {
	const a = { root: path.resolve(__dirname, "../..") };
	for (let i = 0; i < argv.length; i++) {
		const key = argv[i];
		if (["--root", "--out"].includes(key)) a[key.slice(2)] = argv[++i];
		else throw Error("unknown option " + key);
	}
	const report = analyze(files(path.resolve(a.root)));
	const text = JSON.stringify(report, null, 2) + "\n";
	if (a.out) {
		fs.writeFileSync(a.out, text, { flag: "wx" });
		console.log(JSON.stringify({ ...report.summary, dynamic: report.dynamic }));
	} else process.stdout.write(text);
	return report.status === "INCOMPLETE_DRAFT" ? 1 : 0;
}
module.exports = { analyze };
if (require.main === module) {
	try {
		process.exitCode = main(process.argv.slice(2));
	} catch (e) {
		console.error(e.message);
		process.exitCode = 2;
	}
}
