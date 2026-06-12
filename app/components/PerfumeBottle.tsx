"use client";

type BottleShape = "slim" | "round" | "square" | "wide";

interface Props {
  color: string;
  shape?: BottleShape;
  size?: number;
  label?: string;
}

export default function PerfumeBottle({ color, shape = "slim", size = 1, label }: Props) {
  const s = (n: number) => n * size;

  return (
    <svg
      width={s(56)}
      height={s(88)}
      viewBox="0 0 56 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`body-${color}-${shape}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0.7" />
          <stop offset="30%" stopColor={color} stopOpacity="1" />
          <stop offset="70%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor={color} stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={`highlight-${color}-${shape}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="white" stopOpacity="0" />
          <stop offset="20%" stopColor="white" stopOpacity="0.35" />
          <stop offset="45%" stopColor="white" stopOpacity="0.0" />
        </linearGradient>
        <linearGradient id={`cap-${color}-${shape}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.5" />
          <stop offset="100%" stopColor={color} stopOpacity="0.9" />
        </linearGradient>
        <filter id={`shadow-${shape}`} x="-20%" y="-5%" width="140%" height="115%">
          <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor={color} floodOpacity="0.35" />
        </filter>
      </defs>

      {shape === "slim" && <SlimBottle color={color} />}
      {shape === "round" && <RoundBottle color={color} />}
      {shape === "square" && <SquareBottle color={color} />}
      {shape === "wide" && <WideBottle color={color} />}

      {label && (
        <text
          x="28"
          y="74"
          textAnchor="middle"
          fontSize="5"
          fill="white"
          fillOpacity="0.7"
          fontFamily="serif"
        >
          {label}
        </text>
      )}
    </svg>
  );
}

function SlimBottle({ color }: { color: string }) {
  const id = `slim-${color}`;
  return (
    <>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0.65" />
          <stop offset="35%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={`${id}-h`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="white" stopOpacity="0" />
          <stop offset="25%" stopColor="white" stopOpacity="0.4" />
          <stop offset="50%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* 캡 */}
      <rect x="20" y="4" width="16" height="10" rx="3" fill={`url(#${id}-g)`} opacity="0.9" />
      <rect x="22" y="4" width="5" height="10" rx="1" fill="white" opacity="0.15" />
      {/* 넥 */}
      <rect x="24" y="13" width="8" height="6" fill={color} opacity="0.8" />
      {/* 몸체 */}
      <rect x="14" y="19" width="28" height="56" rx="4" fill={`url(#${id}-g)`} />
      {/* 하이라이트 */}
      <rect x="14" y="19" width="28" height="56" rx="4" fill={`url(#${id}-h)`} />
      {/* 라벨 영역 */}
      <rect x="18" y="32" width="20" height="28" rx="2" fill="white" opacity="0.12" />
      {/* 베이스 */}
      <rect x="12" y="74" width="32" height="5" rx="2" fill={color} opacity="0.7" />
    </>
  );
}

function RoundBottle({ color }: { color: string }) {
  const id = `round-${color}`;
  return (
    <>
      <defs>
        <radialGradient id={`${id}-g`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="white" stopOpacity="0.2" />
          <stop offset="40%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.6" />
        </radialGradient>
        <linearGradient id={`${id}-h`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.45" />
          <stop offset="50%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* 캡 */}
      <ellipse cx="28" cy="10" rx="8" ry="7" fill={color} opacity="0.85" />
      <ellipse cx="26" cy="8" rx="3" ry="2" fill="white" opacity="0.2" />
      {/* 넥 */}
      <rect x="24" y="15" width="8" height="5" rx="1" fill={color} opacity="0.75" />
      {/* 둥근 몸체 */}
      <ellipse cx="28" cy="51" rx="18" ry="24" fill={`url(#${id}-g)`} />
      <ellipse cx="28" cy="51" rx="18" ry="24" fill={`url(#${id}-h)`} />
      {/* 라벨 */}
      <ellipse cx="28" cy="51" rx="11" ry="14" fill="white" opacity="0.1" />
      {/* 베이스 */}
      <ellipse cx="28" cy="74" rx="14" ry="3" fill={color} opacity="0.5" />
    </>
  );
}

function SquareBottle({ color }: { color: string }) {
  const id = `square-${color}`;
  return (
    <>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0.6" />
          <stop offset="40%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id={`${id}-h`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="white" stopOpacity="0" />
          <stop offset="20%" stopColor="white" stopOpacity="0.45" />
          <stop offset="40%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {/* 캡 - 넓고 납작 */}
      <rect x="16" y="5" width="24" height="9" rx="2" fill={color} opacity="0.9" />
      <rect x="18" y="5" width="6" height="9" fill="white" opacity="0.15" />
      {/* 넥 */}
      <rect x="22" y="13" width="12" height="5" fill={color} opacity="0.8" />
      {/* 몸체 - 각진 사각형 */}
      <rect x="11" y="18" width="34" height="57" rx="2" fill={`url(#${id}-g)`} />
      <rect x="11" y="18" width="34" height="57" rx="2" fill={`url(#${id}-h)`} />
      {/* 모서리 엣지 강조 */}
      <rect x="11" y="18" width="3" height="57" rx="1" fill={`url(#${id}-edge)`} />
      {/* 라벨 */}
      <rect x="16" y="30" width="24" height="32" rx="1" fill="white" opacity="0.1" />
      <rect x="17" y="31" width="22" height="1" fill="white" opacity="0.2" />
      <rect x="17" y="61" width="22" height="1" fill="white" opacity="0.2" />
      {/* 베이스 */}
      <rect x="9" y="74" width="38" height="5" rx="1" fill={color} opacity="0.65" />
    </>
  );
}

function WideBottle({ color }: { color: string }) {
  const id = `wide-${color}`;
  return (
    <>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0.6" />
          <stop offset="30%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={`${id}-h`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.4" />
          <stop offset="40%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* 캡 - 둥근 돔형 */}
      <ellipse cx="28" cy="10" rx="10" ry="8" fill={color} opacity="0.88" />
      <ellipse cx="25" cy="8" rx="4" ry="2.5" fill="white" opacity="0.2" />
      {/* 넥 */}
      <rect x="23" y="16" width="10" height="5" rx="1" fill={color} opacity="0.8" />
      {/* 넓은 몸체 */}
      <rect x="8" y="21" width="40" height="52" rx="6" fill={`url(#${id}-g)`} />
      <rect x="8" y="21" width="40" height="52" rx="6" fill={`url(#${id}-h)`} />
      {/* 중앙 가로 라인 디테일 */}
      <rect x="8" y="44" width="40" height="1.5" fill="white" opacity="0.12" />
      {/* 라벨 */}
      <rect x="14" y="28" width="28" height="30" rx="3" fill="white" opacity="0.1" />
      {/* 베이스 */}
      <rect x="6" y="72" width="44" height="5" rx="3" fill={color} opacity="0.65" />
    </>
  );
}
