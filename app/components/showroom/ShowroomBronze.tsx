"use client";

import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import BottleRenderer from "./BottleRenderer";
import BottleImage from "./BottleImage";

export interface ShowroomBottle {
  id?: string;
  color: string;
  name: string;
  imageUrl?: string;
  family?: string;
  brand?: string;
}

interface Props {
  bottles: (ShowroomBottle | null)[];
  onSwap?: (index: number) => void;
  userImageUrl?: string;
  height?: number;
}

// bronze_bg.png 실제 크기: 1152 × 922 (ratio 1.2495)
// 원래 컨테이너 260px에서 object-fit:cover로 렌더링 시:
//   - scale = 390/1152 = 0.3385 (width 기준)
//   - display: 390 × 311.7px → 위아래 25.85px씩 크롭
//   - slot.yPct는 이 크롭된 뷰 기준으로 캘리브레이션됨
// 새 방식: shelf div가 자연 비율로 아래에 고정 → yPct를 실제 이미지 기준으로 재계산
const IMG_W = 1152;
const IMG_H = 922;
const IMG_RATIO = IMG_W / IMG_H; // 1.2495

// 원래 캘리브레이션 기준: 390×260 컨테이너, object-fit:cover
const CALIB_W = 390;
const CALIB_H = 260;
const CALIB_SCALE = CALIB_W / IMG_W;          // 0.3385
const CALIB_DISP_H = IMG_H * CALIB_SCALE;     // 311.7px
const CALIB_TOP_CROP = (CALIB_DISP_H - CALIB_H) / 2; // 25.85px

// 구 yPct → 이미지 내 실제 위치(%) 로 변환
function toImgYPct(oldYPct: number) {
  return ((oldYPct / 100 * CALIB_H + CALIB_TOP_CROP) / CALIB_DISP_H) * 100;
}

// bronze_bg.png: 3단 아크릴 계단 진열대
// yPct: shelf div(=이미지 크기 비율, 아래 고정) 내 선반 표면 위치
const SLOTS = [
  // 1단 (맨 뒤): 이미지 내 ~38%
  { xPct: 33.0, yPct: toImgYPct(36.0), depthScale: 0.65, bottleW: 34, bottleH: 78, z: 10 },
  { xPct: 44.0, yPct: toImgYPct(36.0), depthScale: 0.65, bottleW: 34, bottleH: 78, z: 10 },
  { xPct: 55.0, yPct: toImgYPct(36.0), depthScale: 0.65, bottleW: 34, bottleH: 78, z: 10 },
  { xPct: 66.0, yPct: toImgYPct(36.0), depthScale: 0.65, bottleW: 34, bottleH: 78, z: 10 },

  // 2단 (중간): 이미지 내 ~60%
  { xPct: 30.0, yPct: toImgYPct(62.0), depthScale: 0.82, bottleW: 44, bottleH: 100, z: 20 },
  { xPct: 43.0, yPct: toImgYPct(62.0), depthScale: 0.82, bottleW: 44, bottleH: 100, z: 20 },
  { xPct: 56.0, yPct: toImgYPct(62.0), depthScale: 0.82, bottleW: 44, bottleH: 100, z: 20 },
  { xPct: 69.0, yPct: toImgYPct(62.0), depthScale: 0.82, bottleW: 44, bottleH: 100, z: 20 },

  // 3단 (맨 앞): 이미지 내 ~82%
  { xPct: 27.0, yPct: toImgYPct(88.0), depthScale: 1.0,  bottleW: 54, bottleH: 122, z: 30 },
  { xPct: 41.0, yPct: toImgYPct(88.0), depthScale: 1.0,  bottleW: 54, bottleH: 122, z: 30 },
  { xPct: 57.0, yPct: toImgYPct(88.0), depthScale: 1.0,  bottleW: 54, bottleH: 122, z: 30 },
  { xPct: 72.0, yPct: toImgYPct(88.0), depthScale: 1.0,  bottleW: 54, bottleH: 122, z: 30 },
];

function BottleShadow({ width, depth = 1 }: { width: number; depth?: number }) {
  const a = depth;
  return (
    <div style={{ position: "relative", width: width * 2, height: 10, pointerEvents: "none", flexShrink: 0 }}>
      <div style={{
        position: "absolute", top: 2, left: "50%", transform: "translateX(-50%)",
        width: width * 1.8, height: 8,
        background: `rgba(10,6,2,${0.10 * a})`,
        borderRadius: "50%", filter: "blur(6px)",
      }} />
      <div style={{
        position: "absolute", top: 3, left: "50%", transform: "translateX(-50%)",
        width: width * 0.9, height: 5,
        background: `rgba(10,6,2,${0.28 * a})`,
        borderRadius: "50%", filter: "blur(3px)",
      }} />
      <div style={{
        position: "absolute", top: 4, left: "50%", transform: "translateX(-50%)",
        width: width * 0.45, height: 3,
        background: `rgba(8,4,1,${0.55 * a})`,
        borderRadius: "50%", filter: "blur(1.5px)",
      }} />
    </div>
  );
}

