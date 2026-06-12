"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import BottleImage from "../components/showroom/BottleImage";

const FAMILY_COLORS: Record<string, string> = {
  "Floral": "#c4a0b0", "Woody": "#a08060", "Fresh": "#7ea8c4",
  "Oriental": "#c4a060", "Aquatic": "#70a0c4", "Gourmand": "#c49070",
  "Fougere": "#8c9c70", "Chypre": "#a08878",
};

export type BrowsePerfume = {
  id: string; name: string; name_ko?: string;
  bottle_image_url?: string;
  brands: { name: string };
  fragrance_families: { name: string };
};

export type BrandItem = {
  id: string; name: string; name_ko?: string;
};

interface Props {
  brands: BrandItem[];
  onSelect: (p: BrowsePerfume) => void;
  collection: ({ id: string } | null)[];
  perfumesByBrand: Record<string, BrowsePerfume[]>;
  loadingBrand: string | null;
  onBrandClick: (brand: BrandItem) => void;
}

function groupByLetter(brands: BrandItem[]) {
  const groups: Record<string, BrandItem[]> = {};
  for (const b of brands) {
    const ch = b.name[0]?.toUpperCase() ?? "#";
    const key = /[A-Z]/.test(ch) ? ch : "#";
    if (!groups[key]) groups[key] = [];
    groups[key].push(b);
  }
  return groups;
}

