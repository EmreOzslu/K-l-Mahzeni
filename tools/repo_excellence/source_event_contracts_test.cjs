"use strict";
const test = require("node:test"),
	a = require("node:assert/strict"),
	fs = require("node:fs"),
	path = require("node:path"),
	vm = require("node:vm");
const {
	coreDefinition,
	analyze,
	CORE,
} = require("./source_event_contracts.cjs");
const root = path.resolve(
	process.env.ASH_REPO_ROOT || path.join(__dirname, "../.."),
);
const core = coreDefinition(fs.readFileSync(path.join(root, CORE), "utf8"));
const EXPECTED =
	"78fab3091567a15f5bc53077e5b98a1e15ef16e7a87376e2c9265739f25a623d";
function runtime() {
	a.equal(core.hash, EXPECTED, "core changed; re-review runtime fixture");
	const errors = [];
	const on = vm.runInNewContext(
		`(${core.object_source})`,
		{ console: { warn: (...x) => errors.push(x) } },
		{ timeout: 1000, contextCodeGeneration: { strings: false, wasm: false } },
	);
	return { on, errors };
}
test("actual ON dispatch capacity and source invariant evidence", () => {
	a.deepEqual(
		Object.fromEntries(
			Object.entries(core.methods).map(([k, v]) => [k, v.capacity]),
		),
		{ emit: 5, reduce: 4, first: 2 },
	);
	a.equal(core.dedupe_by_event_id, true);
	a.equal(core.descending_priority, true);
	a.equal(core.off_id_or_handler, true);
});
test("actual core ordering, event-local duplicate ID, off by ID/function", () => {
	const { on } = runtime(),
		seen = [];
	const low = () => seen.push("low");
	on.add("hit", low, -2, "a");
	on.add("hit", () => seen.push("high"), 5, "b");
	on.add("hit", () => seen.push("duplicate"), 99, "a");
	on.add("kill", () => seen.push("other"), 1, "a");
	on.emit("hit");
	a.deepEqual(seen, ["high", "low"]);
	on.off("hit", "b");
	on.off("hit", low);
	a.equal(on.has("hit"), false);
	on.emit("kill");
	a.deepEqual(seen, ["high", "low", "other"]);
});
test("actual error isolation, drop extra args, reduce and first semantics", () => {
	const { on, errors } = runtime(),
		seen = [];
	on.add(
		"x",
		() => {
			throw Error("synthetic");
		},
		10,
		"bad",
	);
	on.add("x", (...args) => seen.push(args.length), 0, "good");
	on.emit("x", 1, 2, 3, 4, 5, 6);
	on.emit("x");
	a.deepEqual(seen, [5, 5]);
	a.equal(errors.length, 1);
	on.add("reduce", (v) => v - 2, 1, "one");
	on.add("reduce", (v) => v * 3, 0, "two");
	a.equal(on.reduce("reduce", 10), 24);
	a.equal(on.reduce("reduce", 1), -1);
	on.add("first", () => undefined, 10, "skip");
	on.add("first", () => false, 5, "false");
	on.add("first", () => true, 0, "true");
	a.equal(on.first("first"), false);
});
test("payload ownership, negative priority, defects, shadowed ON", () => {
	const r = analyze(
		[
			{
				file: "a.js",
				code: "ON.add('hit',(e,s,o)=>o.x,-10,'same');ON.emit('hit',e,s);ON.emit('hit',1,2,3,4,5,6);function f(ON){ON.add('private',()=>{},0,'same')}",
			},
			{
				file: "b.js",
				code: "ON.add('hit',()=>{},0,'same');ON.off('hit','same');ON.add(event,cb,priority,key);",
			},
		],
		core,
	);
	a.equal(r.summary.dynamic.shadowed_ON, 1);
	a.equal(r.summary.dynamic.event_names, 1);
	a.equal(r.events[0].listeners[0].priority, -10);
	a.equal(r.events[0].owners[0].explicit_removal_seen, true);
	a(r.findings.some((x) => x.kind === "emitter_exceeds_dispatch_capacity"));
	a(r.findings.some((x) => x.kind === "duplicate_id_candidate"));
	a(r.findings.some((x) => x.kind === "listener_may_receive_missing_argument"));
});
test("unused parameters are not treated as required payload; destructuring and default handled", () => {
	const r = analyze(
		[
			{
				file: "a.js",
				code: "ON.add('kill',(e,s,i)=>e.hp,-60,'paint'); ON.add('kill',({hp})=>hp,0,'x'); ON.add('kill',(e,s={})=>s.a,0,'default'); ON.emit('kill',{hp:1});",
			},
		],
		core,
	);
	a.equal(r.summary.declared_extra_unused, 1);
	a.equal(r.summary.review_findings, 0);
	a.equal(r.events[0].listeners[0].callback.used_required_prefix, 1);
	a.equal(r.events[0].listeners[1].callback.used_required_prefix, 1);
	a.equal(r.events[0].listeners[2].callback.used_required_prefix, 0);
});
