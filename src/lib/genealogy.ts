/**
 * Lớp dữ liệu gia phả: đọc data/*.json, dựng chỉ mục cây và tính các số liệu dẫn xuất.
 * Chạy ở phía máy chủ (lúc build) — trình duyệt chỉ nhận phần dữ liệu đã rút gọn.
 */
import rawPeople from "../../data/people.json";
import rawClan from "../../data/clan.json";
import type { BirthInfo, ChartId, ClanInfo, GioEntry, LedgerRow, Person, Spouse, TreeNode } from "./types";
import { dateSortKey, normalize, yearOf } from "./text";

export const clan = rawClan as ClanInfo;
export const people = rawPeople as Person[];

const byId = new Map<string, Person>(people.map((p) => [p.id, p]));
const childrenOf = new Map<string, Person[]>();
for (const p of people) {
  if (!p.parentId) continue;
  const list = childrenOf.get(p.parentId) ?? [];
  list.push(p);
  childrenOf.set(p.parentId, list);
}

const generation = new Map<string, number>();
function computeGeneration(p: Person): number {
  const cached = generation.get(p.id);
  if (cached) return cached;
  const parent = p.parentId ? byId.get(p.parentId) : undefined;
  const g = parent ? computeGeneration(parent) + 1 : 1;
  generation.set(p.id, g);
  return g;
}
people.forEach(computeGeneration);

const descendantCount = new Map<string, number>();
function computeDescendants(id: string): number {
  const cached = descendantCount.get(id);
  if (cached !== undefined) return cached;
  const n = (childrenOf.get(id) ?? []).reduce((sum, c) => sum + 1 + computeDescendants(c.id), 0);
  descendantCount.set(id, n);
  return n;
}
people.forEach((p) => computeDescendants(p.id));

/* ---------- Truy vấn cơ bản ---------- */

export const getPerson = (id: string) => byId.get(id);
export const getChildren = (id: string) => childrenOf.get(id) ?? [];
export const getParent = (p: Person) => (p.parentId ? byId.get(p.parentId) : undefined);
/**
 * Đời thứ mấy trong dòng họ, đếm từ cụ Khiếu (đời 1). Hai sơ đồ nối liền nhau:
 * cụ Hướng (Viện), người đứng đầu chi trưởng, là con ông Phai ở sơ đồ các đời trên, nên là đời 10.
 */
export const getGeneration = (p: Person) => generation.get(p.id) ?? 1;
/** Người đứng đầu một sơ đồ: không có cha/mẹ, hoặc cha/mẹ thuộc sơ đồ khác. */
export const isChartRoot = (p: Person) => {
  const parent = p.parentId ? byId.get(p.parentId) : undefined;
  return !parent || parent.chart !== p.chart;
};
/** Đời thứ mấy của người đứng đầu sơ đồ. */
export const firstGeneration = (chart: ChartId) => getGeneration(chartRoot(chart));
/** Bậc trong sơ đồ: người đứng đầu sơ đồ = 1. */
export const getDepth = (p: Person) => getGeneration(p) - firstGeneration(p.chart) + 1;
export const getDescendantCount = (id: string) => descendantCount.get(id) ?? 0;
export const getSiblings = (p: Person) => (p.parentId ? getChildren(p.parentId) : [p]);
export const peopleInChart = (chart: ChartId) => people.filter((p) => p.chart === chart);
export const chartRoot = (chart: ChartId) => people.find((p) => p.chart === chart && isChartRoot(p))!;
export const maxGeneration = (chart: ChartId) => Math.max(...peopleInChart(chart).map(getGeneration));
/** Số đời được ghi trong một sơ đồ. */
export const generationCount = (chart: ChartId) => Math.max(...peopleInChart(chart).map(getDepth));

/** Từ cụ tổ của sơ đồ xuống tới người này. */
export function lineage(p: Person): Person[] {
  const chain: Person[] = [];
  let cur: Person | undefined = p;
  while (cur) {
    chain.unshift(cur);
    cur = getParent(cur);
  }
  return chain;
}

