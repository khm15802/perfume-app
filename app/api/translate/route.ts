import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
);

async function translateNames(names: string[]): Promise<string[]> {
  if (!names.length) return [];
  const numbered = names.map((n, i) => `${i + 1}. ${n}`).join("\n");

  const msg = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 2048,
    messages: [{
      role: "user",
      content: `다음 향수 브랜드/향수 이름 목록을 한국어로 번역해주세요.
- 고유명사(인명, 지명)는 한국어 발음으로 표기 (예: Chanel → 샤넬, Dior → 디올)
- 의미 있는 단어는 뜻을 살려 번역 (예: Black Opium → 블랙 오피움)
- 번호와 함께 같은 순서로 출력 (예: "1. 샤넬 No.5")
- 설명 없이 번역 이름만 출력

${numbered}`,
    }],
  });

  const text = msg.content[0].type === "text" ? msg.content[0].text : "";
  return text
    .trim()
    .split("\n")
    .map(l => l.replace(/^\d+\.\s*/, "").trim())
    .filter(Boolean);
}

// POST /api/translate  body: { type?: "perfumes" | "brands", limit?: number }
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const type: string = body.type ?? "perfumes";
  const limit: number = body.limit ?? 100;

  if (type === "brands") {
    const { data: brands, error } = await supabase
      .from("brands")
      .select("id, name")
      .is("name_ko", null)
      .limit(limit);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    if (!brands?.length) return NextResponse.json({ translated: 0, message: "브랜드 번역 완료" });

    const translated = await translateNames(brands.map(b => b.name));
    let count = 0;
    for (let i = 0; i < brands.length; i++) {
      if (translated[i]) {
        await supabase.from("brands").update({ name_ko: translated[i] }).eq("id", brands[i].id);
        count++;
      }
    }
    return NextResponse.json({ translated: count, total: brands.length, type: "brands" });
  }

  // perfumes (default)
  const { data: perfumes, error } = await supabase
    .from("perfumes")
    .select("id, name")
    .is("name_ko", null)
    .limit(limit);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!perfumes?.length) return NextResponse.json({ translated: 0, message: "향수 번역 완료" });

  const translated = await translateNames(perfumes.map(p => p.name));
  let count = 0;
  for (let i = 0; i < perfumes.length; i++) {
    if (translated[i]) {
      await supabase.from("perfumes").update({ name_ko: translated[i] }).eq("id", perfumes[i].id);
      count++;
    }
  }
  return NextResponse.json({ translated: count, total: perfumes.length, type: "perfumes" });
}
