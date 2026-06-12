/**
 * 향수 병 이미지 엣지 스무딩 스크립트
 * - 이미 누끼 처리된 Supabase Storage 투명 PNG를 다운로드
 * - 알파 채널 경계를 부드럽게 (박스 블러 → 계단 현상 제거)
 * - 재업로드 (upsert, URL 동일)
 *
 * 실행: node scripts/smooth-bottle-edges.mjs [--limit 200] [--offset 0]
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

const args = process.argv.slice(2);
const limit  = parseInt(args[args.indexOf("--limit")  + 1] ?? "200");
const offset = parseInt(args[args.indexOf("--offset") + 1] ?? "0");

/**
 * 알파 채널 경계 스무딩
 * - 경계 픽셀(투명 영역에서 3px 이내 불투명 픽셀)만 골라서 박스 블러
 * - 완전 불투명 내부 / 완전 투명 배경은 그대로 유지
 */
async function smoothAlphaEdges(imageBuffer) {
  const image = await Jimp.read(imageBuffer);
  const w = image.width;
  const h = image.height;

  // 1. 알파 채널 추출
  const alpha = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      alpha[y * w + x] = image.getPixelColor(x, y) & 0xff;
    }
  }

  // 2. 엣지 마스크 생성 — 투명 영역(alpha < 200) 근처 3px 이내 픽셀
  const EDGE_RADIUS = 3;
  const isEdge = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const a = alpha[y * w + x];
      if (a > 5 && a < 250) {
        // 이미 반투명: 엣지로 처리
        isEdge[y * w + x] = 1;
        continue;
      }
      if (a >= 250) {
        // 불투명 픽셀 — 주변에 투명 픽셀 있으면 엣지
        outer: for (let dy = -EDGE_RADIUS; dy <= EDGE_RADIUS; dy++) {
          for (let dx = -EDGE_RADIUS; dx <= EDGE_RADIUS; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
              if (alpha[ny * w + nx] < 150) {
                isEdge[y * w + x] = 1;
                break outer;
              }
            }
          }
        }
      }
    }
  }

  // 3. 엣지 픽셀에만 5×5 박스 블러 적용 (2회 패스)
  let src = alpha.slice();
  const BLUR_R = 2;

  for (let pass = 0; pass < 2; pass++) {
    const dst = src.slice();
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (!isEdge[y * w + x]) continue;
        let sum = 0, cnt = 0;
        for (let dy = -BLUR_R; dy <= BLUR_R; dy++) {
          for (let dx = -BLUR_R; dx <= BLUR_R; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
              sum += src[ny * w + nx];
              cnt++;
            }
          }
        }
        dst[y * w + x] = Math.round(sum / cnt);
      }
    }
    src = dst;
  }

  // 4. 스무딩된 알파 채널 적용
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const hex = image.getPixelColor(x, y);
      const r = (hex >>> 24) & 0xff;
      const g = (hex >>> 16) & 0xff;
      const b = (hex >>>  8) & 0xff;
      image.setPixelColor(
        ((r << 24) | (g << 16) | (b << 8) | src[y * w + x]) >>> 0, x, y
      );
    }
  }

  return await image.getBuffer("image/png");
}

async function main() {
  console.log(`\n✨ 엣지 스무딩 시작 (offset=${offset}, limit=${limit})\n`);

  const { data: perfumes, error } = await supabase
    .from("perfumes")
    .select("id, name, bottle_image_url")
    .like("bottle_image_url", "%supabase.co/storage%")
    .range(offset, offset + limit - 1);

  if (error) throw error;
  if (!perfumes?.length) { console.log("처리할 이미지 없음"); return; }

  console.log(`처리 대상: ${perfumes.length}개\n`);

  let ok = 0, fail = 0;

  for (const perfume of perfumes) {
    const { id, name, bottle_image_url } = perfume;
    process.stdout.write(`  스무딩: ${name.slice(0, 40).padEnd(40)} `);

    try {
      // 1. Supabase Storage에서 현재 투명 PNG 다운로드
      const res = await fetch(bottle_image_url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buffer = Buffer.from(await res.arrayBuffer());

      // 2. 알파 엣지 스무딩
      const smoothedBuffer = await smoothAlphaEdges(buffer);

      // 3. 재업로드 (upsert, 파일명 동일 → URL 변경 없음)
      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(`${id}.png`, smoothedBuffer, {
          contentType: "image/png",
          upsert: true,
        });
      if (uploadError) throw new Error(`업로드 실패: ${uploadError.message}`);

      console.log(`✓`);
      ok++;
    } catch (err) {
      console.log(`✗ ${err.message}`);
      fail++;
    }
  }

  console.log(`\n완료! 성공: ${ok}개, 실패: ${fail}개`);
  console.log(`총 처리: ${offset + ok + fail} / 전체`);
}

main().catch(console.error);