/** Tổ tiên ở đời `gen` (hoặc chính người đó nếu đúng đời). */
export function ancestorAt(p: Person, gen: number): Person | undefined {
  let cur: Person | undefined = p;
  while (cur && getGeneration(cur) > gen) cur = getParent(cur);
  return cur && getGeneration(cur) === gen ? cur : undefined;
}

/* ---------- Hiển thị tên ---------- */

export const honorific = (p: Person) => (p.gender === "female" ? "Bà" : "Ông");

/** Họ tên đầy đủ nếu có; nếu không thì "Ông Lâm" / "Bà Đài"; nếu trống tên thì ghi rõ. */
export function displayName(p: Person): string {
  if (p.name) return p.name;
  if (p.callName) return `${honorific(p)} ${p.callName}`;
  return p.gender === "female" ? "Con gái (chưa rõ tên)" : "Con trai (chưa rõ tên)";
}

/** Tên ngắn cho ô phả đồ. */
export function nodeLabel(p: Person): string {
  if (p.name) return p.name;
  if (p.callName) return `${honorific(p)} ${p.callName}`;
  return "(chưa rõ tên)";
}

/** "Ông Cầu" / "ông Nguyễn Văn Lâm" — dùng giữa câu. */
export function inlineName(p: Person): string {
  return p.name ? `${honorific(p).toLowerCase()} ${p.name}` : displayName(p).replace(/^Ô/, "ô").replace(/^B/, "b");
}

export function spouseName(s: Spouse, of: Person): string {
  if (s.name.includes(" ")) return s.name;
  return `${of.gender === "female" ? "Ông" : "Bà"} ${s.name}`;
}

/** Phần tên gọi của vợ/chồng, bỏ họ và chữ lót "Thị"/"Văn": "Nguyễn Thị Thanh Vân" → "Thanh Vân". */
export function spouseShort(s: Spouse): string {
  if (s.name.startsWith("(")) return "chưa rõ tên";
  const words = s.name.split(" ");
  if (words.length === 1) return s.name;
  return words.slice(1).filter((w) => w !== "Thị" && w !== "Văn").join(" ") || words[words.length - 1];
}

/* ---------- Quyền riêng tư ---------- */

/** Chưa có thông tin mất và không có ghi chú tình trạng → coi như còn sống. */
export const isLikelyLiving = (p: Person) => !p.death && !p.status;

/** Ngày sinh dương lịch để hiển thị, tuân theo cài đặt riêng tư trong data/clan.json. */
export function visibleBirth(birth: BirthInfo | undefined, living = true): string | undefined {
  const solar = birth?.solar;
  if (!solar) return undefined;
  if (clan.privacy.birthDateForLiving === "year" && living) return String(yearOf(solar) ?? solar);
  return solar;
}

export function visibleLunarBirth(birth: BirthInfo | undefined, living = true): string | undefined {
  if (clan.privacy.birthDateForLiving === "year" && living) return undefined;
  return birth?.lunar;
}

/* ---------- Dữ liệu dẫn xuất cho các trang ---------- */

/** Dữ liệu rút gọn cho phả đồ tương tác. */
export function treeNodes(): TreeNode[] {
  return people.map((p) => {
    const year = yearOf(p.birth?.solar);
    const spouses = p.spouses ?? [];
    return {
      id: p.id,
      parentId: p.parentId,
      chart: p.chart,
      gen: getGeneration(p),
      depth: getDepth(p),
      label: nodeLabel(p),
      spouseLine: spouses.length
        ? `${p.gender === "female" ? "Chồng" : "Vợ"}: ${spouses.map(spouseShort).join(", ")}`
        : undefined,
      sub: year ? `Sinh ${year}` : p.status,
      female: p.gender === "female",
      descendants: getDescendantCount(p.id),
      photo: p.photo,
      years: year && p.death?.year ? `${year} – ${p.death.year}` : year ? String(year) : p.death?.year ? `? – ${p.death.year}` : undefined,
      spouses: spouses.map((s) => {
        const sy = yearOf(s.birth?.solar);
        return { name: spouseName(s, p), years: sy ? String(sy) : undefined };
      }),
      search: normalize(`${displayName(p)} ${p.callName ?? ""} ${spouses.map((s) => s.name).join(" ")}`),
    };
  });
}

