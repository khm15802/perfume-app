/**
 * Scentory 병 디자인 마스터 매핑
 *
 * 저작권 원칙: 브랜드 로고/텍스트 없음.
 * 실루엣·캡 형태·수액 색·시그니처 오브제만으로 직관적 유추 가능하게 추상화.
 */

// ─────────────────────────────────────────
// 타입 정의
// ─────────────────────────────────────────

export type BodyShape =
  | "rect"          // 표준 직사각형
  | "rect-slim"     // 슬림 직사각형
  | "rect-wide"     // 와이드 직사각형 (남성 헤비)
  | "rect-tapered"  // 아래가 약간 넓어지는 직사각형
  | "oval"          // 타원형
  | "round"         // 구형/원형
  | "cylindrical"   // 원통형
  | "amphora"       // 항아리/꽃병형 (넓은 바디 + 굵은 넥)
  | "slim-tall"     // 장신 슬림
  | "iconic";       // 아이코닉 커스텀 실루엣

export type CapStyle =
  | "flat"          // 납작한 직사각형 캡
  | "dome"          // 둥근 돔
  | "round-ball"    // 구형 캡
  | "cylinder"      // 원통형 캡
  | "cone"          // 원뿔형 캡
  | "ornate"        // 장식적·화려한 캡
  | "screw-metal"   // 금속 스크루 캡
  | "iconic";       // 커스텀 아이코닉 캡

export interface BottleSpec {
  shape: BodyShape;
  bodyRatio: number;      // width/height 비율 (0.3=매우슬림 ~ 0.9=매우와이드)
  neckRatio: number;      // 넥 너비/바디 너비 비율 (0=넥없음, 0.5=보통)
  neckHeight: number;     // 넥 높이 비율 (전체 높이 대비 0~0.35)
  capStyle: CapStyle;
  capColor: string;
  capRatio: number;       // 캡 높이 비율
  bodyTint: string;       // 유리 틴트 색상 (rgba)
  liquidColor: string;    // 내부 수액 색상
  liquidOpacity: number;  // 수액 투명도
  liquidLevel: number;    // 수액 높이 비율 (0.5~0.85)
  highlightPos: number;   // 하이라이트 위치 (0=왼쪽, 1=오른쪽)
  facets?: boolean;       // 커팅/패싯 여부
  accessory?: AccessorySpec;
  cornerRadius?: number;  // 바디 모서리 반경 (0~12)
}

export interface AccessorySpec {
  type: "ribbon" | "bow" | "orbital" | "chain";
  color: string;
  position: "neck" | "body-top" | "body-mid";
}

// 브랜드 매핑 구조
interface SubLineMap {
  keywords: string[];
  spec: Partial<BottleSpec>;
}

interface BrandDesign {
  default: BottleSpec;
  subLines?: SubLineMap[];
}

// ─────────────────────────────────────────
// 헬퍼: 기본 스펙 베이스
// ─────────────────────────────────────────

const BASE: BottleSpec = {
  shape: "rect",
  bodyRatio: 0.55,
  neckRatio: 0.42,
  neckHeight: 0.18,
  capStyle: "flat",
  capColor: "#2a2a2a",
  capRatio: 0.12,
  bodyTint: "rgba(220,230,240,0.18)",
  liquidColor: "rgba(210,175,110,0.55)",
  liquidOpacity: 0.55,
  liquidLevel: 0.72,
  highlightPos: 0.2,
  cornerRadius: 4,
};

const merge = (base: BottleSpec, partial: Partial<BottleSpec>): BottleSpec =>
  ({ ...base, ...partial });

// ─────────────────────────────────────────
// 마스터 브랜드 매핑
// ─────────────────────────────────────────

