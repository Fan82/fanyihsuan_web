import { test } from "node:test";
import assert from "node:assert/strict";
import { parse, validate, PRESETS } from "./markerMerge.js";

const failing = (cell) =>
  validate(parse(cell))
    .checks.filter((c) => !c.ok)
    .map((c) => c.key);

test("parse splits markers, number slots and text", () => {
  assert.deepEqual(parse("a〔1〕b〔/1〕{1}"), [
    { t: "text", v: "a" },
    { t: "open", id: 1 },
    { t: "text", v: "b" },
    { t: "close", id: 1 },
    { t: "num", id: 1 },
  ]);
});

test("Reordered, valid: every check passes", () => {
  const v = validate(parse(PRESETS.valid));
  assert.equal(v.ok, true);
  assert.equal(v.bad.size, 0);
});

test("Delete 〔/2〕: only the 〔2〕 pair fails", () => {
  assert.deepEqual(failing(PRESETS.drop), ["pair-2"]);
  const c = validate(parse(PRESETS.drop)).checks[1];
  assert.equal(c.detail, "〔/2〕 missing");
});

test("Type 12 as 十二: only the {1} slot fails", () => {
  assert.deepEqual(failing(PRESETS.num), ["num-1"]);
  assert.equal(validate(parse(PRESETS.num)).checks[3].detail, "slot typed out");
});

test("Cross markers: only nesting fails", () => {
  assert.deepEqual(failing(PRESETS.cross), ["nest"]);
});

test("a closing marker before its opening one fails the pair", () => {
  assert.deepEqual(failing("〔/1〕a〔1〕〔2〕b〔/2〕{1}"), ["pair-1"]);
});

test("unknown markers are reported", () => {
  assert.deepEqual(failing("〔1〕a〔/1〕〔2〕b〔/2〕{1}〔3〕"), ["unknown"]);
});
