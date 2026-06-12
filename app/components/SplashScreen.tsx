"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

export default function SplashScreen({ onDone }: { onDone: () => void }) {
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [phase, setPhase] = useState<"in" | "show" | "out">("in");
  const startedAt = useRef(Date.now());

  // 스플래시 화면을 일시적으로 끄기 위해 즉시 완료 처리합니다.
  useEffect(() => {
    onDone();
  }, [onDone]);

  return null;
}
