"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import BottleImage from "./BottleImage";
import type { ShowroomBottle } from "./ShowroomBronze";

interface Props {
  bottles: ShowroomBottle[];
  onSwap?: (index: number) => void;
}

// 스포트라이트 선 5개
const SPOTLIGHT = Array.from({ length: 5 }, (_, i) => ({
  id: i, x: 10 + i * 20, delay: i * 0.4, duration: 2 + i * 0.3,
}));

function EmptySlot({ onClick, index }: { onClick: () => void; index: number }) {
  return (
    <motion.div onClick={onClick} whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.92 }}
      className="cursor-pointer flex items-center justify-center"
      style={{ width: 38, height: 64 }}>
      <motion.div
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ repeat: Infinity, duration: 2.4, delay: index * 0.35, ease: "easeInOut" }}
        style={{ width: 32, height: 56, borderRadius: 5,
          border: "1px dashed rgba(200,168,80,0.4)",
          display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12h14" stroke="rgba(200,168,80,0.55)" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </motion.div>
    </motion.div>
  );
}

export default function ShowroomBlack({ bottles, onSwap }: Props) {
  const [bgImage, setBgImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const items = [...bottles.slice(0, 5)];
  while (items.length < 5) items.push({ color: "#6a5a7a", name: "" });

  useEffect(() => {
    setLoading(true);
    fetch("/api/showroom?tier=black")
      .then(r => r.json())
      .then(d => { if (d.base64) setBgImage(`data:${d.mimeType};base64,${d.base64}`); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="relative w-full overflow-hidden" style={{ height: 260 }}>
      {/* 로딩 */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center"
          style={{ background: "linear-gradient(180deg, #0a0a0f 0%, #12101a 100%)" }}>
          <motion.div animate={{ opacity: [0.4, 0.8, 0.4] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <p style={{ fontSize: 10, color: "rgba(200,168,80,0.5)", letterSpacing: "0.15em" }}>쇼룸 준비 중</p>
          </motion.div>
        </div>
      )}

      {/* AI 배경 */}
      <AnimatePresence>
        {bgImage && (
          <motion.img key="bg" src={bgImage} alt=""
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}/>
        )}
      </AnimatePresence>

      {/* 폴백 배경 */}
      {!bgImage && !loading && (
        <div className="absolute inset-0" style={{
          background: "linear-gradient(180deg, #0a0a0f 0%, #12101a 50%, #0d0b14 100%)"
        }}/>
      )}

      {/* 다크 오버레이 */}
      <div className="absolute inset-0" style={{
        background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.55) 100%)"
      }}/>

      {/* 스포트라이트 선 */}
      {SPOTLIGHT.map(s => (
        <motion.div key={s.id} className="absolute top-0"
          style={{ left: `${s.x}%`, width: 1, height: "45%",
            background: "linear-gradient(180deg, rgba(200,168,80,0.15) 0%, transparent 100%)" }}
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ repeat: Infinity, delay: s.delay, duration: s.duration, ease: "easeInOut" }}
        />
      ))}

      {/* 황금 하단 라인 */}
      <div className="absolute z-10" style={{ bottom: 52, left: 32, right: 32, height: 1,
        background: "linear-gradient(90deg, transparent, rgba(200,168,80,0.6), transparent)" }}/>

      {/* 황금 테두리 */}
      <div className="absolute inset-3 rounded-xl pointer-events-none z-10" style={{
        border: "1px solid rgba(200,168,80,0.15)",
        boxShadow: "inset 0 0 30px rgba(200,168,80,0.04)"
      }}/>

      {/* 병 5개 */}
      {!loading && (
        <div className="absolute left-0 right-0 flex items-end justify-center gap-3 px-6 z-20"
          style={{ bottom: 52 }}>
          {items.map((item, i) => {
            const isHovered = hoveredIndex === i;
            return (
              <div key={i} className="relative flex flex-col items-center">
                {/* 개별 스포트라이트 빔 */}
                <motion.div className="absolute pointer-events-none"
                  animate={{ opacity: isHovered ? 0.7 : 0.2 }}
                  transition={{ duration: 0.3 }}
                  style={{ bottom: "100%", left: "50%", transform: "translateX(-50%)",
                    width: 30, height: 80,
                    background: "linear-gradient(180deg, rgba(200,168,80,0.0) 0%, rgba(200,168,80,0.15) 100%)",
                    clipPath: "polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)" }}
                />

                {item.name ? (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: -35, scale: 0.85 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.08 * i }}
                    onHoverStart={() => setHoveredIndex(i)}
                    onHoverEnd={() => setHoveredIndex(null)}
                    whileHover={{ y: -6, transition: { duration: 0.25 } }}
                    onClick={() => onSwap?.(i)}
                    className="cursor-pointer"
                  >
                    <motion.div
                      animate={{ y: [0, -3, 0] }}
                      transition={{ repeat: Infinity, duration: 3.5 + i * 0.4, ease: "easeInOut", delay: i * 0.6 }}>
                      <BottleImage color={item.color} family={item.family}
                        imageUrl={item.imageUrl} width={38} height={64} name={item.name}
                        perfumeId={item.id} brand={item.brand} darkBg/>
                    </motion.div>
                  </motion.div>
                ) : (
                  <EmptySlot onClick={() => onSwap?.(i)} index={i}/>
                )}

                {/* 바닥 반사 */}
                {item.name && (
                  <div className="w-6 h-1 rounded-full" style={{
                    background: `radial-gradient(ellipse, ${item.color}50 0%, transparent 70%)`
                  }}/>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 브랜드명 */}
      <motion.p className="absolute top-5 left-0 right-0 text-center font-light z-30"
        style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: 22,
          letterSpacing: "0.35em", color: "#c8a840",
          textShadow: "0 0 20px rgba(200,168,80,0.4)" }}>
        Scentory
      </motion.p>

      {/* BLACK 뱃지 */}
      <div className="absolute top-5 left-4 z-30">
        <span className="text-[9px] tracking-[0.2em] px-2 py-0.5 rounded-full"
          style={{ background: "linear-gradient(90deg, #c8a840, #e4c060, #c8a840)", color: "#0a0a0f" }}>
          BLACK
        </span>
      </div>
    </div>
  );
}
