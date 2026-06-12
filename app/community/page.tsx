"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const TABS = ["전체", "벼룩시장", "체험단", "향수 추천"];

const POSTS = [
  { id: 1, category: "벼룩시장", title: "Jo Malone 우드세이지앤씨솔트 50ml 나눔", user: "향기로운봄", time: "10분 전", likes: 12, tag: "판매", official: false },
  { id: 2, category: "향수 추천", title: "가을에 어울리는 우디 향수 추천해주세요", user: "센트헌터", time: "32분 전", likes: 8, tag: "추천요청", official: false },
  { id: 3, category: "체험단", title: "Dior 미스 디올 신제품 체험단 모집", user: "SCENTORY", time: "1시간 전", likes: 47, tag: "공식", official: true },
  { id: 4, category: "벼룩시장", title: "Byredo Bal d'Afrique 소분 5ml", user: "퍼퓸콜렉터", time: "2시간 전", likes: 5, tag: "소분", official: false },
];

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState("전체");
  const filtered = activeTab === "전체" ? POSTS : POSTS.filter(p => p.category === activeTab);

  return (
    <main className="min-h-screen pb-24" style={{ background: "#F9F8F6" }}>
      <div className="max-w-lg mx-auto px-5">

        {/* 헤더 */}
        <div className="pt-14 pb-6">
          <p style={{ fontSize: 9, letterSpacing: "0.18em", color: "#A3A19D", fontFamily: "Inter, system-ui, sans-serif", fontWeight: 500 }}>
            COMMUNITY
          </p>
          <h1 style={{ fontSize: 28, fontWeight: 300, color: "#111111", fontFamily: "Cormorant Garamond, Georgia, serif", marginTop: 4, letterSpacing: "0.04em" }}>
            커뮤니티
          </h1>
        </div>

        {/* 탭 */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1 scrollbar-hide">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                flexShrink: 0,
                padding: "7px 16px",
                borderRadius: 6,
                fontSize: 12,
                fontFamily: "Inter, system-ui, sans-serif",
                letterSpacing: "0.04em",
                cursor: "pointer",
                border: "none",
                transition: "all 0.15s",
                background: activeTab === tab ? "#111111" : "#FFFFFF",
                color: activeTab === tab ? "#FFFFFF" : "#A3A19D",
                boxShadow: activeTab === tab
                  ? "0 12px 24px -8px rgba(17,17,17,0.2)"
                  : "0 1px 4px rgba(17,17,17,0.04)",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 글 목록 */}
        <div className="space-y-2.5">
          {filtered.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="cursor-pointer"
              style={{
                background: "#FFFFFF",
                borderRadius: 12,
                padding: "16px 18px",
                border: "1px solid #EAE7E2",
                boxShadow: "0 10px 30px -10px rgba(17,17,17,0.04)",
              }}
              whileHover={{ borderColor: "#C2A176" }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  {/* 태그 + 카테고리 */}
                  <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 8 }}>
                    <span style={{
                      fontSize: 9, padding: "3px 8px", borderRadius: 3,
                      letterSpacing: "0.06em",
                      fontFamily: "Inter, system-ui, sans-serif",
                      background: post.official ? "#111111" : "rgba(194,161,118,0.1)",
                      color: post.official ? "#FFFFFF" : "#C2A176",
                      border: post.official ? "none" : "1px solid rgba(194,161,118,0.2)",
                    }}>
                      {post.tag}
                    </span>
                    <span style={{ fontSize: 10, color: "#A3A19D", fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "0.04em" }}>
                      {post.category}
                    </span>
                  </div>
                  {/* 제목 */}
                  <p style={{ fontSize: 14, fontWeight: 500, color: "#111111", fontFamily: "Inter, system-ui, sans-serif", lineHeight: 1.4, letterSpacing: "0.01em" }}>
                    {post.title}
                  </p>
                  {/* 메타 */}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 9 }}>
                    <span style={{ fontSize: 11, color: "#6E6D6A", fontFamily: "Inter, system-ui, sans-serif" }}>{post.user}</span>
                    <span style={{ color: "#EAE7E2", fontSize: 12 }}>·</span>
                    <span style={{ fontSize: 11, color: "#A3A19D", fontFamily: "Inter, system-ui, sans-serif" }}>{post.time}</span>
                  </div>
                </div>
                {/* 좋아요 */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, flexShrink: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="#EAE7E2" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span style={{ fontSize: 10, color: "#A3A19D", fontFamily: "Inter, system-ui, sans-serif" }}>{post.likes}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 글쓰기 FAB */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        style={{
          position: "fixed",
          bottom: 88,
          right: 20,
          width: 48,
          height: 48,
          background: "#111111",
          borderRadius: 12,
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 12px 28px -6px rgba(17,17,17,0.3)",
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </motion.button>
    </main>
  );
}
