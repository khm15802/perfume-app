import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import ShelfClient from "./ShelfClient";
import type { BrandItem } from "./BrandBrowser";

// 브랜드 목록은 1시간 캐싱 — Supabase를 앱 시작마다 호출하지 않음
const getBrands = unstable_cache(
  async (): Promise<BrandItem[]> => {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SECRET_KEY!
    );
    const { data: koreaData } = await supabase
      .from("brands")
      .select("id, name, name_ko")
      .eq("is_korea_available", true)
      .order("name");

    // 분류 전에는 전체 브랜드 표시 (fallback)
    if (koreaData && koreaData.length > 0) {
      return (koreaData as BrandItem[]);
    }

    const { data: allData } = await supabase
      .from("brands")
      .select("id, name, name_ko")
      .order("name");
    return (allData as BrandItem[]) ?? [];
  },
  ["brands-list"],
  { revalidate: 3600 }
);

export default async function ShelfPage() {
  const brands = await getBrands();
  return <ShelfClient initialBrands={brands} />;
}
