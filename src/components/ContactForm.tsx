"use client";

import { useState } from "react";
import styles from "./ContactForm.module.css";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Ô gửi lời nhắn. Trang web không có máy chủ gửi thư, nên nội dung được chuyển qua dịch vụ
 * FormSubmit (formsubmit.co) tới email của ban liên lạc. Lần gửi đầu tiên FormSubmit sẽ gửi
 * một thư "Activate Form" tới email đó: bấm xác nhận một lần là từ đó thư về thẳng hộp thư.
 */
export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");

  return (
    <form
      className={styles.form}
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = Object.fromEntries(new FormData(form).entries());
        setStatus("sending");
        try {
          const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              ...data,
              _subject: `Gia phả họ Nguyễn — lời nhắn từ ${data["Họ tên"]}`,
              _replyto: data["Email"],
              _template: "table",
              _captcha: "false",
            }),
          });
          const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
          if (res.ok && String(json.success) === "true") {
            setStatus("sent");
            form.reset();
          } else {
            setStatus("error");
          }
        } catch {
          setStatus("error");
        }
      }}
    >
      {/* Ô bẫy chống tin rác: người thật không thấy ô này */}
      <input type="text" name="_honey" className={styles.honey} tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <input className={styles.field} name="Họ tên" required placeholder="Họ tên người liên hệ *" aria-label="Họ tên người liên hệ" autoComplete="name" />
      <input className={styles.field} name="Email" type="email" required placeholder="Địa chỉ E-mail *" aria-label="Địa chỉ E-mail" autoComplete="email" />
      <input className={styles.field} name="Số điện thoại" type="tel" required placeholder="Số điện thoại *" aria-label="Số điện thoại" autoComplete="tel" />
      <textarea className={styles.field} name="Nội dung" required rows={6} placeholder="Nội dung *" aria-label="Nội dung" />

      <button type="submit" className={styles.submit} disabled={status === "sending"}>
        {status === "sending" ? "Đang gửi…" : "Gửi"}
      </button>

      <p className={styles.status} role="status" data-state={status}>
        {status === "sent" && "Đã gửi lời nhắn. Cảm ơn bạn, ban liên lạc sẽ liên hệ lại sớm."}
        {status === "error" && (
          <>
            Chưa gửi được, bạn thử lại sau ít phút hoặc gửi thư trực tiếp tới <a href={`mailto:${email}`}>{email}</a>.
          </>
        )}
      </p>
    </form>
  );
}
