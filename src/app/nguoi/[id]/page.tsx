import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Avatar } from "@/components/Avatar";
import { BackButton } from "@/components/BackButton";
import { NextGio } from "@/components/GioList";
import { InfoIcon, TreeIcon } from "@/components/icons";
import { PersonLink } from "@/components/PersonLink";
import {
  ancestorAt,
  clan,
  displayName,
  getChildren,
  firstGeneration,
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
import { lunarDateText, yearOf } from "@/lib/text";
import type { Person } from "@/lib/types";
import styles from "./person.module.css";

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

function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="dl">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Một người dạng thẻ nhỏ: avatar, tên (liên kết), dòng phụ. */
function PersonChip({ person, sub, current }: { person: Person; sub?: ReactNode; current?: boolean }) {
  return (
    <li className={current ? styles.chipCurrent : undefined}>
      <Avatar name={displayName(person)} seed={person.id} female={person.gender === "female"} photo={person.photo} size={36} />
      <span className={styles.chipText}>
        {current ? <b>{displayName(person)}</b> : <PersonLink person={person} />}
        {sub && <small>{sub}</small>}
      </span>
    </li>
  );
}

/** Đường dòng dõi; quá 5 đời thì gập phần giữa. */
function Breadcrumb({ chain }: { chain: Person[] }) {
  const shown: (Person | null)[] = chain.length > 5 ? [chain[0], null, ...chain.slice(-3)] : chain;
  return (
    <nav aria-label="Dòng dõi" className={styles.crumbs}>
      <ol>
        {shown.map((a, i) =>
          a === null ? (
            <li key="gap" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={a.id}>
              {i === shown.length - 1 ? <span aria-current="page">{displayName(a)}</span> : <PersonLink person={a} />}
            </li>
          ),
        )}
      </ol>
    </nav>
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
  const branchGen = firstGeneration(p.chart) + 1;
  const branch = p.chart === "chi-truong" && gen >= branchGen ? ancestorAt(p, branchGen) : undefined;
  const chain = lineage(p);

  const badges = [
    `Đời ${gen}`,
    branch && branch.id !== p.id ? `Nhánh ông ${branch.callName}` : clan.charts[p.chart].label,
    parent ? `Con thứ ${order}/${siblings.length}` : undefined,
    p.status,
  ].filter(Boolean) as string[];

  const facts: [string, ReactNode][] = [
    ["Họ và tên", displayName(p)],
    ["Tên trong sơ đồ", p.callName ?? <span className="na">Để trống</span>],
    ["Giới tính", female ? "Nữ" : "Nam"],
    [
      "Thuộc đời thứ",
      <>
        {gen} <span className="na">({clan.charts[p.chart].rootNote})</span>
      </>,
    ],
    [
      "Ngày sinh",
      birth ? (
        <>
          {birth}
          {lunarBirth && <span className={`na ${styles.subline}`}>Âm lịch: {lunarBirth}</span>}
        </>
      ) : (
        NA
      ),
    ],
    p.death?.solar
      ? [
          "Ngày mất",
          <>
            {p.death.solar}
            {p.death.lunar && <span className={`na ${styles.subline}`}>Âm lịch: {p.death.lunar}</span>}
          </>,
        ]
      : ["Năm mất", p.death?.year ? String(p.death.year) : p.status ?? NA],
    [
      "Ngày giỗ",
      p.death?.lunarDate ? (
        <>
          {lunarDateText(p.death.lunarDate)}
          <span className={styles.subline}>
            <NextGio lunarDate={p.death.lunarDate} />
          </span>
        </>
      ) : (
        NA
      ),
    ],
    ["Quê quán", p.hometown ?? clan.place.full],
    ["Nơi ở", p.residence ?? NA],
  ];
  if (p.alias) facts.push(["Tên khác", p.alias]);
  if (p.death?.burial) facts.push(["An táng tại", p.death.burial]);

  const fromList = p.source === "danh-sach";

  return (
    <article className="container page">
      {/* Đầu trang: dải tối */}
      <div className={`page-header ${styles.band}`}>
      <Breadcrumb chain={chain} />
      <header className={styles.head}>
        <Avatar name={displayName(p)} seed={p.id} female={female} photo={p.photo} size={88} className={styles.avatar} />
        <div className={styles.headText}>
          <span className="eyebrow">{honorific(p)}</span>
          <h1>{displayName(p)}</h1>
          <p className={styles.badges}>
            {badges.map((b) => (
              <span key={b} className="tag">
                {b}
              </span>
            ))}
          </p>
          {parent && (
            <p className={styles.summary}>
              Con thứ {order} của <PersonLink person={parent} />
              {parent.spouses?.length ? ` và bà ${parent.spouses.map((s) => s.name).join(", bà ")}` : ""}.
            </p>
          )}
        </div>
        <div className={`no-print ${styles.headActions}`}>
          <Link className="btn btn-primary" href={`/pha-do?focus=${p.id}`}>
            <TreeIcon /> Xem trên phả đồ
          </Link>
          <BackButton />
        </div>
      </header>
      </div>

      <div className={styles.layout}>
        {/* Cột trái: thông tin + ghi chú */}
        <div className={styles.col}>
          <section className="card" aria-labelledby="thong-tin">
            <h2 className="card-title" id="thong-tin">
              Thông tin
            </h2>
            <Facts rows={facts} />
          </section>

          <section className="card" aria-labelledby="ghi-chu">
            <h2 className="card-title" id="ghi-chu">
              Tiểu sử, ghi chú
            </h2>
            {p.notes?.length ? (
              <div className={styles.notes}>
                {p.notes.map((n, i) => (
                  <p key={i}>{n}</p>
                ))}
              </div>
            ) : (
              <p className="empty">Chưa có ghi chép.</p>
            )}
            {fromList && (
              <p className={styles.callout}>
                <InfoIcon />
                <span>
                  Người này có trong danh sách con cháu nhưng chưa có trong sơ đồ gia phả; đã được thêm vào theo danh
                  sách.
                </span>
              </p>
            )}
          </section>
        </div>

        {/* Cột phải: gia đình */}
        <div className={styles.col}>
          {parent && (
            <section className="card" aria-labelledby="cha-me">
              <h2 className="card-title" id="cha-me">
                Cha mẹ
              </h2>
              <ul className={styles.chips}>
                <PersonChip
                  person={parent}
                  sub={
                    parent.spouses?.length
                      ? `${parent.gender === "female" ? "Chồng" : "Vợ"}: ${parent.spouses.map((s) => s.name).join(", ")}`
                      : `Đời ${getGeneration(parent)}`
                  }
                />
              </ul>
            </section>
          )}

          <section className="card" aria-labelledby="vo-chong">
            <h2 className="card-title" id="vo-chong">
              {female ? "Chồng" : "Vợ"}
            </h2>
            {p.spouses?.length ? (
              <ul className={styles.spouses}>
                {p.spouses.map((s, i) => {
                  const sb = visibleBirth(s.birth);
                  const where = [s.hometown, s.residence].filter(Boolean).join("; ");
                  return (
                    <li key={`${s.name}-${i}`}>
                      <Avatar name={s.name} seed={`${p.id}-s${i}`} female={!female} size={36} />
                      <span className={styles.chipText}>
                        <b>{spouseName(s, p)}</b>
                        <small>
                          {[p.spouses!.length > 1 ? `${female ? "Chồng" : "Vợ"} thứ ${i + 1}` : null, sb ? `Sinh ${sb}` : null, where || null]
                            .filter(Boolean)
                            .join(" · ") || "Chưa có thêm thông tin"}
                        </small>
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="empty">Chưa có ghi chép.</p>
            )}
          </section>

          <section className="card" aria-labelledby="cac-con">
            <h2 className="card-title" id="cac-con">
              Các con <small>{kids.length ? `${kids.length} người` : ""}</small>
            </h2>
            {kids.length ? (
              <ul className={styles.chips}>
                {kids.map((k, i) => {
                  const kb = visibleBirth(k.birth, isLikelyLiving(k));
                  const grandKids = getChildren(k.id).length;
                  return (
                    <PersonChip
                      key={k.id}
                      person={k}
                      sub={[`Con thứ ${i + 1}`, kb ? `sinh ${yearOf(kb) ?? kb}` : null, grandKids ? `${grandKids} người con` : null]
                        .filter(Boolean)
                        .join(" · ")}
                    />
                  );
                })}
              </ul>
            ) : (
              <p className="empty">Chưa có ghi chép.</p>
            )}
          </section>

          {parent && siblings.length > 1 && (
            <section className="card" aria-labelledby="anh-chi-em">
              <h2 className="card-title" id="anh-chi-em">
                Anh chị em <small>{siblings.length} người</small>
              </h2>
              <ul className={styles.chips}>
                {siblings.map((s, i) => (
                  <PersonChip key={s.id} person={s} sub={`Con thứ ${i + 1}`} current={s.id === p.id} />
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
