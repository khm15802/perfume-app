import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
);

const BUCKET = "app-images";

const PROMPTS: Record<string, string> = {
  bronze:
    "Empty luxury perfume boutique glass display shelf no bottles no objects, " +
    "crystal clear glass shelf platform highly polished reflective surface, " +
    "soft white mist fog drifting along bottom of shelf, " +
    "background soft creamy beige textured linen wall warm diffused natural light from above, " +
    "photorealistic 3D render luxury boutique interior editorial fashion photography, empty shelf no text no objects",

  gold:
    "Open luxury dark walnut wooden cabinet interior completely empty no objects, " +
    "dark walnut wood vertical fluted ribbed corduroy texture rich deep brown, " +
    "left side cabinet door fully open showing wood grain round gold metallic disc fingerprint scanner thin vertical gold brass handle, " +
    "right side dark empty interior dramatic spotlight cone from ceiling soft mist at base of empty platform, " +
    "bottom dark fluted walnut wood base panel, photorealistic 3D render ultra luxury, no objects inside no text",

  platinum:
    "Empty luxury circular glass showcase gold brass frame no objects inside, " +
    "cylindrical glass case vertical glass panels thick gold brass ring frames top and bottom, " +
    "two tier empty polished glass platform inside completely empty clean, " +
    "gold sparkling light particles floating around, floor polished white grey marble veining reflections, " +
    "warm greige background, photorealistic 3D render luxury department store, no objects no text",

  silver:
    "Empty natural oak wood display shelf completely bare no items, " +
    "clean honey toned wood grain soft warm ambient lighting cream wall background, " +
    "photorealistic 3D render Scandinavian luxury boutique, no objects no text",

  black:
    "Ultra luxury black velvet display case interior completely empty no objects, " +
    "deep obsidian black interior dramatic spotlight above empty small black velvet pedestal, " +
    "subtle gold edge trim glossy dark reflection surface, " +
    "photorealistic 3D render premium art gallery, no objects no text",
};

export async function GET(req: NextRequest) {
  const tier = req.nextUrl.searchParams.get("tier") ?? "bronze";
  const storageKey = `showroom/${tier}.jpg`;

  // 1. Storage 캐시 확인
  const { data: existing } = await supabase.storage.from(BUCKET).download(storageKey);
  if (existing) {
    const arrayBuffer = await existing.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    return NextResponse.json({ base64, mimeType: "image/jpeg", cached: true });
  }

  // 2. Pollinations.ai 생성
  const prompt = encodeURIComponent(PROMPTS[tier] ?? PROMPTS.bronze);
  const seed = { bronze: 10, gold: 20, platinum: 30, silver: 40, black: 50 }[tier] ?? 10;

  try {
    const url = `https://image.pollinations.ai/prompt/${prompt}?width=1024&height=768&model=flux-realism&nologo=true&enhance=true&seed=${seed}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(120000) });
    if (!res.ok) throw new Error(`Pollinations error: ${res.status}`);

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