/** Nhánh dùng để lọc: chi trưởng lọc theo đời 3, các đời trên lọc theo đời 2. */
export const branchGeneration = (chart: ChartId) => firstGeneration(chart) + (chart === "chi-truong" ? 2 : 1);

export function ledgerRows(): LedgerRow[] {
  return people.map((p) => {
    const parent = getParent(p);
    const branch = ancestorAt(p, branchGeneration(p.chart));
    const tags: string[] = [];
    if (p.status) tags.push(p.status);
    if (p.source === "danh-sach") tags.push("bổ sung");
    return {
      id: p.id,
      chart: p.chart,
      gen: getGeneration(p),
      label: displayName(p),
      spouses: (p.spouses ?? []).map((s) => spouseName(s, p)).join(", "),
      birth: visibleBirth(p.birth, isLikelyLiving(p)) ?? "",
      parentId: parent?.id,
      parentLabel: parent ? displayName(parent) : undefined,
      residence: p.residence ?? "",
      tags,
      branchId: branch?.id,
      search: normalize(`${displayName(p)} ${p.callName ?? ""} ${(p.spouses ?? []).map((s) => s.name).join(" ")}`),
    };
  });
}

export function branchOptions(chart: ChartId) {
  const g = branchGeneration(chart);
  return peopleInChart(chart)
    .filter((p) => getGeneration(p) === g && getChildren(p.id).length > 0)
    .map((p) => {
      const parent = getParent(p);
      return { id: p.id, label: `Nhánh ${inlineName(p)}${parent ? ` (con ${inlineName(parent)})` : ""}` };
    });
}

export function gioEntries(): GioEntry[] {
  return people
    .filter((p) => p.death?.lunarDate)
    .map((p) => ({ personId: p.id, who: displayName(p), lunarDate: p.death!.lunarDate! }));
}

export function stats() {
  const withBirth =
    people.filter((p) => p.birth?.solar).length +
    people.reduce((n, p) => n + (p.spouses ?? []).filter((s) => s.birth?.solar).length, 0);
  return {
    total: people.length,
    withBirth,
    withFullName: people.filter((p) => p.name).length,
    withoutName: people.filter((p) => !p.name && !p.callName).length,
    withDeath: people.filter((p) => p.death).length,
  };
}

/** Gom nơi ở về cấp tỉnh/nước để thống kê. */
function region(place: string): string {
  if (/Khánh Thành|Tăng Thành|Thịnh Thành|Liên Thành|Phú Văn|Diễn Châu|Tân Kỳ|Quỳ Hợp|Nghệ An/.test(place)) return "Nghệ An";
  if (/Hà Nội/.test(place)) return "Hà Nội";
  const parts = place.split(",").map((s) => s.trim());
  return parts[parts.length - 1];
}

export function placeCounts(): { region: string; count: number }[] {
  const counts = new Map<string, number>();
  const add = (place?: string) => {
    if (!place) return;
    const r = region(place);
    counts.set(r, (counts.get(r) ?? 0) + 1);
  };
  for (const p of people) {
    add(p.residence);
    (p.spouses ?? []).forEach((s) => add(s.residence));
  }
  return [...counts.entries()].map(([region, count]) => ({ region, count })).sort((a, b) => b.count - a.count);
}

export function youngest(limit = 6): Person[] {
  return people
    .filter((p) => p.birth?.solar)
    .sort((a, b) => dateSortKey(b.birth?.solar) - dateSortKey(a.birth?.solar))
    .slice(0, limit);
}
