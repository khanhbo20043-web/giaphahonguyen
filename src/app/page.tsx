import Link from "next/link";
import type { ReactNode } from "react";
import { Avatar } from "@/components/Avatar";
import { HeroScape } from "@/components/HeroScape";
import { ArrowRightIcon } from "@/components/icons";
import { PersonLink } from "@/components/PersonLink";
import {
  chartRoot,
  clan,
  displayName,
  getChildren,
  getDescendantCount,
  firstGeneration,
  generationCount,
  getGeneration,
  getParent,
  gioEntries,
  inlineName,
  maxGeneration,
  peopleInChart,
  placeCounts,
  stats,
  youngest,
} from "@/lib/genealogy";
import { yearOf } from "@/lib/text";
import styles from "./home.module.css";

function SectionHead({ eyebrow, title, children, light }: { eyebrow: string; title: ReactNode; children?: ReactNode; light?: boolean }) {
  return (
    <header className={styles.sectionHead} data-light={light || undefined}>
      <span className={styles.eyebrow}>{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </header>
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
  const gioCount = gioEntries().length;

  const tiles: [number, string][] = [
    [generationCount("chi-truong"), `Đời trong chi trưởng (đời ${firstGeneration("chi-truong")}–${maxGeneration("chi-truong")})`],
    [s.total, "Người được ghi chép"],
    [branches.length, "Nhánh con cụ " + root.callName],
    [places.length, "Tỉnh, thành con cháu sinh sống"],
  ];

  const pillars: [string, string, string][] = [
    ["Nguồn cội", "Ta từ đâu mà ra?", `Từ cụ ${top.callName} các đời trên, đến chi trưởng cụ ${root.callName} — gốc rễ của mỗi người con họ ${clan.surname} hôm nay.`],
    ["Nếp nhà", "Ta giữ gìn điều gì?", "Lòng hiếu kính tổ tiên, tình thuận hòa anh em, chữ tín trong làm ăn và chữ học để lập thân."],
    ["Mạch nối", "Ta để lại gì?", "Một cuốn gia phả được ghi chép đầy đủ, để con cháu dù ở phương nào cũng còn đường tìm về."],
  ];

  const explore: [string, string, string][] = [
    ["/pha-do", "Phả đồ dòng họ", "Sơ đồ các thế hệ: kéo, phóng to, tìm từng người."],
    ["/pha-ky", "Phả ký các đời", "Danh sách thành viên theo từng đời, tra cứu theo tên."],
    ["#cac-nhanh", "Các nhánh", `${branches.length} nhánh tỏa ra từ cụ ${root.callName}.`],
    ["/pha-do?so-do=cac-doi-tren", "Các đời trên", `${peopleInChart("cac-doi-tren").length} người, từ cụ ${top.callName}.`],
    ["/ngay-gio", "Ngày giỗ", gioCount ? `${gioCount} ngày giỗ, tự đổi sang dương lịch.` : "Lịch giỗ theo âm lịch, tự đổi sang dương lịch."],
    ["/lien-he", "Liên hệ & đóng góp", "Gửi tên, ngày giỗ, ảnh để gia phả thêm đầy đủ."],
  ];

  return (
    <>
      {/* 1. Hero */}
      <section className={styles.hero} data-photo={clan.heroImage ? true : undefined}>
        {clan.heroImage && <img className={styles.heroBlur} src={clan.heroImage} alt="" aria-hidden="true" />}
        {clan.heroImage ? (
          <img
            className={`${styles.heroMedia} ${styles.heroPhoto}`}
            src={clan.heroImage}
            alt=""
            style={{
              ["--hero-pos" as string]: clan.heroImagePosition || "50% 50%",
              filter: clan.heroImageBrightness ? `brightness(${clan.heroImageBrightness / 100})` : undefined,
            }}
          />
        ) : (
          <HeroScape className={styles.heroMedia} />
        )}
        <div className={styles.heroShade} />
        <div className={styles.heroFrame} aria-hidden="true" />
        <div className={`container ${styles.heroBody}`}>
          <span className={styles.heroEyebrow}>
            {clan.branchLabel} · {clan.place.short.join(" · ")}
          </span>
          <h1 className={styles.heroTitle}>
            Gia Phả{" "}
            <br />
            Dòng Họ {clan.surname}
          </h1>
          <p className={styles.heroMotto}>{clan.motto} — nối quá khứ, hiện tại và mai sau.</p>
          <div className={styles.heroActions}>
            <Link className="btn btn-gold" href="/pha-do">
              Khám phá phả đồ
            </Link>
            <Link className="btn btn-outline-light" href="/pha-ky">
              Tra cứu theo tên
            </Link>
          </div>
        </div>
        <a href="#loi-mo" className={styles.scrollCue} aria-label="Cuộn xuống">
          <span />
        </a>
      </section>

      {/* 2. Lời mở */}
      <section id="loi-mo" className={styles.section}>
        <div className="container">
          <div className={styles.intro}>
            <SectionHead eyebrow="Lời mở" title="Biết mình từ đâu, để biết mình sẽ đi về đâu" />
            <div className={styles.introText}>
              {clan.intro.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
          <ul className={styles.pillars}>
            {pillars.map(([tag, q, text], i) => (
              <li key={tag}>
                <span className={styles.pillarNum}>{`0${i + 1}`}</span>
                <span className={styles.eyebrow}>{tag}</span>
                <h3>{q}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Số liệu */}
      <section id="so-lieu" className={styles.statsBand} aria-label="Số liệu chính">
        <div className={`container ${styles.stats}`}>
          {tiles.map(([value, label]) => (
            <div key={label} className={styles.stat}>
              <b className="num">{value}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Khám phá */}
      <section id="kham-pha" className={styles.section} data-tone="soft">
        <div className="container">
          <SectionHead eyebrow="Khám phá" title="Hành trình về nguồn cội">
            Mỗi mục mở ra một lát cắt của gia phả: từ sơ đồ các thế hệ, danh sách từng đời đến lịch giỗ và tư liệu.
          </SectionHead>
          <ul className={styles.explore}>
            {explore.map(([href, title, text], i) => (
              <li key={href}>
                <Link href={href} className={styles.exploreCard}>
                  <span className={styles.exploreNum}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className={styles.exploreMore}>
                    Tìm hiểu <ArrowRightIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Các nhánh */}
      <section id="cac-nhanh" className={styles.section}>
        <div className="container">
          <SectionHead eyebrow="Chi trưởng" title="Các nhánh của dòng họ">
            Cụ {root.callName}
            {rootAlias ? ` (${rootAlias})` : ""} và cụ bà {root.spouses?.[0]?.name} sinh được {branches.length} người con —
            mỗi người con là một nhánh tỏa ra từ một gốc chung.
          </SectionHead>
          <ul className={styles.branches}>
            {branches.map(({ person: b, count }) => {
              const note = [b.status, b.alias].filter(Boolean).join(", ");
              const kids = getChildren(b.id).length;
              return (
                <li key={b.id}>
                  <Link className={styles.branch} href={`/pha-do?focus=${b.id}`}>
                    <Avatar name={displayName(b)} seed={b.id} female={b.gender === "female"} photo={b.photo} size={48} />
                    <span className={styles.branchText}>
                      <b>{displayName(b)}</b>
                      <small>{note || (kids ? `${kids} người con` : "Chưa ghi con cháu")}</small>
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
        </div>
      </section>

      {/* 6. Câu đối */}
      <section id="cau-doi" className={styles.quote}>
        <HeroScape className={styles.quoteMedia} />
        <div className={styles.quoteShade} />
        <div className={`container ${styles.quoteBody}`}>
          <span className={styles.quoteMark} aria-hidden="true">
            “
          </span>
          <p className={styles.quoteText}>{clan.motto} — con người có tổ có tông</p>
          <p className={styles.quoteSub}>Mỗi cái tên trong gia phả là một nhịp cầu nối các thế hệ.</p>
        </div>
      </section>

      {/* 7. Khắp nơi + trẻ nhất */}
      <section id="khap-noi" className={styles.section}>
        <div className="container">
          <div className={styles.duo}>
            <div className={styles.panel}>
              <SectionHead eyebrow="Con cháu khắp nơi" title="Nơi các gia đình đang sống" />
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
              <p className={styles.footnote}>Theo nơi ở ghi trong danh sách con cháu, tính cả vợ/chồng.</p>
            </div>
            <div className={styles.panel}>
              <SectionHead eyebrow="Thế hệ tiếp nối" title="Những người con trẻ nhất" />
              <ul className={styles.people}>
                {youngest().map((p) => {
                  const parent = getParent(p);
                  return (
                    <li key={p.id}>
                      <Avatar name={displayName(p)} seed={p.id} female={p.gender === "female"} photo={p.photo} size={40} />
                      <span className={styles.personText}>
                        <PersonLink person={p} />
                        <small>
                          Đời {getGeneration(p)}
                          {parent ? ` · con ${inlineName(parent)}` : ""}
                        </small>
                      </span>
                      <b className={`num ${styles.year}`}>{yearOf(p.birth?.solar)}</b>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Kêu gọi */}
      <section id="tiep-noi" className={styles.cta}>
        <div className={`container ${styles.ctaBody}`}>
          <SectionHead eyebrow="Cùng tiếp nối" title="Gìn giữ ký ức, nối dài mạch nguồn" light>
            Mỗi cái tên, mỗi ngày giỗ, mỗi tấm ảnh bạn góp vào đều giúp gia phả thêm đầy đặn cho con cháu mai sau.
          </SectionHead>
          <Link className="btn btn-gold" href="/lien-he">
            Đóng góp tư liệu
          </Link>
        </div>
      </section>
    </>
  );
}
