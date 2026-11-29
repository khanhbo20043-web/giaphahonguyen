// Chạy: npm test  (Node 22.6 trở lên)
import { test } from "node:test";
import assert from "node:assert/strict";
import { canChi, lunarToSolar, nextSolarForLunar, solarToLunar } from "../src/lib/lunar.ts";

const ymd = (d: Date) => [d.getDate(), d.getMonth() + 1, d.getFullYear()];

test("Tết Nguyên đán các năm đổi đúng sang dương lịch", () => {
  assert.deepEqual(ymd(lunarToSolar(1, 1, 2024)), [10, 2, 2024]);
  assert.deepEqual(ymd(lunarToSolar(1, 1, 2025)), [29, 1, 2025]);
  assert.deepEqual(ymd(lunarToSolar(1, 1, 2026)), [17, 2, 2026]);
});

test("Rằm Trung thu 2026 là 25/9/2026", () => {
  assert.deepEqual(ymd(lunarToSolar(15, 8, 2026)), [25, 9, 2026]);
});

test("Dương → âm, kể cả tháng nhuận", () => {
  assert.deepEqual(solarToLunar(17, 2, 2026), { day: 1, month: 1, year: 2026, leap: false });
  assert.deepEqual(solarToLunar(1, 8, 2025), { day: 8, month: 6, year: 2025, leap: true });
});

test("Năm can chi", () => {
  assert.equal(canChi(2026), "Bính Ngọ");
  assert.equal(canChi(2024), "Giáp Thìn");
});

test("Kỳ giỗ gần nhất không rơi vào quá khứ", () => {
  const from = new Date(2026, 10, 29);
  const r = nextSolarForLunar("12-3", from)!;
  assert.ok(r.date >= from);
  assert.ok(r.days >= 0 && r.days < 400);
});
