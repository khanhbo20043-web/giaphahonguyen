import Link from "next/link";
import { PersonLink } from "@/components/PersonLink";
import {
  chartRoot,
  clan,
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

export default function HomePage() {
  const root = chartRoot("chi-truong");
  const top = chartRoot("cac-doi-tren");
  const s = stats();
  const rootAlias = root.alias?.replace("tên khác: ", "");
  const branches = getChildren(root.id);

  const facts: [string, string][] = [
    ["Cụ tổ (các đời trên)", `Cụ ${top.callName} – cụ bà ${top.spouses?.[0]?.name ?? ""}`],
    ["Chi trưởng", `Cụ ${root.callName}${rootAlias ? ` (${rootAlias})` : ""} – cụ bà ${root.spouses?.[0]?.name ?? ""}`],
    ["Số đời trong sơ đồ", `${maxGeneration("chi-truong")} đời (chi trưởng)`],
    ["Nhân khẩu ghi chép", `${s.total} người`],
    ["Có ngày sinh", `${s.withBirth} người`],
    ["Quê quán", clan.place.full],
  ];

  return (
    <div className="home">
      <div>
        <section className="panel" aria-labelledby="loi-tua">
          <h2 className="ph" id="loi-tua">
            Lời tựa
          </h2>
          <div className="pb">
            {clan.intro.map((para, i) => (
              <p key={i} className={i === 0 ? "lead" : undefined}>
                {para}
              </p>
            ))}
            <p style={{ margin: "14px 0 0", display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link className="btn pri" href="/pha-do">
                Xem phả đồ dòng họ
              </Link>
              <Link className="btn" href="/pha-ky">
                Tra cứu theo tên
              </Link>
            </p>
          </div>
        </section>

        <section className="panel" aria-labelledby="chi-nhanh">
          <h2 className="ph" id="chi-nhanh">
            Các chi nhánh trong sơ đồ
          </h2>
          <div className="pb">
            <p style={{ margin: "0 0 10px" }}>
              Cụ <b>{root.callName}</b>
              {rootAlias ? ` (${rootAlias})` : ""} và cụ bà {root.spouses?.[0]?.name} sinh được {branches.length} người
              con. Mỗi người con là một nhánh:
            </p>
            <table className="ledger">
              <thead>
                <tr>
                  <th>Nhánh</th>
                  <th>Ghi chú</th>
                  <th style={{ textAlign: "right" }}>Số người</th>
                </tr>
              </thead>
              <tbody>
                {branches.map((b) => (
                  <tr key={b.id}>
                    <td>
                      <PersonLink person={b} />
                    </td>
                    <td>
                      {[b.status, b.alias].filter(Boolean).join(", ") ||
                        (getChildren(b.id).length ? "" : "Không thấy ghi con cháu")}
                    </td>
                    <td className="y" style={{ textAlign: "right" }}>
                      {1 + getDescendantCount(b.id)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ margin: "14px 0 0" }}>
              Sơ đồ còn ghi <b>{peopleInChart("cac-doi-tren").length} người</b> thuộc các đời trên, từ cụ {top.callName} – cụ
              bà {top.spouses?.[0]?.name}, trong đó có chi ông Tràng, chi ông Giản và nhánh ông Quang.{" "}
              <Link className="more" style={{ margin: 0 }} href="/pha-do?so-do=cac-doi-tren">
                Xem sơ đồ các đời trên ›
              </Link>
            </p>
          </div>
        </section>
      </div>

      <aside>
        <section className="panel" aria-labelledby="pha-luoc">
          <h2 className="ph" id="pha-luoc">
            Phả lược
          </h2>
          <div className="pb">
            <table className="kv">
              <tbody>
                {facts.map(([k, v]) => (
                  <tr key={k}>
                    <th>{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel" aria-labelledby="khap-noi">
          <h2 className="ph" id="khap-noi">
            Con cháu khắp nơi
          </h2>
          <div className="pb">
            <ul className="mini places">
              {placeCounts().map((p) => (
                <li key={p.region}>
                  <div className="d">{p.count}</div>
                  <div>
                    <b>{p.region}</b>
                  </div>
                </li>
              ))}
              <li>
                <div />
                <div>
                  <span>Theo nơi ở ghi trong danh sách con cháu</span>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="panel" aria-labelledby="nho-tuoi">
          <h2 className="ph" id="nho-tuoi">
            Thế hệ nhỏ tuổi nhất
          </h2>
          <div className="pb">
            <ul className="mini">
              {youngest().map((p) => {
                const parent = getParent(p);
                return (
                  <li key={p.id}>
                    <div className="d">
                      {yearOf(p.birth?.solar)}
                      <small>đời {getGeneration(p)}</small>
                    </div>
                    <div>
                      <PersonLink person={p} />
                      {parent && <span>Con {inlineName(parent)}</span>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </aside>
    </div>
  );
}