export const BRAND_DESIGNS: Record<string, BrandDesign> = {

  // ── CHANEL ─────────────────────────────
  "chanel": {
    default: merge(BASE, {
      shape: "rect",
      bodyRatio: 0.62,
      neckRatio: 0.48,
      neckHeight: 0.14,
      capStyle: "flat",
      capColor: "#1a1a1a",
      capRatio: 0.10,
      bodyTint: "rgba(240,235,220,0.22)",
      liquidColor: "rgba(220,195,130,0.52)",
      cornerRadius: 2,
    }),
    subLines: [
      {
        // Chance 시리즈 — 원형, 핑크 돔 캡
        keywords: ["chance"],
        spec: {
          shape: "round",
          bodyRatio: 0.80,
          neckRatio: 0.50,
          neckHeight: 0.10,
          capStyle: "dome",
          capColor: "#d4a0b0",
          capRatio: 0.14,
          liquidColor: "rgba(220,160,170,0.50)",
          accessory: { type: "orbital", color: "rgba(255,255,255,0.6)", position: "body-mid" },
          cornerRadius: 99,
        },
      },
      {
        // Bleu de Chanel — 직사각, 무광 차콜
        keywords: ["bleu"],
        spec: {
          bodyRatio: 0.72,
          capColor: "#252830",
          bodyTint: "rgba(200,215,235,0.20)",
          liquidColor: "rgba(160,185,215,0.48)",
        },
      },
      {
        // Coco / Coco Noir / Coco Mademoiselle — 약간 테이퍼
        keywords: ["coco", "mademoiselle"],
        spec: {
          shape: "rect-tapered",
          bodyRatio: 0.58,
          neckHeight: 0.20,
          capStyle: "dome",
          capColor: "#1a1a1a",
          liquidColor: "rgba(195,145,90,0.58)",
        },
      },
      {
        // Allure / Egoiste — 슬림, 크롬 캡
        keywords: ["allure", "egoiste"],
        spec: {
          shape: "rect-slim",
          bodyRatio: 0.44,
          capStyle: "cylinder",
          capColor: "#8a8a8a",
          liquidColor: "rgba(210,185,140,0.50)",
        },
      },
    ],
  },

  // ── DIOR ───────────────────────────────
  "dior": {
    default: merge(BASE, {
      bodyRatio: 0.58,
      capColor: "#1c1c1c",
      bodyTint: "rgba(225,235,245,0.18)",
      liquidColor: "rgba(200,180,140,0.52)",
      cornerRadius: 3,
    }),
    subLines: [
      {
        // Sauvage — 와이드, 짙은 블루그레이
        keywords: ["sauvage"],
        spec: {
          shape: "rect-wide",
          bodyRatio: 0.78,
          neckRatio: 0.45,
          neckHeight: 0.10,
          capStyle: "flat",
          capColor: "#1a1e28",
          bodyTint: "rgba(100,130,180,0.15)",
          liquidColor: "rgba(110,145,200,0.45)",
          cornerRadius: 5,
        },
      },
      {
        // J'adore — 항아리/앰포라형, 골드 캡, 페일 골드
        keywords: ["j'adore", "jadore"],
        spec: {
          shape: "amphora",
          bodyRatio: 0.56,
          neckRatio: 0.32,
          neckHeight: 0.28,
          capStyle: "round-ball",
          capColor: "#c8a840",
          capRatio: 0.16,
          liquidColor: "rgba(235,205,120,0.52)",
          cornerRadius: 8,
        },
      },
      {
        // Miss Dior — 라운드형, 리본 장식, 핑크
        keywords: ["miss dior"],
        spec: {
          shape: "oval",
          bodyRatio: 0.68,
          neckHeight: 0.12,
          capStyle: "dome",
          capColor: "#e8c0c8",
          liquidColor: "rgba(230,175,185,0.50)",
          accessory: { type: "bow", color: "#e8b0bc", position: "neck" },
          cornerRadius: 10,
        },
      },
      {
        // Poison / Hypnotic Poison — 구형 사과 실루엣
        keywords: ["poison"],
        spec: {
          shape: "round",
          bodyRatio: 0.82,
          neckRatio: 0.38,
          neckHeight: 0.08,
          capStyle: "dome",
          capColor: "#5a1a2a",
          bodyTint: "rgba(130,60,90,0.22)",
          liquidColor: "rgba(180,80,120,0.55)",
          cornerRadius: 99,
        },
      },
      {
        // Dior Homme — 직사각 남성, 차콜 플랫 캡
        keywords: ["homme"],
        spec: {
          bodyRatio: 0.52,
          neckHeight: 0.16,
          capColor: "#2a2a32",
          liquidColor: "rgba(160,160,190,0.45)",
        },
      },
      {
        // Fahrenheit — 직사각, 메탈 캡
        keywords: ["fahrenheit"],
        spec: {
          bodyRatio: 0.50,
          neckHeight: 0.20,
          capStyle: "cylinder",
          capColor: "#6a6a70",
          liquidColor: "rgba(180,140,80,0.50)",
        },
      },
    ],
  },

  // ── TOM FORD ───────────────────────────
  "tom ford": {
    default: merge(BASE, {
      shape: "rect-wide",
      bodyRatio: 0.80,
      neckRatio: 0.50,
      neckHeight: 0.08,
      capStyle: "flat",
      capColor: "#1a1510",
      capRatio: 0.13,
      bodyTint: "rgba(200,185,155,0.20)",
      liquidColor: "rgba(200,165,100,0.58)",
      cornerRadius: 2,
    }),
    subLines: [
      {
        // Black Orchid — 와이드, 블랙 바디, 다크 퍼플 수액
        keywords: ["black orchid"],
        spec: {
          bodyTint: "rgba(30,15,40,0.30)",
          liquidColor: "rgba(100,40,120,0.60)",
          capColor: "#8a5a20",
        },
      },
      {
        // Oud Wood / Tuscan Leather / Tobacco Vanille — 짙은 앰버
        keywords: ["oud", "tuscan leather", "tobacco"],
        spec: {
          bodyTint: "rgba(160,110,60,0.20)",
          liquidColor: "rgba(185,130,70,0.62)",
        },
      },
      {
        // Soleil Blanc / Soleil Neige / Neroli — 라이트, 화이트골드
        keywords: ["soleil", "neroli", "costa", "mandarino"],
        spec: {
          bodyTint: "rgba(230,225,210,0.20)",
          liquidColor: "rgba(235,215,160,0.48)",
          capColor: "#a8986a",
        },
      },
      {
        // Noir / Noir Extreme — 다크, 블랙 캡
        keywords: ["noir extreme", "noir de", "black lacquer"],
        spec: {
          bodyTint: "rgba(20,20,30,0.25)",
          liquidColor: "rgba(80,60,100,0.58)",
          capColor: "#080808",
        },
      },
    ],
  },

  // ── GUERLAIN ───────────────────────────
  "guerlain": {
    default: merge(BASE, {
      bodyRatio: 0.60,
      neckHeight: 0.20,
      capStyle: "ornate",
      capColor: "#b8982a",
      bodyTint: "rgba(230,210,170,0.20)",
      liquidColor: "rgba(215,175,100,0.55)",
      cornerRadius: 5,
    }),
    subLines: [
      {
        // Shalimar — 아이코닉 부채꼴, 진한 앰버
        keywords: ["shalimar"],
        spec: {
          shape: "amphora",
          bodyRatio: 0.62,
          neckRatio: 0.30,
          neckHeight: 0.30,
          capStyle: "ornate",
          capColor: "#c8a020",
          liquidColor: "rgba(200,150,60,0.65)",
          cornerRadius: 12,
        },
      },
      {
        // Mon Guerlain — 라운디시 직사각, 라벤더
        keywords: ["mon guerlain"],
        spec: {
          shape: "rect-tapered",
          bodyRatio: 0.58,
          capStyle: "dome",
          capColor: "#8060a0",
          liquidColor: "rgba(175,150,210,0.50)",
          cornerRadius: 8,
        },
      },
      {
        // La Petite Robe Noire — 드레스 실루엣, 블랙
        keywords: ["petite robe"],
        spec: {
          shape: "iconic",
          bodyTint: "rgba(20,20,20,0.35)",
          liquidColor: "rgba(30,10,40,0.70)",
          capColor: "#c8a020",
          accessory: { type: "ribbon", color: "#d4a030", position: "neck" },
        },
      },
      {
        // Aqua Allegoria — 장신 슬림, 식물성 라이트
        keywords: ["aqua allegoria"],
        spec: {
          shape: "slim-tall",
          bodyRatio: 0.38,
          neckHeight: 0.22,
          capStyle: "dome",
          capColor: "#4a8a50",
          bodyTint: "rgba(200,230,200,0.18)",
          liquidColor: "rgba(180,220,170,0.45)",
          cornerRadius: 6,
        },
      },
      {
        // L'Homme Idéal / Habit Rouge — 남성 클래식
        keywords: ["l'homme", "habit rouge", "vetiver"],
        spec: {
          bodyRatio: 0.52,
          capStyle: "cylinder",
          capColor: "#5a4a2a",
          liquidColor: "rgba(175,145,85,0.55)",
        },
      },
    ],
  },

  // ── JEAN PAUL GAULTIER ─────────────────
  "jean paul gaultier": {
    default: merge(BASE, {
      shape: "rect",
      bodyRatio: 0.55,
      capStyle: "flat",
      capColor: "#1a1a1a",
      bodyTint: "rgba(215,220,235,0.20)",
      liquidColor: "rgba(200,175,130,0.52)",
    }),
    subLines: [
      {
        // Le Male / Ultra Male — 남성 토르소 아이코닉
        keywords: ["le male", "ultra male"],
        spec: {
          shape: "iconic",       // 남성 토르소
          bodyRatio: 0.52,
          bodyTint: "rgba(150,185,210,0.30)",
          liquidColor: "rgba(160,200,230,0.55)",
          capStyle: "cylinder",
          capColor: "#2a3848",
        },
      },
      {
        // Classique — 여성 토르소 아이코닉
        keywords: ["classique"],
        spec: {
          shape: "iconic",       // 여성 토르소
          bodyRatio: 0.50,
          bodyTint: "rgba(235,200,215,0.28)",
          liquidColor: "rgba(220,175,195,0.55)",
          capStyle: "cylinder",
          capColor: "#3a2530",
        },
      },
      {
        // Scandal — 직사각, 골드 스틸레토 캡 오브제
        keywords: ["scandal"],
        spec: {
          bodyRatio: 0.60,
          neckHeight: 0.12,
          capStyle: "iconic",
          capColor: "#c8a020",
          capRatio: 0.22,
          liquidColor: "rgba(220,165,80,0.58)",
          accessory: { type: "chain", color: "#c8a020", position: "neck" },
        },
      },
      {
        // Le Beau / La Belle — 깔끔 직사각
        keywords: ["le beau", "la belle"],
        spec: {
          bodyRatio: 0.58,
          capStyle: "flat",
          capColor: "#2a3830",
          bodyTint: "rgba(190,225,215,0.18)",
          liquidColor: "rgba(170,210,195,0.48)",
        },
      },
    ],
  },

  // ── RABANNE (구 Paco Rabanne) ───────────
  "rabanne": {
    default: merge(BASE, {
      bodyRatio: 0.65,
      capStyle: "flat",
      capColor: "#c8a820",
      bodyTint: "rgba(220,200,140,0.22)",
      liquidColor: "rgba(210,175,90,0.60)",
      cornerRadius: 2,
    }),
    subLines: [
      {
        // 1 Million — 금괴 직사각, 골드 바디
        keywords: ["1 million"],
        spec: {
          shape: "rect-wide",
          bodyRatio: 0.85,
          neckHeight: 0.06,
          bodyTint: "rgba(200,165,60,0.35)",
          liquidColor: "rgba(210,175,60,0.70)",
          capColor: "#a87820",
          facets: true,
        },
      },
      {
        // Lady Million — 다이아몬드 실루엣
        keywords: ["lady million"],
        spec: {
          shape: "iconic",      // 다이아몬드 컷
          bodyRatio: 0.72,
          bodyTint: "rgba(235,220,200,0.25)",
          liquidColor: "rgba(230,200,150,0.55)",
          capColor: "#c8a030",
          facets: true,
        },
      },
      {
        // Invictus — 트로피/컵 실루엣
        keywords: ["invictus"],
        spec: {
          shape: "iconic",      // 트로피
          bodyRatio: 0.65,
          bodyTint: "rgba(200,220,240,0.20)",
          liquidColor: "rgba(180,210,240,0.50)",
          capStyle: "dome",
          capColor: "#1a2840",
        },
      },
      {
        // Olympéa — 여성 앰포라형
        keywords: ["olympéa", "olympea"],
        spec: {
          shape: "oval",
          bodyRatio: 0.65,
          neckHeight: 0.18,
          capStyle: "flat",
          capColor: "#c0c0c0",
          bodyTint: "rgba(210,200,230,0.20)",
          liquidColor: "rgba(210,185,230,0.52)",
          cornerRadius: 10,
        },
      },
      {
        // Phantom — 로봇헤드 (와이드 직사각)
        keywords: ["phantom"],
        spec: {
          shape: "rect-wide",
          bodyRatio: 0.80,
          bodyTint: "rgba(180,180,200,0.22)",
          liquidColor: "rgba(100,220,200,0.50)",
          capColor: "#303040",
        },
      },
    ],
  },

  // ── CAROLINA HERRERA ───────────────────
  "carolina herrera": {
    default: merge(BASE, {
      bodyRatio: 0.52,
      capStyle: "flat",
      capColor: "#1a1a1a",
      bodyTint: "rgba(220,225,235,0.18)",
      liquidColor: "rgba(200,175,210,0.50)",
    }),
    subLines: [
      {
        // Good Girl — 스틸레토 힐 실루엣
        keywords: ["good girl"],
        spec: {
          shape: "iconic",      // 힐
          bodyRatio: 0.45,
          bodyTint: "rgba(20,30,60,0.35)",
          liquidColor: "rgba(50,60,130,0.65)",
          capColor: "#c8a020",
          capRatio: 0.20,
        },
      },
      {
        // Bad Boy — 베이스볼 캡 실루엣
        keywords: ["bad boy"],
        spec: {
          shape: "iconic",      // 캡
          bodyRatio: 0.70,
          bodyTint: "rgba(20,20,25,0.35)",
          liquidColor: "rgba(60,60,90,0.60)",
          capColor: "#1a1a20",
        },
      },
      {
        // 212 — 슬림 직사각
        keywords: ["212"],
        spec: {
          shape: "rect-slim",
          bodyRatio: 0.42,
          neckHeight: 0.22,
          capColor: "#4a4a4a",
          bodyTint: "rgba(210,220,230,0.18)",
          liquidColor: "rgba(185,215,225,0.45)",
        },
      },
    ],
  },

  // ── MUGLER ─────────────────────────────
  "mugler": {
    default: merge(BASE, {
      bodyRatio: 0.60,
      neckHeight: 0.14,
      capStyle: "dome",
      capColor: "#5070a0",
      bodyTint: "rgba(140,175,220,0.22)",
      liquidColor: "rgba(140,175,225,0.55)",
      cornerRadius: 6,
    }),
    subLines: [
      {
        // Angel — 별 실루엣, 딥 블루
        keywords: ["angel"],
        spec: {
          shape: "iconic",    // 별 모양
          bodyRatio: 0.90,
          bodyTint: "rgba(60,100,180,0.30)",
          liquidColor: "rgba(70,120,210,0.65)",
          capColor: "#4060a0",
          capRatio: 0.10,
        },
      },
      {
        // Alien — 오벌 골드 아이
        keywords: ["alien"],
        spec: {
          shape: "oval",
          bodyRatio: 0.68,
          neckHeight: 0.08,
          capStyle: "dome",
          capColor: "#c8a020",
          bodyTint: "rgba(200,160,60,0.25)",
          liquidColor: "rgba(210,170,60,0.60)",
          cornerRadius: 99,
        },
      },
      {
        // A*Men — 메탈 불릿
        keywords: ["a*men", "amen"],
        spec: {
          shape: "rect-slim",
          bodyRatio: 0.40,
          neckHeight: 0.18,
          capStyle: "cone",
          capColor: "#404048",
          bodyTint: "rgba(60,70,90,0.30)",
          liquidColor: "rgba(80,90,120,0.60)",
        },
      },
    ],
  },

  // ── CREED ──────────────────────────────
  "creed": {
    default: merge(BASE, {
      shape: "rect",
      bodyRatio: 0.56,
      neckRatio: 0.50,
      neckHeight: 0.18,
      capStyle: "screw-metal",
      capColor: "#8a8a8a",
      capRatio: 0.14,
      bodyTint: "rgba(220,228,232,0.20)",
      liquidColor: "rgba(200,190,160,0.50)",
      cornerRadius: 3,
      facets: false,
    }),
    subLines: [
      {
        // Aventus — 클래식 크리드 + 진한 실버 캡
        keywords: ["aventus"],
        spec: {
          capColor: "#909090",
          bodyTint: "rgba(210,215,225,0.22)",
          liquidColor: "rgba(200,185,150,0.52)",
        },
      },
      {
        // Royal Oud — 골드 캡
        keywords: ["royal oud", "oud"],
        spec: {
          capStyle: "screw-metal",
          capColor: "#b8942a",
          liquidColor: "rgba(195,155,90,0.58)",
        },
      },
      {
        // Green Irish Tweed / Silver Mountain — 프레시 그린
        keywords: ["green irish", "silver mountain", "millésime", "millesime", "virgin island"],
        spec: {
          bodyTint: "rgba(200,225,215,0.20)",
          liquidColor: "rgba(175,215,195,0.45)",
        },
      },
    ],
  },

  // ── BYREDO ─────────────────────────────
  "byredo": {
    default: merge(BASE, {
      shape: "rect",
      bodyRatio: 0.50,
      neckRatio: 0.46,
      neckHeight: 0.20,
      capStyle: "flat",
      capColor: "#111111",
      capRatio: 0.11,
      bodyTint: "rgba(235,232,225,0.18)",
      liquidColor: "rgba(200,185,155,0.45)",
      cornerRadius: 2,
    }),
    // 바이레도는 전 라인 동일한 병, 수액 색만 분위기로 분화
    subLines: [
      {
        keywords: ["blanche", "rose", "tulipe", "la tulipe"],
        spec: { liquidColor: "rgba(230,195,200,0.42)" },
      },
      {
        keywords: ["black saffron", "noir", "dark"],
        spec: {
          bodyTint: "rgba(60,55,50,0.22)",
          liquidColor: "rgba(130,100,70,0.55)",
        },
      },
      {
        keywords: ["gypsy water", "bibliothèque"],
        spec: { liquidColor: "rgba(210,195,170,0.48)" },
      },
    ],
  },

  // ── JO MALONE LONDON ───────────────────
  "jo malone london": {
    default: merge(BASE, {
      shape: "rect",
      bodyRatio: 0.60,
      neckRatio: 0.50,
      neckHeight: 0.16,
      capStyle: "flat",
      capColor: "#111111",
      capRatio: 0.12,
      bodyTint: "rgba(245,240,228,0.22)",   // 크림 틴트
      liquidColor: "rgba(230,215,185,0.40)",
      cornerRadius: 2,
      accessory: { type: "ribbon", color: "#d4c8b0", position: "neck" },
    }),
  },

  // ── HERMÈS ─────────────────────────────
  "hermès": {
    default: merge(BASE, {
      shape: "rect",
      bodyRatio: 0.55,
      neckHeight: 0.18,
      capStyle: "flat",
      capColor: "#c8702a",    // 에르메스 오렌지
      capRatio: 0.12,
      bodyTint: "rgba(225,210,185,0.18)",
      liquidColor: "rgba(215,175,110,0.50)",
      cornerRadius: 4,
    }),
    subLines: [
      {
        // Terre d'Hermès — 오렌지 클레이 오벌
        keywords: ["terre d'hermes", "terre d", "terre"],
        spec: {
          shape: "oval",
          bodyRatio: 0.68,
          neckHeight: 0.12,
          bodyTint: "rgba(190,120,60,0.22)",
          liquidColor: "rgba(195,130,70,0.58)",
          cornerRadius: 12,
        },
      },
      {
        // H24 — 건축적 직사각
        keywords: ["h24"],
        spec: {
          shape: "rect",
          bodyRatio: 0.48,
          capColor: "#2a2a2a",
          bodyTint: "rgba(195,215,205,0.18)",
          liquidColor: "rgba(175,205,185,0.45)",
          cornerRadius: 0,
        },
      },
      {
        // Un Jardin — 라이트 식물성
        keywords: ["un jardin", "jardin"],
        spec: {
          shape: "round",
          bodyRatio: 0.70,
          capStyle: "dome",
          capColor: "#4a7850",
          liquidColor: "rgba(175,215,175,0.42)",
          cornerRadius: 99,
        },
      },
    ],
  },

  // ── DIPTYQUE ───────────────────────────
  "diptyque": {
    default: merge(BASE, {
      shape: "cylindrical",
      bodyRatio: 0.72,
      neckRatio: 0.60,
      neckHeight: 0.14,
      capStyle: "flat",
      capColor: "#1a1a1a",
      capRatio: 0.12,
      bodyTint: "rgba(235,230,220,0.20)",
      liquidColor: "rgba(210,195,165,0.45)",
      cornerRadius: 99,     // 완전한 원통
    }),
  },

  // ── GIVENCHY ───────────────────────────
  "givenchy": {
    default: merge(BASE, {
      bodyRatio: 0.55,
      capStyle: "flat",
      capColor: "#1a1a1a",
      bodyTint: "rgba(225,228,235,0.18)",
      liquidColor: "rgba(200,175,195,0.48)",
      cornerRadius: 4,
    }),
    subLines: [
      {
        // L'Interdit — 라운드 화이트 리본
        keywords: ["l'interdit", "interdit", "jardin d'interdit"],
        spec: {
          shape: "oval",
          bodyRatio: 0.62,
          neckHeight: 0.12,
          bodyTint: "rgba(245,240,240,0.25)",
          liquidColor: "rgba(235,215,220,0.48)",
          capStyle: "dome",
          capColor: "#e8e0e4",
          accessory: { type: "ribbon", color: "#c0b8ba", position: "neck" },
          cornerRadius: 12,
        },
      },
      {
        // Gentleman — 남성 직사각
        keywords: ["gentleman"],
        spec: {
          bodyRatio: 0.52,
          capColor: "#252530",
          bodyTint: "rgba(200,200,215,0.18)",
          liquidColor: "rgba(170,165,190,0.48)",
        },
      },
      {
        // Irresistible — 핑크 라운드
        keywords: ["irresistible"],
        spec: {
          shape: "oval",
          bodyRatio: 0.60,
          capStyle: "dome",
          capColor: "#d88a98",
          liquidColor: "rgba(225,170,180,0.50)",
          cornerRadius: 12,
        },
      },
    ],
  },

  // ── DOLCE & GABBANA ────────────────────
  "dolce&gabbana": {
    default: merge(BASE, {
      bodyRatio: 0.60,
      capStyle: "flat",
      capColor: "#1a1a1a",
      bodyTint: "rgba(220,225,235,0.18)",
      liquidColor: "rgba(200,180,140,0.50)",
      cornerRadius: 3,
    }),
    subLines: [
      {
        // Light Blue — 페일 블루 직사각
        keywords: ["light blue"],
        spec: {
          bodyRatio: 0.58,
          bodyTint: "rgba(185,210,235,0.22)",
          liquidColor: "rgba(175,205,235,0.45)",
          capColor: "#3858a0",
        },
      },
      {
        // The One — 오벌 테이퍼, 골드 앰버
        keywords: ["the one"],
        spec: {
          shape: "oval",
          bodyRatio: 0.62,
          neckHeight: 0.20,
          capStyle: "ornate",
          capColor: "#b8900a",
          liquidColor: "rgba(210,170,90,0.58)",
          cornerRadius: 10,
        },
      },
      {
        // Devotion — 여성 라운드
        keywords: ["devotion"],
        spec: {
          shape: "round",
          bodyRatio: 0.72,
          neckHeight: 0.10,
          capStyle: "dome",
          capColor: "#c8a080",
          liquidColor: "rgba(220,180,140,0.50)",
          cornerRadius: 99,
        },
      },
    ],
  },

  // ── PRADA ──────────────────────────────
  "prada": {
    default: merge(BASE, {
      bodyRatio: 0.55,
      neckHeight: 0.16,
      capStyle: "flat",
      capColor: "#1a1a1a",
      bodyTint: "rgba(225,225,225,0.20)",
      liquidColor: "rgba(205,190,160,0.48)",
      cornerRadius: 4,
    }),
    subLines: [
      {
        // Paradoxe — 현대적 직사각 + 메탈 캡
        keywords: ["paradoxe"],
        spec: {
          bodyRatio: 0.58,
          capStyle: "cylinder",
          capColor: "#606060",
          bodyTint: "rgba(230,225,215,0.20)",
          liquidColor: "rgba(215,190,155,0.48)",
        },
      },
      {
        // Luna Rossa — 남성 카본, 짙은 블루블랙
        keywords: ["luna rossa"],
        spec: {
          bodyRatio: 0.60,
          capColor: "#1a1e2a",
          bodyTint: "rgba(100,120,160,0.20)",
          liquidColor: "rgba(120,145,200,0.48)",
        },
      },
      {
        // Infusion d'Iris — 파머시 병 미니멀
        keywords: ["infusion"],
        spec: {
          shape: "rect-slim",
          bodyRatio: 0.40,
          neckHeight: 0.22,
          capStyle: "cylinder",
          capColor: "#b0b8c0",
          bodyTint: "rgba(215,220,230,0.18)",
          liquidColor: "rgba(190,200,225,0.42)",
        },
      },
      {
        // Candy — 핑크 라운드
        keywords: ["candy"],
        spec: {
          shape: "round",
          bodyRatio: 0.78,
          neckHeight: 0.10,
          capStyle: "dome",
          capColor: "#e8a0b0",
          liquidColor: "rgba(240,170,185,0.52)",
          cornerRadius: 99,
        },
      },
    ],
  },

  // ── LANCÔME ────────────────────────────
  "lancôme": {
    default: merge(BASE, {
      bodyRatio: 0.58,
      neckHeight: 0.16,
      capStyle: "dome",
      capColor: "#c00050",
      capRatio: 0.14,
      bodyTint: "rgba(235,215,225,0.20)",
      liquidColor: "rgba(225,170,190,0.50)",
      cornerRadius: 6,
    }),
    subLines: [
      {
        // La Vie Est Belle — 프리즘/스마일 형태
        keywords: ["la vie est belle"],
        spec: {
          shape: "iconic",
          bodyRatio: 0.72,
          neckHeight: 0.10,
          bodyTint: "rgba(240,220,230,0.22)",
          liquidColor: "rgba(235,180,200,0.52)",
          capStyle: "dome",
          capColor: "#b00048",
          facets: true,
        },
      },
      {
        // Trésor — 페이시티드 보석 직사각
        keywords: ["trésor", "tresor"],
        spec: {
          bodyRatio: 0.55,
          neckHeight: 0.18,
          capStyle: "ornate",
          capColor: "#c8a060",
          liquidColor: "rgba(220,175,180,0.52)",
          facets: true,
        },
      },
      {
        // Idôle — 길고 슬림한 어워드 형태
        keywords: ["idôle", "idole"],
        spec: {
          shape: "slim-tall",
          bodyRatio: 0.35,
          neckHeight: 0.12,
          capStyle: "flat",
          capColor: "#c00050",
          liquidColor: "rgba(225,175,195,0.48)",
        },
      },
    ],
  },

  // ── AMOUAGE ────────────────────────────
  "amouage": {
    default: merge(BASE, {
      shape: "rect",
      bodyRatio: 0.62,
      neckRatio: 0.48,
      neckHeight: 0.16,
      capStyle: "ornate",
      capColor: "#a07820",
      capRatio: 0.18,
      bodyTint: "rgba(220,205,175,0.22)",
      liquidColor: "rgba(210,170,100,0.58)",
      cornerRadius: 4,
      facets: true,
    }),
    subLines: [
      {
        keywords: ["reflection", "honour", "love", "sunshine"],
        spec: {
          capColor: "#c8c8c8",
          liquidColor: "rgba(215,200,185,0.52)",
        },
      },
      {
        keywords: ["interlude", "guidance", "enclave"],
        spec: {
          bodyTint: "rgba(180,195,215,0.20)",
          liquidColor: "rgba(170,185,210,0.52)",
          capColor: "#7090b0",
        },
      },
    ],
  },

  // ── PARFUMS DE MARLY ───────────────────
  "parfums de marly": {
    default: merge(BASE, {
      shape: "rect-wide",
      bodyRatio: 0.75,
      neckRatio: 0.48,
      neckHeight: 0.12,
      capStyle: "flat",
      capColor: "#1a1610",
      capRatio: 0.14,
      bodyTint: "rgba(230,220,200,0.20)",
      liquidColor: "rgba(215,185,130,0.55)",
      cornerRadius: 3,
    }),
    subLines: [
      {
        // 여성 라인 — 핑크/로즈 계열
        keywords: ["delina", "oriana", "valaya", "cassili", "meliora", "palatine", "safanad"],
        spec: {
          capColor: "#c0a0b0",
          liquidColor: "rgba(225,175,190,0.52)",
        },
      },
      {
        // 남성 라인 — 골드 캡
        keywords: ["layton", "herod", "pegasus", "percival", "perseus", "carlisle", "haltane"],
        spec: {
          capColor: "#b89020",
          liquidColor: "rgba(210,180,120,0.58)",
        },
      },
    ],
  },

  // ── BY KILIAN ──────────────────────────
  "by kilian": {
    default: merge(BASE, {
      shape: "rect",
      bodyRatio: 0.62,
      neckRatio: 0.52,
      neckHeight: 0.12,
      capStyle: "ornate",
      capColor: "#8a7820",
      capRatio: 0.18,
      bodyTint: "rgba(225,215,190,0.22)",
      liquidColor: "rgba(210,180,130,0.55)",
      cornerRadius: 2,
      accessory: { type: "chain", color: "#c8a820", position: "body-top" },
    }),
  },

  // ── AZZARO ─────────────────────────────
  "azzaro": {
    default: merge(BASE, {
      bodyRatio: 0.52,
      neckHeight: 0.18,
      capStyle: "cylinder",
      capColor: "#505060",
      bodyTint: "rgba(200,205,215,0.18)",
      liquidColor: "rgba(185,175,150,0.50)",
      cornerRadius: 3,
    }),
    subLines: [
      {
        // Wanted — 불릿 실루엣
        keywords: ["wanted"],
        spec: {
          shape: "rect-slim",
          bodyRatio: 0.42,
          neckHeight: 0.20,
          capStyle: "cone",
          capColor: "#c8a020",
          bodyTint: "rgba(195,165,80,0.22)",
          liquidColor: "rgba(200,170,80,0.58)",
        },
      },
      {
        // Chrome — 크롬 원통
        keywords: ["chrome"],
        spec: {
          shape: "cylindrical",
          bodyRatio: 0.55,
          capStyle: "screw-metal",
          capColor: "#909090",
          bodyTint: "rgba(210,215,220,0.22)",
          liquidColor: "rgba(190,200,215,0.45)",
          cornerRadius: 99,
        },
      },
    ],
  },

  // ── CALVIN KLEIN ───────────────────────
  "calvin klein": {
    default: merge(BASE, {
      shape: "rect",
      bodyRatio: 0.52,
      neckHeight: 0.20,
      capStyle: "flat",
      capColor: "#303030",
      bodyTint: "rgba(230,228,222,0.18)",
      liquidColor: "rgba(200,190,165,0.42)",
      cornerRadius: 2,
    }),
    subLines: [
      {
        // CK One / CK be — 프로스티드 글라스, 심플
        keywords: ["ck one", "ck be", "ck in2u"],
        spec: {
          bodyTint: "rgba(240,238,230,0.25)",
          liquidColor: "rgba(215,208,190,0.38)",
          capColor: "#252525",
        },
      },
      {
        // Euphoria — 다크 오벌, 퍼플
        keywords: ["euphoria"],
        spec: {
          shape: "oval",
          bodyRatio: 0.60,
          bodyTint: "rgba(80,50,90,0.28)",
          liquidColor: "rgba(120,70,140,0.55)",
          capStyle: "dome",
          capColor: "#3a1a4a",
          cornerRadius: 10,
        },
      },
    ],
  },

  // ── MONTBLANC ──────────────────────────
  "montblanc": {
    default: merge(BASE, {
      bodyRatio: 0.52,
      neckHeight: 0.18,
      capStyle: "flat",
      capColor: "#1a1a1a",
      bodyTint: "rgba(210,215,225,0.18)",
      liquidColor: "rgba(180,175,165,0.48)",
      cornerRadius: 4,
    }),
    subLines: [
      {
        // Legend — 남성 다크
        keywords: ["legend"],
        spec: {
          capColor: "#101018",
          liquidColor: "rgba(150,155,175,0.50)",
        },
      },
      {
        // Explorer — 구형 영감, 어드벤처
        keywords: ["explorer"],
        spec: {
          shape: "oval",
          bodyRatio: 0.65,
          neckHeight: 0.14,
          capStyle: "dome",
          capColor: "#2a3828",
          bodyTint: "rgba(180,205,185,0.18)",
          liquidColor: "rgba(160,190,165,0.48)",
          cornerRadius: 10,
        },
      },
    ],
  },

  // ── GIORGIO ARMANI ─────────────────────
  "giorgio armani": {
    default: merge(BASE, {
      bodyRatio: 0.55,
      neckHeight: 0.16,
      capStyle: "flat",
      capColor: "#1a1a1a",
      bodyTint: "rgba(210,220,230,0.18)",
      liquidColor: "rgba(185,200,210,0.45)",
      cornerRadius: 4,
    }),
    subLines: [
      {
        // Acqua di Giò — 오벌 테이퍼, 페일 블루
        keywords: ["acqua di giò", "acqua di gio"],
        spec: {
          shape: "oval",
          bodyRatio: 0.60,
          neckHeight: 0.20,
          capStyle: "dome",
          capColor: "#2a4060",
          bodyTint: "rgba(170,200,230,0.22)",
          liquidColor: "rgba(160,195,230,0.48)",
          cornerRadius: 12,
        },
      },
      {
        // Armani Code — 앵귤러 다크 남성
        keywords: ["armani code", "code"],
        spec: {
          bodyRatio: 0.50,
          capColor: "#101018",
          bodyTint: "rgba(50,60,90,0.22)",
          liquidColor: "rgba(80,90,140,0.52)",
        },
      },
      {
        // Si / My Way — 여성 로즈골드
        keywords: ["si ", "sì", "my way"],
        spec: {
          shape: "oval",
          bodyRatio: 0.62,
          capStyle: "round-ball",
          capColor: "#c88870",
          liquidColor: "rgba(220,175,165,0.50)",
          cornerRadius: 12,
        },
      },
      {
        // Stronger With You — 남성 와이드
        keywords: ["stronger with you"],
        spec: {
          bodyRatio: 0.65,
          capStyle: "flat",
          capColor: "#2a2030",
          liquidColor: "rgba(190,165,120,0.52)",
        },
      },
    ],
  },

  // ── GUCCI ──────────────────────────────
  "gucci": {
    default: merge(BASE, {
      bodyRatio: 0.58,
      neckHeight: 0.16,
      capStyle: "flat",
      capColor: "#1a1a14",
      bodyTint: "rgba(225,215,200,0.18)",
      liquidColor: "rgba(200,175,140,0.48)",
      cornerRadius: 4,
    }),
    subLines: [
      {
        // Bloom — 화이트 라운드 플로럴
        keywords: ["bloom"],
        spec: {
          shape: "oval",
          bodyRatio: 0.65,
          neckHeight: 0.12,
          capStyle: "dome",
          capColor: "#e8e0da",
          bodyTint: "rgba(245,238,232,0.22)",
          liquidColor: "rgba(235,215,210,0.45)",
          cornerRadius: 12,
        },
      },
      {
        // Guilty — 골드 직사각
        keywords: ["guilty"],
        spec: {
          bodyTint: "rgba(215,195,160,0.22)",
          liquidColor: "rgba(205,175,120,0.52)",
          capColor: "#a08018",
        },
      },
      {
        // Flora — 플로럴 페미닌
        keywords: ["flora"],
        spec: {
          capStyle: "dome",
          capColor: "#c09080",
          liquidColor: "rgba(225,185,170,0.50)",
        },
      },
      {
        // Mémoire d'une Odeur — 미니멀 유니섹스
        keywords: ["mémoire", "memoire"],
        spec: {
          shape: "cylindrical",
          bodyRatio: 0.58,
          capStyle: "flat",
          capColor: "#808078",
          bodyTint: "rgba(220,218,210,0.18)",
          liquidColor: "rgba(200,195,175,0.40)",
          cornerRadius: 8,
        },
      },
    ],
  },

  // ── MAISON FRANCIS KURKDJIAN ───────────
  "maison francis kurkdjian": {
    default: merge(BASE, {
      shape: "rect",
      bodyRatio: 0.60,
      neckRatio: 0.52,
      neckHeight: 0.14,
      capStyle: "ornate",
      capColor: "#c8a830",
      capRatio: 0.16,
      bodyTint: "rgba(240,230,210,0.20)",
      liquidColor: "rgba(225,195,150,0.52)",
      cornerRadius: 2,
    }),
    subLines: [
      {
        // Baccarat Rouge 540 — 크리스탈 스퀘어, 앰버
        keywords: ["baccarat rouge", "baccarat"],
        spec: {
          bodyRatio: 0.65,
          bodyTint: "rgba(220,180,120,0.28)",
          liquidColor: "rgba(210,165,90,0.65)",
          capStyle: "ornate",
          capColor: "#c09820",
          facets: true,
        },
      },
      {
        // Gentle Fluidity — 라운드 미니멀
        keywords: ["gentle fluidity"],
        spec: {
          shape: "round",
          bodyRatio: 0.70,
          neckHeight: 0.10,
          capStyle: "flat",
          capColor: "#707070",
          liquidColor: "rgba(205,195,175,0.45)",
          cornerRadius: 99,
        },
      },
      {
        // Oud Satin Mood — 짙은 앰버/아우드
        keywords: ["oud satin"],
        spec: {
          bodyTint: "rgba(130,85,40,0.25)",
          liquidColor: "rgba(170,110,60,0.62)",
          capColor: "#8a6018",
        },
      },
    ],
  },

  // ── NARCISO RODRIGUEZ ──────────────────
  "narciso rodriguez": {
    default: merge(BASE, {
      shape: "oval",
      bodyRatio: 0.62,
      neckRatio: 0.45,
      neckHeight: 0.14,
      capStyle: "flat",
      capColor: "#1a1a1a",
      capRatio: 0.10,
      bodyTint: "rgba(230,220,225,0.20)",
      liquidColor: "rgba(215,190,200,0.45)",
      cornerRadius: 10,
    }),
    subLines: [
      {
        keywords: ["musc noir", "noir rose"],
        spec: {
          bodyTint: "rgba(30,20,30,0.28)",
          liquidColor: "rgba(100,65,90,0.55)",
          capColor: "#080808",
        },
      },
      {
        keywords: ["pure musc", "nude"],
        spec: {
          bodyTint: "rgba(235,225,220,0.22)",
          liquidColor: "rgba(215,195,190,0.42)",
          capColor: "#e0d0c8",
        },
      },
    ],
  },

  // ── BURBERRY ───────────────────────────
  "burberry": {
    default: merge(BASE, {
      bodyRatio: 0.58,
      neckHeight: 0.16,
      capStyle: "flat",
      capColor: "#1a1a1a",
      bodyTint: "rgba(220,215,205,0.18)",
      liquidColor: "rgba(200,180,145,0.48)",
      cornerRadius: 4,
    }),
    subLines: [
      {
        keywords: ["her"],
        spec: {
          shape: "oval",
          bodyRatio: 0.65,
          neckHeight: 0.12,
          capStyle: "dome",
          capColor: "#c890a0",
          liquidColor: "rgba(230,175,190,0.50)",
          cornerRadius: 12,
        },
      },
      {
        keywords: ["hero", "london", "touch"],
        spec: {
          bodyRatio: 0.52,
          capColor: "#252525",
          bodyTint: "rgba(200,205,215,0.18)",
          liquidColor: "rgba(170,175,190,0.48)",
        },
      },
      {
        keywords: ["goddess"],
        spec: {
          shape: "oval",
          bodyRatio: 0.62,
          capStyle: "dome",
          capColor: "#8a7060",
          liquidColor: "rgba(215,185,165,0.50)",
          cornerRadius: 12,
        },
      },
    ],
  },

  // ── LOUIS VUITTON ──────────────────────
  "louis vuitton": {
    default: merge(BASE, {
      shape: "rect",
      bodyRatio: 0.55,
      neckHeight: 0.18,
      capStyle: "flat",
      capColor: "#8a6a20",
      capRatio: 0.14,
      bodyTint: "rgba(225,215,195,0.20)",
      liquidColor: "rgba(210,185,145,0.52)",
      cornerRadius: 3,
      facets: true,
    }),
    subLines: [
      {
        keywords: ["ombre nomade", "nomade"],
        spec: {
          bodyTint: "rgba(160,120,70,0.25)",
          liquidColor: "rgba(180,130,75,0.60)",
        },
      },
      {
        keywords: ["attrape-rêves", "city of stars", "symphony"],
        spec: {
          bodyTint: "rgba(200,190,220,0.22)",
          liquidColor: "rgba(190,175,215,0.50)",
        },
      },
      {
        keywords: ["pacific chill", "afternoon swim", "imagination"],
        spec: {
          bodyTint: "rgba(185,215,235,0.20)",
          liquidColor: "rgba(170,205,230,0.45)",
        },
      },
    ],
  },

  // ── MANCERA ────────────────────────────
  "mancera": {
    default: merge(BASE, {
      shape: "rect-wide",
      bodyRatio: 0.72,
      neckRatio: 0.48,
      neckHeight: 0.10,
      capStyle: "flat",
      capColor: "#1a1a1a",
      capRatio: 0.12,
      bodyTint: "rgba(220,210,195,0.20)",
      liquidColor: "rgba(205,175,135,0.52)",
      cornerRadius: 3,
    }),
    subLines: [
      {
        keywords: ["roses vanille", "coco vanille"],
        spec: {
          liquidColor: "rgba(225,185,175,0.52)",
          capColor: "#c09080",
        },
      },
      {
        keywords: ["red tobacco", "cedrat boise", "aoud"],
        spec: {
          bodyTint: "rgba(160,90,60,0.22)",
          liquidColor: "rgba(185,115,70,0.58)",
        },
      },
    ],
  },

  // ── KENZO ──────────────────────────────
  "kenzo": {
    default: merge(BASE, {
      bodyRatio: 0.55,
      neckHeight: 0.18,
      capStyle: "flat",
      capColor: "#1a1a1a",
      bodyTint: "rgba(215,225,215,0.18)",
      liquidColor: "rgba(185,200,175,0.45)",
      cornerRadius: 5,
    }),
    subLines: [
      {
        // Flower by Kenzo — 꽃 실루엣, 팝 레드 캡
        keywords: ["flower"],
        spec: {
          shape: "oval",
          bodyRatio: 0.65,
          neckHeight: 0.12,
          capStyle: "round-ball",
          capColor: "#c01830",
          bodyTint: "rgba(235,215,220,0.22)",
          liquidColor: "rgba(220,185,195,0.50)",
          cornerRadius: 12,
        },
      },
    ],
  },

  // ── ISSEY MIYAKE ───────────────────────
  "issey miyake": {
    default: merge(BASE, {
      shape: "iconic",   // 코닉/마운틴 실루엣
      bodyRatio: 0.55,
      neckRatio: 0.30,
      neckHeight: 0.25,
      capStyle: "cone",
      capColor: "#c0c8d0",
      capRatio: 0.18,
      bodyTint: "rgba(200,215,225,0.20)",
      liquidColor: "rgba(180,205,220,0.42)",
      cornerRadius: 8,
    }),
    subLines: [
      {
        keywords: ["a drop", "drop"],
        spec: {
          shape: "oval",
          bodyRatio: 0.65,
          neckHeight: 0.10,
          capStyle: "dome",
          capColor: "#d0e0ea",
          liquidColor: "rgba(185,215,230,0.45)",
          cornerRadius: 20,
        },
      },
    ],
  },

  // ── ACQUA DI PARMA ─────────────────────
  "acqua di parma": {
    default: merge(BASE, {
      shape: "cylindrical",
      bodyRatio: 0.65,
      neckRatio: 0.55,
      neckHeight: 0.18,
      capStyle: "screw-metal",
      capColor: "#c8a020",
      capRatio: 0.16,
      bodyTint: "rgba(225,205,160,0.22)",
      liquidColor: "rgba(215,185,120,0.52)",
      cornerRadius: 99,
    }),
  },

  // ── DIPTYQUE (이미 위에 정의됨) ─────────

  // ── CAROLINA HERRERA (이미 위에 정의됨) ─

};

