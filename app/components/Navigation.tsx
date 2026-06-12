"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const leftTabs = [
  { href: "/", label: "홈", icon: HomeIcon },
  { href: "/shelf", label: "진열장", icon: ShelfIcon },
];

const rightTabs = [
  { href: "/community", label: "커뮤니티", icon: CommunityIcon },
  { href: "/profile", label: "나의 향", icon: ProfileIcon },
];

export default function Navigation() {
  const pathname = usePathname();
  const isScentch = pathname === "/scentch";

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40">
      <div
        className="absolute inset-0 backdrop-blur-xl"
        style={{
          background: "rgba(249, 248, 246, 0.92)",
          borderTop: "1px solid rgba(234, 231, 226, 0.6)",
          boxShadow: "0 -8px 32px rgba(17, 17, 17, 0.04)",
        }}
      />

      <div className="relative flex items-center justify-around max-w-lg mx-auto px-2" style={{ height: 64 }}>
        {leftTabs.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} className="flex flex-col items-center gap-1 py-2 px-4">
              <Icon active={active} />
              <span
                className="text-[10px] transition-colors"
                style={{
                  color: active ? "#111111" : "#A3A19D",
                  fontFamily: "Inter, system-ui, sans-serif",
                  letterSpacing: "0.08em",
                  fontWeight: active ? 500 : 400,
                }}
              >
                {label}
              </span>
            </Link>
          );
        })}

        {/* 중앙 Scentch 버튼 */}
        <Link href="/scentch" className="flex flex-col items-center" style={{ marginBottom: 24 }}>
          <motion.div whileTap={{ scale: 0.92 }} whileHover={{ scale: 1.04 }} className="relative">
            <div
              className="absolute inset-0 rounded-full opacity-30"
              style={{
                background: "radial-gradient(circle, #C2A176 0%, transparent 70%)",
                transform: "scale(1.4)",
                filter: "blur(10px)",
              }}
            />
            <div
              className="relative w-[58px] h-[58px] rounded-full flex items-center justify-center"
              style={{
                background: isScentch
                  ? "linear-gradient(145deg, #2E2C29 0%, #111111 100%)"
                  : "linear-gradient(145deg, #1F1F1F 0%, #0A0A0A 100%)",
                boxShadow: isScentch
                  ? "0 8px 28px rgba(17,17,17,0.35), inset 0 1px 0 rgba(194,161,118,0.25)"
                  : "0 4px 20px rgba(17,17,17,0.28), inset 0 1px 0 rgba(255,255,255,0.08)",
              }}
            >
              <div
                className="absolute top-1.5 left-3 w-6 h-1.5 rounded-full opacity-15"
                style={{ background: "linear-gradient(180deg, white, transparent)" }}
              />
              <ScentchIcon active={isScentch} />
            </div>
          </motion.div>
          <span
            className="mt-1.5 transition-colors"
            style={{
              fontSize: 9,
              letterSpacing: "0.15em",
              fontFamily: "Inter, system-ui, sans-serif",
              color: isScentch ? "#111111" : "#A3A19D",
              fontWeight: isScentch ? 600 : 400,
            }}
          >
            SCENTCH
          </span>
        </Link>

        {rightTabs.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} className="flex flex-col items-center gap-1 py-2 px-4">
              <Icon active={active} />
              <span
                className="text-[10px] transition-colors"
                style={{
                  color: active ? "#111111" : "#A3A19D",
                  fontFamily: "Inter, system-ui, sans-serif",
                  letterSpacing: "0.08em",
                  fontWeight: active ? 500 : 400,
                }}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function ScentchIcon({ active }: { active: boolean }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <rect x="8" y="13" width="10" height="10" rx="2" fill="white" fillOpacity={active ? 0.95 : 0.8} />
      <rect x="10.5" y="10" width="5" height="4" rx="1" fill="white" fillOpacity={active ? 0.8 : 0.6} />
      <rect x="10" y="7.5" width="6" height="3.5" rx="1" fill="white" fillOpacity={active ? 0.65 : 0.45} />
      <circle cx="20" cy="9" r="1.1" fill="#C2A176" fillOpacity="0.9" />
      <circle cx="22" cy="12" r="0.8" fill="#C2A176" fillOpacity="0.6" />
      <circle cx="21" cy="6.5" r="0.7" fill="#C2A176" fillOpacity="0.5" />
      <circle cx="18.5" cy="6" r="0.9" fill="#C2A176" fillOpacity="0.7" />
      <circle cx="22.5" cy="9.5" r="0.6" fill="white" fillOpacity="0.35" />
    </svg>
  );
}

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2L2 9v13h7v-6h6v6h7V9L12 2z"
        stroke={active ? "#111111" : "#A3A19D"}
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill={active ? "rgba(17,17,17,0.08)" : "none"}
      />
    </svg>
  );
}

function ShelfIcon({ active }: { active: boolean }) {
  const c = active ? "#111111" : "#A3A19D";
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="17" width="18" height="2.5" rx="0.5" fill={c} opacity={active ? 1 : 0.5} />
      <rect x="3" y="4" width="4" height="11" rx="1" stroke={c} strokeWidth="1.5" fill={active ? "rgba(17,17,17,0.06)" : "none"} />
      <rect x="10" y="7" width="4" height="8" rx="1" stroke={c} strokeWidth="1.5" fill={active ? "rgba(17,17,17,0.06)" : "none"} />
      <rect x="17" y="5" width="4" height="10" rx="1" stroke={c} strokeWidth="1.5" fill={active ? "rgba(17,17,17,0.06)" : "none"} />
    </svg>
  );
}

function CommunityIcon({ active }: { active: boolean }) {
  const c = active ? "#111111" : "#A3A19D";
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="8" r="3" stroke={c} strokeWidth="1.5" fill={active ? "rgba(17,17,17,0.06)" : "none"} />
      <circle cx="17" cy="10" r="2.2" stroke={c} strokeWidth="1.5" fill={active ? "rgba(17,17,17,0.06)" : "none"} />
      <path d="M2 19c0-3.3 3.1-5 7-5s7 1.7 7 5" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M19 15c1.7.5 3 1.7 3 3.5" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ProfileIcon({ active }: { active: boolean }) {
  const c = active ? "#111111" : "#A3A19D";
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 12c2.2 0 4-2 4-4.5S14.2 3 12 3 8 5 8 7.5 9.8 12 12 12z" stroke={c} strokeWidth="1.5" fill={active ? "rgba(17,17,17,0.06)" : "none"} />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
