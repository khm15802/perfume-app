"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const clientCache = new Map<string, string>();

// Supabase Storage에 이미 저장된 투명 PNG인지 확인
// process-bottle-images.mjs 스크립트로 누끼 처리된 이미지
function isProcessedImage(url: string | null | undefined): boolean {
  if (!url) return false;
  return url.includes("supabase.co/storage") || url.startsWith("data:");
}

interface Props {
  color: string;
  family?: string;
  imageUrl?: string;
  width?: number;
  height?: number;
  name?: string;
  brand?: string;
  perfumeId?: string;
  darkBg?: boolean;
  reflection?: boolean;
  /** 쇼룸 배치용: objectPosition bottom으로 병 바닥을 선반에 정렬 */
  showroom?: boolean;
}

export default function BottleImage({
  color, family, imageUrl,
  width = 50, height = 86,
  name, brand, perfumeId, darkBg, reflection = true, showroom = false,
}: Props) {
  const [src, setSrc] = useState<string | null>(imageUrl ?? null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (imageUrl) { setSrc(imageUrl); setError(false); return; }

    if (perfumeId) {
      const key = `pid:${perfumeId}`;
      if (clientCache.has(key)) { setSrc(clientCache.get(key)!); return; }
      const params = new URLSearchParams({ perfumeId });
      if (brand)  params.set("brand",  brand);
      if (name)   params.set("name",   name);
      if (family) params.set("family", family);
      fetch(`/api/bottle-image?${params}`)
        .then(r => r.json())
        .then(d => {
          if (d.base64) {
            const url = `data:${d.mimeType};base64,${d.base64}`;
            clientCache.set(key, url);
            setSrc(url);
          }
        })
        .catch(() => {});
      return;
    }

    if (!family) return;
    const key = family;
    if (clientCache.has(key)) { setSrc(clientCache.get(key)!); return; }
    fetch(`/api/bottle?family=${encodeURIComponent(family)}`)
      .then(r => r.json())
      .then(d => {
        if (d.base64) {
          const url = `data:${d.mimeType};base64,${d.base64}`;
          clientCache.set(key, url);
          setSrc(url);
        }
      })
      .catch(() => {});
  }, [perfumeId, brand, family, name, imageUrl]);

  const showReflection = reflection && height >= 50;
  const processed = isProcessedImage(src);

  const contactShadow = (
    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 pointer-events-none" style={{ width: width * 0.7 }}>
      <div style={{
        height: 2,
        background: darkBg
          ? "radial-gradient(ellipse, rgba(0,0,0,0.9) 0%, transparent 80%)"
          : "radial-gradient(ellipse, rgba(0,0,0,0.4) 0%, transparent 80%)",
        filter: "blur(1px)",
      }} />
      <div style={{
        height: 8, marginTop: -1,
        background: darkBg
          ? "radial-gradient(ellipse, rgba(0,0,0,0.6) 0%, transparent 75%)"
          : "radial-gradient(ellipse, rgba(0,0,0,0.15) 0%, transparent 75%)",
        filter: "blur(4px)",
      }} />
    </div>
  );

  if (!src || error) {
    const gId = `bi-${color.replace("#", "")}`;
    return (
      <div style={{ position: "relative", width, display: "inline-block" }}>
        <svg width={width} height={height} viewBox="0 0 56 96" fill="none">
          <defs>
            <linearGradient id={gId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor={color} stopOpacity="0.5"/>
              <stop offset="35%"  stopColor={color} stopOpacity="0.95"/>
              <stop offset="100%" stopColor={color} stopOpacity="0.4"/>
            </linearGradient>
          </defs>
          <rect x="21" y="3"  width="14" height="12" rx="3.5" fill={color} opacity="0.9"/>
          <rect x="24" y="14" width="8"  height="6"  rx="1"   fill={color} opacity="0.8"/>
          <rect x="13" y="20" width="30" height="62" rx="5"   fill={`url(#${gId})`}/>
          <rect x="14" y="21" width="8"  height="60" rx="4"   fill="white" opacity="0.12"/>
        </svg>
        {contactShadow}
      </div>
    );
  }

  const imgStyle: React.CSSProperties = {
    width, height,
    objectFit: "contain",
    // 쇼룸 모드: 병 바닥이 img 하단에 맞닿도록 bottom 정렬 → 선반에 붙는 느낌
    objectPosition: showroom ? "center bottom" : "center center",
    display: "block",
    // 투명 PNG(처리됨): blend 불필요 / 미처리 fimgs.net: multiply로 흰 배경 최소화
    mixBlendMode: showroom && !processed ? "multiply" : undefined,
    filter: darkBg
      ? "drop-shadow(0 4px 8px rgba(0,0,0,0.8))"
      : showroom
        ? "drop-shadow(0 6px 14px rgba(0,0,0,0.28)) drop-shadow(0 2px 4px rgba(0,0,0,0.16))"
        : "drop-shadow(0 2px 4px rgba(0,0,0,0.05)) drop-shadow(0 10px 20px rgba(0,0,0,0.08))",
  };

  return (
    <motion.div
      className="relative inline-block"
      style={{ width }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      whileHover={showroom ? undefined : { scale: 1.02 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative group">
        <motion.img
          src={src ?? undefined}
          alt={name ?? ""}
          style={imgStyle}
          className="relative z-10"
          onError={() => { setError(true); setSrc(null); }}
          animate={showroom ? undefined : { y: [0, -2, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {contactShadow}

        {showReflection && (
          <div className="absolute left-0 pointer-events-none overflow-hidden"
            style={{
              top: height - 2,
              width,
              height: height * 0.4,
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 90%)",
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 90%)",
            }}
          >
            <img
              src={src ?? undefined}
              alt=""
              style={{
                width, height,
                objectFit: "contain",
                objectPosition: showroom ? "center bottom" : "center center",
                transform: "scaleY(-1)",
                transformOrigin: "top",
                filter: "blur(1.5px) saturate(0.8)",
                opacity: darkBg ? 0.1 : 0.25,
                mixBlendMode: darkBg ? "screen" : "multiply",
              }}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}
