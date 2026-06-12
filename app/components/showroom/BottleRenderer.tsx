"use client";

import { useMemo } from "react";
import { getBottleSpec } from "./bottleDesigns";
import type { BottleSpec, CapStyle } from "./bottleDesigns";

interface Props {
  brand?: string;
  name?: string;
  family?: string;
  overrideSpec?: BottleSpec;
  width?: number;
  height?: number;
}

// ─── 색상 유틸 ────────────────────────────────────

function hexFromRgba(rgba: string): string {
  const m = rgba.match(/\d+/g);
  if (!m || m.length < 3) return "#aaaaaa";
  return `#${m.slice(0, 3).map(v => (+v).toString(16).padStart(2, "0")).join("")}`;
}

function opacityFromRgba(rgba: string): number {
  const m = rgba.match(/[\d.]+/g);
  return m && m.length >= 4 ? Math.min(1, parseFloat(m[3])) : 1;
}

function adjustBrightness(hex: string, delta: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const r = parseInt(hex.slice(1, 3) || "88", 16) + Math.round(delta * 255);
  const g = parseInt(hex.slice(3, 5) || "88", 16) + Math.round(delta * 255);
  const b = parseInt(hex.slice(5, 7) || "88", 16) + Math.round(delta * 255);
  return `#${[r, g, b].map(v => clamp(v).toString(16).padStart(2, "0")).join("")}`;
}

// ─── 캡 형태별 SVG ────────────────────────────────

function renderCap(
  style: CapStyle,
  capX: number, capTop: number, capW: number, capH: number,
  gradId: string, hiColor: string,
  cx: number,
): React.ReactNode {
  switch (style) {
    case "dome":
      return (
        <g>
          <rect x={capX} y={capTop + capH * 0.38} width={capW} height={capH * 0.62} rx={2} fill={`url(#${gradId})`} />
          <ellipse cx={cx} cy={capTop + capH * 0.38} rx={capW / 2} ry={capH * 0.38} fill={`url(#${gradId})`} />
        </g>
      );
    case "round-ball":
      return (
        <circle cx={cx} cy={capTop + capH / 2} r={Math.min(capW / 2, capH / 2)} fill={`url(#${gradId})`} />
      );
    case "cone":
      return (
        <path
          d={`M ${cx - capW / 2} ${capTop + capH} L ${cx} ${capTop + 1.5} L ${cx + capW / 2} ${capTop + capH} Z`}
          fill={`url(#${gradId})`}
        />
      );
    case "cylinder":
      return (
        <g>
          <rect x={capX} y={capTop} width={capW} height={capH} rx={1.5} fill={`url(#${gradId})`} />
          <ellipse cx={cx} cy={capTop} rx={capW / 2} ry={capH * 0.13} fill={hiColor} opacity={0.45} />
        </g>
      );
    case "ornate":
      return (
        <g>
          <rect x={(cx - capW * 0.28)} y={capTop} width={capW * 0.56} height={capH * 0.28} rx={1} fill={`url(#${gradId})`} />
          <rect x={(cx - capW * 0.39)} y={capTop + capH * 0.26} width={capW * 0.78} height={capH * 0.24} rx={1} fill={`url(#${gradId})`} />
          <rect x={capX} y={capTop + capH * 0.48} width={capW} height={capH * 0.52} rx={2} fill={`url(#${gradId})`} />
        </g>
      );
    case "screw-metal":
      return (
        <g>
          <rect x={capX} y={capTop} width={capW} height={capH} rx={capH * 0.32} fill={`url(#${gradId})`} />
          {[0.28, 0.54, 0.77].map((t, i) => (
            <line key={i}
              x1={capX + 2} y1={capTop + capH * t}
              x2={capX + capW - 2} y2={capTop + capH * t}
              stroke="rgba(255,255,255,0.15)" strokeWidth={0.6}
            />
          ))}
        </g>
      );
    default: // flat
      return <rect x={capX} y={capTop} width={capW} height={capH} rx={2} fill={`url(#${gradId})`} />;
  }
}

// ─── 메인 컴포넌트 ─────────────────────────────────

