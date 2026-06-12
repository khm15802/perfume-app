"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const FAMILY_COLORS: Record<string, string> = {
  "Floral": "#c4a0b0", "Woody": "#a08060", "Fresh": "#7ea8c4",
  "Oriental": "#c4a060", "Aquatic": "#70a0c4", "Gourmand": "#c49070",
  "Fougere": "#8c9c70", "Chypre": "#a08878",
};

const MOODS = [
  {
    label: "Woody",
    desc: "깊은 숲의 고요함",
    color: "#a08060",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 3v18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7 7l5 3M17 7l-5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7 13l5-3M17 13l-5-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M9 19l3 1 3-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Floral",
    desc: "만개한 정원의 화사함",
    color: "#C2A176",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C9 6 4 9 4 13a8 8 0 0 0 16 0c0-4-5-7-8-11z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="12" cy="13" r="2" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    label: "Fresh",
    desc: "햇살을 머금은 싱그러움",
    color: "#7ea8c4",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

type Perfume = {
  id: string; name: string; name_ko?: string; bottle_shape: string;
  bottle_image_url?: string;
  brands: { name: string };
  fragrance_families: { name: string };
};

export default function Home() {
  const [perfumes, setPerfumes] = useState<Perfume[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("perfumes")
      .select("id, name, name_ko, bottle_shape, bottle_image_url, brands(name), fragrance_families(name)")
      .not("launch_year", "is", null)
      .order("longevity", { ascending: false })
      .limit(8)
      .then(({ data }) => {
        setPerfumes((data as unknown as Perfume[]) ?? []);
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen pb-24" style={{ background: "#F9F8F6" }}>
      {/* ── 헤더 ── */}
      <div className="px-5 pt-14 pb-5 flex items-center justify-between">
        <div>
          <p style={{ fontSize: 10, letterSpacing: "0.15em", color: "#A3A19D", fontFamily: "Inter, system-ui, sans-serif" }}>
            DISCOVER
          </p>
          <h1 style={{ fontSize: 26, fontWeight: 300, color: "#111111", fontFamily: "Cormorant Garamond, Georgia, serif", letterSpacing: "0.04em", marginTop: 2 }}>
            Today&apos;s Scent
          </h1>
        </div>
        {/* 프로필 아바타 */}
        <div style={{ position: "relative" }}>
          <div style={{
            width: 40, height: 40, borderRadius: "50%",
            background: "linear-gradient(135deg, #F1EFEB, #D4C4B4)",
            border: "2px solid #C2A176",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ fontSize: 14, color: "#6E6D6A", fontFamily: "Cormorant Garamond, Georgia, serif" }}>S</span>
          </div>
        </div>
      </div>

      {/* ── Scentch AI 배너 ── */}
      <div className="px-5 mb-5">
        <Link href="/scentch">
          <motion.div
            whileTap={{ scale: 0.97 }}
            className="relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #111111 0%, #1A1A18 100%)",
              borderRadius: 14,
              padding: "20px 22px",
              cursor: "pointer",
            }}
          >
            {/* 배경 장식 */}
            <div style={{ position: "absolute", right: -20, top: -20, width: 100, height: 100, borderRadius: "50%", background: "rgba(194,161,118,0.06)" }}/>
            <div style={{ position: "absolute", right: 20, bottom: -30, width: 70, height: 70, borderRadius: "50%", background: "rgba(194,161,118,0.04)" }}/>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 1 }}>
              <div>
                <span style={{
                  fontSize: 9, letterSpacing: "0.18em", color: "#C2A176",
                  fontFamily: "Inter, system-ui, sans-serif", fontWeight: 500,
                  background: "rgba(194,161,118,0.12)", padding: "3px 8px", borderRadius: 3,
                }}>
                  AI SCENT SKETCH
                </span>
                <p style={{ fontSize: 18, fontWeight: 300, color: "#FFFFFF", fontFamily: "Cormorant Garamond, Georgia, serif", marginTop: 10, letterSpacing: "0.04em" }}>
                  이미지로 찾는 나만의 향조
                </p>
                <p style={{ fontSize: 11, color: "#6E6D6A", marginTop: 4, letterSpacing: "0.04em", fontFamily: "Inter, system-ui, sans-serif" }}>
                  Scentch AI가 무드를 분석합니다 →
                </p>
              </div>
              {/* 골드 향수병 + 스파클 아이콘 */}
              <div style={{ flexShrink: 0, marginLeft: 16 }}>
                <svg width="44" height="56" viewBox="0 0 44 56" fill="none">
                  <rect x="15" y="22" width="14" height="28" rx="3" fill="rgba(194,161,118,0.25)" stroke="rgba(194,161,118,0.5)" strokeWidth="0.8"/>
                  <rect x="18" y="17" width="8" height="7" rx="1.5" fill="rgba(194,161,118,0.3)" stroke="rgba(194,161,118,0.4)" strokeWidth="0.8"/>
                  <rect x="19" y="13" width="6" height="5" rx="1" fill="rgba(194,161,118,0.4)" stroke="rgba(194,161,118,0.5)" strokeWidth="0.8"/>
                  <rect x="17" y="25" width="4" height="18" rx="2" fill="rgba(255,255,255,0.06)"/>
                  {/* 스파클 */}
                  <path d="M8 10l1 2.5L11.5 13l-2.5 1L8 16.5 7 14 4.5 13 7 12z" fill="#C2A176" opacity="0.8"/>
                  <path d="M36 6l.7 1.8L38.5 8.5l-1.8.7L36 11l-.7-1.8L33.5 8.5l1.8-.7z" fill="#C2A176" opacity="0.6"/>
                  <circle cx="38" cy="20" r="1.2" fill="#C2A176" opacity="0.5"/>
                  <circle cx="6" cy="24" r="0.9" fill="#C2A176" opacity="0.4"/>
                </svg>
              </div>
            </div>
          </motion.div>
        </Link>
      </div>

      {/* ── 향조 무드 ── */}
      <div className="px-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <p style={{ fontSize: 10, letterSpacing: "0.12em", color: "#A3A19D", fontFamily: "Inter, system-ui, sans-serif", fontWeight: 500 }}>
            이번 주 향조 무드
          </p>
        </div>
        <div className="flex gap-2.5">
          {MOODS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex-1 flex flex-col items-center text-center cursor-pointer"
              style={{
                background: "#FFFFFF",
                borderRadius: 12,
                padding: "14px 8px",
                border: "1px solid #EAE7E2",
                boxShadow: "0 10px 30px -10px rgba(17,17,17,0.04)",
              }}
            >
              <div style={{ color: m.color, marginBottom: 8 }}>{m.icon}</div>
              <p style={{ fontSize: 11, fontWeight: 600, color: "#111111", fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "0.04em" }}>
                {m.label}
              </p>
              <p style={{ fontSize: 9, color: "#A3A19D", marginTop: 3, lineHeight: 1.4, letterSpacing: "0.02em" }}>
                {m.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── 인기 향수 ── */}
      <div className="mb-6">
        <div className="flex items-center justify-between px-5 mb-3">
          <p style={{ fontSize: 10, letterSpacing: "0.12em", color: "#A3A19D", fontFamily: "Inter, system-ui, sans-serif", fontWeight: 500 }}>
            인기 향수
          </p>
          <Link href="/shelf">
            <span style={{ fontSize: 11, color: "#C2A176", letterSpacing: "0.04em", fontFamily: "Inter, system-ui, sans-serif" }}>
              전체보기 →
            </span>
          </Link>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1 px-5 scrollbar-hide">
          {loading
            ? [1, 2, 3].map(i => (
                <div key={i} className="flex-shrink-0 animate-pulse" style={{ width: 148, height: 180, background: "#EAE7E2", borderRadius: 12 }} />
              ))
            : perfumes.map((p, i) => {
                const family = p.fragrance_families?.name ?? "Floral";
                const color = FAMILY_COLORS[family] ?? "#c4a0b0";
                return (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex-shrink-0 overflow-hidden cursor-pointer"
                    style={{
                      width: 148,
                      background: "#FFFFFF",
                      borderRadius: 12,
                      border: "1px solid #EAE7E2",
                      boxShadow: "0 10px 30px -10px rgba(17,17,17,0.04)",
                    }}
                    whileHover={{ borderColor: "#C2A176" }}
                  >
                    {/* 골드 탑 라인 */}
                    <div style={{ height: 2, background: "linear-gradient(90deg, transparent, #C2A176, transparent)" }} />
                    <div style={{ height: 100, background: color + "10", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                      {p.bottle_image_url ? (
                        <img
                          src={p.bottle_image_url}
                          alt={p.name_ko || p.name}
                          style={{
                            width: 70, height: 90,
                            objectFit: "contain",
                            mixBlendMode: "multiply",
                            filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.18)) drop-shadow(0 2px 4px rgba(0,0,0,0.12))",
                          }}
                        />
                      ) : (
                        <div style={{ width: 40, height: 66, background: color + "30", borderRadius: 4, border: `1px solid ${color}50` }}/>
                      )}
                    </div>
                    <div style={{ padding: "10px 12px 12px" }}>
                      <p style={{ fontSize: 9, color: "#A3A19D", letterSpacing: "0.06em", fontFamily: "Cormorant Garamond, Georgia, serif", marginBottom: 2 }}>
                        {p.brands?.name}
                      </p>
                      <p style={{ fontSize: 12, fontWeight: 500, color: "#111111", fontFamily: "Inter, system-ui, sans-serif", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {p.name_ko || p.name}
                      </p>
                      <p style={{ fontSize: 9, color: "#C2A176", marginTop: 4, letterSpacing: "0.06em" }}>{family}</p>
                    </div>
                  </motion.div>
                );
              })}
        </div>
      </div>

      {/* ── 커뮤니티 인기글 ── */}
      <div className="px-5">
        <div className="flex items-center justify-between mb-3">
          <p style={{ fontSize: 10, letterSpacing: "0.12em", color: "#A3A19D", fontFamily: "Inter, system-ui, sans-serif", fontWeight: 500 }}>
            커뮤니티 인기글
          </p>
          <Link href="/community">
            <span style={{ fontSize: 11, color: "#C2A176", letterSpacing: "0.04em", fontFamily: "Inter, system-ui, sans-serif" }}>
              전체보기 →
            </span>
          </Link>
        </div>
        <div className="space-y-2">
          {["Jo Malone 우드세이지 50ml 나눔해요", "가을에 어울리는 우디 향수 추천 부탁드려요"].map((t, i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="flex items-center justify-between cursor-pointer"
              style={{
                background: "#FFFFFF",
                borderRadius: 12,
                padding: "14px 16px",
                border: "1px solid #EAE7E2",
                boxShadow: "0 10px 30px -10px rgba(17,17,17,0.03)",
              }}
            >
              <p style={{ fontSize: 13, color: "#111111", fontFamily: "Inter, system-ui, sans-serif", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>
                {t}
              </p>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, marginLeft: 10 }}>
                <path d="M9 18l6-6-6-6" stroke="#C2A176" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
