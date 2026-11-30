"use client";

import { useState } from "react";
import styles from "./ContactForm.module.css";

/**
 * Ô gửi lời nhắn. Trang web không có máy chủ gửi thư, nên bấm "Gửi" sẽ mở ứng dụng email
 * của người xem với sẵn nội dung đã điền, gửi tới địa chỉ của ban liên lạc.
 */
export function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        const subject = `Liên hệ gia phả — ${name}`;
        const body = `Họ tên: ${name}\nEmail: ${from}\nSố điện thoại: ${phone}\n\n${message}`;
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }}
    >
      <label>
        Họ tên người liên hệ *
        <input className="input" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </label>
      <label>
        Email *
        <input className="input" type="email" required value={from} onChange={(e) => setFrom(e.target.value)} autoComplete="email" />
      </label>
      <label>
        Số điện thoại *
        <input className="input" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
      </label>
      <label>
        Nội dung liên hệ *
        <textarea className="input" required rows={6} value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <button type="submit" className="btn btn-primary">
        Gửi
      </button>
      <p className="muted small">Bấm Gửi sẽ mở ứng dụng email trên máy bạn với nội dung đã điền sẵn.</p>
    </form>
  );
}
