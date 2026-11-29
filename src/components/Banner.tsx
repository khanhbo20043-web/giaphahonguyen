import { clan } from "@/lib/genealogy";

/** Định nghĩa hoa văn mây vàng một lần, dùng lại bằng <use>. */
function OrnamentDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="gg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset=".45" stopColor="#e8bd4f" />
          <stop offset="1" stopColor="#a8760f" />
        </linearGradient>
        <radialGradient id="pearl" cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#fffbe6" />
          <stop offset=".45" stopColor="#ffd970" />
          <stop offset="1" stopColor="#c7861a" />
        </radialGradient>
      </defs>
      <symbol id="cloudorn" viewBox="0 0 300 150">
        <g fill="none" stroke="url(#gg)" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 104c0-20 16-34 34-34s32 14 32 30-11 24-22 24-16-8-16-16 6-12 11-12" strokeWidth="7" />
          <path d="M84 96c4-20 22-32 41-29s30 20 27 37-17 22-28 19-14-11-11-18 10-9 15-6" strokeWidth="7" />
          <path d="M152 100c6-15 21-22 35-18s21 18 16 31-16 15-24 11-9-11-5-16 10-5 13-1" strokeWidth="6" />
          <path d="M8 128c30 0 52-6 86-6s56 8 92 8 56-7 78-7" strokeWidth="5" />
          <path d="M40 140c26 0 40-4 66-4s44 5 70 5" strokeWidth="3" opacity=".7" />
          <path d="M210 58c8-6 18-6 26 0M222 40c6-4 14-4 20 0" strokeWidth="3" opacity=".75" />
        </g>
        <g transform="translate(268 76)">
          <g stroke="url(#gg)" strokeWidth="4" strokeLinecap="round">
            <path d="M0-36V-50M25-25l10-10M36 0h14M25 25l10 10M0 36v14M-25 25l-10 10M-36 0h-14M-25-25l-10-10" />
          </g>
          <circle r="26" fill="url(#pearl)" />
          <path d="M-12-6a14 14 0 0 1 22-8" stroke="#fffbe6" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".9" />
        </g>
      </symbol>
    </svg>
  );
}

export function Banner() {
  return (
    <header className="banner">
      <OrnamentDefs />
      <div className="wrap">
        <svg className="orn" viewBox="0 0 300 150" aria-hidden="true">
          <use href="#cloudorn" />
        </svg>
        <div className="scroll">
          <p className="k">Gia phả dòng họ</p>
          <h1>Họ {clan.surname}</h1>
          <p className="motto">
            {clan.place.short.map((part, i) => (
              <span key={part}>
                {i > 0 && <i aria-hidden="true">◆</i>}
                {part}
              </span>
            ))}
          </p>
        </div>
        <svg className="orn r" viewBox="0 0 300 150" aria-hidden="true">
          <use href="#cloudorn" />
        </svg>
      </div>
    </header>
  );
}
