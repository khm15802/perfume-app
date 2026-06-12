"use client";

import { motion, useMotionValue, animate, AnimatePresence, useSpring, useTransform, useDerivedValue } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import BottleRenderer from "./BottleRenderer";
import type { ShowroomBottle } from "./ShowroomBronze";

interface Props { bottles: ShowroomBottle[]; onSwap?: (index: number) => void }

const GLITTER = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: 8 + ((i * 43) % 84),
  y: 4 + ((i * 37) % 82),
  size: 1 + ((i * 7) % 3),
  delay: ((i * 11) % 30) * 0.1,
  duration: 1.6 + (i % 5) * 0.28,
}));

function EmptySlot({ onClick }: { onClick: () => void }) {
  return (
    <motion.div onClick={onClick} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
      style={{ width: 44, height: 80, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
      <motion.div
        animate={{ opacity: [0.3, 0.65, 0.3] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        style={{ width: 36, height: 68, borderRadius: 6,
          border: "1.5px dashed rgba(200,168,64,0.45)",
          display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12h14" stroke="rgba(200,168,64,0.6)" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </motion.div>
    </motion.div>
  );
}

export default function ShowroomPlatinum({ bottles, onSwap }: Props) {
  const [centerIndex, setCenterIndex] = useState(0);
  const dragX = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // 패럴랙스 및 동적 조명을 위한 마우스 트래킹
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 50, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 50, damping: 25 });

  // 조명 하이라이트 위치 계산
  const lightX = useTransform(mouseX, [-0.5, 0.5], ["30%", "70%"]);
  const lightY = useTransform(mouseY, [-0.5, 0.5], ["20%", "50%"]);

  const items = [...bottles.slice(0, 5)];
  while (items.length < 3) items.push({ color: "#c8b8a8", name: "" });
  const total = items.length;

  const handleDragEnd = (_: unknown, info: { offset: { x: number } }) => {
    if (info.offset.x < -44) setCenterIndex(i => (i + 1) % total);
    else if (info.offset.x > 44) setCenterIndex(i => (i - 1 + total) % total);
    animate(dragX, 0, { duration: 0.28 });
  };

  // 각 인덱스의 offset(-2 ~ +2) 계산
  const getOffset = (index: number) => {
    let off = index - centerIndex;
    if (off < -Math.floor(total / 2)) off += total;
    if (off > Math.floor(total / 2)) off -= total;
    return off;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
      style={{ 
        position: "relative", width: "100%", height: 320, overflow: "hidden",
        background: "#020202",
        perspective: "1800px"
      }}
    >
      {/* ── 필름 그레인 (디지털 플랫함 제거) ────────── */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none z-50 mix-blend-overlay" 
           style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/stardust.png')" }} />

      {/* ── High-end Background ─────────────────────── */}
      <motion.div 
        style={{ position: "absolute", inset: 0, rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {/* 전체 앰비언트 광원 */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(circle at 50% 35%, rgba(194, 161, 118, 0.12) 0%, transparent 60%)",
        }} />

        {/* 골드 글리터 파티클 (Depth 적용) */}
        {GLITTER.map(g => (
          <motion.div key={g.id} style={{
            position: "absolute",
            left: `${g.x}%`, top: `${g.y}%`,
            width: g.size, height: g.size,
            borderRadius: "50%",
            background: "rgba(194, 161, 118, 0.6)",
            filter: "blur(1px)",
            zIndex: 5, pointerEvents: "none",
            transform: `translateZ(${g.id * 10}px)`
          }}
            animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1.2, 0.5], y: [0, -20, 0] }}
            transition={{ repeat: Infinity, delay: g.delay, duration: g.duration + 2, ease: "easeInOut" }}
          />
        ))}
      </motion.div>

      {/* 브랜드명 */}
      <p style={{
        position: "absolute", top: 24, left: 0, right: 0, textAlign: "center",
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 26, letterSpacing: "0.5em",
        color: "#C2A176",
        pointerEvents: "none", zIndex: 30,
      }}>
        Scentory
      </p>

      {/* MASTER 배지 */}
      <div style={{ position: "absolute", top: 18, left: 14, zIndex: 30 }}>
        <span className="text-[10px] tracking-[0.25em] px-3 py-1 rounded-full border border-[#C2A176]/30 text-[#C2A176]">
          MASTER
        </span>
      </div>

      {/* ── 캐러셀 ──────────────────────────────── */}
      <motion.div
        ref={containerRef}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.08}
        onDragEnd={handleDragEnd}
        style={{
          x: dragX,
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "grab",
        }}
      >
        {items.map((item, index) => {
          const offset = getOffset(index);
          const absOffset = Math.abs(offset);
          if (absOffset > 2) return null;

          const isCenter = offset === 0;
          // 포물선 배치 (측면 병들이 뒤로 물러나면서 더 많이 보이게 함)
          const xPos = offset * 110; // 모바일 가로폭을 고려해 간격 좁힘
          const zDepth = isCenter ? 150 : -150 * absOffset;
          const scale = isCenter ? 1.15 : 0.85;
          const opacity = isCenter ? 1 : 0.7; // 측면 시인성을 위해 투명도 상향
          const blurPx = isCenter ? 0 : absOffset * 1.5; // 블러를 최소화하여 컬렉션 강조

          return (
            <motion.div
              key={index}
              animate={{ x: xPos, translateZ: zDepth, scale, opacity }}
              transition={{ type: "spring", stiffness: 200, damping: 30 }}
              style={{
                position: "absolute",
                display: "flex", flexDirection: "column", alignItems: "center",
                filter: `blur(${blurPx}px)`,
                pointerEvents: isCenter ? "auto" : "none",
                transformStyle: "preserve-3d",
              }}
            >
              {/* 개별 향수 스포트라이트 */}
              <div style={{
                position: "absolute", top: -40, left: "50%",
                transform: "translateX(-50%)",
                width: isCenter ? 160 : 100, height: 200,
                background: `radial-gradient(ellipse 50% 80% at 50% 0%, rgba(194, 161, 118, ${isCenter ? 0.4 : 0.1}) 0%, transparent 70%)`,
                filter: "blur(20px)",
                pointerEvents: "none",
              }} />

              {item.name ? (
                <>
                  {/* 3D 실물 모델 느낌의 병 배치 */}
                  <motion.div
                    key={item.name}
                    initial={isCenter ? { opacity: 0, y: -28, scale: 0.82 } : {}}
                    animate={isCenter ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0.7 }}
                    transition={{ type: "spring", stiffness: 150, damping: 20 }}
                    onClick={isCenter ? () => onSwap?.(index) : undefined}
                    style={{ cursor: isCenter ? "pointer" : "default", zIndex: 10 }}
                  >
                    <motion.div
                      // 앱에서 눈에 띄도록 모든 병에 아주 미세한 숨쉬기 애니메이션 부여
                      animate={{ y: isCenter ? [0, -5, 0] : [0, -3, 0] }}
                      transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut" }}
                    >
                      <BottleRenderer
                        brand={item.brand}
                        name={item.name}
                        family={item.family}
                        width={isCenter ? 64 : 48}
                        height={isCenter ? 110 : 82}
                      />
                    </motion.div>
                  </motion.div>

                  {/* 개별 3D 기단 (Pedestal) - 실물 모델 느낌 극대화 */}
                  <div style={{ position: "relative", width: 100, height: 20, transform: "translateY(-10px)", transformStyle: "preserve-3d" }}>
                    <div style={{
                      position: "absolute", top: 0, left: "50%", x: "-50%",
                      width: isCenter ? 80 : 60, height: 10, borderRadius: "50%",
                      background: "linear-gradient(180deg, #222 0%, #050505 100%)",
                      border: "0.5px solid rgba(194, 161, 118, 0.2)",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.8)",
                    }} />
                    {/* 접지 그림자 */}
                    <div style={{
                      position: "absolute", top: 2, left: "50%", x: "-50%",
                      width: isCenter ? 60 : 40, height: 6,
                      background: "radial-gradient(ellipse, rgba(0,0,0,0.9) 0%, transparent 80%)",
                      filter: "blur(2px)",
                    }} />
                  </div>

                  {/* 바닥 반사광 */}
                  <div style={{
                    width: isCenter ? 60 : 40, height: 4,
                    background: `radial-gradient(ellipse, ${item.color}30 0%, transparent 70%)`,
                    opacity: isCenter ? 0.6 : 0.2,
                  }} />

                  {/* 병명 (중앙만) */}
                  {isCenter && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      style={{
                        marginTop: 12, fontSize: 11, letterSpacing: "0.15em",
                        color: "#C2A176", textAlign: "center",
                        fontFamily: "Inter, system-ui, sans-serif",
                        maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                      }}
                    >
                      {item.name}
                    </motion.p>
                  )}
                </>
              ) : isCenter ? (
                <EmptySlot onClick={() => onSwap?.(centerIndex)} />
              ) : (
                <div style={{
                  width: 40, height: 68, borderRadius: 6,
                  border: "1px dashed rgba(200,168,64,0.22)",
                }} />
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* ── 인디케이터 ───────────────────────── */}
      <div style={{
        position: "absolute", bottom: 10, left: 0, right: 0,
        display: "flex", justifyContent: "center", gap: 6,
        zIndex: 30,
      }}>
        {items.map((_, i) => (
          <motion.div
            key={i}
            animate={{ width: i === centerIndex ? 18 : 6, opacity: i === centerIndex ? 1 : 0.28 }}
            style={{ height: 5, borderRadius: 3, background: "#c8a030", cursor: "pointer" }}
            onClick={() => setCenterIndex(i)}
          />
        ))}
      </div>

      {/* 좌우 화살표 힌트 */}
      <motion.div
        style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", zIndex: 25, pointerEvents: "none" }}
        animate={{ x: [0, 4, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M5 12h14M13 6l6 6-6 6" stroke="rgba(200,168,64,0.55)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
      <motion.div
        style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", zIndex: 25, pointerEvents: "none" }}
        animate={{ x: [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M19 12H5M11 18l-6-6 6-6" stroke="rgba(200,168,64,0.55)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
    </div>
  );
}