// ─────────────────────────────────────────
// 브랜드 키 정규화 함수
// ─────────────────────────────────────────

export function normalizeBrandKey(brand: string): string {
  return brand.toLowerCase()
    .replace(/[&]/g, "and")
    .replace(/[^a-z0-9 ]/g, "")
    .trim();
}

// ─────────────────────────────────────────
// STEP 2: 향수명 + 브랜드로 스펙 조회
// ─────────────────────────────────────────

export function getBottleSpec(brand: string, name: string): BottleSpec {
  const key = normalizeBrandKey(brand);
  const design = BRAND_DESIGNS[key];

  if (!design) return generateAdaptiveSpec(brand, name);

  if (!design.subLines) return design.default;

  const nameLower = name.toLowerCase();
  for (const line of design.subLines) {
    if (line.keywords.some(k => nameLower.includes(k.toLowerCase()))) {
      return { ...design.default, ...line.spec };
    }
  }

  return design.default;
}

// ─────────────────────────────────────────
// STEP 3: generateAdaptiveSpec — 미지 브랜드 적응형 추론
// ─────────────────────────────────────────

const FAMILY_LIQUID: Record<string, { color: string; opacity: number }> = {
  "Floral":     { color: "rgba(225,185,195,0.48)", opacity: 0.48 },
  "Woody":      { color: "rgba(185,145,95,0.55)",  opacity: 0.55 },
  "Oriental":   { color: "rgba(205,160,80,0.60)",  opacity: 0.60 },
  "Fresh":      { color: "rgba(175,210,225,0.42)", opacity: 0.42 },
  "Aquatic":    { color: "rgba(155,200,225,0.40)", opacity: 0.40 },
  "Gourmand":   { color: "rgba(215,165,110,0.58)", opacity: 0.58 },
  "Fougere":    { color: "rgba(165,190,155,0.45)", opacity: 0.45 },
  "Chypre":     { color: "rgba(175,155,125,0.52)", opacity: 0.52 },
};

