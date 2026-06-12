"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import ShowroomBronze from "../components/showroom/ShowroomBronze";
import ShowroomSilver from "../components/showroom/ShowroomSilver";
import ShowroomGold from "../components/showroom/ShowroomGold";
import ShowroomPlatinum from "../components/showroom/ShowroomPlatinum";
import ShowroomBlack from "../components/showroom/ShowroomBlack";
import BottleImage from "../components/showroom/BottleImage";
import BrandBrowser, { type BrowsePerfume, type BrandItem } from "./BrandBrowser";

const FAMILY_COLORS: Record<string, string> = {
  "Floral": "#c4a0b0", "Woody": "#a08060", "Fresh": "#7ea8c4",
  "Oriental": "#c4a060", "Aquatic": "#70a0c4", "Gourmand": "#c49070",
  "Fougere": "#8c9c70", "Chypre": "#a08878",
};

type Tier = "bronze" | "silver" | "gold" | "platinum" | "black";

type Perfume = {
  id: string; name: string; name_ko?: string; bottle_shape: string;
  bottle_image_url?: string;
  brands: { name: string };
  fragrance_families: { name: string };
};

type SearchMode = "search" | "brand";

const TIER_CONFIG: Record<Tier, { label: string; color: string; desc: string; maxBottles: number }> = {
  bronze:   { label: "Bronze",   color: "linear-gradient(135deg,#c8845c,#a06040)", desc: "아크릴 계단 진열장 (AI) · 12병", maxBottles: 12 },
  silver:   { label: "Silver",   color: "linear-gradient(135deg,#b8c0d0,#8898b0)", desc: "원목 선반 디스플레이 · 4병",  maxBottles: 4 },
  gold:     { label: "Gold",     color: "linear-gradient(135deg,#c8a840,#a08020)", desc: "월넛 금고 쇼케이스 · 5병",   maxBottles: 5 },
  platinum: { label: "Platinum", color: "linear-gradient(135deg,#c0c8d8,#9098b0)", desc: "대리석 회전 타워 · 5병",     maxBottles: 5 },
  black:    { label: "Black",    color: "linear-gradient(135deg,#2a2030,#0a0810)", desc: "크리스탈 블랙 케이스 · 5병", maxBottles: 5 },
};

interface Props {
  initialBrands: BrandItem[];
}

const NAV_H = 64;
const SHOWROOM_H = 260;
const SHEET_COLLAPSED_H = 56;

