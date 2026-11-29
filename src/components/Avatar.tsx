import styles from "./Avatar.module.css";

interface Props {
  /** Tên hiển thị; lấy chữ cái đầu của tiếng cuối (tên gọi) */
  name: string;
  /** Chuỗi cố định (thường là id) để chọn màu nền */
  seed: string;
  female?: boolean;
  photo?: string;
  size?: number;
  className?: string;
}

/** "Nguyễn Văn Lâm" → "L"; "Ông Cầu" → "C"; "(chưa rõ tên)" → "?" */
export function initialOf(name: string): string {
  const clean = name.replace(/\(.*?\)/g, "").trim();
  if (!clean) return "?";
  const words = clean.split(/\s+/);
  return words[words.length - 1].charAt(0).toUpperCase();
}

function tone(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h % 6;
}

/** Ảnh chân dung nếu có, nếu không thì vòng tròn chữ cái đầu tên. */
export function Avatar({ name, seed, female, photo, size = 40, className }: Props) {
  const cls = [styles.avatar, female ? styles.female : styles.male, className].filter(Boolean).join(" ");
  const dim = { width: size, height: size, fontSize: Math.round(size * 0.42) };
  if (photo) {
    return <img className={cls} src={photo} alt="" style={dim} loading="lazy" />;
  }
  return (
    <span className={cls} data-tone={tone(seed)} style={dim} aria-hidden="true">
      {initialOf(name)}
    </span>
  );
}