export default function BrandBrowser({ brands, onSelect, collection, perfumesByBrand, loadingBrand, onBrandClick }: Props) {
  const [brandSearch, setBrandSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<BrandItem | null>(null);
  const letterRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const filtered = brandSearch.trim()
    ? brands.filter(b =>
        b.name.toLowerCase().includes(brandSearch.toLowerCase()) ||
        b.name_ko?.includes(brandSearch)
      )
    : brands;

  const grouped = groupByLetter(filtered);
  const letters = Object.keys(grouped).sort((a, b) => a === "#" ? 1 : b === "#" ? -1 : a.localeCompare(b));

  const handleBrandSelect = (brand: BrandItem) => {
    setSelectedBrand(brand);
    onBrandClick(brand);
  };

  // 브랜드 내 향수 목록
  if (selectedBrand) {
    const perfumes = perfumesByBrand[selectedBrand.id] ?? [];
    const loading = loadingBrand === selectedBrand.id;
    return (
      <div className="flex flex-col h-full">
        <div
          className="flex items-center gap-3 px-5 py-3 sticky top-0 z-10"
          style={{ background: "#FFFFFF", borderBottom: "1px solid #EAE7E2" }}
        >
          <button
            onClick={() => setSelectedBrand(null)}
            className="w-7 h-7 flex items-center justify-center flex-shrink-0"
            style={{
              background: "#F1EFEB",
              borderRadius: 6,
              color: "#6E6D6A",
              fontSize: 13,
            }}
          >
            ←
          </button>
          <div>
            <p
              className="text-sm font-medium leading-tight"
              style={{ color: "#111111", fontFamily: "Inter, system-ui, sans-serif" }}
            >
              {selectedBrand.name_ko || selectedBrand.name}
            </p>
            {selectedBrand.name_ko && (
              <p className="text-[10px]" style={{ color: "#A3A19D", letterSpacing: "0.04em" }}>
                {selectedBrand.name}
              </p>
            )}
          </div>
        </div>

        <div className="overflow-y-auto flex-1 px-5 pt-3 pb-8 space-y-2">
          {loading && (
            <div className="flex justify-center py-12">
              <div
                className="w-5 h-5 rounded-full border-2 border-t-transparent animate-spin"
                style={{ borderColor: "#C2A176", borderTopColor: "transparent" }}
              />
            </div>
          )}
          {!loading && perfumes.length === 0 && (
            <p className="text-center text-sm py-12" style={{ color: "#A3A19D" }}>
              향수 정보가 없어요
            </p>
          )}
          {perfumes.map(p => {
            const inCollection = collection.some(c => c?.id === p.id);
            const fam = (p.fragrance_families as { name: string })?.name;
            const color = FAMILY_COLORS[fam] ?? "#c4b8a8";
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 cursor-pointer"
                style={{
                  padding: "12px 14px",
                  borderRadius: 12,
                  border: "1px solid #EAE7E2",
                }}
                onClick={() => onSelect(p)}
                whileHover={{ borderColor: "#C2A176" }}
              >
                <div className="flex items-center justify-center flex-shrink-0"
                  style={{ width: 36, height: 52, borderRadius: 6,
                    background: color + "15", border: `1px solid ${color}25` }}>
                  <BottleImage color={color} imageUrl={p.bottle_image_url}
                    width={22} height={40} name={p.name_ko || p.name}
                    perfumeId={p.id} brand={(p.brands as { name: string })?.name}
                    family={(p.fragrance_families as { name: string })?.name}/>
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-medium truncate"
                    style={{ color: "#111111", fontFamily: "Inter, system-ui, sans-serif" }}
                  >
                    {p.name_ko || p.name}
                  </p>
                  {p.name_ko && (
                    <p className="text-[10px] truncate" style={{ color: "#A3A19D" }}>{p.name}</p>
                  )}
                  {fam && (
                    <p className="text-[10px] mt-0.5" style={{ color: "#C2A176", letterSpacing: "0.04em" }}>{fam}</p>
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
        </div>
      </div>
    );
  }

  // 브랜드 목록
  return (
    <div className="flex h-full">
      {/* 알파벳 인덱스 */}
      <div className="flex flex-col justify-center gap-0.5 pr-2 pl-1 py-2 flex-shrink-0">
        {letters.map(l => (
          <button
            key={l}
            className="w-5 h-5 flex items-center justify-center text-[9px] font-medium transition-colors"
            style={{ color: "#A3A19D", fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "0.06em" }}
            onClick={() => letterRefs.current[l]?.scrollIntoView({ behavior: "smooth", block: "start" })}
          >
            {l}
          </button>
        ))}
      </div>

      {/* 브랜드 목록 */}
      <div className="flex-1 overflow-y-auto pb-8">
        {/* 검색 */}
        <div className="px-3 pb-3 pt-1 sticky top-0 z-10" style={{ background: "#FFFFFF" }}>
          <input
            value={brandSearch}
            onChange={e => setBrandSearch(e.target.value)}
            placeholder="브랜드 검색 (한국어 · 영어)"
            className="w-full px-3 py-2.5 text-sm outline-none"
            style={{
              border: "1px solid #EAE7E2",
              borderRadius: 8,
              background: "#F9F8F6",
              color: "#111111",
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          />
        </div>

        {brands.length === 0 && (
          <div className="flex justify-center py-12">
            <div
              className="w-5 h-5 rounded-full border-2 animate-spin"
              style={{ borderColor: "#C2A176", borderTopColor: "transparent" }}
            />
          </div>
        )}

        {letters.map(letter => (
          <div key={letter} ref={el => { letterRefs.current[letter] = el; }}>
            <div
              className="px-3 py-1.5 sticky z-[5]"
              style={{
                background: "#F9F8F6",
                borderTop: "1px solid #EAE7E2",
                borderBottom: "1px solid #EAE7E2",
                top: 52,
              }}
            >
              <span
                className="text-[10px] font-bold"
                style={{ color: "#C2A176", letterSpacing: "0.12em", fontFamily: "Inter, system-ui, sans-serif" }}
              >
                {letter}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 px-3 py-2">
              {grouped[letter].map(brand => (
                <motion.button
                  key={brand.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleBrandSelect(brand)}
                  className="text-left p-3 transition-all"
                  style={{
                    borderRadius: 12,
                    border: "1px solid #EAE7E2",
                    background: "#FFFFFF",
                  }}
                  whileHover={{ borderColor: "#C2A176" }}
                >
                  <div
                    className="w-7 h-7 flex items-center justify-center mb-2"
                    style={{
                      background: "linear-gradient(135deg, #F1EFEB, #EAE7E2)",
                      borderRadius: 6,
                    }}
                  >
                    <span
                      className="text-xs font-bold"
                      style={{ color: "#6E6D6A", fontFamily: "Inter, system-ui, sans-serif" }}
                    >
                      {brand.name[0]?.toUpperCase()}
                    </span>
                  </div>
                  <p
                    className="text-xs font-medium truncate leading-snug"
                    style={{ color: "#111111", fontFamily: "Inter, system-ui, sans-serif" }}
                  >
                    {brand.name_ko || brand.name}
                  </p>
                  {brand.name_ko && (
                    <p
                      className="text-[9px] truncate mt-0.5"
                      style={{ color: "#A3A19D", letterSpacing: "0.02em" }}
                    >
                      {brand.name}
                    </p>
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