export default function BottleRenderer({
  brand = "", name = "", family,
  overrideSpec,
  width = 50, height = 86,
}: Props) {
  const uid = useMemo(
    () => `br_${Math.random().toString(36).slice(2, 7)}`,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const spec = overrideSpec ?? getBottleSpec(brand, name);

  // ── 좌표계: viewBox 0 0 60 100 ──────────────────
  const VW = 60;
  const capH    = Math.max(8, 100 * spec.capRatio);
  const neckH   = Math.max(0, 100 * spec.neckHeight);
  const bodyTop = 2 + capH + neckH;
  const bodyH   = 100 - bodyTop - 2;
  const bodyW   = Math.min(VW - 4, VW * spec.bodyRatio);
  const bodyX   = (VW - bodyW) / 2;
  const neckW   = Math.max(4, bodyW * spec.neckRatio);
  const neckX   = (VW - neckW) / 2;
  const cx      = VW / 2;

  // 캡 너비: 스타일별 배율
  const capScale =
    spec.capStyle === "round-ball" ? 2.0 :
    spec.capStyle === "ornate"     ? 2.2 :
    spec.capStyle === "dome"       ? 1.85 :
    spec.capStyle === "cone"       ? 1.75 :
    spec.capStyle === "screw-metal"? 1.3 :
    1.55;
  const capW  = neckW * capScale;
  const capX  = cx - capW / 2;
  const capTop = 2;

  // 모서리 반경
  const baseRx = spec.cornerRadius ?? 4;
  const bodyRx =
    spec.shape === "cylindrical" ? Math.min(bodyW / 2, 50) :
    spec.shape === "round"       ? Math.min(bodyW / 2, bodyH / 2) :
    spec.shape === "oval"        ? Math.min(bodyW * 0.42, Math.max(baseRx, 10)) :
    baseRx;

  // ── 색상 파싱 ────────────────────────────────────
  const liquidHex = hexFromRgba(spec.liquidColor);
  const liquidOp  = opacityFromRgba(spec.liquidColor) * (spec.liquidOpacity ?? 1);
  const tintHex   = hexFromRgba(spec.bodyTint);
  const tintOp    = opacityFromRgba(spec.bodyTint);
  const capHi     = adjustBrightness(spec.capColor, 0.28);
  const capSh     = adjustBrightness(spec.capColor, -0.18);

  // 수액 높이
  const liqLevel = spec.liquidLevel ?? 0.72;
  const liquidY  = bodyTop + bodyH * (1 - liqLevel);
  const liquidH  = bodyH * liqLevel;

  // 바디 rect 속성 (clipPath 및 렌더에 공통 사용)
  const bx = bodyX, by = bodyTop, bw = bodyW, bh = bodyH, brx = bodyRx;

  return (
    <svg
      width={width} height={height}
      viewBox="0 0 60 100"
      fill="none"
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        {/* 유리 수평 그라디언트 (굴절 효과) */}
        <linearGradient id={`${uid}g`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor={tintHex} stopOpacity={tintOp * 1.5} />
          <stop offset="10%"  stopColor="white"   stopOpacity={0.22} />
          <stop offset="30%"  stopColor={tintHex} stopOpacity={tintOp * 0.45} />
          <stop offset="68%"  stopColor={tintHex} stopOpacity={tintOp * 0.38} />
          <stop offset="88%"  stopColor={tintHex} stopOpacity={tintOp * 0.9} />
          <stop offset="100%" stopColor={tintHex} stopOpacity={tintOp * 1.6} />
        </linearGradient>

        {/* 수액 그라디언트 */}
        <linearGradient id={`${uid}l`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor={liquidHex} stopOpacity={liquidOp * 0.5} />
          <stop offset="22%"  stopColor={liquidHex} stopOpacity={liquidOp * 0.9} />
          <stop offset="55%"  stopColor={liquidHex} stopOpacity={liquidOp} />
          <stop offset="82%"  stopColor={liquidHex} stopOpacity={liquidOp * 0.85} />
          <stop offset="100%" stopColor={liquidHex} stopOpacity={liquidOp * 0.4} />
        </linearGradient>

        {/* 캡 그라디언트 */}
        <linearGradient id={`${uid}c`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor={capHi} />
          <stop offset="45%"  stopColor={spec.capColor} />
          <stop offset="100%" stopColor={capSh} />
        </linearGradient>

        {/* 바디 클립 */}
        <clipPath id={`${uid}cl`}>
          <rect x={bx} y={by} width={bw} height={bh} rx={brx} ry={brx} />
        </clipPath>
      </defs>

      {/* ── 넥 ─────────────────────────────── */}
      {neckH > 1 && (
        <>
          {/* 넥 유리 기본 */}
          <rect x={neckX} y={2 + capH} width={neckW} height={neckH} rx={1}
            fill={tintHex} fillOpacity={tintOp * 0.3} />
          {/* 넥 좌측 두꺼운 엣지 */}
          <rect x={neckX} y={2 + capH} width={neckW * 0.15} height={neckH}
            fill={tintHex} fillOpacity={tintOp * 0.9} />
          {/* 넥 우측 엣지 */}
          <rect x={neckX + neckW * 0.85} y={2 + capH} width={neckW * 0.15} height={neckH}
            fill={tintHex} fillOpacity={tintOp * 0.65} />
          {/* 넥 하이라이트 */}
          <rect x={neckX + neckW * 0.2} y={2 + capH + 2}
            width={Math.max(1.2, neckW * 0.12)} height={neckH * 0.55}
            rx={1} fill="white" fillOpacity={0.18} />
        </>
      )}

      {/* ── 바디 베이스 틴트 ─────────────────── */}
      <rect x={bx} y={by} width={bw} height={bh} rx={brx} ry={brx}
        fill={tintHex} fillOpacity={tintOp * 0.25} />

      {/* ── 수액 ────────────────────────────── */}
      <rect x={bx} y={liquidY} width={bw} height={liquidH}
        fill={`url(#${uid}l)`} clipPath={`url(#${uid}cl)`} />

      {/* 수면 shimmer */}
      <rect x={bx} y={liquidY} width={bw} height={2}
        fill="white" fillOpacity={0.24} clipPath={`url(#${uid}cl)`} />

      {/* ── 유리 오버레이 (굴절 그라디언트) ─── */}
      <rect x={bx} y={by} width={bw} height={bh} rx={brx} ry={brx}
        fill={`url(#${uid}g)`} />

      {/* ── 하이라이트 ─────────────────────── */}
      {/* 좌측 주 하이라이트 stripe */}
      <rect
        x={bx + bw * 0.1} y={by + 5}
        width={Math.max(1.5, bw * 0.065)} height={bh * 0.52}
        rx={2} fill="white" fillOpacity={0.22}
        clipPath={`url(#${uid}cl)`}
      />
      {/* 보조 soft glow */}
      <rect
        x={bx + bw * 0.22} y={by + 10}
        width={Math.max(1, bw * 0.038)} height={bh * 0.32}
        rx={1} fill="white" fillOpacity={0.09}
        clipPath={`url(#${uid}cl)`}
      />

      {/* 하단 두께감 */}
      <rect x={bx} y={by + bh - 3} width={bw} height={3}
        fill={tintHex} fillOpacity={tintOp * 0.7}
        clipPath={`url(#${uid}cl)`} />

      {/* 바디 아웃라인 */}
      <rect x={bx} y={by} width={bw} height={bh} rx={brx} ry={brx}
        stroke={tintHex} strokeOpacity={Math.min(1, tintOp * 1.2)}
        strokeWidth={0.7} fill="none" />

      {/* ── 캡 ─────────────────────────────── */}
      {renderCap(spec.capStyle, capX, capTop, capW, capH, `${uid}c`, capHi, cx)}

      {/* 캡 상단 하이라이트 */}
      <rect x={capX + capW * 0.1} y={capTop + 1.5}
        width={capW * 0.14} height={Math.min(capH * 0.5, 5)}
        rx={1} fill="white" fillOpacity={0.25} />

      {/* ── 넥-바디 조인 선 ──────────────────── */}
      {neckH > 0 && (
        <rect x={bx} y={by} width={bw} height={1.2}
          fill={tintHex} fillOpacity={Math.min(1, tintOp * 0.8)} rx={0.5} />
      )}

      {/* ── 액세서리 ────────────────────────── */}
      {spec.accessory?.type === "ribbon" && (
        <>
          <path
            d={`M ${neckX - 5} ${2 + capH + neckH * 0.62}
              Q ${cx} ${2 + capH + neckH * 0.78} ${neckX + neckW + 5} ${2 + capH + neckH * 0.62}`}
            stroke={spec.accessory.color} strokeWidth={2.2}
            fill="none" strokeLinecap="round"
          />
          <path
            d={`M ${neckX - 5} ${2 + capH + neckH * 0.62} L ${neckX - 11} ${2 + capH + neckH * 0.25}
              M ${neckX + neckW + 5} ${2 + capH + neckH * 0.62} L ${neckX + neckW + 11} ${2 + capH + neckH * 0.25}`}
            stroke={spec.accessory.color} strokeWidth={1.8}
            fill="none" strokeLinecap="round"
          />
        </>
      )}
      {spec.accessory?.type === "chain" && (
        <path
          d={`M ${bx - 2} ${by + 8} Q ${bx - 9} ${by + 14} ${bx - 7} ${by + 24}`}
          stroke={spec.accessory.color} strokeWidth={1.4}
          fill="none" strokeLinecap="round" strokeDasharray="1.8 2.2"
        />
      )}
    </svg>
  );
}
