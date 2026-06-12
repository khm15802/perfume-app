"use client";

import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import BottleRenderer from "./BottleRenderer";
import type { ShowroomBottle } from "./ShowroomBronze";

interface Props { bottles: ShowroomBottle[]; onSwap?: (index: number) => void }

function FingerprintIcon() {
  // 하이엔드 금속 버튼을 위한 정교한 아이콘
  return (
    <svg width="32" height="32" viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="22" r="21" stroke="rgba(210,175,100,0.6)" strokeWidth="0.8" />
      <path d="M22 12C16 12 11 17 11 22"  stroke="#C2A176" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M22 15C17.6 15 14 18.6 14 22" stroke="#C2A176" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
      <path d="M22 18C19.2 18 17 20.2 17 22c0 2.2 0 5.5 0 7.5" stroke="#C2A176" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
      <path d="M22 21c-0.6 0-1 .4-1 1v5"  stroke="#C2A176" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M25 22c0-1.7-1.3-3-3-3"    stroke="#C2A176" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
      <path d="M28 22c0-3.3-2.7-6-6-6"    stroke="#C2A176" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
      <path d="M31 22c0-5-4-9-9-9"         stroke="#C2A176" strokeWidth="1.4" strokeLinecap="round" opacity="0.3" />
    </svg>
  );
}

const MIST = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  x: -20 + ((i * 23) % 42),
  delay: i * 0.12,
  size: 3 + ((i * 5) % 6),
}));

