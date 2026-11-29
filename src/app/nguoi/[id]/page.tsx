import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BackButton } from "@/components/BackButton";
import { NextGio } from "@/components/GioList";
import { PersonLink } from "@/components/PersonLink";
import {
  ancestorAt,
  clan,
  displayName,
  getChildren,
  getGeneration,
  getParent,
  getPerson,
  getSiblings,
  honorific,
  isLikelyLiving,
  lineage,
  people,
  spouseName,
  visibleBirth,
  visibleLunarBirth,
} from "@/lib/genealogy";
import { lunarDateText } from "@/lib/text";
import type { Person } from "@/lib/types";

type Params = { id: string };

/** Tạo sẵn trang cho từng người lúc build. */
export function generateStaticParams(): Params[] {
  return people.map((p) => ({ id: p.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { id } = await params;
  const p = getPerson(id);
  if (!p) return {};
  return { title: displayName(p), description: `Thông tin ${displayName(p)} trong ${clan.title}.` };
}

const NA = <span className="na">Chưa có thông tin</span>;

function InfoTable({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <table className="info">
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k}>
            <th>{k}</th>
            <td>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Silhouette() {
  return (
    <svg viewBox="0 0 100 120" aria-hidden="true">
      <circle cx="50" cy="40" r="22" style={{ fill: "var(--line)" }} />
      <path d="M10 120c0-28 18-46 40-46s40 18 40 46z" style={{ fill: "var(--line)" }} />
    </svg>
  );
}

/** "ông Cầu" khi chỉ có tên gọi, "ông NGUYỄN VĂN LÂM" (dạng liên kết) khi có họ tên. */
function OfParent({ parent }: { parent: Person }) {
  return parent.name ? (
    <>
      {honorific(parent).toLowerCase()} <PersonLink person={parent} />
    </>
  ) : (
    <PersonLink person={parent} />
  );
}

export default async function PersonPage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const p = getPerson(id);
  if (!p) notFound();

  const parent = getParent(p);
  const kids = getChildren(p.id);
  const siblings = getSiblings(p);
  const order = siblings.indexOf(p) + 1;
  const female = p.gender === "female";
  const living = isLikelyLiving(p);
  const birth = visibleBirth(p.birth, living);
  const lunarBirth = visibleLunarBirth(p.birth, living);
  const gen = getGeneration(p);
  const branch = p.chart === "chi-truong" && gen >= 2 ? ancestorAt(p, 2) : undefined;
  const nameOnly = displayName(p).replace(/^(Ông|Bà) /, "");

  const left: [string, ReactNode][] = [
    ["Họ và tên", displayName(p)],
    ["Tên trong sơ đồ", p.callName ?? "Để trống"],
    ["Giới tính", female ? "Nữ" : "Nam"],
    [
      "Thuộc đời thứ",
      <>
        {gen} <span className="na">({clan.charts[p.chart].rootNote})</span>
      </>,
    ],
    ["Là con thứ", parent ? `${order} / ${siblings.length} người con` : "—"],
    ["Nhánh", branch ? `Nhánh ông ${branch.callName}` : clan.charts[p.chart].label],
  ];

  const right: [string, ReactNode][] = [
    [
      "Ngày sinh",
      birth ? (
        <>
          {birth}
          {lunarBirth && (
            <>
              <br />
              <span className="na">Âm lịch: {lunarBirth}</span>
            </>
          )}
        </>
      ) : (
        NA
      ),
    ],
    ["Năm mất", p.death?.year ? String(p.death.year) : p.status ?? NA],
    [
      "Ngày giỗ",
      p.death?.lunarDate ? (
        <>
          {lunarDateText(p.death.lunarDate)}
          <br />
          <NextGio lunarDate={p.death.lunarDate} />
        </>
      ) : (
        NA
      ),
    ],
    ["Quê quán", p.hometown ?? clan.place.full],
    ["Nơi ở", p.residence ?? NA],
    ["Tên khác", p.alias ?? "—"],
  ];
  if (p.death?.burial) right.push(["An táng tại", p.death.burial]);

  const notes = [...(p.notes ?? [])];
  if (p.source === "danh-sach")
    notes.push("Người này có trong danh sách con cháu nhưng chưa có trong sơ đồ gia phả; đã được thêm vào theo danh sách.");

  return (
    <article>
      <div className="vt">
        <h2>
          Thông tin về {honorific(p).toLowerCase()} {nameOnly}
        </h2>
        <BackButton />
      </div>

      <p className="pline">
        {honorific(p)} <PersonLink person={p} />{" "}
        {parent ? (
          <>
            là con thứ {order} của <OfParent parent={parent} />
            {parent.spouses?.length ? ` và bà ${parent.spouses.map((s) => s.name).join(", bà ")}` : ""}.
          </>
        ) : (
          <>là người đứng đầu sơ đồ {clan.charts[p.chart].label.toLowerCase()}.</>
        )}
      </p>

      <div className="prec">
        <div className="photo">
          <Silhouette />
        </div>
        <InfoTable rows={left} />
        <InfoTable rows={right} />
      </div>

      <div className="pair">
        <div>
          <h3 className="sub3">{female ? "Chồng" : "Vợ"}</h3>
          <table className="ledger stack">
            <thead>
              <tr>
                <th>{female ? "Chồng" : "Vợ thứ"}</th>
                <th>Họ tên</th>
                <th>Ngày sinh</th>
                <th>Quê / nơi ở</th>
              </tr>
            </thead>
            <tbody>
              {p.spouses?.length ? (
                p.spouses.map((s, i) => (
                  <tr key={`${s.name}-${i}`}>
                    <td data-l={female ? "Chồng" : "Vợ thứ"}>{i + 1}</td>
                    <td data-l="Họ tên">
                      <b>{spouseName(s, p)}</b>
                    </td>
                    <td data-l="Ngày sinh">{visibleBirth(s.birth) ?? "—"}</td>
                    <td data-l="Quê / nơi ở">{[s.hometown, s.residence].filter(Boolean).join("; ") || "—"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="empty">
                    Chưa có ghi chép.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="sub3">Các con</h3>
          <table className="ledger stack">
            <thead>
              <tr>
                <th>Con thứ</th>
                <th>Họ tên các con</th>
                <th>Ngày sinh</th>
                <th>Gia đình</th>
              </tr>
            </thead>
            <tbody>
              {kids.length ? (
                kids.map((k, i) => (
                  <tr key={k.id}>
                    <td data-l="Con thứ">{i + 1}</td>
                    <td data-l="Họ tên">
                      <PersonLink person={k} />
                    </td>
                    <td data-l="Ngày sinh">{visibleBirth(k.birth, isLikelyLiving(k)) ?? "—"}</td>
                    <td data-l="Gia đình">{getChildren(k.id).length ? `${getChildren(k.id).length} người con` : "—"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="empty">
                    Chưa có ghi chép.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <h3 className="sub3">Tiểu sử, ghi chú</h3>
      <div className="note">
        {notes.length ? (
          notes.map((n, i) => <p key={i} style={{ margin: i ? "6px 0 0" : 0 }}>{n}</p>)
        ) : (
          <span className="empty">Chưa có ghi chép.</span>
        )}
      </div>

      <h3 className="sub3">Dòng dõi</h3>
      <nav className="note lineage" aria-label="Dòng dõi">
        {lineage(p).map((a, i, arr) => (
          <span key={a.id}>
            {i > 0 && <em aria-hidden="true">›</em>}
            {i === arr.length - 1 ? <b>{displayName(a)}</b> : <PersonLink person={a} />}
          </span>
        ))}
      </nav>

      <Link className="btn pri" href={`/pha-do?focus=${p.id}`}>
        Xem trên phả đồ
      </Link>
    </article>
  );
}
