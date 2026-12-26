#!/usr/bin/env node
"use strict";
// Staged pure arithmetic candidates, NOT imported by game. Exact source slice parity proof only.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const crypto = require("node:crypto");
const ROOT = path.resolve(__dirname, "../..");
const FILE = "src/js/oynanis/07_combat.js",
	UTIL = "src/js/cekirdek/01_util.js";
const HASHES = {
	damage: "5176e2534228723b7223bf4610a68d3d0e810f315950929e5ddc6447f7ad6201",
	cost: "a6f9568407377fe13201fc4dc7418001a34be9de2cfb9e6f895d066c1b49d3e8",
	clamp: "859510abc700ff239550b8b501726f945618e4c866f5744078881a97f908df11",
};
const sha = (x) => crypto.createHash("sha256").update(x).digest("hex");
function clamp(v, a, b) {
	return v < a ? a : v > b ? b : v;
}
function damageCoreCandidate({
	ail,
	stats,
	packet,
	resist,
	mult,
	crit,
	elements,
}) {
	let more = 1;
	if (ail.shock > 0) more *= 1.2;
	if (ail.curse > 0) more *= 1.25;
	if (ail.vuln > 0) more *= 1.2 * (1 + stats.vsVuln / 100);
	if (ail.stunned > 0) more *= 1.3 * (1 + stats.vsStun / 100);
	if (ail.frozen > 0) more *= 1 + stats.vsFrozen / 100;
	if (ail.ign > 0) more *= 1 + stats.vsIgnited / 100;
	const p = {};
	let tot = 0,
		top = "phys",
		tv = 0;
	for (const el of elements) {
		const v0 = packet[el] * mult;
		if (!v0) {
			p[el] = 0;
			continue;
		}
		let v = v0 * (1 - clamp(resist[el], -100, 90) / 100) * more;
		if (crit) v *= stats.critM;
		p[el] = v;
		tot += v;
		if (v > tv) {
			tv = v;
			top = el;
		}
	}
	return { more, p, tot, top, tv };
}
function payCostCandidate(c, bloodMagic, hp, mp) {
	if (c <= 0) return { ok: true, hp, mp };
	if (bloodMagic) {
		if (hp <= c * 1.2 + 1) return { ok: false, hp, mp };
		return { ok: true, hp: hp - c * 1.2, mp };
	}
	if (mp < c) return { ok: false, hp, mp };
	return { ok: true, hp, mp: mp - c };
}
function extract(root) {
	const s = fs.readFileSync(path.join(root, FILE), "utf8"),
		u = fs.readFileSync(path.join(root, UTIL), "utf8");
	const p = s.indexOf("function payCost(c)"),
		i = s.indexOf("let more=1;const A=e.ail;", s.indexOf("function dealHit(")),
		j = s.indexOf(" tot=Math.max(1,Math.round(tot*R", i);
	if (p < 0 || i < 0 || j <= i)
		throw Error("source boundary changed; re-review");
	const c = u.match(/const clamp=(.*?),lerp=/)?.[1];
	if (!c) throw Error("clamp source missing");
	const slices = {
		cost: s.slice(p, s.indexOf("\n", p)),
		damage: s.slice(i, j),
		clamp: c,
	};
	for (const [k, v] of Object.entries(slices))
		if (sha(v) !== HASHES[k])
			throw Error(
				"source hash changed: " +
					k +
					"; re-review before executing candidate proof",
			);
	return slices;
}
function references(root) {
	const s = extract(root);
	const context = vm.createContext(
		{},
		{ codeGeneration: { strings: false, wasm: false } },
	);
	const damage = vm.runInContext(
		`(function({ail,stats,packet,resist,mult,crit,elements}){const e={ail,res:resist},ST=stats,s={pk:packet},ELS=elements,p={};const clamp=${s.clamp};${s.damage};return {more,p,tot,top,tv}})`,
		context,
		{ timeout: 1000 },
	);
	const cost = vm.runInContext(
		`(function(c,bloodMagic,hp,mp){const P={hp,mp},ST={bloodMagic};${s.cost};const ok=payCost(c);return {ok,hp:P.hp,mp:P.mp}})`,
		context,
		{ timeout: 1000 },
	);
	return { damage, cost };
}
function same(a, b) {
	if (Object.is(a, b)) return true;
	if (a && b && typeof a === "object" && typeof b === "object") {
		const keys = Object.keys(a);
		return (
			keys.length === Object.keys(b).length &&
			keys.every((k) => Object.hasOwn(b, k) && same(a[k], b[k]))
		);
	}
	return false;
}
function freezeInput(obj) {
	if (obj && typeof obj === "object") {
		Object.freeze(obj);
		for (const v of Object.values(obj))
			if (v && typeof v === "object" && !Object.isFrozen(v)) freezeInput(v);
	}
	return obj;
}
function makeRng(seed) {
	let x = seed >>> 0;
	return () => {
		x ^= x << 13;
		x ^= x >>> 17;
		x ^= x << 5;
		return (x >>> 0) / 4294967296;
	};
}
const ELEMENTS = ["phys", "fire", "cold", "light"];
function prove(root, iterations = 20000) {
	const ref = references(root),
		rng = makeRng(0x675200),
		rand = (a, b) => a + (b - a) * rng();
	const ailKeys = ["shock", "curse", "vuln", "stunned", "frozen", "ign"];
	const statKeys = ["vsVuln", "vsStun", "vsFrozen", "vsIgnited"];
	let damageCases = 0,
		costCases = 0,
		roundedCases = 0,
		mismatches = 0;
	const sampleFailures = [];
	const compare = (label, expected, actual) => {
		if (!same(expected, actual)) {
			mismatches++;
			if (sampleFailures.length < 5) sampleFailures.push(label);
		}
	};
	function damageOne(input, jitter) {
		freezeInput(input);
		const before = JSON.stringify(input);
		const expected = ref.damage(input),
			actual = damageCoreCandidate(input);
		compare("damage:" + damageCases, expected, actual);
		compare(
			"rounded:" + damageCases,
			Math.max(1, Math.round(expected.tot * jitter)),
			Math.max(1, Math.round(actual.tot * jitter)),
		);
		if (before !== JSON.stringify(input)) {
			mismatches++;
			sampleFailures.push("input mutated");
		}
		damageCases++;
		roundedCases++;
	}
	for (let i = 0; i < iterations; i++) {
		const mask = i % 64,
			ail = Object.fromEntries(
				ailKeys.map((k, j) => [k, mask & (1 << j) ? rand(0.01, 8) : 0]),
			);
		const stats = Object.fromEntries(statKeys.map((k) => [k, rand(-100, 500)]));
		stats.critM = rand(0.3, 8);
		const packet = Object.fromEntries(
			ELEMENTS.map((k) => [k, rng() < 0.18 ? 0 : rand(-15, 100000)]),
		);
		const resist = Object.fromEntries(
			ELEMENTS.map((k) => [k, rand(-200, 120)]),
		);
		damageOne(
			{
				ail,
				stats,
				packet,
				resist,
				mult: i % 10 === 0 ? 1 : rand(0.01, 10),
				crit: i % 2 === 0,
				elements: [...ELEMENTS],
			},
			rand(0.93, 1.07),
		);
	}
	// Deliberate edge cases preserve existing behavior, including NaN/Infinity; no new sanitization policy.
	const unusual = [
		0,
		-0,
		-1,
		1,
		90,
		-100,
		NaN,
		Infinity,
		-Infinity,
		undefined,
		"50",
		"bad",
		null,
	];
	for (const v of unusual)
		for (const r of unusual) {
			damageOne(
				{
					ail: { shock: 1, curse: 0, vuln: 1, stunned: 0, frozen: 0, ign: 1 },
					stats: { vsVuln: v, vsStun: 0, vsFrozen: 0, vsIgnited: 25, critM: 2 },
					packet: { phys: 50, fire: v, cold: 0, light: 2 },
					resist: { phys: r, fire: 10, cold: 0, light: 90 },
					mult: 1,
					crit: true,
					elements: [...ELEMENTS],
				},
				1,
			);
		}
	const ties = {
		ail: {},
		stats: { critM: 2 },
		packet: { phys: 5, fire: 5, cold: 5, light: 5 },
		resist: { phys: 0, fire: 0, cold: 0, light: 0 },
		mult: 1,
		crit: false,
		elements: [...ELEMENTS],
	};
	damageOne(ties, 1);
	const vals = [
		-10,
		0,
		-0,
		0.01,
		1,
		1.2,
		5,
		10,
		100,
		1e6,
		NaN,
		Infinity,
		-Infinity,
		undefined,
		"10",
		"bad",
		null,
	];
	for (const blood of [false, true, 0, 1, undefined, "yes"])
		for (const c of vals)
			for (const hp of vals)
				for (const mp of [0, 0.01, 10, 100, NaN, "10", undefined]) {
					const expected = ref.cost(c, blood, hp, mp),
						actual = payCostCandidate(c, blood, hp, mp);
					compare("cost:" + costCases, expected, actual);
					costCases++;
				}
	for (let i = 0; i < iterations; i++) {
		const c = rand(-1, 1000),
			hp = rand(0, 1000),
			mp = rand(0, 1000),
			blood = i % 2 === 0;
		compare(
			"cost:" + costCases,
			ref.cost(c, blood, hp, mp),
			payCostCandidate(c, blood, hp, mp),
		);
		costCases++;
	}
	return {
		schema: 1,
		kind: "ash-source-purity-candidate",
		status: mismatches ? "MISMATCH" : "STAGED_PARITY_ONLY",
		hashes: HASHES,
		source_files: [FILE, UTIL],
		damage_cases: damageCases,
		pay_cost_cases: costCases,
		rounded_damage_cases: roundedCases,
		mismatches,
		sample_failures: sampleFailures,
		limits: [
			"Only exact hash-pinned original arithmetic slices, controlled plain data, deterministic test generator.",
			"Damage pre-round arithmetic is independent of RNG; supplied jitter comparison does not call/change game RNG.",
			"No wrapper order, side effects, rendering, getter behavior, network/state mutation chain, performance, or full combat proof.",
			"Candidate remains development-only; do not import into game before gameplay gates and explicit source owner review.",
		],
	};
}
function main(argv) {
	const a = { root: ROOT };
	for (let i = 0; i < argv.length; i++) {
		const k = argv[i];
		if (["--root", "--out"].includes(k)) a[k.slice(2)] = argv[++i];
		else throw Error("unknown option " + k);
	}
	const report = prove(path.resolve(a.root));
	const text = JSON.stringify(report, null, 2) + "\n";
	if (a.out) {
		fs.writeFileSync(a.out, text, { flag: "wx" });
		console.log(
			JSON.stringify({
				status: report.status,
				damage_cases: report.damage_cases,
				pay_cost_cases: report.pay_cost_cases,
				rounded_cases: report.rounded_damage_cases,
				mismatches: report.mismatches,
			}),
		);
	} else process.stdout.write(text);
	return report.mismatches ? 1 : 0;
}
module.exports = {
	damageCoreCandidate,
	payCostCandidate,
	prove,
	extract,
	same,
};
if (require.main === module) {
	try {
		process.exitCode = main(process.argv.slice(2));
	} catch (e) {
		console.error(e.message);
		process.exitCode = 2;
	}
}