const NAME_RULES: Array<{
  keywords: string[];
  spec: Partial<BottleSpec>;
}> = [
  // 이름 키워드 → 스펙 힌트
  {
    keywords: ["noir", "black", "dark", "shadow", "night"],
    spec: {
      bodyTint: "rgba(30,25,35,0.28)",
      liquidColor: "rgba(80,60,90,0.55)",
      capColor: "#0a0a10",
    },
  },
  {
    keywords: ["blanc", "white", "blanche", "snow", "neige"],
    spec: {
      bodyTint: "rgba(245,242,238,0.22)",
      liquidColor: "rgba(230,222,210,0.38)",
      capColor: "#d8d0c8",
    },
  },
  {
    keywords: ["rose", "rosé", "pink", "blush", "petal"],
    spec: {
      liquidColor: "rgba(225,180,190,0.48)",
      capColor: "#d09090",
    },
  },
  {
    keywords: ["oud", "aoud", "wood", "woody", "tobacco", "leather", "bois"],
    spec: {
      shape: "rect-wide",
      bodyTint: "rgba(140,105,65,0.22)",
      liquidColor: "rgba(185,140,80,0.58)",
      capColor: "#3a2820",
    },
  },
  {
    keywords: ["aqua", "water", "ocean", "sea", "marine", "bleu", "blue", "azzurra"],
    spec: {
      bodyTint: "rgba(170,205,230,0.20)",
      liquidColor: "rgba(155,195,225,0.45)",
      capColor: "#2a4860",
    },
  },
  {
    keywords: ["or", "gold", "golden", "doré"],
    spec: {
      capColor: "#b8920a",
      liquidColor: "rgba(215,180,90,0.58)",
    },
  },
  {
    keywords: ["homme", "man", "men", "pour homme", "for him", "gentleman"],
    spec: {
      shape: "rect",
      bodyRatio: 0.52,
      capColor: "#202028",
    },
  },
  {
    keywords: ["femme", "woman", "women", "pour femme", "for her", "lady"],
    spec: {
      shape: "oval",
      bodyRatio: 0.60,
      capStyle: "dome",
      cornerRadius: 10,
    },
  },
  {
    keywords: ["intense", "parfum", "extrait", "elixir", "absolu"],
    spec: {
      liquidOpacity: 0.68,
    },
  },
  {
    keywords: ["cologne", "fraiche", "légère", "legere", "sport"],
    spec: {
      liquidOpacity: 0.35,
    },
  },
];

