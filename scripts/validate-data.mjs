#!/usr/bin/env node
/**
 * Kiểm tra dữ liệu gia phả trước khi build.
 * Chạy: npm run validate   (cũng tự chạy trước mỗi lần build trên Vercel)
 * Lỗi nặng → dừng build để trang đang chạy không bị hỏng. Cảnh báo → chỉ in ra.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const warnings = [];

function load(file) {
  try {
    return JSON.parse(readFileSync(join(root, "data", file), "utf8"));
  } catch (e) {
    errors.push(`Không đọc được data/${file}: ${e.message}`);
    return null;
  }
}

const people = load("people.json");
const clan = load("clan.json");

const SOLAR = /^(\d{2}\/\d{2}\/\d{4}|\d{4})$/;
const LUNAR = /^\d{2}\/\d{2}\/\d{4}$/;
const LUNAR_DAY = /^(\d{1,2})-(\d{1,2})$/;
const CHARTS = new Set(["chi-truong", "cac-doi-tren"]);

function checkDate(value, pattern, where) {
  if (value === undefined) return;
  if (typeof value !== "string" || !pattern.test(value)) {
    errors.push(`${where}: ngày "${value}" sai định dạng (cần dd/mm/yyyy${pattern === SOLAR ? " hoặc yyyy" : ""})`);
    return;
  }
  const parts = value.split("/").map(Number);
  if (parts.length === 3) {
    const [d, m, y] = parts;
    const date = new Date(y, m - 1, d);
    if (date.getDate() !== d || date.getMonth() !== m - 1) errors.push(`${where}: ngày "${value}" không có thật`);
  }
}

const year = (v) => (v ? Number(String(v).slice(-4)) : undefined);

if (Array.isArray(people)) {
  const byId = new Map();
  for (const [i, p] of people.entries()) {
    const where = `Người thứ ${i + 1} (${p?.id ?? "không có id"} ${p?.name ?? p?.callName ?? ""})`.trim();
    if (!p || typeof p !== "object") {
      errors.push(`${where}: không phải một bản ghi hợp lệ`);
      continue;
    }
    if (!p.id || !/^[a-z0-9-]+$/.test(p.id)) errors.push(`${where}: id phải gồm chữ thường, số hoặc dấu "-"`);
    else if (byId.has(p.id)) errors.push(`${where}: id "${p.id}" bị trùng`);
    else byId.set(p.id, p);
    if (p.gender !== "male" && p.gender !== "female") errors.push(`${where}: gender phải là "male" hoặc "female"`);
    if (!CHARTS.has(p.chart)) errors.push(`${where}: chart phải là "chi-truong" hoặc "cac-doi-tren"`);
    if (!["so-do", "danh-sach"].includes(p.source)) errors.push(`${where}: source phải là "so-do" hoặc "danh-sach"`);
    checkDate(p.birth?.solar, SOLAR, where);
    checkDate(p.birth?.lunar, LUNAR, where);
    checkDate(p.death?.solar, SOLAR, where);
    checkDate(p.death?.lunar, LUNAR, where);
    if (p.death?.lunarDate !== undefined) {
      const m = String(p.death.lunarDate).match(LUNAR_DAY);
      if (!m || +m[1] < 1 || +m[1] > 30 || +m[2] < 1 || +m[2] > 12)
        errors.push(`${where}: ngày giỗ "${p.death.lunarDate}" sai (cần dạng "ngày-tháng", ví dụ "12-3")`);
    }
    for (const [j, s] of (p.spouses ?? []).entries()) {
      if (!s?.name) errors.push(`${where}: vợ/chồng thứ ${j + 1} chưa có tên`);
      checkDate(s?.birth?.solar, SOLAR, `${where}, vợ/chồng ${s?.name ?? j + 1}`);
      checkDate(s?.birth?.lunar, LUNAR, `${where}, vợ/chồng ${s?.name ?? j + 1}`);
    }
  }

  const roots = { "chi-truong": [], "cac-doi-tren": [] };
  for (const p of byId.values()) {
    if (!p.parentId) {
      roots[p.chart]?.push(p.id);
      continue;
    }
    // người đứng đầu sơ đồ có thể là con của một người ở sơ đồ khác (chi trưởng nối vào các đời trên)
    if (byId.get(p.parentId) && byId.get(p.parentId).chart !== p.chart) roots[p.chart]?.push(p.id);
    const parent = byId.get(p.parentId);
    if (!parent) {
      errors.push(`${p.id} (${p.name ?? p.callName ?? ""}): parentId "${p.parentId}" không tồn tại`);
      continue;
    }
    // vòng lặp tổ tiên
    const seen = new Set([p.id]);
    let cur = parent;
    while (cur) {
      if (seen.has(cur.id)) {
        errors.push(`${p.id}: tổ tiên bị vòng lặp qua ${cur.id}`);
        break;
      }
      seen.add(cur.id);
      cur = cur.parentId ? byId.get(cur.parentId) : undefined;
    }
    const py = year(parent.birth?.solar);
    const cy = year(p.birth?.solar);
    if (py && cy && (cy - py < 14 || cy - py > 60))
      warnings.push(`${p.id} (${p.name ?? p.callName}): sinh ${cy}, cách cha/mẹ ${parent.id} (sinh ${py}) ${cy - py} năm`);
  }
  for (const [chart, ids] of Object.entries(roots)) {
    if (ids.length !== 1) errors.push(`Sơ đồ "${chart}" cần đúng 1 người đứng đầu, đang có ${ids.length}: ${ids.join(", ")}`);
  }
} else if (people !== null) {
  errors.push("data/people.json phải là một mảng [ ... ]");
}

if (clan) {
  for (const key of ["surname", "title", "place", "charts", "intro", "privacy"]) {
    if (!(key in clan)) errors.push(`data/clan.json thiếu mục "${key}"`);
  }
  if (clan.privacy && !["full", "year"].includes(clan.privacy.birthDateForLiving))
    errors.push(`data/clan.json: privacy.birthDateForLiving phải là "full" hoặc "year"`);
}

for (const w of warnings) console.warn(`  Cảnh báo: ${w}`);
if (errors.length) {
  console.error(`\n✗ Dữ liệu có ${errors.length} lỗi, đã dừng build:\n`);
  for (const e of errors) console.error(`  - ${e}`);
  console.error("");
  process.exit(1);
}
console.log(`✓ Dữ liệu hợp lệ: ${people.length} người${warnings.length ? `, ${warnings.length} cảnh báo` : ""}.`);
