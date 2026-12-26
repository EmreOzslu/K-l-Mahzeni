"use strict";
const test = require("node:test"),
	a = require("node:assert/strict"),
	fs = require("node:fs"),
	path = require("node:path"),
	vm = require("node:vm");
const { analyze } = require("./source_lifecycle_contracts.cjs");
function fixture(code) {
	return analyze([{ file: "a.js", code }]);
}
test("exact lexical timer/handler matching and capture mismatch", () => {
	const r = fixture(
		"function f(){const fn=()=>{}; document.addEventListener('resize',fn,true); document.removeEventListener('resize',fn,false);const t=setInterval(fn,100);clearTimeout(t);const raf=requestAnimationFrame(fn);cancelAnimationFrame(raf);}",
	);
	a.equal(r.summary.capture_mismatch_candidates, 1);
	a.equal(r.summary.timer_status.same_file_cancel_candidate, 2);
});
test("once, signal, inline, nested shadowing are distinct advisory states", () => {
	const r = fixture(
		"const fn=()=>{};document.addEventListener('x',fn,{once:true});document.addEventListener('y',fn,{signal:ctl.signal});document.addEventListener('z',()=>{});function f(){const fn=()=>{};document.addEventListener('a',fn)}function g(){const fn=()=>{};document.removeEventListener('a',fn)}",
	);
	a.equal(r.summary.listener_status.once_option, 1);
	a.equal(r.summary.listener_status.signal_option, 1);
	a.equal(r.summary.listener_status.inline_lifetime_unknown, 1);
	a.equal(r.summary.listener_status.no_static_remove_seen, 1);
});
test("one-level parameter alias detects cleanup across lifecycle helpers", () => {
	const r = fixture(
		"function finish(s){clearInterval(s.check);document.removeEventListener('x',s.cb)}function start(){const state={};state.cb=()=>{};state.check=setInterval(state.cb,100);document.addEventListener('x',state.cb);finish(state)}",
	);
	a.equal(r.summary.timer_status.parameter_alias_cancel_candidate, 1);
	a.equal(r.summary.listener_status.parameter_alias_remove_candidate, 1);
});
test("object lifecycle method shape is candidate, not mandatory runtime policy", () => {
	const r = fixture(
		"const A={init(){},update(){},dispose(){}};const B=(()=>{return {start(){},tick(){}}})();const C=(()=>({start(){},stop(){}}))();",
	);
	a.equal(r.summary.lifecycle_objects, 3);
	a.equal(r.summary.acquire_and_release, 2);
	a.equal(r.summary.acquire_without_static_release, 1);
});
const root = path.resolve(
	process.env.ASH_REPO_ROOT || path.join(__dirname, "../.."),
);
const DEVICE = "src/js/x/1050_cihaz_raporu.js";
const source = fs.readFileSync(path.join(root, DEVICE), "utf8");
test("actual device report static timer and listener parameter alias evidence", () => {
	const r = analyze([{ file: DEVICE, code: source }]);
	a.equal(r.summary.timer_status.parameter_alias_cancel_candidate, 2);
	a.equal(r.summary.listener_status.parameter_alias_remove_candidate, 2);
	a.equal(r.summary.timer_status.interval_no_static_cancel, undefined);
});
function harness() {
	let tick = 0,
		serial = 0;
	const timers = new Map(),
		windowListeners = new Map(),
		docListeners = new Map(),
		stops = [];
	const listeners = (map) => ({
		addEventListener(k, f) {
			const s = map.get(k) || new Set();
			s.add(f);
			map.set(k, s);
		},
		removeEventListener(k, f) {
			map.get(k)?.delete(f);
		},
	});
	const dispatch = (map, k) =>
		[...(map.get(k) || [])].forEach((f) => {
			f();
		});
	function element() {
		return {
			children: [],
			style: {},
			isConnected: true,
			append(...n) {
				this.children.push(...n);
			},
			remove() {
				this.isConnected = false;
			},
			setAttribute() {},
			addEventListener() {},
			querySelector() {
				return element();
			},
			focus() {},
			select() {},
		};
	}
	const entry = element(),
		doc = {
			...listeners(docListeners),
			hidden: false,
			createElement: element,
			body: element(),
			getElementById: (id) => (id === "cihazStart1050" ? entry : null),
			querySelector: () => ({ content: "a".repeat(40) }),
		};
	const ko = {
		on: false,
		run: 0,
		start() {
			this.on = true;
			this.run++;
			return true;
		},
		stop(arg) {
			stops.push({ run: arg.run, discard: arg.discard });
			this.on = false;
			return {
				surum: "b1",
				toplamCizimKaresi: 100,
				asamalar: [{ aralik: { n: 100, mean: 16 } }],
			};
		},
	};
	const ctx = {
		document: doc,
		window: { ...listeners(windowListeners), KO632: ko },
		navigator: { userAgent: "fake browser", maxTouchPoints: 0 },
		performance: { now: () => tick },
		MODE: "play",
		P: { dead: false },
		Z: { kind: "dungeon" },
		SET: { q: "mid" },
		PANEL: "set",
		BOON_OPEN: false,
		T16: (a, _b) => a,
		setHTML: () => "",
		openPanel: () => {
			ctx.PANEL = "set";
		},
		renderPanel: () => true,
		closePanel: () => {
			ctx.PANEL = null;
		},
		setTimeout: (f, ms) => {
			const id = ++serial;
			timers.set(id, { f, ms, type: "timeout" });
			return id;
		},
		setInterval: (f, ms) => {
			const id = ++serial;
			timers.set(id, { f, ms, type: "interval" });
			return id;
		},
		clearTimeout: (id) => timers.delete(id),
		clearInterval: (id) => timers.delete(id),
	};
	vm.runInNewContext(source, ctx, {
		timeout: 1000,
		contextCodeGeneration: { strings: false, wasm: false },
	});
	ctx.renderPanel();
	return {
		ctx,
		entry,
		doc,
		ko,
		timers,
		stops,
		start: () => entry.onclick(),
		fireDoc: (k) => dispatch(docListeners, k),
		fireWindow: (k) => dispatch(windowListeners, k),
		listenerCount: () =>
			[...docListeners.values(), ...windowListeners.values()].reduce(
				(n, s) => n + s.size,
				0,
			),
		tick: (ms) => {
			tick = ms;
		},
		runType(type) {
			for (const [id, t] of [...timers])
				if (t.type === type) {
					if (type === "timeout") timers.delete(id);
					t.f();
				}
		},
	};
}
test("actual device report releases both timers/listeners when hidden and restart stays single", () => {
	const h = harness();
	a.equal(h.timers.size, 0);
	a.equal(h.listenerCount(), 0);
	h.start();
	a.equal(h.timers.size, 2);
	a.equal(h.listenerCount(), 2);
	h.start();
	a.equal(h.timers.size, 2);
	h.doc.hidden = true;
	h.fireDoc("visibilitychange");
	a.equal(h.timers.size, 0);
	a.equal(h.listenerCount(), 0);
	a.deepEqual(h.stops, [{ run: 1, discard: true }]);
	h.doc.hidden = false;
	h.ctx.PANEL = "set";
	h.ctx.renderPanel();
	h.start();
	a.equal(h.timers.size, 2);
	h.fireWindow("pagehide");
	a.equal(h.timers.size, 0);
	a.equal(h.listenerCount(), 0);
	a.equal(h.stops.length, 2);
});
test("actual device report zone change and normal finish cleanup", () => {
	const h = harness();
	h.start();
	h.ctx.Z = { kind: "town" };
	h.runType("interval");
	a.equal(h.timers.size, 0);
	a.equal(h.listenerCount(), 0);
	a.deepEqual(h.stops, [{ run: 1, discard: true }]);
	h.ctx.PANEL = "set";
	h.ctx.renderPanel();
	h.start();
	h.tick(15000);
	h.runType("timeout");
	a.equal(h.timers.size, 0);
	a.equal(h.listenerCount(), 0);
	a.deepEqual(h.stops, [
		{ run: 1, discard: true },
		{ run: 2, discard: false },
	]);
});
test("actual device report does not stop a different sampler run", () => {
	const h = harness();
	h.start();
	h.ko.run++;
	h.runType("interval");
	a.equal(h.timers.size, 0);
	a.equal(h.listenerCount(), 0);
	a.equal(h.stops.length, 0);
	a.equal(h.ko.on, true);
});