export default function ShowroomGold({ bottles, onSwap }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);
  const bottle = bottles[0] ?? { color: "#c8b8a8", name: "" };

  // 렌더링 엔진 수준의 마우스 반응형 값
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // 물리적 회전값 제어
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { stiffness: 60, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 60, damping: 20 });

  // 유리문 반사광 위치 (마우스 반대 방향으로 흐름)
  const reflectionX = useTransform(mouseX, [-0.5, 0.5], ["70%", "30%"]);

  // 캐비닛 깊이 벽면 (Perspective 계산)
  const leftWallRotate = useTransform(mouseX, [-0.5, 0.5], [82, 98]);
  const rightWallRotate = useTransform(mouseX, [-0.5, 0.5], [-98, -82]);

  // 필름 그레인 및 렌더링 질감
  const grainOpacity = useTransform(mouseX, [-0.5, 0.5], [0.04, 0.07]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  useEffect(() => {
    if (bottle.name) setOpened(true);
  }, [bottle.name]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
      style={{
        position: "relative",
        width: "100%",
        height: 300,
        perspective: "1500px",
        overflow: "hidden",
        background: "#080705",
      }}
    >
      {/* ── Film Grain Overlay (디지털 평면성 제거) ────────── */}
      <motion.div 
        className="absolute inset-0 pointer-events-none z-50 mix-blend-overlay"
        style={{ 
          opacity: grainOpacity,
          backgroundImage: "url('https://www.transparenttextures.com/patterns/stardust.png')" 
        }} 
      />

      {/* ── 3D Scene ──────────────────────────────────── */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          rotateX,
          rotateY,
        }}
      >
        {/* 내부 AO(대기 음영) 섀도우 */}
        <div className="absolute inset-4 z-0 pointer-events-none" 
             style={{ boxShadow: "inset 0 0 80px rgba(0,0,0,0.95)" }} />

        {/* Cabinet Inner Walls (진짜 3D 박스 구조) */}
        {/* 뒷벽 */}
        <div style={{ 
          position: "absolute", inset: 15, 
          background: "radial-gradient(circle at 50% 50%, #1A1612 0%, #050505 100%)", 
          transform: "translateZ(-100px)",
          boxShadow: "inset 0 0 50px rgba(0,0,0,0.5)"
        }} />
        {/* 좌측벽 */}
        <motion.div style={{ 
          position: "absolute", left: 15, top: 15, bottom: 15, width: 100, 
          background: "linear-gradient(to right, #0C0A08, #050403)", 
          rotateY: leftWallRotate, transformOrigin: "left" 
        }} />
        {/* 우측벽 */}
        <motion.div style={{ 
          position: "absolute", right: 15, top: 15, bottom: 15, width: 100, 
          background: "linear-gradient(to left, #0C0A08, #050403)", 
          rotateY: rightWallRotate, transformOrigin: "right" 
        }} />

        {/* 캐비닛 전면 베젤 (두께감 있는 프레임) */}
        <div style={{
          position: "absolute", inset: 15,
          border: "0.5px solid rgba(212,175,85,0.4)",
          boxShadow: "0 0 40px rgba(0,0,0,0.8)",
          zIndex: 1,
        }} />

        {/* 내부 조명 (Opened 상태에서 극대화) */}
        <AnimatePresence>
          {opened && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                position: "absolute", inset: 0,
                background: "radial-gradient(circle at 50% 30%, rgba(255,230,150,0.15) 0%, transparent 60%)",
                pointerEvents: "none",
                zIndex: 2,
              }}
            />
          )}
        </AnimatePresence>

        {/* Perfume Bottle Rendering Area (금고 내부 안착) */}
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          transform: "translateZ(-30px)",
          zIndex: 5
        }}>
          <AnimatePresence>
            {bottle.name && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: opened ? 1 : 0.3, 
                  scale: opened ? 1 : 0.9, 
                  filter: opened ? "blur(0px)" : "blur(4px)" 
                }}
                onClick={() => onSwap?.(0)}
                style={{ cursor: "pointer" }}
              >
                <BottleRenderer brand={bottle.brand} name={bottle.name} family={bottle.family} width={80} height={140} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* 닫기 버튼 */}
      {opened && (
        <button
          onClick={() => setOpened(false)}
          style={{
            position: "absolute", top: 14, right: 14, zIndex: 30,
            fontSize: 11, color: "rgba(212,168,64,0.6)",
            fontFamily: "Inter, system-ui, sans-serif",
            background: "none", border: "none", cursor: "pointer",
          }}
        >✕</button>
      )}

        {/* ── 유리 도어 (Refined Hinge Physics) ───────────── */}
        <AnimatePresence>
          {!opened && (
            <motion.div
              initial={{ rotateY: 0 }}
              exit={{ rotateY: -125, transition: { type: "spring", stiffness: 35, damping: 18 } }}
              style={{
                position: "absolute", top: 15, left: 15, bottom: 15, width: "calc(50% - 7.5px)",
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
                zIndex: 40,
              }}
            >
              {/* 물리적인 유리 판 (유리 두께와 반사광 시뮬레이션) */}
              <div style={{
                position: "absolute", inset: 0,
                background: "rgba(255,255,255,0.01)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "0.5px solid rgba(255,255,255,0.15)",
                borderLeft: "3px solid rgba(212,175,85,0.25)", // 강화유리의 단면 느낌
                overflow: "hidden"
              }}>
                {/* Dynamic Reflection Shine (마우스를 따라 움직이는 유리 광택) */}
                <motion.div 
                  style={{ position: "absolute", inset: 0, background: useTransform(reflectionX, (x) => `linear-gradient(110deg, transparent 0%, rgba(255,255,255,0.08) ${x}, transparent 100%)`) }} 
                />
                
                {/* Brushed Metal Handle (중량감 있는 핸들) */}
                <div style={{
                  position: "absolute", right: 20, top: "50%",
                  transform: "translateY(-50%)",
                  width: 4, height: 60,
                  background: "linear-gradient(90deg, #D4AF37, #F9F1A5, #B8860B)",
                  boxShadow: "2px 0 10px rgba(0,0,0,0.5)",
                  borderRadius: "1px",
                }}>
                  <div style={{ position: "absolute", top: -2, left: -2, right: -2, height: 1, background: "rgba(255,255,255,0.8)" }} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── 닫힌 상태 — 지문 버튼 ──────────── */}
        <AnimatePresence>
          {!opened && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              style={{
                position: "absolute", top: 0, left: 0, bottom: 0, width: "52%",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                cursor: "pointer", zIndex: 20,
              }}
              onClick={() => setOpened(true)}
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.88 }}
                style={{
                  width: 90, height: 90, borderRadius: "50%",
                  background: "radial-gradient(circle at 30% 30%, rgba(20,20,25,0.95) 0%, #050505 100%)",
                  border: "1.5px solid rgba(194, 161, 118, 0.5)",
                  boxShadow: "0 15px 35px rgba(0,0,0,0.8), inset 0 2px 10px rgba(255,255,255,0.05)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  position: "relative",
                }}
              >
                <div className="absolute inset-[2px] rounded-full border border-white/10 opacity-30" />
                <FingerprintIcon />
              </motion.div>
              <p style={{
                marginTop: 16, fontSize: 12,
                letterSpacing: "0.3em", color: "#C2A176",
                fontFamily: "Inter, system-ui, sans-serif",
              }}>
                Open
              </p>
            </motion.div>
          )}
        </AnimatePresence>

    </div>
  );
}
