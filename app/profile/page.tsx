"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const LIKED_NOTES = ["머스크", "샌달우드", "피오니", "베르가못"];
const DISLIKED_NOTES = ["패출리", "스모키"];
const PERSONAL_COLORS = ["웜 스프링", "웜 오텀", "쿨 섬머", "쿨 윈터"];

export default function ProfilePage() {
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  return (
    <main className="min-h-screen pb-24" style={{ background: "#F9F8F6" }}>
      <div className="max-w-lg mx-auto px-5">

        {/* 헤더 */}
        <div className="pt-14 pb-6">
          <p style={{ fontSize: 9, letterSpacing: "0.18em", color: "#A3A19D", fontFamily: "Inter, system-ui, sans-serif", fontWeight: 500 }}>
            MY SCENT
          </p>
          <h1 style={{ fontSize: 28, fontWeight: 300, color: "#111111", fontFamily: "Cormorant Garamond, Georgia, serif", marginTop: 4, letterSpacing: "0.04em" }}>
            나의 향
          </h1>
        </div>

        {/* 프로필 카드 */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: "#FFFFFF",
            borderRadius: 14,
            border: "1px solid #EAE7E2",
            padding: "20px",
            marginBottom: 12,
            boxShadow: "0 10px 30px -10px rgba(17,17,17,0.04)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            {/* 아바타 — 골드 링 */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              <div style={{
                width: 72, height: 72, borderRadius: "50%",
                background: "#F1EFEB",
                border: "2px solid #C2A176",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ fontSize: 24, fontWeight: 300, color: "#6E6D6A", fontFamily: "Cormorant Garamond, Georgia, serif" }}>
                  훈
                </span>
              </div>
              {/* 온라인 인디케이터 */}
              <div style={{
                position: "absolute", bottom: 2, right: 2,
                width: 12, height: 12, borderRadius: "50%",
                background: "#C2A176",
                border: "2px solid #FFFFFF",
              }} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 16, fontWeight: 500, color: "#111111", fontFamily: "Inter, system-ui, sans-serif" }}>
                향기로운사람
              </p>
              <p style={{ fontSize: 11, color: "#A3A19D", marginTop: 3, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "0.04em" }}>
                나만의 향수 이야기를 시작해보세요
              </p>
            </div>
          </div>

          {/* 통계 바 */}
          <div style={{
            display: "flex",
            borderTop: "1px solid #EAE7E2",
            paddingTop: 16,
          }}>
            {[
              { label: "저장한 향수", value: "0" },
              { label: "시향 노트", value: "0" },
              { label: "Scentch 횟수", value: "0" },
            ].map((stat, i) => (
              <div key={stat.label} style={{ flex: 1, textAlign: "center", borderRight: i < 2 ? "1px solid #EAE7E2" : "none" }}>
                <p style={{ fontSize: 20, fontWeight: 300, color: "#C2A176", fontFamily: "Cormorant Garamond, Georgia, serif" }}>
                  {stat.value}
                </p>
                <p style={{ fontSize: 9, color: "#A3A19D", marginTop: 2, letterSpacing: "0.06em", fontFamily: "Inter, system-ui, sans-serif" }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 퍼스널 컬러 */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          style={{
            background: "#FFFFFF",
            borderRadius: 14,
            border: "1px solid #EAE7E2",
            padding: "18px 20px",
            marginBottom: 12,
            boxShadow: "0 10px 30px -10px rgba(17,17,17,0.04)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: "#111111", fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "0.02em" }}>
              퍼스널 컬러
            </p>
            <button style={{ fontSize: 11, color: "#C2A176", fontFamily: "Inter, system-ui, sans-serif", background: "none", border: "none", cursor: "pointer" }}>
              설정
            </button>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {PERSONAL_COLORS.map((c) => {
              const active = selectedColor === c;
              return (
                <button
                  key={c}
                  onClick={() => setSelectedColor(active ? null : c)}
                  style={{
                    flex: 1,
                    padding: "8px 4px",
                    borderRadius: 8,
                    border: active ? "1.5px solid #C2A176" : "1px solid #EAE7E2",
                    background: active ? "#FFFFFF" : "#F1EFEB",
                    color: active ? "#111111" : "#A3A19D",
                    fontSize: 10,
                    fontFamily: "Inter, system-ui, sans-serif",
                    letterSpacing: "0.04em",
                    cursor: "pointer",
                    fontWeight: active ? 600 : 400,
                    position: "relative",
                    transition: "all 0.15s",
                  }}
                >
                  {active && (
                    <span style={{ position: "absolute", top: -5, right: -5, width: 14, height: 14, borderRadius: "50%", background: "#C2A176", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="8" height="8" viewBox="0 0 10 10" fill="none"><path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                  )}
                  {c}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 향조 취향 */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.13 }}
          style={{
            background: "#FFFFFF",
            borderRadius: 14,
            border: "1px solid #EAE7E2",
            padding: "18px 20px",
            marginBottom: 12,
            boxShadow: "0 10px 30px -10px rgba(17,17,17,0.04)",
          }}
        >
          <p style={{ fontSize: 13, fontWeight: 500, color: "#111111", fontFamily: "Inter, system-ui, sans-serif", marginBottom: 14, letterSpacing: "0.02em" }}>
            향조 취향
          </p>

          {/* 좋아하는 향조 */}
          <p style={{ fontSize: 10, color: "#A3A19D", letterSpacing: "0.08em", fontFamily: "Inter, system-ui, sans-serif", marginBottom: 8 }}>
            LIKED
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 16 }}>
            {LIKED_NOTES.map((n) => (
              <span key={n} style={{
                fontSize: 11, padding: "5px 12px", borderRadius: 4,
                background: "rgba(194,161,118,0.1)",
                color: "#C2A176",
                fontFamily: "Inter, system-ui, sans-serif",
                border: "1px solid rgba(194,161,118,0.2)",
                letterSpacing: "0.04em",
              }}>
                {n}
              </span>
            ))}
            <button style={{
              fontSize: 11, padding: "5px 12px", borderRadius: 4,
              background: "transparent",
              color: "#6E6D6A",
              fontFamily: "Inter, system-ui, sans-serif",
              border: "1px dashed #A3A19D",
              cursor: "pointer",
            }}>
              + 추가
            </button>
          </div>

          {/* 싫어하는 향조 */}
          <p style={{ fontSize: 10, color: "#A3A19D", letterSpacing: "0.08em", fontFamily: "Inter, system-ui, sans-serif", marginBottom: 8 }}>
            DISLIKED
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {DISLIKED_NOTES.map((n) => (
              <span key={n} style={{
                fontSize: 11, padding: "5px 12px", borderRadius: 4,
                background: "#F1EFEB",
                color: "#A3A19D",
                fontFamily: "Inter, system-ui, sans-serif",
                border: "1px solid #EAE7E2",
                textDecoration: "line-through",
                letterSpacing: "0.04em",
              }}>
                {n}
              </span>
            ))}
            <button style={{
              fontSize: 11, padding: "5px 12px", borderRadius: 4,
              background: "transparent",
              color: "#6E6D6A",
              fontFamily: "Inter, system-ui, sans-serif",
              border: "1px dashed #A3A19D",
              cursor: "pointer",
            }}>
              + 추가
            </button>
          </div>
        </motion.div>

        {/* 추천 히스토리 */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          style={{
            background: "#FFFFFF",
            borderRadius: 14,
            border: "1px solid #EAE7E2",
            padding: "18px 20px",
            boxShadow: "0 10px 30px -10px rgba(17,17,17,0.04)",
          }}
        >
          <p style={{ fontSize: 13, fontWeight: 500, color: "#111111", fontFamily: "Inter, system-ui, sans-serif", marginBottom: 14, letterSpacing: "0.02em" }}>
            추천 히스토리
          </p>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px 0", textAlign: "center" }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12,
              background: "#F1EFEB",
              border: "1px solid #EAE7E2",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: 14,
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#A3A19D" strokeWidth="1.4"/>
                <path d="M12 7v5l3 3" stroke="#A3A19D" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p style={{ fontSize: 13, color: "#6E6D6A", fontFamily: "Inter, system-ui, sans-serif" }}>
              저장된 향수 히스토리가 없습니다
            </p>
            <p style={{ fontSize: 11, color: "#A3A19D", marginTop: 5, lineHeight: 1.6, letterSpacing: "0.02em" }}>
              Scentch AI 분석 결과와<br/>마음에 드는 향수를 보관함에 담아보세요
            </p>
          </div>
        </motion.div>

      </div>
    </main>
  );
}
