#!/usr/bin/env node
"use strict";
// Actual ESLint + Biome narrow correctness lint over numbered JS modules; no autofix.
const path = require("node:path");
const fs = require("node:fs");
const os = require("node:os");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");
const {
	sourceFiles,
	writeReport,
	cliArgs,
	parser,
	walk,
} = require("./source_scope_tools.cjs");
const TOOL = process.env.KM_LINT_TOOLS || path.join(__dirname, "source_lint_tools");
const VERSION = { eslint: "10.17.0", biome: "2.6.12" };
const ESLINT_RULES = [
	"no-unreachable",
	"no-dupe-keys",
	"no-unsafe-finally",
	"valid-typeof",
	"no-self-assign",
	"no-invalid-regexp",
	"no-duplicate-case",
	"no-dupe-else-if",
	"no-unsafe-optional-chaining",
];
const BIOME_RULES = [
	"correctness/noUnreachable",
	"suspicious/noDuplicateObjectKeys",
];
const maxSamples = 350;
const signature = (r) =>
	JSON.stringify([r.engine, r.rule, r.file, r.message_id ?? ""]);
function summarize(rows) {
	const counts = {},
		byRule = {};
	for (const r of rows) {
		const k = signature(r);
		counts[k] = (counts[k] || 0) + 1;
		const rule = r.engine + ":" + r.rule;
		byRule[rule] = (byRule[rule] || 0) + 1;
	}
	return {
		counts,
		by_rule: byRule,
		total: rows.length,
		samples: rows.slice(0, maxSamples),
	};
}
function eslint(input, tools = TOOL) {
	const { Linter } = require(path.join(tools, "node_modules", "eslint"));
	if (Linter.version !== VERSION.eslint) throw Error("ESLint version mismatch");
	const linter = new Linter(),
		rules = Object.fromEntries(ESLINT_RULES.map((x) => [x, "error"])),
		rows = [];
	let scanned = 0;
	for (const f of input) {
		const code = f.code ?? f.load();
		const findings = linter.verify(
			code,
			{
				languageOptions: { ecmaVersion: "latest", sourceType: "commonjs" },
				rules,
			},
			{ filename: path.basename(f.file) },
		);
		scanned++;
		for (const r of findings)
			rows.push({
				engine: "eslint",
				rule: r.ruleId || "parse",
				file: f.file,
				line: r.line || null,
				column: r.column || null,
				message_id: r.messageId || null,
				fatal: !!r.fatal,
				severity: r.severity,
			});
	}
	return { scanned, rows };
}
function runBiome(root, files, tools = TOOL) {
	const bin = path.join(tools, "node_modules", ".bin", "biome");
	const version = spawnSync(bin, ["--version"], {
		encoding: "utf8",
		timeout: 10000,
	});
	if (version.status !== 0 || !version.stdout.includes(VERSION.biome))
		throw Error("Biome version mismatch");
	const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "ash-biome-source-"));
	try {
		for (const f of files) {
			const rel = path.posix.normalize(f);
			if (rel.startsWith("../") || path.isAbsolute(rel))
				throw Error("source outside root");
			const src = path.join(root, rel),
				dst = path.join(temporary, rel);
			if (!fs.realpathSync(src).startsWith(path.resolve(root) + path.sep))
				throw Error("source path escape");
			fs.mkdirSync(path.dirname(dst), { recursive: true });
			fs.writeFileSync(
				dst,
				"(function(){void 0;\n" + fs.readFileSync(src, "utf8") + "\n})();\n",
			);
		}
		const run = spawnSync(
			bin,
			[
				"lint",
				"--config-path",
				path.join(tools, "biome.json"),
				"--reporter=json",
				"--max-diagnostics=none",
				...BIOME_RULES.map((r) => "--only=" + r),
				...files,
			],
			{
				cwd: temporary,
				encoding: "utf8",
				timeout: 120000,
				maxBuffer: 64 * 1024 * 1024,
			},
		);
		if (run.error) throw run.error;
		let result;
		try {
			result = JSON.parse(run.stdout);
		} catch {
			throw Error("invalid Biome JSON or tool failure");
		}
		const s = result.summary;
		if (
			!s ||
			!Array.isArray(result.diagnostics) ||
			![0, 1].includes(run.status) ||
			s.changed !== 0
		)
			throw Error("unexpected Biome result");
		const expected = new Set(files);
		const rows = result.diagnostics.map((d) => {
			const raw = d.location?.path || "";
			const rel = path.isAbsolute(raw)
				? path.relative(temporary, raw).split(path.sep).join("/")
				: raw.split(path.sep).join("/");
			const file = expected.has(rel) ? rel : null;
			const l = d.location?.start?.line;
			return {
				engine: "biome",
				rule: d.category || "unknown",
				file,
				line: l > 1 ? l - 1 : null,
				column: d.location?.start?.column || null,
				message_id: null,
				severity: d.severity,
				fatal: !!d.category?.startsWith("parse"),
			};
		});
		const complete =
			s.unchanged === files.length &&
			s.skipped === 0 &&
			s.diagnosticsNotPrinted === 0 &&
			rows.every((r) => r.file !== null);
		return {
			scanned: s.unchanged,
			complete,
			rows,
			skipped: s.skipped,
			diagnostics_not_printed: s.diagnosticsNotPrinted,
			exit_code: run.status,
		};
	} finally {
		fs.rmSync(temporary, { recursive: true, force: true });
	}
}
function duplicateDetails(input, flagged, acorn = parser()) {
	const out = [];
	const hash = (x) => crypto.createHash("sha256").update(x).digest("hex");
	for (const f of input) {
		if (!flagged.has(f.file)) continue;
		const code = f.code ?? f.load();
		let ast;
		try {
			ast = acorn.parse(code, {
				ecmaVersion: "latest",
				sourceType: "script",
				locations: true,
				allowReturnOutsideFunction: true,
			});
		} catch {
			continue;
		}
		walk(ast, (n) => {
			if (n.type !== "ObjectExpression") return;
			const prior = new Map();
			for (const p of n.properties) {
				if (p.type !== "Property") continue;
				const k =
					!p.computed && p.key.type === "Identifier"
						? p.key.name
						: p.key.type === "Literal" &&
								["string", "number", "bigint"].includes(typeof p.key.value)
							? String(p.key.value)
							: null;
				if (k === null) continue;
				const first = prior.get(k);
				const v = hash(code.slice(p.value.start, p.value.end));
				if (
					first &&
					!(
						(first.kind === "get" && p.kind === "set") ||
						(first.kind === "set" && p.kind === "get")
					)
				)
					out.push({
						file: f.file,
						key: k,
						first_line: first.line,
						first_column: first.column,
						later_line: p.loc.start.line,
						later_column: p.loc.start.column + 1,
						exact_value_source_equal: first.hash === v,
						first_kind: first.kind,
						later_kind: p.kind,
					});
				prior.set(k, {
					line: p.loc.start.line,
					column: p.loc.start.column + 1,
					kind: p.kind,
					hash: v,
				});
			}
		});
	}
	return out;
}
function analyze(root, tools = TOOL) {
	const all = sourceFiles(root),
		input = all.filter((f) => !f.file.startsWith("src/js/veri/")),
		skipped = all.length - input.length;
	const e = eslint(input, tools),
		b = runBiome(
			root,
			input.map((f) => f.file),
			tools,
		);
	const rows = [...e.rows, ...b.rows],
		fatal = rows.filter((r) => r.fatal).length;
	const stats = summarize(rows);
	const duplicates = duplicateDetails(
		input,
		new Set(e.rows.filter((x) => x.rule === "no-dupe-keys").map((x) => x.file)),
	);
	return {
		schema: 1,
		kind: "ash-source-lint-guard",
		status: fatal || !b.complete ? "INCOMPLETE" : "SCOPED_CORRECTNESS_LINT",
		versions: VERSION,
		rules: { eslint: ESLINT_RULES, biome: BIOME_RULES },
		scope:
			"srcmap numbered JS modules excluding embedded data; selected correctness rules; Biome temporary per-module IIFE wrapper (line offset corrected)",
		summary: {
			modules: input.length,
			skipped_data: skipped,
			eslint_scanned: e.scanned,
			biome_scanned: b.scanned,
			biome_skipped: b.skipped,
			biome_complete: b.complete,
			biome_diagnostics_not_printed: b.diagnostics_not_printed,
			eslint_findings: e.rows.length,
			biome_findings: b.rows.length,
			fatal,
			duplicate_key_details: duplicates.length,
			identical_duplicate_values: duplicates.filter(
				(d) => d.exact_value_source_equal,
			).length,
			by_rule: stats.by_rule,
		},
		counts: stats.counts,
		samples: stats.samples,
		duplicate_key_details: duplicates,
		limits: [
			"Biome analyzes disposable per-module IIFE wrappers to match legal top-level return in the actual concatenated game wrapper. Original line numbers mapped by subtracting one. No autofix or formatting; lint findings are candidates and existing findings are not erased or hidden.",
			"Selected rules do not depend on standalone globals. no-undef/no-redeclare across individually parsed shared-scope modules are deliberately not enabled.",
			"Biome and ESLint may report the same issue; counts are engine-specific, not unique game bugs.",
			"Baseline compares signature multiplicity (engine, file, rule, message id), not semantic equivalence or exact location.",
		],
	};
}
function gate(report, base) {
	if (
		base.kind !== report.kind ||
		base.schema !== 1 ||
		JSON.stringify(base.versions) !== JSON.stringify(report.versions) ||
		JSON.stringify(base.rules) !== JSON.stringify(report.rules) ||
		base.scope !== report.scope ||
		!base.counts
	)
		throw Error("incompatible lint baseline");
	const newFindings = [];
	for (const [sig, count] of Object.entries(report.counts)) {
		const prior = base.counts[sig] || 0;
		if (count > prior)
			newFindings.push({ signature: JSON.parse(sig), added: count - prior });
	}
	return newFindings;
}
function main(argv) {
	let gating = false;
	const a = cliArgs(
		argv.filter((x) => x !== "--gate"),
		["--root", "--out", "--baseline"],
	);
	gating = argv.includes("--gate");
	if (gating && !a.baseline) throw Error("--gate requires --baseline");
	const r = analyze(path.resolve(a.root));
	if (a.baseline)
		r.new_findings = gate(r, JSON.parse(fs.readFileSync(a.baseline, "utf8")));
	writeReport(r, a.out);
	return r.status === "INCOMPLETE" || (gating && r.new_findings.length) ? 1 : 0;
}
module.exports = {
	eslint,
	runBiome,
	duplicateDetails,
	summarize,
	gate,
	ESLINT_RULES,
	BIOME_RULES,
	VERSION,
};
if (require.main === module) {
	try {
		process.exitCode = main(process.argv.slice(2));
	} catch (e) {
		console.error(e.message);
		process.exitCode = 2;
	}
}
