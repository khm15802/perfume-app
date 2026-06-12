"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";

export default function ScentchPage() {
  const [image, setImage] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState("image/jpeg");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setMediaType(file.type);
    const reader = new FileReader();
    reader.onload = (e) => {
      setImage((e.target?.result as string).split(",")[1]);
      setResult("");
    };
    reader.readAsDataURL(file);
  };

  const analyze = async () => {
    if (!image) return;
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: image, mediaType }),
      });
      const data = await res.json();
      setResult(data.result ?? data.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen pb-24 px-5" style={{ background: "#F9F8F6" }}>
      <div className="max-w-lg mx-auto">

        {/* 헤더 */}
        <div className="pt-14 pb-7">
          <p style={{ fontSize: 9, letterSpacing: "0.18em", color: "#C2A176", fontFamily: "Inter, system-ui, sans-serif", fontWeight: 500 }}>
            SCENT + SKETCH
          </p>
          <h1 style={{ fontSize: 28, fontWeight: 300, color: "#111111", fontFamily: "Cormorant Garamond, Georgia, serif", marginTop: 4, letterSpacing: "0.04em" }}>
            Scentch
          </h1>
          <p style={{ fontSize: 13, color: "#6E6D6A", marginTop: 5, fontFamily: "Inter, system-ui, sans-serif", lineHeight: 1.5 }}>
            영감을 주는 이미지를 업로드하면<br/>AI가 당신의 향을 스케치합니다
          </p>
        </div>

        {/* 업로드 존 */}
        <motion.div
          whileTap={{ scale: 0.99 }}
          onClick={() => fileRef.current?.click()}
          onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f?.type.startsWith("image/")) handleFile(f); }}
          onDragOver={(e) => e.preventDefault()}
          className="w-full cursor-pointer overflow-hidden mb-4"
          style={{
            background: "#FFFFFF",
            border: `1px dashed #C2A176`,
            borderRadius: 14,
            minHeight: 220,
          }}
        >
          <AnimatePresence mode="wait">
            {image ? (
              <motion.img
                key="preview"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                src={`data:${mediaType};base64,${image}`}
                alt="업로드 이미지"
                className="w-full object-cover"
                style={{ maxHeight: 300 }}
              />
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-14 px-6 text-center"
              >
                {/* 업로드 아이콘 */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
                  style={{
                    width: 64, height: 64, borderRadius: 14,
                    background: "rgba(194,161,118,0.08)",
                    border: "1px solid rgba(194,161,118,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 16,
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="3" width="18" height="18" rx="3" stroke="#C2A176" strokeWidth="1.3"/>
                    <circle cx="8.5" cy="8.5" r="1.5" stroke="#C2A176" strokeWidth="1.3"/>
                    <path d="M21 15l-5-5L5 21" stroke="#C2A176" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.div>
                <p style={{ fontSize: 14, fontWeight: 500, color: "#111111", fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "0.02em" }}>
                  이미지를 탭하거나 드래그
                </p>
                <p style={{ fontSize: 11, color: "#A3A19D", marginTop: 6, lineHeight: 1.6, letterSpacing: "0.02em" }}>
                  코디 · 분위기 · 풍경 사진으로<br/>나만의 향을 찾아드려요
                </p>
                <div style={{
                  marginTop: 16, padding: "5px 14px",
                  background: "rgba(194,161,118,0.08)",
                  border: "1px solid rgba(194,161,118,0.2)",
                  borderRadius: 4,
                }}>
                  <p style={{ fontSize: 10, color: "#C2A176", letterSpacing: "0.08em", fontFamily: "Inter, system-ui, sans-serif" }}>
                    JPG · PNG · WEBP 지원
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <input ref={fileRef} type="file" accept="image/*" className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
        </motion.div>

        {/* 버튼 영역 */}
        <AnimatePresence>
          {image && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-3 mb-5"
            >
              {/* 재선택 — 텍스트 버튼 */}
              <button
                onClick={() => { setImage(null); setResult(""); }}
                style={{
                  flex: 1, padding: "13px 0",
                  background: "transparent",
                  border: "none",
                  borderBottom: "1px solid #EAE7E2",
                  color: "#6E6D6A",
                  fontSize: 13,
                  fontFamily: "Inter, system-ui, sans-serif",
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                }}
              >
                이미지 재선택
              </button>
              {/* 분석 — 주 버튼 */}
              <button
                onClick={analyze}
                disabled={loading}
                style={{
                  flex: 2, padding: "13px 0",
                  background: loading ? "#2A2825" : "#111111",
                  color: "#FFFFFF",
                  borderRadius: 6,
                  border: "none",
                  fontSize: 13,
                  fontFamily: "Inter, system-ui, sans-serif",
                  letterSpacing: "0.06em",
                  cursor: loading ? "default" : "pointer",
                  opacity: loading ? 0.85 : 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  boxShadow: "0 12px 24px -8px rgba(17,17,17,0.25)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* 골드 광택 라인 */}
                <div style={{
                  position: "absolute", right: 0, top: 0, bottom: 0, width: 2,
                  background: "linear-gradient(180deg, transparent, #C2A176, transparent)",
                  opacity: 0.5,
                }} />
                {loading ? (
                  <>
                    <span style={{ width: 14, height: 14, border: "1.5px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" }} />
                    분석 중...
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M5 3l14 9-14 9V3z" fill="white" opacity="0.9"/>
                    </svg>
                    스케치 시작하기
                  </>
                )}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 결과 카드 */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                background: "#FFFFFF",
                borderRadius: 14,
                border: "1px solid #EAE7E2",
                overflow: "hidden",
                boxShadow: "0 10px 30px -10px rgba(17,17,17,0.06)",
              }}
            >
              {/* 좌측 골드 바 + 헤더 */}
              <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 20px", borderBottom: "1px solid #EAE7E2" }}>
                <div style={{ width: 4, height: 36, borderRadius: 2, background: "linear-gradient(180deg, #C2A176, rgba(194,161,118,0.3))", flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: 9, letterSpacing: "0.15em", color: "#C2A176", fontFamily: "Inter, system-ui, sans-serif", fontWeight: 500 }}>
                    SCENTCH ANALYSIS RESULT
                  </p>
                  <p style={{ fontSize: 12, color: "#6E6D6A", marginTop: 2, fontFamily: "Inter, system-ui, sans-serif" }}>
                    AI가 분석한 당신의 향
                  </p>
                </div>
              </div>
              <div
                className="prose prose-sm max-w-none"
                style={{ padding: "20px 20px 24px" }}
              >
                <style>{`
                  .prose h2 { font-size: 14px; font-weight: 600; color: #111111; margin-top: 20px; margin-bottom: 8px; letter-spacing: 0.02em; font-family: Inter, system-ui, sans-serif; }
                  .prose h3 { font-size: 13px; font-weight: 500; color: #111111; margin-top: 14px; margin-bottom: 6px; font-family: Inter, system-ui, sans-serif; }
                  .prose p { font-size: 13px; color: #6E6D6A; line-height: 1.7; font-family: Inter, system-ui, sans-serif; }
                  .prose li { font-size: 13px; color: #6E6D6A; line-height: 1.7; font-family: Inter, system-ui, sans-serif; }
                  .prose strong { color: #111111; font-weight: 600; }
                `}</style>
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </main>
  );
}
