"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import BottleRenderer from "./BottleRenderer";
import type { ShowroomBottle } from "./ShowroomBronze";

interface Props {
  bottles: ShowroomBottle[];
  onSwap?: (index: number) => void;
}

const SHELF_TOP = [58, 152];

const SHELF_POSITIONS = [
  { x: -62, row: 0, w: 38, h: 66 },
  { x:  62, row: 0, w: 38, h: 66 },
  { x: -62, row: 1, w: 46, h: 80 },
  { x:  62, row: 1, w: 46, h: 80 },
];

function BottleShadow({ width }: { width: number }) {
  return (
    <div
      style={{
        position: "relative",
        width: width * 1.4,
        height: 16,
        marginTop: -2,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          bottom: 2,
          left: "50%",
          transform: "translateX(-50%)",
          width: width * 1.05,
          height: 12,
          background: "rgba(20,12,4,0.08)",
          borderRadius: "50%",
          filter: "blur(8px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 1,
          left: "50%",
          transform: "translateX(-50%)",
          width: width * 0.6,
          height: 6,
          background: "rgba(20,12,4,0.22)",
          borderRadius: "50%",
          filter: "blur(3.5px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: width * 0.32,
          height: 2.5,
          background: "rgba(16,8,2,0.65)",
          borderRadius: "50%",
          filter: "blur(0.8px)",
        }}
      />
    </div>
  );
}

export default function ShowroomSilver({ bottles, onSwap }: Props) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 260,
        overflow: "hidden",
      }}
    >
      {/* ── Wall background ─────────────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 65% 92% at 50% -18%, #FFFFFF 0%, #FAF8F4 17%, #F2EDE3 40%, #E6DFCE 63%, #D8CFBB 80%, #C8BDAA 100%)",
        }}
      />

      {/* ── Dual spotlights ─────────────────────────── */}
      {/* Left spotlight */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 180,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 32% 58% at 33% -5%, rgba(255,252,240,0.62) 0%, transparent 65%)",
        }}
      />
      {/* Right spotlight */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 180,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 32% 58% at 67% -5%, rgba(255,252,240,0.58) 0%, transparent 65%)",
        }}
      />

      {/* ── Glass shelves ──────────────────────────── */}
      {SHELF_TOP.map((top, row) => (
        <div
          key={row}
          style={{
            position: "absolute",
            top,
            left: "50%",
            transform: "translateX(-50%)",
            width: 280,
            zIndex: 10,
          }}
        >
          {/* Glass surface */}
          <div
            style={{
              height: 6,
              borderRadius: 1,
              background:
                "linear-gradient(180deg, rgba(238,232,222,0.9) 0%, rgba(218,210,195,0.72) 100%)",
              position: "relative",
              overflow: "visible",
            }}
          >
            {/* Top rim light — 1px dedicated edge div */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 1,
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.92) 15%, rgba(255,255,255,0.98) 50%, rgba(255,255,255,0.92) 85%, transparent 100%)",
              }}
            />
            {/* Bottom shadow line */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: 1,
                background: "rgba(130,110,85,0.2)",
              }}
            />
          </div>

          {/* Under-shelf shadow */}
          <div
            style={{
              position: "absolute",
              top: 6,
              left: 8,
              right: 8,
              height: 10,
              filter: "blur(6px)",
              pointerEvents: "none",
              background:
                "radial-gradient(ellipse, rgba(90,72,45,0.18) 0%, transparent 70%)",
            }}
          />
        </div>
      ))}

      {/* ── Bottles ────────────────────────────────── */}
      {SHELF_POSITIONS.map((pos, i) => {
        const bottle = bottles[i] ?? null;
        const isHovered = hoveredIdx === i;
        const shelfY = SHELF_TOP[pos.row] ?? 58;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: shelfY - 4,
              transform: `translateX(calc(-50% + ${pos.x}px))`,
              zIndex: 20 + i,
            }}
          >
            <AnimatePresence mode="wait">
              {bottle && bottle.name ? (
                <motion.div
                  key={bottle.name + i}
                  initial={{ opacity: 0, y: -40, scale: 0.85 }}
                  animate={{ opacity: 1, y: -pos.h, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 25,
                    delay: 0.06 * i,
                  }}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onHoverEnd={() => setHoveredIdx(null)}
                  whileHover={{ y: -7, transition: { duration: 0.25 } }}
                  onClick={() => onSwap?.(i)}
                  style={{
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    position: "relative",
                  }}
                >
                  {/* Float animation wrapper */}
                  <motion.div
                    animate={isHovered ? { y: 0 } : { y: [0, -4, 0] }}
                    transition={
                      isHovered
                        ? { duration: 0.15 }
                        : {
                            duration: 4 + i * 0.6,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                    }
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <BottleRenderer
                      brand={bottle.brand}
                      name={bottle.name}
                      family={bottle.family}
                      width={pos.w}
                      height={pos.h}
                      reflection
                    />
                  </motion.div>
                  {/* Hover label */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        key="label"
                        initial={{ opacity: 0, y: -2 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        style={{
                          position: "absolute",
                          bottom: -15,
                          left: "50%",
                          transform: "translateX(-50%)",
                          fontSize: 10,
                          letterSpacing: "0.05em",
                          color: "#111111",
                          fontFamily: "'Inter', system-ui, sans-serif",
                          whiteSpace: "nowrap",
                          pointerEvents: "none",
                        }}
                      >
                        {bottle.name}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                /* Empty slot */
                <motion.div
                  key={"empty-" + i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, y: -pos.h * 0.5 }}
                  onClick={() => onSwap?.(i)}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(0,0,0,0.03)" }}
                  style={{
                    width: pos.w * 1.2,
                    height: 6,
                    borderRadius: "50%",
                    background: "rgba(0,0,0,0.02)",
                    boxShadow: "inset 0 1px 3px rgba(0,0,0,0.1)",
                    cursor: "pointer",
                    border: "0.5px solid rgba(0,0,0,0.05)",
                  }}
                />
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
