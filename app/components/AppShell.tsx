"use client";

import { useState, useCallback } from "react";
import SplashScreen from "./SplashScreen";
import Navigation from "./Navigation";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [splashDone, setSplashDone] = useState(false);
  const handleDone = useCallback(() => setSplashDone(true), []);

  return (
    <>
      {!splashDone && <SplashScreen onDone={handleDone} />}
      <div
        style={{
          opacity: splashDone ? 1 : 0,
          transition: "opacity 0.6s ease",
          pointerEvents: splashDone ? "auto" : "none",
        }}
      >
        <div className="pb-20">{children}</div>
        <Navigation />
      </div>
    </>
  );
}
