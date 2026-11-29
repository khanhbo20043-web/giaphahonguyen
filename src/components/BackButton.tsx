"use client";

import { useRouter } from "next/navigation";

export function BackButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="back"
      onClick={() => (window.history.length > 1 ? router.back() : router.push("/pha-ky"))}
    >
      ‹ Về trang trước
    </button>
  );
}
