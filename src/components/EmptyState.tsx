import type { ReactNode } from "react";
import { IncenseIcon } from "./icons";
import styles from "./EmptyState.module.css";

interface Props {
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  icon?: ReactNode;
}

/** Khối thông báo khi chưa có dữ liệu. */
export function EmptyState({ title, children, actions, icon }: Props) {
  return (
    <div className={`card ${styles.box}`}>
      <div className={styles.icon}>{icon ?? <IncenseIcon />}</div>
      <h2 className={styles.title}>{title}</h2>
      {children && <div className={styles.body}>{children}</div>}
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
