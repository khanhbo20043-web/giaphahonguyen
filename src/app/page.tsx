import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { ArrowRightIcon, ListIcon, TreeIcon } from "@/components/icons";
import { PersonLink } from "@/components/PersonLink";
import {
  chartRoot,
  clan,
  displayName,
  getChildren,
  getDescendantCount,
  getGeneration,
  getParent,
  inlineName,
  maxGeneration,
  peopleInChart,
  placeCounts,
  stats,
  youngest,
} from "@/lib/genealogy";
import { yearOf } from "@/lib/text";
import styles from "./home.module.css";

/** Hoa văn mây vàng, vẽ một màu, đặt mờ ở góc hero. */
function Cloud({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 150" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 104c0-20 16-34 34-34s32 14 32 30-11 24-22 24-16-8-16-16 6-12 11-12" strokeWidth="4" />
        <path d="M84 96c4-20 22-32 41-29s30 20 27 37-17 22-28 19-14-11-11-18 10-9 15-6" strokeWidth="4" />
        <path d="M152 100c6-15 21-22 35-18s21 18 16 31-16 15-24 11-9-11-5-16 10-5 13-1" strokeWidth="3.5" />
        <path d="M8 128c30 0 52-6 86-6s56 8 92 8 56-7 78-7" strokeWidth="3" />
        <path d="M40 140c26 0 40-4 66-4s44 5 70 5" strokeWidth="2" />
      </g>
    </svg>
  );
}

