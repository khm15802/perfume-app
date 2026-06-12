import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { getBottleSpec } from "@/app/components/showroom/bottleDesigns";
import type { BottleSpec, BodyShape, CapStyle } from "@/app/components/showroom/bottleDesigns";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
);

const BUCKET = "app-images";

// ─── BottleSpec → 영어 프롬프트 변환 ───────────────────────

const SHAPE_DESC: Record<BodyShape, string> = {
  "rect":         "clean rectangular upright glass perfume bottle",
  "rect-slim":    "slim tall rectangular glass perfume bottle",
  "rect-wide":    "wide heavy rectangular glass perfume bottle",
  "rect-tapered": "slightly tapered rectangular glass perfume bottle",
  "oval":         "smooth oval curved glass perfume bottle",
  "round":        "round spherical glass perfume bottle",
  "cylindrical":  "cylindrical round glass perfume bottle",
  "amphora":      "amphora vase-shaped glass perfume bottle",
  "slim-tall":    "slender tall award-like glass perfume bottle",
  "iconic":       "uniquely iconic luxury shaped glass perfume bottle",
};

const CAP_DESC: Record<CapStyle, string> = {
  "flat":        "flat square cap",
  "dome":        "smooth rounded dome cap",
  "round-ball":  "perfectly spherical ball cap",
  "cylinder":    "cylinder cap",
  "cone":        "conical tapered cap",
  "ornate":      "ornate decorative cap",
  "screw-metal": "polished metallic screw-on cap",
  "iconic":      "signature iconic cap",
};

function hexToColorName(hex: string): string {
  // Very rough luminance/hue → English adjective
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 510;
  if (l > 0.85) return "off-white";
  if (l < 0.15) return "matte black";
  if (r > g + 40 && r > b + 40) return "warm red";
  if (g > r + 20 && g > b + 20) return "forest green";
  if (b > r + 30 && b > g + 30) return "deep blue";
  if (r > 180 && g > 140 && b < 80) return "golden";
  if (r > 160 && g > 100 && b < 60) return "warm copper";
  if (r > 140 && g > 80 && b > 80) return "muted rose";
  if (l > 0.55) return "light silver";
  if (l > 0.35) return "medium grey";
  return "dark charcoal";
}

function liquidRgbaToDesc(rgba: string): string {
  // e.g. "rgba(225,185,195,0.48)"
  const m = rgba.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return "pale golden";
  const [, rs, gs, bs] = m;
  const r = +rs, g = +gs, b = +bs;
  if (b > r + 40 && b > g + 20) return "translucent aquamarine blue";
  if (r > g + 40 && r > b + 30) return "translucent amber golden";
  if (r > 200 && g > 150 && b > 170) return "translucent soft pink blush";
  if (r > 180 && g > 120 && b < 100) return "translucent warm amber";
  if (r < 100 && g < 80 && b > 100) return "translucent deep violet";
  if (g > r + 20 && g > b + 20) return "translucent olive green";
  if (r > 200 && g > 190 && b > 170) return "translucent pale champagne";
  return "translucent pale golden";
}

function specToPrompt(spec: BottleSpec, name: string, family?: string): string {
  const parts: string[] = [];

  parts.push(SHAPE_DESC[spec.shape] ?? "rectangular glass perfume bottle");

  const capColorName = hexToColorName(spec.capColor);
  parts.push(`${CAP_DESC[spec.capStyle] ?? "cap"} in ${capColorName}`);

  parts.push(`${liquidRgbaToDesc(spec.liquidColor)} liquid visible inside glass`);

  if (spec.facets) parts.push("faceted cut crystal glass surface with light refractions");

  if (spec.accessory?.type === "ribbon") parts.push("delicate silk ribbon tied at neck");
  if (spec.accessory?.type === "chain") parts.push("fine gold chain decoration");
  if (spec.accessory?.type === "bow") parts.push("satin bow at neck");
  if (spec.accessory?.type === "orbital") parts.push("orbital ring decoration around body");

  if (family) parts.push(`${family.toLowerCase()} fragrance aesthetic`);

  parts.push(
    "luxury perfume bottle product photography",
    "pure white studio background",
    "soft diffused lighting from above and left",
    "photorealistic 3D render",
    "ultra high-end boutique quality",
    "no text no logo no label no brand name",
    "isolated on white"
  );

  return parts.join(", ");
}

// ─── 시드: perfumeId 문자열 → 정수 ──────────────

function hashSeed(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h * 31 + id.charCodeAt(i)) & 0x7fffffff;
  }
  return h % 9999 + 1;
}

// ─── GET /api/bottle-image ────────────────────────

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const perfumeId = searchParams.get("perfumeId");
  const brand     = searchParams.get("brand") ?? "";
  const name      = searchParams.get("name")  ?? "";
  const family    = searchParams.get("family") ?? undefined;

  if (!perfumeId) {
    return NextResponse.json({ error: "perfumeId required" }, { status: 400 });
  }

  const storageKey = `bottle-images/${perfumeId}.jpg`;

  // 1. Storage 캐시 확인
  const { data: existing } = await supabase.storage.from(BUCKET).download(storageKey);
  if (existing) {
    const ab = await existing.arrayBuffer();
    const base64 = Buffer.from(ab).toString("base64");
    return NextResponse.json({ base64, mimeType: "image/jpeg", cached: true });
  }

  // 2. 스펙 → 프롬프트 생성
  const spec = getBottleSpec(brand, name);
  const prompt = specToPrompt(spec, name, family);
  const seed = hashSeed(perfumeId);

  try {
    const encodedPrompt = encodeURIComponent(prompt);
    const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=512&height=768&model=flux-realism&nologo=true&enhance=true&seed=${seed}`;

    const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
    if (!res.ok) throw new Error(`Pollinations ${res.status}`);

    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 3. Supabase Storage 영구 저장
    await supabase.storage.from(BUCKET).upload(storageKey, buffer, {
      contentType: "image/jpeg",
      upsert: true,
    });

    const base64 = buffer.toString("base64");
    return NextResponse.json({ base64, mimeType: "image/jpeg", cached: false });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
