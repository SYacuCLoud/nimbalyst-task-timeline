// 배지 날짜 계산 점검: node test.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const src = readFileSync(new URL("./dist/index.js", import.meta.url), "utf8");
const code = src.split("// BEGIN count")[1].split("// END count")[0];
const { countToday } = new Function(`const CLOSED = new Set(["done"]);${code};return { countToday };`)();
const d = (n) => new Date(2026, 11, n);
const t = (o) => ({ type: "task", status: "to-do", isMilestone: false, byAgent: false, start: null, due: null, ...o });
const now = d(9);
assert.equal(countToday([t({ start: d(8), due: d(10) })], now), 1);
assert.equal(countToday([t({ start: d(9), due: d(9) })], now), 1, "경계 포함");
assert.equal(countToday([t({ start: d(10), due: d(12) }), t({ start: d(1), due: d(8) })], now), 0);
assert.equal(countToday([t({ start: d(8), due: d(10), status: "done" })], now), 0, "완료 제외");
assert.equal(countToday([t({ start: d(9) }), t({ due: d(9) }), t({ due: d(10) }), t({ start: d(8) })], now), 2, "날짜 하나는 그 날만");
assert.equal(countToday([t({ type: "milestone", isMilestone: true, due: d(9) }), t({ type: "milestone", isMilestone: true, due: d(10) })], now), 1);
assert.equal(countToday([t({ type: "bug", start: d(9), due: d(9) })], now), 0, "기본 필터는 task+milestone");
console.log("ok");
