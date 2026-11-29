/**
 * Tranh phong cảnh quê vẽ bằng SVG, dùng làm nền phần đầu trang khi chưa có ảnh thật:
 * trời chiều, trăng, mây, núi nhiều lớp chìm trong sương, mái đình và cây đa.
 */
export function HeroScape({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14080a" />
          <stop offset=".45" stopColor="#3a1414" />
          <stop offset=".72" stopColor="#7a3a26" />
          <stop offset=".85" stopColor="#a8643a" />
        </linearGradient>
        <radialGradient id="hs-moon" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff3cf" />
          <stop offset=".6" stopColor="#f2d58a" />
          <stop offset="1" stopColor="#f2d58a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hs-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#f6c76a" stopOpacity=".45" />
          <stop offset="1" stopColor="#f6c76a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9a26a" stopOpacity="0" />
          <stop offset=".6" stopColor="#d9a26a" stopOpacity=".28" />
          <stop offset="1" stopColor="#d9a26a" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#hs-sky)" />

      {/* Trăng và quầng sáng */}
      <circle cx="1040" cy="300" r="260" fill="url(#hs-glow)" />
      <circle cx="1040" cy="300" r="62" fill="url(#hs-moon)" />

      {/* Mây mảnh */}
      <g fill="none" stroke="#f2d58a" strokeLinecap="round" opacity=".22">
        <path d="M140 210c60-18 120-18 190 0s150 18 230 0" strokeWidth="2" />
        <path d="M240 240c50-10 100-10 160 0" strokeWidth="1.5" />
        <path d="M860 170c70-16 140-16 220 0s130 14 200 0" strokeWidth="2" />
        <path d="M980 205c40-8 80-8 130 0" strokeWidth="1.5" />
      </g>

      {/* Núi xa */}
      <path
        d="M0 560 L120 500 L230 530 L360 440 L470 500 L590 430 L720 510 L850 450 L980 520 L1110 440 L1240 500 L1360 460 L1440 490 V900 H0Z"
        fill="#5a2a22"
        opacity=".75"
      />
      <rect y="470" width="1440" height="160" fill="url(#hs-mist)" />

      {/* Núi giữa */}
      <path
        d="M0 620 C120 560 200 590 300 560 S480 520 560 580 S760 600 860 560 S1060 520 1160 590 S1360 600 1440 570 V900 H0Z"
        fill="#3e1a17"
      />
      <rect y="560" width="1440" height="140" fill="url(#hs-mist)" opacity=".8" />

      {/* Đồi gần */}
      <path
        d="M0 700 C160 660 280 690 420 670 S700 640 840 680 S1120 700 1260 670 S1400 660 1440 670 V900 H0Z"
        fill="#2a1011"
      />

      {/* Mái đình */}
      <g fill="#1a0809" transform="translate(980 600)">
        <path d="M-10 70 L250 70 L250 110 L-10 110Z" />
        <path d="M-40 72 Q20 60 40 40 L200 40 Q220 60 280 72 Q290 62 300 58 Q262 56 236 34 L224 20 L16 20 L4 34 Q-22 56 -60 58 Q-50 62 -40 72Z" />
        <path d="M30 20 Q60 6 70 -8 L170 -8 Q180 6 210 20Z" />
        <rect x="112" y="-22" width="16" height="16" />
        <path d="M60 -8 Q50 -18 40 -20 M180 -8 Q190 -18 200 -20" stroke="#1a0809" strokeWidth="4" fill="none" />
      </g>

      {/* Cây đa: tán rộng nhiều chùm, rễ phụ thõng xuống */}
      <g fill="#140708">
        <path d="M228 790 C224 730 222 680 230 640 L214 610 L236 622 L250 590 L262 622 L288 604 L270 640 C276 690 276 740 282 790Z" />
        <ellipse cx="250" cy="560" rx="190" ry="62" />
        <ellipse cx="120" cy="575" rx="90" ry="44" />
        <ellipse cx="385" cy="572" rx="96" ry="46" />
        <ellipse cx="190" cy="520" rx="110" ry="54" />
        <ellipse cx="320" cy="515" rx="115" ry="56" />
        <ellipse cx="255" cy="480" rx="95" ry="50" />
        <ellipse cx="60" cy="600" rx="56" ry="26" />
        <ellipse cx="450" cy="598" rx="58" ry="26" />
      </g>
      <g stroke="#140708" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M90 600 C92 640 90 680 94 720" />
        <path d="M130 610 C128 660 132 700 130 760" />
        <path d="M170 605 C172 650 168 690 172 740" />
        <path d="M330 605 C328 660 334 700 330 750" />
        <path d="M372 605 C374 650 370 690 376 730" />
        <path d="M418 602 C420 640 416 670 420 705" />
      </g>

      {/* Ruộng bậc thang tiền cảnh */}
      <path d="M0 780 C240 750 480 770 720 755 S1200 740 1440 760 V900 H0Z" fill="#120607" />
      <g fill="none" stroke="#d4af37" strokeOpacity=".12" strokeWidth="1.5">
        <path d="M0 805 C260 780 520 800 780 785 S1220 770 1440 790" />
        <path d="M0 840 C280 815 540 835 800 820 S1240 805 1440 825" />
      </g>
    </svg>
  );
}