export function generateAdaptiveSpec(
  brand: string,
  name: string,
  family?: string
): BottleSpec {
  let spec: BottleSpec = { ...BASE };

  // 1. 향수 계열(family) 기반 수액 색상 적용
  if (family && FAMILY_LIQUID[family]) {
    const liq = FAMILY_LIQUID[family];
    spec.liquidColor = liq.color;
    spec.liquidOpacity = liq.opacity;
  }

  // 2. 향수명 키워드 기반 오버라이드 (순서대로 적용, 뒤에 있을수록 우선)
  const nameLower = name.toLowerCase();
  for (const rule of NAME_RULES) {
    if (rule.keywords.some(k => nameLower.includes(k))) {
      spec = { ...spec, ...rule.spec };
    }
  }

  // 3. 브랜드명 마지막 단어로 캡 색상 시드 (미지 브랜드 구분용)
  //    — 브랜드마다 살짝 다른 캡 색상 부여해 시각적 다양성 확보
  const brandHash = brand.split("").reduce((h, c) => (h * 31 + c.charCodeAt(0)) & 0xffffff, 0);
  const hue = brandHash % 360;
  if (spec.capColor === BASE.capColor) {
    spec.capColor = `hsl(${hue}, 15%, 25%)`;
  }

  return spec;
}
