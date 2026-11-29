"use client";

import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { ArrowRightIcon, CloseIcon } from "@/components/icons";
import type { TreeNode } from "@/lib/types";
import styles from "./tree.module.css";

interface Props {
  person: TreeNode;
  parent?: TreeNode;
  childCount: number;
  onClose: () => void;
  onCenter: () => void;
  onSelect: (id: string) => void;
}

/** Bảng tóm tắt người đang chọn trên phả đồ. */
export function DetailPanel({ person: p, parent, childCount, onClose, onCenter, onSelect }: Props) {
  return (
    <aside className={styles.detail} aria-label={`Thông tin ${p.label}`}>
      <button type="button" className={styles.detailClose} onClick={onClose} aria-label="Đóng">
        <CloseIcon />
      </button>
      <div className={styles.detailHead}>
        <Avatar name={p.label} seed={p.id} female={p.female} photo={p.photo} size={52} />
        <div>
          <span className="eyebrow">Đời {p.gen}</span>
          <h2 className={styles.detailName}>{p.label}</h2>
        </div>
      </div>
      <dl className="dl small">
        {parent && (
          <div>
            <dt>Con của</dt>
            <dd>
              <button type="button" className={styles.linkBtn} onClick={() => onSelect(parent.id)}>
                {parent.label}
              </button>
            </dd>
          </div>
        )}
        {p.spouseLine && (
          <div>
            <dt>{p.female ? "Chồng" : "Vợ"}</dt>
            <dd>{p.spouseLine.replace(/^(Vợ|Chồng): /, "")}</dd>
          </div>
        )}
        {p.sub && (
          <div>
            <dt>Ghi chú</dt>
            <dd>{p.sub}</dd>
          </div>
        )}
        <div>
          <dt>Con cháu</dt>
          <dd>{childCount ? `${childCount} người con, ${p.descendants} con cháu` : "Chưa ghi"}</dd>
        </div>
      </dl>
      <div className={styles.detailActions}>
        <Link className="btn btn-primary btn-sm" href={`/nguoi/${p.id}`}>
          Xem trang chi tiết <ArrowRightIcon />
        </Link>
        <button type="button" className="btn btn-sm" onClick={onCenter}>
          Căn giữa
        </button>
      </div>
    </aside>
  );
}