export default function ShowroomBronze({ bottles, onSwap, userImageUrl, height = 260 }: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [containerW, setContainerW] = useState(390);

  // 컨테이너 너비 추적 → shelf 높이 계산
  useEffect(() => {
    const update = () => {
      if (outerRef.current) setContainerW(outerRef.current.offsetWidth);
    };
    update();
    const ro = new ResizeObserver(update);
    if (outerRef.current) ro.observe(outerRef.current);
    return () => ro.disconnect();
  }, []);

  // 선반을 더 가까이: shelfH 자체를 키워 CSS scale 없이 렌더링 → 화질 손실 없음
  // (CSS scale은 이미 렌더된 작은 픽셀을 확대 → 블러 발생)
  const SHELF_ZOOM = 1.35;
  const shelfH = Math.round(containerW / IMG_RATIO * SHELF_ZOOM);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2, -2]), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3, 3]), { stiffness: 100, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!outerRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0); mouseY.set(0); setHoveredIdx(null);
  };

  return (
    // 외부 컨테이너: height prop 만큼 채우고 위쪽은 어두운 배경
    <div
      ref={outerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: "relative",
        width: "100%",
        height,
        background: "linear-gradient(to bottom, #0a0806 0%, #12100e 100%)",
        overflow: "hidden",
      }}
    >
      {/* ── Brand name: 항상 최상단에 고정 ── */}
      <div style={{
        position: "absolute",
        top: 16, left: 0, right: 0,
        zIndex: 40,
        textAlign: "center",
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: 24,
        letterSpacing: "0.45em",
        color: "#FFFFFF",
        pointerEvents: "none",
        textTransform: "uppercase",
        opacity: 0.7,
      }}>
        Scentory
      </div>

      {/* 위쪽 앰비언트 그라데이션 (확장 시 자연스러운 연결) */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0,
        height: "40%",
        background: "linear-gradient(to bottom, rgba(10,8,6,0.8) 0%, transparent 100%)",
        pointerEvents: "none",
        zIndex: 5,
      }} />

      {/* ── Shelf div: 자연 비율로 아래 고정, SHELF_ZOOM으로 가까이 ── */}
      <motion.div
        style={{
          position: "absolute",
          bottom: 0, left: 0, right: 0,
          height: shelfH,
          perspective: "1200px",
          perspectiveOrigin: "50% 20%",
          rotateX,
          rotateY,
        }}
      >
        {/* 배경 이미지: shelf div를 완전히 채움 (크롭 없음) */}
        <img
          src={userImageUrl ?? "/images/bronze_bg.png"}
          alt="Bronze Tier Background"
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover",
          }}
        />

        {/* 앰비언트 비네팅 */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.35,
          background: "radial-gradient(circle at 50% 40%, transparent 0%, #000 120%)",
        }} />

        {/* 하단 페이드 */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, pointerEvents: "none",
          height: "28%",
          background: "linear-gradient(to top, rgba(10,8,6,0.85) 0%, rgba(10,8,6,0.3) 60%, transparent 100%)",
        }} />

        {/* ── Bottles ── */}
        {SLOTS.map((slot, i) => {
          const bottle = bottles[i] ?? null;
          const isHovered = hoveredIdx === i;
          const hasBottle = !!(bottle && bottle.name);

          return (
            <div key={i}>
              {/* 선반 접촉 그림자 */}
              <AnimatePresence>
                {hasBottle && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0.4 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    exit={{ opacity: 0, scaleX: 0.4 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      position: "absolute",
                      left: `${slot.xPct}%`,
                      top: `${slot.yPct}%`,
                      transform: "translate(-50%, -2px)",
                      zIndex: slot.z - 1,
                      transformOrigin: "50% 0%",
                      pointerEvents: "none",
                    }}
                  >
                    <BottleShadow width={slot.bottleW} depth={slot.depthScale} />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 병 */}
              <div style={{
                position: "absolute",
                left: `${slot.xPct}%`,
                top: `${slot.yPct}%`,
                transform: "translate(-50%, -100%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                zIndex: slot.z,
              }}>
                <AnimatePresence mode="wait">
                  {hasBottle ? (
                    <motion.div
                      key={bottle!.name + i}
                      initial={{ opacity: 0, y: -20, scale: 0.85 }}
                      animate={{ opacity: 1, y: 0, scale: slot.depthScale }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ type: "spring", stiffness: 220, damping: 26, delay: i * 0.06 }}
                      onHoverStart={() => setHoveredIdx(i)}
                      onHoverEnd={() => setHoveredIdx(null)}
                      whileHover={{ y: -8 }}
                      onClick={() => onSwap?.(i)}
                      style={{ cursor: "pointer", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}
                    >
                      {(bottle!.imageUrl || bottle!.id) ? (
                        <BottleImage
                          color={bottle!.color}
                          imageUrl={bottle!.imageUrl}
                          perfumeId={bottle!.id}
                          brand={bottle!.brand}
                          name={bottle!.name}
                          family={bottle!.family}
                          width={slot.bottleW}
                          height={slot.bottleH}
                          showroom
                          reflection={false}
                        />
                      ) : (
                        <BottleRenderer
                          brand={bottle!.brand}
                          name={bottle!.name}
                          family={bottle!.family}
                          width={slot.bottleW}
                          height={slot.bottleH}
                        />
                      )}

                      {/* 호버 라벨 */}
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            key="label"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            style={{
                              position: "absolute",
                              top: "105%",
                              left: "50%",
                              transform: "translateX(-50%)",
                              fontSize: 9,
                              letterSpacing: "0.08em",
                              color: "#FFFFFF",
                              fontFamily: "Inter, system-ui, sans-serif",
                              textShadow: "0 1px 6px rgba(0,0,0,0.8)",
                              whiteSpace: "nowrap",
                              pointerEvents: "none",
                              background: "rgba(0,0,0,0.45)",
                              padding: "2px 7px",
                              borderRadius: 3,
                            }}
                          >
                            {bottle!.name}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={"empty-" + i}
                      onClick={() => onSwap?.(i)}
                      whileHover={{ opacity: 0.5 }}
                      style={{ width: slot.bottleW, height: slot.bottleH, cursor: "pointer", opacity: 0 }}
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
