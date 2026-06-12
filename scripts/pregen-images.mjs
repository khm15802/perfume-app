// 스플래시 + 쇼룸 배경 이미지 사전 생성 → Supabase Storage 영구 저장
// Next.js 서버 실행 중에 실행: node scripts/pregen-images.mjs
import { readFileSync } from "fs";
import { createClient } from "@supabase/supabase-js";

const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split("\n").filter(l => l.includes("=") && !l.startsWith("#"))
    .map(l => { const idx = l.indexOf("="); return [l.slice(0, idx).trim(), l.slice(idx + 1).trim()]; })
);

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);
const BUCKET = "app-images";
const BASE_URL = "http://localhost:3000";

const JOBS = [
  { key: "splash/hero.jpg",       url: `${BASE_URL}/api/splash` },
  { key: "showroom/bronze.jpg",   url: `${BASE_URL}/api/showroom?tier=bronze` },
  { key: "showroom/gold.jpg",     url: `${BASE_URL}/api/showroom?tier=gold` },
  { key: "showroom/platinum.jpg", url: `${BASE_URL}/api/showroom?tier=platinum` },
  { key: "showroom/silver.jpg",   url: `${BASE_URL}/api/showroom?tier=silver` },
  { key: "showroom/black.jpg",    url: `${BASE_URL}/api/showroom?tier=black` },
];

async function generate(job, attempt = 1) {
  // 이미 Storage에 있으면 스킵
  const { data: existing } = await supabase.storage.from(BUCKET).download(job.key);
  if (existing) {
    console.log(`✓ 캐시 있음: ${job.key}`);
    return;
  }

  console.log(`⏳ 생성 중: ${job.key} (시도 ${attempt}/3)`);
  try {
    const res = await fetch(job.url);
    const data = await res.json();

    if (data.error) {
      const errStr = typeof data.error === "string" ? data.error : JSON.stringify(data.error);
      throw new Error(errStr);
    }
    console.log(`✅ 완료: ${job.key} (cached: ${data.cached})`);
  } catch (err) {
    if (attempt < 3) {
      const wait = attempt * 15000;
      console.log(`   ⚠ 재시도 대기 ${wait/1000}초...`);
      await new Promise(r => setTimeout(r, wait));
      return generate(job, attempt + 1);
    }
    console.error(`❌ 실패: ${job.key} —`, err.message);
  }
}

async function main() {
  console.log(`\n🚀 이미지 사전 생성 — 총 ${JOBS.length}개\n`);
  for (const job of JOBS) {
    await generate(job);
    await new Promise(r => setTimeout(r, 8000));
  }
  console.log(`\n✨ 완료! 이후 서버 재시작해도 Storage에서 즉시 서빙됩니다.\n`);
}

main().catch(console.error);
