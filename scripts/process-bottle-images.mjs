/**
 * 향수 병 이미지 누끼 처리 스크립트
 * - fimgs.net 이미지를 다운로드
 * - 흰 배경을 BFS 플러드 필로 제거 (병 내부 흰색 보존)
 * - Supabase Storage에 투명 PNG로 업로드
 * - DB의 bottle_image_url 업데이트
 *
 * 실행: node scripts/process-bottle-images.mjs [--limit 50] [--offset 0]
 */

import { createClient } from "@supabase/supabase-js";
import { Jimp } from "jimp";
import { readFileSync } from "fs";

// .env.local 읽기
const env = {};
readFileSync(".env.local", "utf-8").split("\n").forEach(line => {
  line = line.trim();
  if (line && !line.startsWith("#") && line.includes("=")) {
    const [k, ...rest] = line.split("=");
    env[k.trim()] = rest.join("=").trim();
  }
});

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY);

const BUCKET = "bottle-images";
const THRESHOLD = 232; // 이 값 이상의 밝기 픽셀은 배경으로 간주

// CLI args
const args = process.argv.slice(2);
const limit  = parseInt(args[args.indexOf("--limit")  + 1] ?? "50");
const offset = parseInt(args[args.indexOf("--offset") + 1] ?? "0");

// ─── BFS 흰 배경 제거 ───────────────────────────────────────────────────
async function removeBackground(imageBuffer) {
  const image = await Jimp.read(imageBuffer);
  const w = image.width;
  const h = image.height;

  const visited = new Uint8Array(w * h);
  const queue = [];

  const isNearWhite = (x, y) => {
    const hex = image.getPixelColor(x, y);
    const r = (hex >>> 24) & 0xff;
    const g = (hex >>> 16) & 0xff;
    const b = (hex >>>  8) & 0xff;
    return r > THRESHOLD && g > THRESHOLD && b > THRESHOLD;
  };

  const seed = (x, y) => {
    const idx = y * w + x;
    if (!visited[idx] && isNearWhite(x, y)) {
      visited[idx] = 1;
      queue.push(x, y);
    }
  };

  // 4변 테두리 시드
  for (let x = 0; x < w; x++) { seed(x, 0); seed(x, h - 1); }
  for (let y = 1; y < h - 1; y++) { seed(0, y); seed(w - 1, y); }

  // BFS
  let qi = 0;
  while (qi < queue.length) {
    const x = queue[qi++];
    const y = queue[qi++];

    const hex = image.getPixelColor(x, y);
    const r = (hex >>> 24) & 0xff;
    const g = (hex >>> 16) & 0xff;
    const b = (hex >>>  8) & 0xff;
    const brightness = (r + g + b) / 3;
    // 밝을수록 더 투명하게, 경계 부드럽게
    const alpha = Math.max(0, Math.round((255 - brightness) * 255 / (255 - THRESHOLD)));
    image.setPixelColor(((r << 24) | (g << 16) | (b << 8) | alpha) >>> 0, x, y);

    const dx = [1, -1, 0, 0];
    const dy = [0,  0, 1, -1];
    for (let d = 0; d < 4; d++) {
      const nx = x + dx[d];
      const ny = y + dy[d];
      if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
        const ni = ny * w + nx;
        if (!visited[ni] && isNearWhite(nx, ny)) {
          visited[ni] = 1;
          queue.push(nx, ny);
        }
      }
    }
  }

  return await image.getBuffer("image/png");
}

// ─── Supabase Storage 버킷 확인/생성 ────────────────────────────────────
async function ensureBucket() {
  const { data: buckets } = await supabase.storage.listBuckets();
  if (!buckets?.find(b => b.name === BUCKET)) {
    const { error } = await supabase.storage.createBucket(BUCKET, { public: true });
    if (error) throw new Error(`버킷 생성 실패: ${error.message}`);
    console.log(`✓ 버킷 '${BUCKET}' 생성됨`);
  }
}

// ─── 메인 ────────────────────────────────────────────────────────────────
async function main() {
  console.log(`\n🔍 향수 이미지 누끼 처리 시작 (offset=${offset}, limit=${limit})\n`);

  await ensureBucket();

  // 처리할 향수 조회 (fimgs.net URL이고 아직 미처리된 것)
  const { data: perfumes, error } = await supabase
    .from("perfumes")
    .select("id, name, bottle_image_url")
    .like("bottle_image_url", "%fimgs.net%")
    .range(offset, offset + limit - 1);

  if (error) throw error;
  if (!perfumes?.length) { console.log("처리할 이미지 없음"); return; }

  console.log(`처리 대상: ${perfumes.length}개\n`);

  let ok = 0, fail = 0;

  for (const perfume of perfumes) {
    const { id, name, bottle_image_url } = perfume;
    process.stdout.write(`  처리 중: ${name.slice(0, 40).padEnd(40)} `);

    try {
      // 1. 이미지 다운로드
      const res = await fetch(bottle_image_url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buffer = Buffer.from(await res.arrayBuffer());

      // 2. 흰 배경 제거
      const pngBuffer = await removeBackground(buffer);

      // 3. Supabase Storage 업로드
      const filename = `${id}.png`;
      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(filename, pngBuffer, {
          contentType: "image/png",
          upsert: true,
        });
      if (uploadError) throw new Error(`업로드 실패: ${uploadError.message}`);

      // 4. Public URL 가져오기
      const { data: { publicUrl } } = supabase.storage
        .from(BUCKET)
        .getPublicUrl(filename);

      // 5. DB 업데이트
      const { error: updateError } = await supabase
        .from("perfumes")
        .update({ bottle_image_url: publicUrl })
        .eq("id", id);
      if (updateError) throw new Error(`DB 업데이트 실패: ${updateError.message}`);

      console.log(`✓`);
      ok++;
    } catch (err) {
      console.log(`✗ ${err.message}`);
      fail++;
    }
  }

  console.log(`\n완료! 성공: ${ok}개, 실패: ${fail}개`);
  console.log(`\n다음 배치: node scripts/process-bottle-images.mjs --offset ${offset + limit} --limit ${limit}`);
}

main().catch(console.error);
