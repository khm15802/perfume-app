"use client";

// 나노바나나 디자인 참고 — 반투명 샴페인 유리 향수병
interface Props {
  color?: string;
  size?: number;
  variant?: "slim" | "round" | "wide";
}

export default function GlassBottle({ color = "#c8b8a0", size = 1, variant = "slim" }: Props) {
  const w = 56 * size;
  const h = 96 * size;
  const id = `gb-${Math.random().toString(36).slice(2,7)}-${variant}`;

  if (variant === "round") return (
    <svg width={w} height={h} viewBox="0 0 56 96" fill="none">
      <defs>
        <radialGradient id={`${id}-body`} cx="28%" cy="28%" r="72%">
          <stop offset="0%"  stopColor="rgba(255,252,248,0.65)"/>
          <stop offset="18%" stopColor="rgba(230,220,205,0.42)"/>
          <stop offset="55%" stopColor="rgba(210,200,185,0.22)"/>
          <stop offset="82%" stopColor="rgba(230,222,210,0.38)"/>
          <stop offset="100%" stopColor="rgba(200,190,175,0.12)"/>
        </radialGradient>
        <radialGradient id={`${id}-hl`} cx="22%" cy="20%" r="45%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.75)"/>
          <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
        </radialGradient>
        <linearGradient id={`${id}-cap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="rgba(230,218,200,0.95)"/>
          <stop offset="40%" stopColor="rgba(195,180,158,0.88)"/>
          <stop offset="100%" stopColor="rgba(170,155,135,0.80)"/>
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"  stopColor="rgba(255,255,255,0.55)"/>
          <stop offset="12%" stopColor="rgba(255,255,255,0)"/>
          <stop offset="88%" stopColor="rgba(255,255,255,0)"/>
          <stop offset="100%" stopColor="rgba(255,255,255,0.35)"/>
        </linearGradient>
        <filter id={`${id}-sh`}>
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="rgba(140,120,100,0.28)"/>
        </filter>
      </defs>
      {/* 캡 */}
      <ellipse cx="28" cy="10" rx="10" ry="8" fill={`url(#${id}-cap)`}/>
      <ellipse cx="25" cy="8.5" rx="3.5" ry="2" fill="rgba(255,255,255,0.35)"/>
      {/* 넥 */}
      <rect x="24" y="16" width="8" height="5" rx="1.5" fill={`url(#${id}-cap)`} opacity="0.75"/>
      {/* 둥근 병 몸체 */}
      <ellipse cx="28" cy="57" rx="21" ry="26" fill={`url(#${id}-body)`} filter={`url(#${id}-sh)`}
        stroke="rgba(210,200,185,0.2)" strokeWidth="0.8"/>
      <ellipse cx="28" cy="57" rx="21" ry="26" fill={`url(#${id}-hl)`}/>
      <ellipse cx="28" cy="57" rx="21" ry="26" fill={`url(#${id}-edge)`}/>
      {/* 내부 라벨 */}
      <ellipse cx="28" cy="57" rx="12" ry="15" fill="rgba(210,198,182,0.07)" stroke="rgba(200,185,165,0.12)" strokeWidth="0.6"/>
      {/* 바닥 반사 */}
      <ellipse cx="28" cy="82" rx="16" ry="3.5" fill="rgba(180,165,145,0.25)"/>
    </svg>
  );

  if (variant === "wide") return (
    <svg width={w} height={h} viewBox="0 0 56 96" fill="none">
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"  stopColor="rgba(255,252,248,0.05)"/>
          <stop offset="8%"  stopColor="rgba(255,252,248,0.60)"/>
          <stop offset="22%" stopColor="rgba(225,215,200,0.38)"/>
          <stop offset="50%" stopColor="rgba(210,200,185,0.22)"/>
          <stop offset="78%" stopColor="rgba(225,215,200,0.32)"/>
          <stop offset="92%" stopColor="rgba(255,252,248,0.52)"/>
          <stop offset="100%" stopColor="rgba(255,252,248,0.04)"/>
        </linearGradient>
        <linearGradient id={`${id}-cap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="rgba(232,220,202,0.95)"/>
          <stop offset="45%" stopColor="rgba(195,180,158,0.90)"/>
          <stop offset="100%" stopColor="rgba(165,148,128,0.82)"/>
        </linearGradient>
        <filter id={`${id}-sh`}>
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="rgba(140,120,100,0.28)"/>
        </filter>
      </defs>
      {/* 캡 */}
      <ellipse cx="28" cy="8" rx="11" ry="7" fill={`url(#${id}-cap)`}/>
      <ellipse cx="25" cy="6.5" rx="4" ry="2.2" fill="rgba(255,255,255,0.32)"/>
      <rect x="23" y="14" width="10" height="6" rx="1.5" fill={`url(#${id}-cap)`} opacity="0.75"/>
      {/* 와이드 병 몸체 */}
      <rect x="7" y="20" width="42" height="60" rx="7" fill={`url(#${id}-body)`} filter={`url(#${id}-sh)`}
        stroke="rgba(210,200,185,0.18)" strokeWidth="0.8"/>
      {/* 좌측 하이라이트 */}
      <rect x="7" y="20" width="6" height="60" rx="3" fill="rgba(255,255,255,0.18)"/>
      {/* 라벨 영역 */}
      <rect x="13" y="30" width="30" height="38" rx="3" fill="rgba(200,188,170,0.08)" stroke="rgba(200,188,170,0.14)" strokeWidth="0.6"/>
      <line x1="16" y1="33" x2="40" y2="33" stroke="rgba(190,178,160,0.22)" strokeWidth="0.5"/>
      <line x1="16" y1="65" x2="40" y2="65" stroke="rgba(190,178,160,0.22)" strokeWidth="0.5"/>
      {/* 바닥 */}
      <rect x="7" y="75" width="42" height="8" rx="3.5" fill="rgba(180,165,145,0.2)"/>
    </svg>
  );

  // slim (default) — 나노바나나 스타일 슬림 직사각형
  return (
    <svg width={w} height={h} viewBox="0 0 56 96" fill="none">
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"  stopColor="rgba(255,252,248,0.04)"/>
          <stop offset="7%"  stopColor="rgba(255,252,248,0.62)"/>
          <stop offset="20%" stopColor="rgba(225,215,200,0.40)"/>
          <stop offset="50%" stopColor="rgba(210,200,185,0.20)"/>
          <stop offset="80%" stopColor="rgba(225,215,200,0.30)"/>
          <stop offset="93%" stopColor="rgba(255,252,248,0.55)"/>
          <stop offset="100%" stopColor="rgba(255,252,248,0.03)"/>
        </linearGradient>
        <linearGradient id={`${id}-cap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="rgba(235,222,204,0.96)"/>
          <stop offset="40%" stopColor="rgba(198,183,160,0.92)"/>
          <stop offset="100%" stopColor="rgba(168,150,128,0.85)"/>
        </linearGradient>
        <linearGradient id={`${id}-neck`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"  stopColor="rgba(255,252,248,0.04)"/>
          <stop offset="30%" stopColor="rgba(235,225,210,0.55)"/>
          <stop offset="70%" stopColor="rgba(215,205,190,0.38)"/>
          <stop offset="100%" stopColor="rgba(255,252,248,0.04)"/>
        </linearGradient>
        <filter id={`${id}-sh`}>
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="rgba(130,115,95,0.30)"/>
        </filter>
      </defs>

      {/* 캡 */}
      <rect x="18" y="2" width="20" height="13" rx="4.5" fill={`url(#${id}-cap)`} filter={`url(#${id}-sh)`}/>
      <rect x="20" y="3" width="7" height="10" rx="2" fill="rgba(255,255,255,0.28)"/>

      {/* 넥 */}
      <rect x="22" y="13" width="12" height="8" rx="2" fill={`url(#${id}-neck)`}/>

      {/* 본체 */}
      <rect x="13" y="21" width="30" height="64" rx="5.5" fill={`url(#${id}-body)`} filter={`url(#${id}-sh)`}
        stroke="rgba(210,200,185,0.18)" strokeWidth="0.7"/>

      {/* 좌측 하이라이트 에지 */}
      <rect x="13" y="21" width="5" height="64" rx="2.5" fill="rgba(255,255,255,0.20)"/>

      {/* 라벨 테두리 */}
      <rect x="17" y="33" width="22" height="38" rx="2.5"
        fill="rgba(200,188,170,0.06)"
        stroke="rgba(195,182,162,0.18)" strokeWidth="0.6"/>
      <line x1="20" y1="36" x2="36" y2="36" stroke="rgba(190,178,160,0.28)" strokeWidth="0.5"/>
      <line x1="20" y1="68" x2="36" y2="68" stroke="rgba(190,178,160,0.20)" strokeWidth="0.5"/>

      {/* 바닥 두께감 */}
      <rect x="14" y="80" width="28" height="7" rx="2.8" fill="rgba(180,165,145,0.20)"/>
    </svg>
  );
}