export default function HomePage() {
  const root = chartRoot("chi-truong");
  const top = chartRoot("cac-doi-tren");
  const s = stats();
  const places = placeCounts();
  const rootAlias = root.alias?.replace("tên khác: ", "");
  const branches = getChildren(root.id).map((b) => ({ person: b, count: 1 + getDescendantCount(b.id) }));
  const biggest = Math.max(1, ...branches.map((b) => b.count));
  const upperBranches = getChildren(top.id);
  const maxPlace = Math.max(1, ...places.map((p) => p.count));

  const tiles: [number, string][] = [
    [maxGeneration("chi-truong"), "đời trong chi trưởng"],
    [s.total, "người được ghi chép"],
    [branches.length, "nhánh con cụ " + root.callName],
    [places.length, "tỉnh, thành con cháu đang ở"],
  ];

  const facts: [string, string][] = [
    ["Cụ tổ các đời trên", `Cụ ${top.callName}, cụ bà ${top.spouses?.[0]?.name ?? "chưa rõ"}`],
    ["Chi trưởng", `Cụ ${root.callName}${rootAlias ? ` (${rootAlias})` : ""}, cụ bà ${root.spouses?.[0]?.name ?? "chưa rõ"}`],
    ["Thuộc", clan.branchLabel],
    ["Có ngày sinh", `${s.withBirth} người`],
    ["Quê quán", clan.place.full],
  ];

  return (
    <div className="container page stack-lg">
      {/* 1. Hero */}
      <section className={styles.hero} data-image={clan.heroImage ? "" : undefined}>
        {clan.heroImage && <img className={styles.heroImage} src={clan.heroImage} alt="" />}
        <Cloud className={`${styles.cloud} ${styles.cloudLeft}`} />
        <Cloud className={`${styles.cloud} ${styles.cloudRight}`} />
        <div className={styles.heroBody}>
          <span className="eyebrow">Gia phả dòng họ · {clan.branchLabel}</span>
          <h1 className={styles.heroTitle}>Họ {clan.surname}</h1>
          <p className={styles.heroPlace}>{clan.place.short.join(" · ")}</p>
          <p className={styles.heroMotto}>“{clan.motto}”</p>
          <div className={styles.heroActions}>
            <Link className="btn btn-primary" href="/pha-do">
              <TreeIcon /> Xem phả đồ
            </Link>
            <Link className="btn" href="/pha-ky">
              <ListIcon /> Tra cứu theo tên
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Số liệu */}
      <section aria-label="Số liệu chính" className={styles.tiles}>
        {tiles.map(([value, label]) => (
          <div key={label} className={styles.tile}>
            <b className="num">{value}</b>
            <span>{label}</span>
          </div>
        ))}
      </section>

      {/* 3. Lời tựa + phả lược */}
      <div className="grid-main">
        <section className="card" aria-labelledby="loi-tua">
          <h2 className="card-title" id="loi-tua">
            Lời tựa
          </h2>
          <div className={styles.prose}>
            {clan.intro.map((para, i) => (
              <p key={i} className={i === 0 ? styles.lead : undefined}>
                {para}
              </p>
            ))}
          </div>
        </section>
        <aside className="card" aria-labelledby="pha-luoc">
          <h2 className="card-title" id="pha-luoc">
            Phả lược
          </h2>
          <dl className="dl">
            {facts.map(([k, v]) => (
              <div key={k} className={styles.dlRow}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {/* 4. Các nhánh */}
      <section aria-labelledby="chi-nhanh">
        <div className={styles.sectionHead}>
          <h2 id="chi-nhanh">Các nhánh trong chi trưởng</h2>
          <p className="muted">
            Cụ {root.callName}
            {rootAlias ? ` (${rootAlias})` : ""} và cụ bà {root.spouses?.[0]?.name} sinh được {branches.length} người con, mỗi
            người con là một nhánh.
          </p>
        </div>
        <ul className={styles.branches}>
          {branches.map(({ person: b, count }) => {
            const note = [b.status, b.alias].filter(Boolean).join(", ");
            return (
              <li key={b.id}>
                <Link className={styles.branch} href={`/pha-do?focus=${b.id}`}>
                  <Avatar name={displayName(b)} seed={b.id} female={b.gender === "female"} photo={b.photo} size={44} />
                  <span className={styles.branchText}>
                    <b>{displayName(b)}</b>
                    <small>{note || (getChildren(b.id).length ? `${getChildren(b.id).length} người con` : "Chưa ghi con cháu")}</small>
                    <span className={styles.bar} aria-hidden="true">
                      <span style={{ width: `${(count / biggest) * 100}%` }} />
                    </span>
                  </span>
                  <span className={styles.branchCount}>
                    <b className="num">{count}</b>
                    <small>người</small>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className={styles.upper}>
          Sơ đồ còn ghi <b>{peopleInChart("cac-doi-tren").length} người</b> thuộc các đời trên, từ cụ {top.callName}
          {upperBranches.length > 0 && (
            <>
              , gồm{" "}
              {upperBranches.map((u, i) => (
                <span key={u.id}>
                  {i > 0 && (i === upperBranches.length - 1 ? " và " : ", ")}
                  <PersonLink person={u}>{inlineName(u)}</PersonLink>
                </span>
              ))}
            </>
          )}
          .{" "}
          <Link href="/pha-do?so-do=cac-doi-tren" className={styles.more}>
            Xem sơ đồ các đời trên <ArrowRightIcon />
          </Link>
        </p>
      </section>

      {/* 5. Khắp nơi + trẻ nhất */}
      <div className="grid-2">
        <section className="card" aria-labelledby="khap-noi">
          <h2 className="card-title" id="khap-noi">
            Con cháu khắp nơi
          </h2>
          <ul className={styles.places}>
            {places.map((p) => (
              <li key={p.region}>
                <span>{p.region}</span>
                <span className={styles.bar} aria-hidden="true">
                  <span style={{ width: `${(p.count / maxPlace) * 100}%` }} />
                </span>
                <b className="num">{p.count}</b>
              </li>
            ))}
          </ul>
          <p className={`muted small ${styles.footnote}`}>Theo nơi ở ghi trong danh sách con cháu, tính cả vợ/chồng.</p>
        </section>

        <section className="card" aria-labelledby="nho-tuoi">
          <h2 className="card-title" id="nho-tuoi">
            Thế hệ trẻ nhất
          </h2>
          <ul className={styles.people}>
            {youngest().map((p) => {
              const parent = getParent(p);
              return (
                <li key={p.id}>
                  <Avatar name={displayName(p)} seed={p.id} female={p.gender === "female"} photo={p.photo} size={36} />
                  <span className={styles.personText}>
                    <PersonLink person={p} />
                    <small>
                      Đời {getGeneration(p)}
                      {parent ? ` · con ${inlineName(parent)}` : ""}
                    </small>
                  </span>
                  <b className="num muted">{yearOf(p.birth?.solar)}</b>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
