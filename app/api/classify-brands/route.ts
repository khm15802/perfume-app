import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { createClient } from "@supabase/supabase-js";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const action = searchParams.get("action") ?? "classify";
  const offset = parseInt(searchParams.get("offset") ?? "0", 10);
  const limit = parseInt(searchParams.get("limit") ?? "50", 10);

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!
  );

  // 컬럼 초기화 액션
  if (action === "init") {
    const { error } = await supabase.rpc("exec_sql", {
      sql: "ALTER TABLE brands ADD COLUMN IF NOT EXISTS is_korea_available BOOLEAN DEFAULT false;",
    }).catch(() => ({ error: { message: "rpc not available" } }));

    return NextResponse.json({
      action: "init",
      note: "Supabase SQL 에디터에서 직접 실행 필요: ALTER TABLE brands ADD COLUMN IF NOT EXISTS is_korea_available BOOLEAN DEFAULT false;",
      error: error?.message,
    });
  }

  // 분류할 브랜드 조회 (is_korea_available이 null이거나 false인 것)
  const { data: brands, error: fetchError } = await supabase
    .from("brands")
    .select("id, name")
    .range(offset, offset + limit - 1)
    .order("name");

  if (fetchError || !brands?.length) {
    return NextResponse.json({ error: fetchError?.message ?? "No brands", processed: 0 });
  }

  const names = brands.map(b => b.name);

  // Claude Haiku에게 한국 판매 여부 판단
  const systemPrompt = `You are an expert in global luxury and niche perfume brands.
For each brand name provided, determine if it is sold in South Korea (한국 시판 여부).
Consider: major department stores (Lotte, Shinsegae, Hyundai), Olive Young, online retailers, official brand stores, or authorized distributors in Korea.
Respond ONLY with a JSON array of objects: [{"name": "Brand Name", "available": true/false}]
Rules:
- true: major international brands (Chanel, Dior, Jo Malone, etc.), brands with Korean presence
- false: very niche western/indie brands, regional/local brands from other countries, obscure artisanal perfumers
- When uncertain about a niche brand, default to false`;

  const userMessage = `Classify these perfume brands for South Korea availability:\n${names.join("\n")}`;

  try {
    const msg = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 4096,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    });

    const text = (msg.content[0] as { type: string; text: string }).text.trim();
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "No JSON in response", raw: text.slice(0, 200) });
    }

    const classified: { name: string; available: boolean }[] = JSON.parse(jsonMatch[0]);

    // Supabase 업데이트
    let updated = 0;
    for (const item of classified) {
      const brand = brands.find(b => b.name === item.name);
      if (!brand) continue;
      const { error } = await supabase
        .from("brands")
        .update({ is_korea_available: item.available })
        .eq("id", brand.id);
      if (!error) updated++;
    }

    return NextResponse.json({
      processed: classified.length,
      updated,
      offset,
      nextOffset: offset + limit,
      sample: classified.slice(0, 5),
    });
  } catch (err) {
    return NextResponse.json({
      error: err instanceof Error ? err.message : "Unknown error",
      offset,
    }, { status: 500 });
  }
}
