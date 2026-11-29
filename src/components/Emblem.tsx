import type { SVGProps } from "react";

/** Biểu tượng dòng họ: cây có cội trong vòng tròn, nét vàng (dùng currentColor). */
export function Emblem(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="32" cy="32" r="30" strokeWidth="1.4" />
      <circle cx="32" cy="32" r="26.5" strokeWidth="0.8" opacity="0.6" />
      {/* tán cây */}
      <g strokeWidth="1.6">
        <path d="M32 36V22" />
        <path d="M32 30c-3-3-7-4-10-3M32 27c3-3 7-4 10-3M32 24c-2-3-5-5-8-5M32 24c2-3 5-5 8-5M32 22c0-3 0-5 0-7" />
        <path d="M22 27c-3 0-5-2-6-4M42 24c3 0 5-2 6-4M24 19c-2-1-3-3-3-5M40 19c2-1 3-3 3-5" />
      </g>
      <g fill="currentColor" stroke="none" opacity="0.9">
        <circle cx="16" cy="23" r="1.6" />
        <circle cx="48" cy="20" r="1.6" />
        <circle cx="21" cy="14" r="1.5" />
        <circle cx="43" cy="14" r="1.5" />
        <circle cx="32" cy="14" r="1.7" />
        <circle cx="26" cy="21" r="1.2" />
        <circle cx="38" cy="21" r="1.2" />
      </g>
      {/* mặt đất và rễ */}
      <path d="M18 37h28" strokeWidth="1.4" />
      <g strokeWidth="1.3">
        <path d="M32 37v6M32 40c-3 2-6 3-9 3M32 40c3 2 6 3 9 3M32 43c-2 2-4 4-7 5M32 43c2 2 4 4 7 5" />
      </g>
    </svg>
  );
}
