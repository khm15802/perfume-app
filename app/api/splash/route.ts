import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
);

const STORAGE_KEY = "splash/hero.jpg";
const BUCKET = "app-images";

const PROMPT = encodeURIComponent(
  "Single luxury perfume bottle ultra realistic commercial product photography, " +
  "tall elegant crystal clear glass bottle rectangular shape subtle champagne tint, " +
  "gold metallic cap fine details, fine perfume mist spray dispersing from nozzle, " +
  "dramatic dark studio background deep dark brown black atmosphere, " +
  "single soft spotlight from directly above warm light column on bottle, " +
  "bottle casting reflection on dark polished marble surface, " +
  "photorealistic 8K commercial photography luxury fragrance brand campaign, no text no labels"
);

export async function GET() {
  // 1. Storage 캐시 확인
  const { data: existing } = await supabase.storage.from(BUCKET).download(STORAGE_KEY);
  if (existing) {
    const arrayBuffer = await existing.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    return NextResponse.json({ base64, mimeType: "image/jpeg", cached: true });
  }

  // 2. Pollinations.ai 생성 (무료, API 키 불필요)
  try {
    const url = `https://image.pollinations.ai/prompt/${PROMPT}?width=576&height=1024&model=flux-realism&nologo=true&enhance=true&seed=42`;
    const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
    if (!res.ok) throw new Error(`Pollinations error: ${res.status}`);

    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 3. Supabase Storage에 영구 저장
    await supabase.storage.from(BUCKET).upload(STORAGE_KEY, buffer, {
      contentType: "image/jpeg",
      upsert: true,
    });

    const base64 = buffer.toString("base64");
    return NextResponse.json({ base64, mimeType: "image/jpeg", cached: false });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Unknown" }, { status: 500 });
  }
}
