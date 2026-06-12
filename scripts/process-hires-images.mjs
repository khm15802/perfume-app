/**
 * 향수 병 이미지 고해상도 재처리 스크립트
 * - Kaggle 데이터셋 매핑에서 375×500 원본 URL 추출
 * - 흰 배경 BFS 제거 + 알파 엣지 스무딩 한 번에 처리
 * - Supabase Storage 재업로드 (동일 파일명 upsert)
 *
 * 실행: node scripts/process-hires-images.mjs [--offset 0] [--limit 200]
 */

import { createClient } from "@supabase/supabase-js";
import { Jimp } from "jimp";
import { readFileSync } from "fs";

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
const THRESHOLD = 232;
const EDGE_RADIUS = 3;
const BLUR_R = 2;

// 매핑 로드: "name|||brand" → "https://fimgs.net/mdimg/perfume/375x500.{id}.jpg"
const mapping = JSON.parse(readFileSync("scripts/fimgs-hires-mapping.json", "utf-8"));

const args = process.argv.slice(2);
const limit  = parseInt(args[args.indexOf("--limit")  + 1] ?? "200");
const offset = parseInt(args[args.indexOf("--offset") + 1] ?? "0");

// ─── BFS 흰 배경 제거 + 알파 엣지 스무딩 (한 번에) ──────────────────────
async function processImage(imageBuffer) {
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
    if (!visited[idx] && isNearWhite(x, y)) { visited[idx] = 1; queue.push(x, y); }
  };

  for (let x = 0; x < w; x++) { seed(x, 0); seed(x, h - 1); }
  for (let y = 1; y < h - 1; y++) { seed(0, y); seed(w - 1, y); }

  let qi = 0;
  while (qi < queue.length) {
    const x = queue[qi++], y = queue[qi++];
    const hex = image.getPixelColor(x, y);
    const r = (hex >>> 24) & 0xff;
    const g = (hex >>> 16) & 0xff;
    const b = (hex >>>  8) & 0xff;
    const brightness = (r + g + b) / 3;
    const alpha = Math.max(0, Math.round((255 - brightness) * 255 / (255 - THRESHOLD)));
    image.setPixelColor(((r << 24) | (g << 16) | (b << 8) | alpha) >>> 0, x, y);
    for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
        const ni = ny * w + nx;
        if (!visited[ni] && isNearWhite(nx, ny)) { visited[ni] = 1; queue.push(nx, ny); }
      }
    }
  }

  // 알파 채널 추출
  const alpha = new Uint8Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      alpha[y * w + x] = image.getPixelColor(x, y) & 0xff;

  // 엣지 마스크 (투명 영역 3px 이내)
  const isEdge = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const a = alpha[y * w + x];
      if (a > 5 && a < 250) { isEdge[y * w + x] = 1; continue; }
      if (a >= 250) {
        outer: for (let dy = -EDGE_RADIUS; dy <= EDGE_RADIUS; dy++)
          for (let dx = -EDGE_RADIUS; dx <= EDGE_RADIUS; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < w && ny >= 0 && ny < h && alpha[ny * w + nx] < 150) {
              isEdge[y * w + x] = 1; break outer;
            }
          }
      }
    }
  }

  // 알파 박스 블러 2패스 (엣지 픽셀만)
  let src = alpha.slice();
  for (let pass = 0; pass < 2; pass++) {
    const dst = src.slice();
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (!isEdge[y * w + x]) continue;
        let sum = 0, cnt = 0;
        for (let dy = -BLUR_R; dy <= BLUR_R; dy++)
          for (let dx = -BLUR_R; dx <= BLUR_R; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < w && ny >= 0 && ny < h) { sum += src[ny * w + nx]; cnt++; }
          }
        dst[y * w + x] = Math.round(sum / cnt);
      }
    }
    src = dst;
  }

  // 최종 알파 적용
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const hex = image.getPixelColor(x, y);
      const r = (hex >>> 24) & 0xff;
      const g = (hex >>> 16) & 0xff;
      const b = (hex >>>  8) & 0xff;
      image.setPixelColor(((r << 24) | (g << 16) | (b << 8) | src[y * w + x]) >>> 0, x, y);
    }

  return await image.getBuffer("image/png");
}

// ─── 메인 ────────────────────────────────────────────────────────────────
async function main() {
  console.log(`\n🔍 고해상도 이미지 처리 시작 (offset=${offset}, limit=${limit})\n`);

  // DB에서 배치 조회 (브랜드명 포함)
  const { data: perfumes, error } = await supabase
    .from("perfumes")
    .select("id, name, brands(name)")
    .range(offset, offset + limit - 1)
    .order("id");

  if (error) throw error;
  if (!perfumes?.length) { console.log("처리할 향수 없음"); return; }

  let ok = 0, fail = 0, noMapping = 0;

  for (const perfume of perfumes) {
    const name  = perfume.name;
    const brand = perfume.brands?.name ?? "";
    const key   = `${name}|||${brand}`;
    const hiresUrl = mapping[key];

    process.stdout.write(`  ${name.slice(0, 38).padEnd(38)} `);

    if (!hiresUrl) {
      console.log(`— 매핑없음`);
      noMapping++;
      continue;
    }

    try {
      const res = await fetch(hiresUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buffer = Buffer.from(await res.arrayBuffer());

      const pngBuffer = await processImage(buffer);

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(`${perfume.id}.png`, pngBuffer, { contentType: "image/png", upsert: true });
      if (uploadError) throw new Error(`업로드 실패: ${uploadError.message}`);

      // DB URL 업데이트 (혹시 변경된 경우를 위해)
      const { data: { publicUrl } } = supabase.storage.from(BUCKET).getPublicUrl(`${perfume.id}.png`);
      await supabase.from("perfumes").update({ bottle_image_url: publicUrl }).eq("id", perfume.id);

      console.log(`✓`);
      ok++;
    } catch (err) {
      console.log(`✗ ${err.message}`);
      fail++;
    }
  }

  console.log(`\n완료! 성공: ${ok}개, 매핑없음: ${noMapping}개, 실패: ${fail}개`);
}

main().catch(console.error);
