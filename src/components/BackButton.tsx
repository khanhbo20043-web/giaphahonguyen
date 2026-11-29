"use client";

import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "./icons";

export function BackButton({ className = "btn" }: { className?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className={className}
      onClick={() => (window.history.length > 1 ? router.back() : router.push("/pha-ky"))}
    >
      <ArrowLeftIcon /> Về trang trước
    </button>
  );
}
