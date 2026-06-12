"use client";

import { motion } from "framer-motion";
import BottleRenderer from "./BottleRenderer";
import type { ShowroomBottle } from "./ShowroomBronze";

interface Props {
  bottles: ShowroomBottle[];
  userImageUrl?: string;
  onSwap?: (index: number) => void;
}

// 계단식 아크릴 진열장 구도에 맞춘 슬롯 좌표 (백분율)
// 1단(맨뒤), 2단(중간), 3단(맨앞) 순서로 배치됩니다.
const STEP_SLOTS = [
  // Tier 1: Back (4 slots) - 작게 배치
  { x: 20, y: 35, scale: 0.68, z: 10 },
  { x: 40, y: 35, scale: 0.68, z: 10 },
  { x: 60, y: 35, scale: 0.68, z: 10 },
  { x: 80, y: 35, scale: 0.68, z: 10 },
  // Tier 2: Middle (3 slots) - 중간 크기
  { x: 30, y: 62, scale: 0.82, z: 20 },
  { x: 50, y: 62, scale: 0.82, z: 20 },
  { x: 70, y: 62, scale: 0.82, z: 20 },
  // Tier 3: Front (2 slots) - 가장 크게 배치
  { x: 40, y: 88, scale: 1.0, z: 30 },
  { x: 60, y: 88, scale: 1.0, z: 30 },
];

export default function ShowroomStepped({ bottles, userImageUrl, onSwap }: Props) {
  // 슬롯 개수만큼 아이템 준비
  const items = STEP_SLOTS.map((_, i) => bottles[i] || null);

  return (
    <div className="relative w-full overflow-hidden rounded-xl shadow-2xl bg-[#0a0a0a]" style={{ height: 320 }}>
      {/* 배경: Gemini가 생성한 아크릴 진열장 이미지 */}
      {userImageUrl ? (
        <img src={userImageUrl} alt="Acrylic Stand" className="absolute inset-0 w-full h-full object-cover opacity-90" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] to-[#050505]">
          {/* 폴백: 계단 가이드 라인 */}
          <div className="absolute inset-0 opacity-10" style={{ 
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)',
            backgroundSize: '24px 24px' 
          }} />
          <div className="absolute inset-x-0 top-[35%] h-[1px] bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]" />
          <div className="absolute inset-x-0 top-[62%] h-[1px] bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]" />
          <div className="absolute inset-x-0 top-[88%] h-[1px] bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]" />
        </div>
      )}

      {/* 상단 조명 효과 */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white/[0.02] to-transparent z-10" />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(circle at 50% 0%, rgba(194,161,118,0.08) 0%, transparent 70%)"
      }} />

      {/* 브랜드 타이틀 */}
      <p className="absolute top-6 left-0 right-0 text-center font-serif text-[#C2A176]/30 text-[10px] tracking-[0.8em] uppercase pointer-events-none">
        Digital Boutique
      </p>

      {/* 향수 배치 영역 */}
      <div className="absolute inset-0">
        {STEP_SLOTS.map((slot, i) => {
          const bottle = items[i];
          return (
            <motion.div
              key={i}
              className="absolute cursor-pointer flex flex-col items-center"
              style={{
                left: `${slot.x}%`,
                top: `${slot.y}%`,
                zIndex: slot.z,
                transform: "translate(-50%, -100%)",
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: slot.scale }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 120, damping: 20 }}
              onClick={() => onSwap?.(i)}
            >
              {bottle ? (
                <motion.div
                  whileHover={{ y: -8, scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                  className="relative"
                >
                  <BottleRenderer
                    brand={bottle.brand}
                    name={bottle.name}
                    family={bottle.family}
                    width={48}
                    height={82}
                  />
                  
                  {/* 아크릴 반사 효과 (Reflection) */}
                  <div className="absolute top-[100%] left-0 right-0 h-12 pointer-events-none opacity-20 overflow-hidden"
                    style={{
                      WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, transparent 80%)",
                      maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, transparent 80%)",
                    }}>
                    <div style={{ transform: "scaleY(-1)", transformOrigin: "top" }}>
                      <BottleRenderer
                        brand={bottle.brand}
                        name={bottle.name}
                        family={bottle.family}
                        width={48}
                        height={82}
                      />
                    </div>
                  </div>

                  {/* 바닥 접지 그림자 */}
                  <div className="w-10 h-[2px] mx-auto rounded-full bg-black/40 blur-[2px] mt-[-1px]" />
                </motion.div>
              ) : (
                /* 빈 슬롯 표시 */
                <motion.div 
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.08)" }}
                  className="border border-white/5 rounded-md flex items-center justify-center bg-white/[0.03] transition-colors cursor-pointer"
                  style={{ width: 36, height: 58 }}
                >
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5v14M5 12h14" stroke="rgba(255,255,255,0.15)" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* 하단 뱃지 */}
      <div className="absolute bottom-4 left-6">
        <span className="text-[8px] tracking-[0.2em] px-2 py-0.5 rounded border border-white/10 text-white/20 uppercase font-medium">
          Acrylic Stepped Tier
        </span>
      </div>
    </div>
  );
}