"use strict";
const test = require("node:test"),
	a = require("node:assert/strict"),
	path = require("node:path"),
	fs = require("node:fs"),
	os = require("node:os");
const {
	damageCoreCandidate,
	payCostCandidate,
	prove,
	extract,
	same,
} = require("./source_purity_candidate.cjs");
const root = path.resolve(
	process.env.ASH_REPO_ROOT || path.join(__dirname, "../.."),
);
test("actual hash-pinned source parity with deterministic vectors", () => {
	const r = prove(root, 1000);
	a.equal(r.status, "STAGED_PARITY_ONLY");
	a.equal(r.mismatches, 0);
	a.equal(r.damage_cases, 1170);
	a(r.pay_cost_cases > 12000);
});
test("cost boundaries, free cost and existing NaN edge retained", () => {
	a.deepEqual(payCostCandidate(10, true, 13, 100), {
		ok: false,
		hp: 13,
		mp: 100,
	});
	a.deepEqual(payCostCandidate(10, true, 14, 100), {
		ok: true,
		hp: 2,
		mp: 100,
	});
	a.deepEqual(payCostCandidate(10, false, 5, 10), { ok: true, hp: 5, mp: 0 });
	a.deepEqual(payCostCandidate(0, true, 0, 0), { ok: true, hp: 0, mp: 0 });
	a(Number.isNaN(payCostCandidate(NaN, false, 5, 10).mp));
});
test("damage core pure frozen data preserves tie order and clamp extremes", () => {
	const input = Object.freeze({
		ail: Object.freeze({}),
		stats: Object.freeze({ critM: 2 }),
		packet: Object.freeze({ phys: 10, fire: 10 }),
		resist: Object.freeze({ phys: -200, fire: -100 }),
		mult: 1,
		crit: false,
		elements: Object.freeze(["phys", "fire"]),
	});
	const r = damageCoreCandidate(input);
	a.deepEqual(r.p, { phys: 20, fire: 20 });
	a.equal(r.tot, 40);
	a.equal(r.top, "phys");
});
test("source change breaks execution proof rather than silently updating oracle", () => {
	const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ash-purity-"));
	try {
		for (const rel of [
			"src/js/oynanis/07_combat.js",
			"src/js/cekirdek/01_util.js",
		]) {
			const p = path.join(tmp, rel);
			fs.mkdirSync(path.dirname(p), { recursive: true });
			fs.copyFileSync(path.join(root, rel), p);
		}
		a.doesNotThrow(() => extract(tmp));
		const p = path.join(tmp, "src/js/oynanis/07_combat.js");
		fs.writeFileSync(
			p,
			fs
				.readFileSync(p, "utf8")
				.replace("function payCost(c){if(c<=0)", "function payCost(c){if(c<0)"),
		);
		a.throws(() => extract(tmp), /source hash changed/);
	} finally {
		fs.rmSync(tmp, { recursive: true, force: true });
	}
});
test("comparison preserves NaN and signed zero differences", () => {
	a.equal(same({ a: NaN }, { a: NaN }), true);
	a.equal(same({ a: -0 }, { a: 0 }), false);
});
