// 브랜드 국내 판매 여부 배치 분류 — Next.js 서버 없이 직접 실행
import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";
import Anthropic from "@anthropic-ai/sdk";

// .env.local 파싱
const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split("\n").filter(l => l.includes("=") && !l.startsWith("#"))
    .map(l => { const idx = l.indexOf("="); return [l.slice(0, idx).trim(), l.slice(idx + 1).trim()]; })
);

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);
const anthropic = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });

const BATCH = 50;

const SYSTEM = `You are an expert in global luxury and niche perfume brands.
For each brand name provided, determine if it is sold in South Korea (한국 시판 여부).
Consider: Lotte/Shinsegae/Hyundai department stores, Olive Young, online retailers (Musinsa, Kakao), official brand stores, or authorized Korean distributors.
Respond ONLY with a JSON array: [{"name":"Brand Name","available":true/false}]
Rules:
- true: major international luxury/designer/niche brands with global distribution
- true: brands confirmed available via Korean e-commerce or duty-free shops
- false: hyper-local regional brands, obscure indie perfumers, brands with no global presence
- When uncertain, lean toward true for internationally recognized brands`;

async function classifyBatch(brands) {
  const msg = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 4096,
    system: SYSTEM,
    messages: [{ role: "user", content: `Classify for South Korea availability:\n${brands.map(b => b.name).join("\n")}` }],
  });
  const text = msg.content[0].text.trim();
  const match = text.match(/\[[\s\S]*\]/);
  if (!match) throw new Error("No JSON in response: " + text.slice(0, 100));
  return JSON.parse(match[0]);
}

async function main() {
  // 전체 브랜드 수 확인
  const { count } = await supabase.from("brands").select("*", { count: "exact", head: true });
  console.log(`\n🚀 분류 시작 — 전체 브랜드: ${count}개\n`);

  let offset = 0;
  let totalProcessed = 0;
  let totalKorea = 0;
  let batchNum = 1;

  while (offset < count) {
    const { data: brands, error } = await supabase
      .from("brands").select("id, name")
      .range(offset, offset + BATCH - 1)
      .order("name");

    if (error || !brands?.length) break;

    process.stdout.write(`배치 ${batchNum} [${offset}–${offset + brands.length - 1}]... `);

    try {
      const classified = await classifyBatch(brands);

      let updated = 0;
      let koreaCount = 0;
      for (const item of classified) {
        const brand = brands.find(b => b.name === item.name);
        if (!brand) continue;
        const { error: upErr } = await supabase
          .from("brands").update({ is_korea_available: item.available }).eq("id", brand.id);
        if (!upErr) { updated++; if (item.available) koreaCount++; }
      }

      totalProcessed += updated;
      totalKorea += koreaCount;
      console.log(`✓ ${updated}개 업데이트 (국내판매 ${koreaCount}개)`);

      // 샘플 출력
      const yes = classified.filter(c => c.available).slice(0, 2).map(c => c.name).join(", ");
      const no  = classified.filter(c => !c.available).slice(0, 2).map(c => c.name).join(", ");
      if (yes) console.log(`   ✅ ${yes}`);
      if (no)  console.log(`   ❌ ${no}`);

    } catch (err) {
      console.log(`\n⚠️  오류: ${err.message} — 건너뜀`);
    }

    offset += BATCH;
    batchNum++;
    await new Promise(r => setTimeout(r, 600));
  }

  console.log(`\n✨ 완료! 총 ${totalProcessed}개 처리 / 국내 판매 ${totalKorea}개 / 미판매 ${totalProcessed - totalKorea}개`);
}

main().catch(console.error);
