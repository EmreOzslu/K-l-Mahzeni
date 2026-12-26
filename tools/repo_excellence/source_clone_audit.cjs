#!/usr/bin/env node
"use strict";
// Token-level clone and conservative symbol-use inventory. Read-only, bounded, advisory.
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const BASE = 16777619;
const DEFAULTS = {
	minTokens: 80,
	seedTokens: 24,
	window: 12,
	maxBucket: 16,
	maxPairs: 300000,
	maxReports: 200,
	maxLength: 1200,
	maxTokens: 5000000,
};
function parser() {
	const p = require(
		process.env.ASH_ACORN_PATH ||
			path.join(__dirname, "source_tools", "node_modules", "acorn"),
	);
	if (p.version !== "8.15.0") throw new Error("Acorn 8.15.0 required");
	return p;
}
function inputFiles(root) {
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
function interner() {
	const map = new Map();
	return (value) => {
		if (!map.has(value)) map.set(value, map.size + 1);
		return map.get(value);
	};
}
function exactValue(t) {
	const label = t.type.label;
	if (
		[
			"name",
			"privateId",
			"string",
			"num",
			"bigint",
			"regexp",
			"template",
		].includes(label)
	) {
		const v = t.value;
		return (
			label + ":" + (typeof v === "object" ? JSON.stringify(v) : String(v))
		);
	}
	return label + ":" + String(t.value ?? "");
}
function tokenize(input, acorn, limits) {
	const intern = interner(),
		files = [],
		skipped = [],
		identifiers = new Map(),
		literalNames = new Set();
	let total = 0,
		exhausted = false;
	for (const item of input) {
		if (item.file.startsWith("src/js/veri/") || item.file.includes("/veri/")) {
			skipped.push({ file: item.file, reason: "embedded data" });
			continue;
		}
		const tokens = [];
		let bytes = 0;
		try {
			const code = item.code ?? item.load();
			bytes = Buffer.byteLength(code);
			const scan = acorn.tokenizer(code, {
				ecmaVersion: "latest",
				locations: true,
				allowHashBang: true,
			});
			while (true) {
				const t = scan.getToken(),
					label = t.type.label;
				if (label === "eof") break;
				if (total + tokens.length >= limits.maxTokens) {
					exhausted = true;
					break;
				}
				const id = label === "name" || label === "privateId",
					lit = ["string", "num", "bigint", "regexp", "template"].includes(
						label,
					);
				const ex = intern(exactValue(t));
				const norm = id
					? intern("identifier")
					: lit
						? intern("literal:" + label)
						: ex;
				tokens.push({
					ex,
					norm,
					id,
					line: t.loc.start.line,
					end: t.loc.end.line,
				});
				if (id) {
					const name = String(t.value);
					identifiers.set(name, (identifiers.get(name) || 0) + 1);
				}
				if (
					label === "string" &&
					typeof t.value === "string" &&
					/^[\w$]{1,100}$/.test(t.value)
				)
					literalNames.add(t.value);
			}
		} catch (e) {
			skipped.push({
				file: item.file,
				reason: "tokenization failed",
				line: e.loc?.line || null,
			});
			continue;
		}
		if (exhausted) {
			skipped.push({ file: item.file, reason: "token budget exhausted" });
			break;
		}
		total += tokens.length;
		files.push({ file: item.file, tokens, bytes });
	}
	return { files, skipped, total, exhausted, identifiers, literalNames };
}
function fingerprints(tokens, seed, window) {
	if (tokens.length < seed) return [];
	const hashes = [];
	let power = 1;
	for (let i = 1; i < seed; i++) power = Math.imul(power, BASE) >>> 0;
	let hash = 0;
	for (let i = 0; i < seed; i++)
		hash = (Math.imul(hash, BASE) + tokens[i].norm) >>> 0;
	hashes.push(hash);
	for (let i = seed; i < tokens.length; i++) {
		hash =
			(Math.imul((hash - Math.imul(tokens[i - seed].norm, power)) >>> 0, BASE) +
				tokens[i].norm) >>>
			0;
		hashes.push(hash);
	}
	const result = [],
		queue = [];
	let head = 0,
		last = -1;
	for (let i = 0; i < hashes.length; i++) {
		while (queue.length > head && hashes[queue[queue.length - 1]] >= hashes[i])
			queue.pop();
		queue.push(i);
		while (queue[head] <= i - window) head++;
		if (i >= Math.min(window, hashes.length) - 1) {
			const idx = queue[head];
			if (idx !== last) {
				result.push({ hash: hashes[idx], start: idx });
				last = idx;
			}
		}
	}
	return result;
}
function alphaMatch(a, b, sa, sb, n) {
	const forward = new Map(),
		backward = new Map(),
		kinds = new Set();
	let exact = 0,
		ids = 0;
	for (let i = 0; i < n; i++) {
		const x = a[sa + i],
			y = b[sb + i];
		if (x.norm !== y.norm) return null;
		kinds.add(x.norm);
		if (x.ex === y.ex) exact++;
		if (x.id) {
			ids++;
			const to = forward.get(x.ex),
				from = backward.get(y.ex);
			if (
				(to !== undefined && to !== y.ex) ||
				(from !== undefined && from !== x.ex)
			)
				return null;
			forward.set(x.ex, y.ex);
			backward.set(y.ex, x.ex);
		}
	}
	if (kinds.size < 10 || ids < 8 || exact / n < 0.5) return null;
	return {
		type: exact === n ? "exact_tokens" : "renamed_or_literal_variant",
		exact_ratio: Math.round((exact / n) * 10000) / 10000,
		distinct_normalized: kinds.size,
	};
}
function extend(a, b, sa, sb, len, max) {
	for (let i = 0; i < len; i++)
		if (a[sa + i]?.norm !== b[sb + i]?.norm) return null;
	let l = 0,
		r = len;
	while (
		sa - l > 0 &&
		sb - l > 0 &&
		r + l < max &&
		a[sa - l - 1].norm === b[sb - l - 1].norm
	)
		l++;
	while (
		sa + r < a.length &&
		sb + r < b.length &&
		l + r < max &&
		a[sa + r].norm === b[sb + r].norm
	)
		r++;
	return { a: sa - l, b: sb - l, n: l + r };
}
function analyze(input, options = {}, acorn = parser()) {
	const limits = { ...DEFAULTS, ...options };
	for (const [key, value] of Object.entries(limits))
		if (!Number.isSafeInteger(value) || value < 1)
			throw new Error("invalid " + key);
	if (
		limits.minTokens < limits.seedTokens ||
		limits.maxLength < limits.minTokens
	)
		throw new Error("incoherent token thresholds");
	const t = tokenize(input, acorn, limits),
		buckets = new Map();
	let fingerprintsTotal = 0,
		oversized = 0;
	for (let i = 0; i < t.files.length; i++) {
		for (const fp of fingerprints(
			t.files[i].tokens,
			limits.seedTokens,
			limits.window,
		)) {
			fingerprintsTotal++;
			const list = buckets.get(fp.hash) || [];
			if (list.length <= limits.maxBucket) list.push({ i, start: fp.start });
			buckets.set(fp.hash, list);
		}
	}
	const matches = [],
		covered = new Map();
	let pairs = 0,
		accepted = 0,
		pairBudgetHit = false;
	outer: for (const bucket of buckets.values()) {
		if (bucket.length > limits.maxBucket) {
			oversized++;
			continue;
		}
		for (let i = 0; i < bucket.length; i++) {
			for (let j = i + 1; j < bucket.length; j++) {
				const x = bucket[i],
					y = bucket[j];
				if (x.i === y.i) continue;
				if (++pairs > limits.maxPairs) {
					pairBudgetHit = true;
					break outer;
				}
				const a = t.files[x.i].tokens,
					b = t.files[y.i].tokens;
				const diagonal = `${x.i}:${y.i}:${x.start - y.start}`;
				const previous = covered.get(diagonal) || [];
				if (previous.some(([lo, hi]) => x.start >= lo && x.start < hi))
					continue;
				const m = extend(
					a,
					b,
					x.start,
					y.start,
					limits.seedTokens,
					limits.maxLength,
				);
				if (!m || m.n < limits.minTokens) continue;
				const proof = alphaMatch(a, b, m.a, m.b, m.n);
				if (!proof) continue;
				previous.push([m.a, m.a + m.n]);
				covered.set(diagonal, previous);
				accepted++;
				const item = {
					...proof,
					tokens: m.n,
					a: {
						file: t.files[x.i].file,
						start: a[m.a].line,
						end: a[m.a + m.n - 1].end,
					},
					b: {
						file: t.files[y.i].file,
						start: b[m.b].line,
						end: b[m.b + m.n - 1].end,
					},
				};
				matches.push(item);
				if (matches.length > limits.maxReports * 2) {
					matches.sort(
						(a, b) => b.tokens - a.tokens || a.a.file.localeCompare(b.a.file),
					);
					matches.length = limits.maxReports;
				}
			}
		}
	}
	matches.sort(
		(a, b) =>
			b.tokens - a.tokens ||
			a.a.file.localeCompare(b.a.file) ||
			a.a.start - b.a.start,
	);
	matches.length = Math.min(matches.length, limits.maxReports);
	return {
		report: {
			schema: 1,
			kind: "ash-source-clone-audit",
			scope:
				"candidate only; no game writes, no semantic equivalence guarantee",
			limits,
			summary: {
				files: t.files.length,
				tokens: t.total,
				skipped: t.skipped.length,
				fingerprints: fingerprintsTotal,
				over_frequency_buckets: oversized,
				pairs_examined: Math.min(pairs, limits.maxPairs),
				pair_budget_hit: pairBudgetHit,
				token_budget_hit: t.exhausted,
				accepted_candidates: accepted,
				reported_candidates: matches.length,
			},
			skipped: t.skipped,
			matches,
		},
		tokenData: t,
	};
}
function unusedCandidates(ast, t, max = 200) {
	if (
		ast.kind !== "ash-source-audit" ||
		ast.schema !== 1 ||
		!Array.isArray(ast.modules)
	)
		throw new Error("source audit schema mismatch");
	const active = new Map(t.files.map((f) => [f.file, f.bytes]));
	const missing = ast.modules
		.filter((m) => !active.has(m.file) || active.get(m.file) !== m.bytes)
		.map((m) => m.file);
	const expected = new Set(ast.modules.map((m) => m.file));
	const extra = t.files.filter((f) => !expected.has(f.file)).map((f) => f.file);
	const candidates = [];
	if (
		t.exhausted ||
		missing.length ||
		extra.length ||
		t.skipped.some((s) => s.reason !== "embedded data")
	)
		return {
			status: "UNKNOWN",
			reason: "Incomplete or inconsistent AST/token inventory",
			missing_or_changed_files: missing,
			extra_files: extra,
		};
	for (const m of ast.modules) {
		for (const d of m.top_level || []) {
			if (t.identifiers.get(d.name) === 1 && !t.literalNames.has(d.name))
				candidates.push({
					file: m.file,
					line: d.line,
					symbol: d.name,
					kind: d.kind,
				});
		}
	}
	candidates.sort(
		(a, b) =>
			a.file.localeCompare(b.file) ||
			a.line - b.line ||
			a.symbol.localeCompare(b.symbol),
	);
	return {
		status: "CANDIDATES_ONLY",
		total: candidates.length,
		reported: Math.min(max, candidates.length),
		candidates: candidates.slice(0, max),
		limits: [
			"One identifier token in parsed source; exact literal symbol excluded. Supplied AST inventory must be fresh; byte size match does not prove freshness.",
			"Dynamic access, data, vendor, HTML, generated code, and runtime behavior not proven. Never remove automatically.",
		],
	};
}
function main(argv) {
	const args = { root: path.resolve(__dirname, "../..") };
	for (let i = 0; i < argv.length; i++) {
		const k = argv[i];
		if (["--root", "--ast", "--out"].includes(k)) args[k.slice(2)] = argv[++i];
		else throw new Error("unknown option " + k);
	}
	const { report, tokenData } = analyze(inputFiles(path.resolve(args.root)));
	if (args.ast)
		report.unreferenced = unusedCandidates(
			JSON.parse(fs.readFileSync(args.ast, "utf8")),
			tokenData,
		);
	else
		report.unreferenced = {
			status: "UNKNOWN",
			reason: "No AST report supplied",
		};
	const text = JSON.stringify(report, null, 2) + "\n";
	if (args.out) {
		fs.writeFileSync(args.out, text, { flag: "wx" });
		console.log(
			JSON.stringify({
				...report.summary,
				unreferenced_candidates: report.unreferenced.total ?? null,
			}),
		);
	} else process.stdout.write(text);
	return 0;
}
module.exports = { analyze, unusedCandidates };
if (require.main === module) {
	try {
		process.exitCode = main(process.argv.slice(2));
	} catch (err) {
		console.error(err.message);
		process.exitCode = 2;
	}
}