export default function ShelfClient({ initialBrands }: Props) {
  const brands = initialBrands;
  const [tier, setTier] = useState<Tier>("bronze");
  const [showTierPicker, setShowTierPicker] = useState(false);
  const [bronzeImageUrl] = useState<string | undefined>("/images/bronze_bg.png");
  const [sheetOpen, setSheetOpen] = useState(true);
  const [viewH, setViewH] = useState(700);
  const [showSearch, setShowSearch] = useState(false);
  const [searchMode, setSearchMode] = useState<SearchMode>("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Perfume[]>([]);
  const [searching, setSearching] = useState(false);
  const [collection, setCollection] = useState<(Perfume | null)[]>([]);
  const [swapIndex, setSwapIndex] = useState<number | null>(null);
  const [perfumesByBrand, setPerfumesByBrand] = useState<Record<string, BrowsePerfume[]>>({});
  const [loadingBrand, setLoadingBrand] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setViewH(window.innerHeight - NAV_H);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const loadBrandPerfumes = useCallback(async (brand: BrandItem) => {
    if (perfumesByBrand[brand.id]) return;
    setLoadingBrand(brand.id);
    const { data } = await supabase
      .from("perfumes")
      .select("id, name, name_ko, bottle_image_url, brands(name), fragrance_families(name)")
      .eq("brand_id", brand.id)
      .order("name");
    setPerfumesByBrand(prev => ({ ...prev, [brand.id]: (data as unknown as BrowsePerfume[]) ?? [] }));
    setLoadingBrand(null);
  }, [perfumesByBrand]);

  useEffect(() => {
    if (!searchQuery.trim()) { setSearchResults([]); return; }
    const timer = setTimeout(async () => {
      setSearching(true);
      const { data } = await supabase
        .from("perfumes")
        .select("id, name, name_ko, bottle_shape, bottle_image_url, brands(name), fragrance_families(name)")
        .or(`name.ilike.%${searchQuery}%,name_ko.ilike.%${searchQuery}%`)
        .limit(12);
      setSearchResults((data as unknown as Perfume[]) ?? []);
      setSearching(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const addToCollection = (p: Perfume | BrowsePerfume) => {
    const perfume = p as Perfume;
    if (swapIndex !== null) {
      setCollection(prev => {
        const next: (Perfume | null)[] = [...prev];
        // 슬롯 위치 보존 — 빈 자리는 null로 채움
        while (next.length <= swapIndex) next.push(null);
        next[swapIndex] = perfume;
        return next;
      });
      setSwapIndex(null);
    } else if (!collection.find(c => c?.id === p.id)) {
      setCollection(prev => [...prev, perfume]);
    }
    setShowSearch(false);
    setSearchQuery("");
  };

  const handleSwap = (index: number) => { setSwapIndex(index); setShowSearch(true); };

  const maxBottles = TIER_CONFIG[tier].maxBottles;
  // 위치 보존: null은 빈 슬롯으로 ShowroomBronze에 전달
  const showcaseBottles = collection.slice(0, maxBottles).map(p =>
    p ? {
      id: p.id,
      color: FAMILY_COLORS[p.fragrance_families?.name] ?? "#c4b8a8",
      name: p.name_ko || p.name,
      imageUrl: p.bottle_image_url ?? undefined,
      family: p.fragrance_families?.name,
      brand: p.brands?.name,
    } : null
  );
  // 목록 표시용: null 제거
  const collectionList = collection.filter((p): p is Perfume => p != null);

  // 쇼룸 높이: 시트 열림=고정, 닫힘=풀화면
  const showroomH = sheetOpen ? SHOWROOM_H : viewH - SHEET_COLLAPSED_H;
  const sheetH    = sheetOpen ? viewH - SHOWROOM_H : SHEET_COLLAPSED_H;
  // Silver/Gold/Platinum/Black는 포지션 불필요 → null 제거 후 전달
  const denseBottles = showcaseBottles.filter((b): b is NonNullable<typeof b> => b != null);

  return (
    <main
      style={{
        height: viewH,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#F9F8F6",
      }}
    >
      {/* ── 쇼룸 (높이 동적) ── */}
      <motion.div
        animate={{ height: showroomH }}
        transition={{ type: "spring", damping: 32, stiffness: 260 }}
        style={{ position: "relative", flexShrink: 0, overflow: "hidden" }}
      >
        {/* 테마 변경 버튼 */}
        <div className="absolute top-4 right-4 z-30">
          <button
            onClick={() => setShowTierPicker(true)}
            className="flex items-center gap-2 rounded-sm px-3 py-1.5 text-xs"
            style={{
              background: "rgba(255,255,255,0.85)",
              border: "1px solid #EAE7E2",
              color: "#6E6D6A",
              fontFamily: "Inter, system-ui, sans-serif",
              letterSpacing: "0.08em",
              boxShadow: "0 1px 4px rgba(17,17,17,0.06)",
              backdropFilter: "blur(8px)",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="4" stroke="#C2A176" strokeWidth="1.8"/>
              <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" stroke="#C2A176" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
            테마 변경
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tier}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ height: "100%" }}
          >
            {tier === "bronze"   && <ShowroomBronze   bottles={showcaseBottles} onSwap={handleSwap} userImageUrl={bronzeImageUrl} height={showroomH} />}
            {tier === "silver"   && <ShowroomSilver   bottles={denseBottles}    onSwap={handleSwap} />}
            {tier === "gold"     && <ShowroomGold     bottles={denseBottles}    onSwap={handleSwap} />}
            {tier === "platinum" && <ShowroomPlatinum bottles={denseBottles}    onSwap={handleSwap} />}
            {tier === "black"    && <ShowroomBlack    bottles={denseBottles}    onSwap={handleSwap} />}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* ── 컬렉션 시트 ── */}
      <motion.div
        animate={{ height: sheetH }}
        transition={{ type: "spring", damping: 32, stiffness: 260 }}
        style={{
          flexShrink: 0,
          background: "#FFFFFF",
          borderRadius: "16px 16px 0 0",
          boxShadow: "0 -2px 20px rgba(17,17,17,0.06)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* 핸들 + 헤더 */}
        <button
          onClick={() => setSheetOpen(v => !v)}
          style={{
            flexShrink: 0,
            width: "100%",
            padding: "10px 20px 8px",
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 1 }}>
            {/* 드래그 핸들 */}
            <div style={{ height: 3, background: "#EAE7E2", borderRadius: 2, marginBottom: 6, maxWidth: 36, marginLeft: "auto", marginRight: "auto", width: 36 }} />
            <p style={{ fontSize: 10, letterSpacing: "0.12em", color: "#A3A19D", fontFamily: "Inter, system-ui, sans-serif", fontWeight: 500 }}>
              MY COLLECTION
            </p>
            <p style={{ color: "#C2A176", fontSize: 11, letterSpacing: "0.06em" }}>
              {collectionList.length}개의 향수
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              onClick={e => { e.stopPropagation(); setSwapIndex(null); setShowSearch(true); }}
              style={{
                background: "#111111", color: "#FFFFFF",
                padding: "7px 14px", borderRadius: 6, border: "none",
                fontSize: 12, fontFamily: "Inter, system-ui, sans-serif",
                letterSpacing: "0.06em", cursor: "pointer",
              }}
            >
              + 추가
            </button>
            {/* 열기/닫기 아이콘 */}
            <motion.div animate={{ rotate: sheetOpen ? 0 : 180 }} transition={{ duration: 0.25 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M6 9l6 6 6-6" stroke="#A3A19D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          </div>
        </button>

        {/* 스크롤 영역 */}
        <div style={{ flex: 1, overflowY: "auto", padding: "4px 20px 100px" }}>
          {collectionList.length === 0 ? (
            <div className="flex flex-col items-center py-12 text-center">
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} className="mb-4">
                <div className="w-14 h-14 rounded-sm flex items-center justify-center mx-auto" style={{ background: "#F1EFEB", border: "1px solid #EAE7E2" }}>
                  <span style={{ fontSize: 24 }}>◎</span>
                </div>
              </motion.div>
              <p className="text-sm" style={{ color: "#6E6D6A", fontFamily: "Inter, system-ui, sans-serif" }}>쇼룸이 비어있어요</p>
              <p className="text-xs mt-1" style={{ color: "#A3A19D", letterSpacing: "0.04em" }}>향수를 추가해서 나만의 컬렉션을 완성하세요</p>
            </div>
          ) : (
            <div className="space-y-2">
              {collectionList.map((p, i) => {
                const color = FAMILY_COLORS[p.fragrance_families?.name] ?? "#c4a0b0";
                // collection 배열에서 실제 슬롯 인덱스 찾기
                const slotIndex = collection.findIndex(c => c?.id === p.id);
                return (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="flex items-center gap-3 cursor-pointer"
                    style={{ background: "#FFFFFF", border: "1px solid #EAE7E2", borderRadius: 12, padding: "12px 14px" }}
                    onClick={() => handleSwap(slotIndex)}
                    whileHover={{ borderColor: "#C2A176" }}
                  >
                    <div className="flex items-center justify-center flex-shrink-0"
                      style={{ width: 40, height: 56, borderRadius: 8, background: color + "15", border: `1px solid ${color}25` }}>
                      <BottleImage color={color} family={p.fragrance_families?.name} imageUrl={p.bottle_image_url} width={26} height={44} name={p.name_ko || p.name} perfumeId={p.id} brand={p.brands?.name} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px]" style={{ color: "#A3A19D", letterSpacing: "0.06em", fontFamily: "Inter, system-ui, sans-serif" }}>{p.brands?.name}</p>
                      <p className="text-sm font-medium truncate" style={{ color: "#111111", fontFamily: "Inter, system-ui, sans-serif", marginTop: 1 }}>{p.name_ko || p.name}</p>
                      {p.name_ko && <p className="text-[10px] truncate" style={{ color: "#A3A19D", marginTop: 1 }}>{p.name}</p>}
                      <p className="text-[10px] mt-0.5" style={{ color: "#C2A176", letterSpacing: "0.04em" }}>{p.fragrance_families?.name}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      {slotIndex < maxBottles && (
                        <span className="text-[9px] px-2 py-0.5" style={{ background: "#F1EFEB", color: "#6E6D6A", borderRadius: 4, letterSpacing: "0.06em" }}>
                          No.{slotIndex + 1}
                        </span>
                      )}
                      <span className="text-[10px]" style={{ color: "#C2A176" }}>교체 →</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>

      {/* ── 향수 추가 모달 ── */}
      <AnimatePresence>
        {showSearch && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              style={{ background: "rgba(17,17,17,0.5)", backdropFilter: "blur(4px)" }}
              onClick={() => { setShowSearch(false); setSwapIndex(null); }}
            />
            <motion.div
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              className="fixed bottom-0 left-0 right-0 z-50 flex flex-col"
              style={{
                height: "88vh",
                background: "#FFFFFF",
                borderRadius: "16px 16px 0 0",
                boxShadow: "0 -4px 40px rgba(17,17,17,0.12)",
              }}
            >
              <div className="px-5 pt-4 pb-0 flex-shrink-0">
                <div className="mx-auto mb-4" style={{ width: 36, height: 3, background: "#EAE7E2", borderRadius: 2 }} />
                <p
                  className="text-sm mb-4"
                  style={{
                    color: "#111111",
                    fontFamily: "Inter, system-ui, sans-serif",
                    fontWeight: 500,
                    letterSpacing: "0.04em",
                  }}
                >
                  {swapIndex !== null ? `No.${swapIndex + 1} 향수 교체` : "향수 추가"}
                </p>

                {/* 탭 */}
                <div className="flex gap-1 mb-4" style={{ background: "#F1EFEB", padding: 3, borderRadius: 8 }}>
                  {(["search", "brand"] as SearchMode[]).map(mode => (
                    <button
                      key={mode}
                      onClick={() => { setSearchMode(mode); setSearchQuery(""); }}
                      className="flex-1 py-2 text-sm transition-all"
                      style={{
                        borderRadius: 6,
                        fontFamily: "Inter, system-ui, sans-serif",
                        letterSpacing: "0.04em",
                        fontWeight: searchMode === mode ? 500 : 400,
                        background: searchMode === mode ? "#FFFFFF" : "transparent",
                        color: searchMode === mode ? "#111111" : "#A3A19D",
                        boxShadow: searchMode === mode ? "0 1px 3px rgba(17,17,17,0.08)" : "none",
                      }}
                    >
                      {mode === "search" ? "검색" : "브랜드"}
                    </button>
                  ))}
                </div>

                {searchMode === "search" && (
                  <div className="relative mb-4">
                    <input
                      autoFocus
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="향수명 · 브랜드 · 한국어"
                      className="w-full px-4 py-3 text-sm outline-none"
                      style={{
                        border: "1px solid #EAE7E2",
                        borderRadius: 8,
                        background: "#F9F8F6",
                        color: "#111111",
                        fontFamily: "Inter, system-ui, sans-serif",
                      }}
                    />
                    {searching && (
                      <span className="absolute right-3 top-3.5 text-xs" style={{ color: "#A3A19D" }}>
                        검색 중
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="flex-1 overflow-hidden flex flex-col min-h-0">
                {searchMode === "search" ? (
                  <div className="overflow-y-auto flex-1 px-5 pb-8 space-y-2">
                    {searchResults.map(p => {
                      const color = FAMILY_COLORS[p.fragrance_families?.name] ?? "#c4a0b0";
                      const inCollection = collection.some(c => c?.id === p.id);
                      return (
                        <motion.div
                          key={p.id}
                          initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-3 cursor-pointer transition-all"
                          style={{
                            padding: "12px 14px",
                            borderRadius: 12,
                            border: "1px solid #EAE7E2",
                          }}
                          onClick={() => addToCollection(p)}
                          whileHover={{ borderColor: "#C2A176" }}
                        >
                          <div className="flex items-center justify-center flex-shrink-0"
                            style={{ width: 36, height: 52, borderRadius: 6,
                              background: color + "15", border: `1px solid ${color}25` }}>
                            <BottleImage color={color} imageUrl={p.bottle_image_url}
                              family={p.fragrance_families?.name} width={22} height={40} name={p.name}
                              perfumeId={p.id} brand={p.brands?.name}/>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px]" style={{ color: "#A3A19D", letterSpacing: "0.04em" }}>
                              {p.brands?.name}
                            </p>
                            <p className="text-sm font-medium truncate" style={{ color: "#111111", fontFamily: "Inter, system-ui, sans-serif" }}>
                              {p.name_ko || p.name}
                            </p>
                            {p.name_ko && (
                              <p className="text-[10px] truncate" style={{ color: "#A3A19D" }}>{p.name}</p>
                            )}
                          </div>
                          <span
                            className="text-xs flex-shrink-0 px-3 py-1"
                            style={{
                              borderRadius: 4,
                              background: inCollection ? "#F1EFEB" : "#111111",
                              color: inCollection ? "#6E6D6A" : "#FFFFFF",
                              fontFamily: "Inter, system-ui, sans-serif",
                              letterSpacing: "0.04em",
                            }}
                          >
                            {inCollection ? "추가됨" : "+ 추가"}
                          </span>
                        </motion.div>
                      );
                    })}
                    {searchQuery && !searching && searchResults.length === 0 && (
                      <p className="text-center text-sm py-10" style={{ color: "#A3A19D" }}>
                        검색 결과가 없어요
                      </p>
                    )}
                    {!searchQuery && (
                      <p className="text-center text-sm py-8" style={{ color: "#A3A19D", letterSpacing: "0.04em" }}>
                        향수 이름 또는 한국어로 검색하세요
                      </p>
                    )}
                  </div>
                ) : (
                  <BrandBrowser
                    brands={brands}
                    onSelect={addToCollection}
                    collection={collection}
                    perfumesByBrand={perfumesByBrand}
                    loadingBrand={loadingBrand}
                    onBrandClick={loadBrandPerfumes}
                  />
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 티어 선택 모달 */}
      <AnimatePresence>
        {showTierPicker && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              style={{ background: "rgba(17,17,17,0.5)", backdropFilter: "blur(4px)" }}
              onClick={() => setShowTierPicker(false)}
            />
            <motion.div
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              className="fixed bottom-0 left-0 right-0 z-50 pb-10"
              style={{
                background: "#FFFFFF",
                borderRadius: "16px 16px 0 0",
                boxShadow: "0 -4px 40px rgba(17,17,17,0.12)",
              }}
            >
              <div className="px-5 pt-4 pb-5">
                <div className="mx-auto mb-5" style={{ width: 36, height: 3, background: "#EAE7E2", borderRadius: 2 }} />
                <p className="text-sm font-medium" style={{ color: "#111111", fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "0.04em" }}>
                  쇼룸 테마
                </p>
                <p className="text-xs mt-0.5" style={{ color: "#A3A19D", letterSpacing: "0.04em" }}>
                  등급별로 진열 수량과 디자인이 달라집니다
                </p>
              </div>

              <div className="flex gap-3 px-5 pb-5 overflow-x-auto scrollbar-hide">
                {(Object.entries(TIER_CONFIG) as [Tier, typeof TIER_CONFIG[Tier]][]).map(([key, cfg]) => (
                  <motion.button
                    key={key}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => { setTier(key); setShowTierPicker(false); }}
                    className="flex-shrink-0 flex flex-col items-center gap-2"
                  >
                    <div
                      className="relative flex items-center justify-center"
                      style={{
                        width: 76, height: 76,
                        background: cfg.color,
                        borderRadius: 8,
                        border: tier === key ? "2px solid #111111" : "2px solid transparent",
                        boxShadow: tier === key
                          ? "0 8px 24px rgba(17,17,17,0.18)"
                          : "0 2px 8px rgba(17,17,17,0.08)",
                      }}
                    >
                      <div className="flex items-end gap-0.5">
                        {Array.from({ length: Math.min(cfg.maxBottles, 3) }).map((_, i) => (
                          <div
                            key={i}
                            style={{
                              width: cfg.maxBottles > 3 ? 6 : 8,
                              height: i === 1 ? 28 : 20,
                              background: "rgba(255,255,255,0.7)",
                              borderRadius: 2,
                            }}
                          />
                        ))}
                        {cfg.maxBottles > 3 && (
                          <span style={{ color: "rgba(255,255,255,0.75)", fontSize: 8, marginLeft: 2 }}>
                            +{cfg.maxBottles - 3}
                          </span>
                        )}
                      </div>
                      {tier === key && (
                        <div
                          className="absolute -top-1.5 -right-1.5 w-5 h-5 flex items-center justify-center"
                          style={{ background: "#111111", borderRadius: "50%" }}
                        >
                          <span style={{ color: "white", fontSize: 9 }}>✓</span>
                        </div>
                      )}
                    </div>
                    <div className="text-center">
                      <p
                        className="text-[11px] font-medium"
                        style={{
                          color: "#111111",
                          fontFamily: "Inter, system-ui, sans-serif",
                          letterSpacing: "0.06em",
                        }}
                      >
                        {cfg.label}
                      </p>
                      <p className="text-[9px]" style={{ color: "#A3A19D" }}>{cfg.maxBottles}병</p>
                    </div>
                  </motion.button>
                ))}
              </div>

              <div
                className="mx-5 p-4 flex items-center gap-3"
                style={{ background: "#F9F8F6", borderRadius: 12, border: "1px solid #EAE7E2" }}
              >
                <div style={{ width: 36, height: 36, background: TIER_CONFIG[tier].color, borderRadius: 6, flexShrink: 0 }} />
                <div>
                  <p className="text-sm font-medium" style={{ color: "#111111", fontFamily: "Inter, system-ui, sans-serif" }}>
                    {TIER_CONFIG[tier].label} Grade
                  </p>
                  <p className="text-xs" style={{ color: "#6E6D6A", letterSpacing: "0.04em", marginTop: 1 }}>
                    {TIER_CONFIG[tier].desc}
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
