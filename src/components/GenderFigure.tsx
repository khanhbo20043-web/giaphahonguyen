import styles from "./GenderFigure.module.css";

/** Hình người trong vòng tròn màu (kiểu biển nhà vệ sinh): nam áo thẳng màu xanh, nữ váy xoè màu đỏ mận. */
export function GenderFigure({ female, size = 32, className }: { female?: boolean; size?: number; className?: string }) {
  const label = female ? "Nữ" : "Nam";
  return (
    <span
      className={[styles.figure, className].filter(Boolean).join(" ")}
      data-female={female || undefined}
      style={{ width: size, height: size }}
      title={label}
    >
      <svg viewBox="0 0 24 24" width={Math.round(size * 0.62)} height={Math.round(size * 0.62)} aria-hidden="true" fill="currentColor">
        <circle cx="12" cy="5.6" r="3.2" />
        {female ? (
          <path d="M12 10.2c-2.1 0-3.4 1.1-4 3.1L5.8 20.5h12.4L16 13.3c-.6-2-1.9-3.1-4-3.1z" />
        ) : (
          <path d="M8.6 10.2h6.8c1 0 1.8.8 1.8 1.8v8.5H6.8V12c0-1 .8-1.8 1.8-1.8z" />
        )}
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}

/** Ký hiệu vợ chồng. */
export function MarriageRing({ className }: { className?: string }) {
  return (
    <span className={[styles.ring, className].filter(Boolean).join(" ")} aria-hidden="true">
      ⚭
    </span>
  );
}

/** Dòng ghi chú ký hiệu, dùng chung cho cả hai kiểu phả đồ. */
export function GenderLegend({
  className,
  showRing = true,
  children,
}: {
  className?: string;
  /** Sơ đồ ngang đã ghi chữ "Vợ:/Chồng:" nên không cần ký hiệu ⚭ */
  showRing?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={[styles.legend, className].filter(Boolean).join(" ")} aria-label="Ghi chú ký hiệu">
      <span>
        <GenderFigure size={26} /> Nam
      </span>
      <span>
        <GenderFigure female size={26} /> Nữ
      </span>
      {showRing && (
        <span>
          <MarriageRing /> Vợ / chồng
        </span>
      )}
      {children}
    </div>
  );
}
