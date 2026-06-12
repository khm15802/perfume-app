"use client";

export default function PreviewPage() {
  return (
    <main className="min-h-screen bg-[#faf8f5] px-6 py-12">
      <h1 className="text-xl font-light tracking-widest text-[#3a2e2a] mb-1">디자인 시안</h1>
      <p className="text-xs text-[#9c8c84] mb-10">마음에 드는 번호를 알려주세요</p>

      {/* ─── 향수병 시안 ─── */}
      <section className="mb-14">
        <p className="text-xs tracking-widest text-[#9c8c84] mb-6">향수병 스타일</p>
        <div className="flex flex-wrap gap-8 items-end">

          {/* A: 글래스 심플 */}
          <div className="flex flex-col items-center gap-2">
            <svg width="60" height="96" viewBox="0 0 60 96" fill="none">
              <defs>
                <linearGradient id="a-body" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#b09080" stopOpacity="0.55"/>
                  <stop offset="35%" stopColor="#b09080"/>
                  <stop offset="100%" stopColor="#b09080" stopOpacity="0.45"/>
                </linearGradient>
                <linearGradient id="a-hl" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="white" stopOpacity="0"/>
                  <stop offset="22%" stopColor="white" stopOpacity="0.55"/>
                  <stop offset="45%" stopColor="white" stopOpacity="0"/>
                </linearGradient>
              </defs>
              {/* 캡 */}
              <rect x="22" y="4" width="16" height="11" rx="3" fill="#b09080" opacity="0.85"/>
              <rect x="24" y="5" width="5" height="9" rx="1" fill="white" opacity="0.18"/>
              {/* 넥 */}
              <rect x="26" y="14" width="8" height="6" rx="1" fill="#b09080" opacity="0.75"/>
              {/* 몸체 */}
              <rect x="12" y="20" width="36" height="60" rx="5" fill="url(#a-body)"/>
              <rect x="12" y="20" width="36" height="60" rx="5" fill="url(#a-hl)"/>
              {/* 라벨 */}
              <rect x="18" y="34" width="24" height="30" rx="2" fill="white" opacity="0.13"/>
              {/* 베이스 */}
              <rect x="10" y="79" width="40" height="5" rx="2" fill="#b09080" opacity="0.6"/>
            </svg>
            <span className="text-xs text-[#9c8c84]">A · 글래스 슬림</span>
          </div>

          {/* B: 패싯 크리스탈 */}
          <div className="flex flex-col items-center gap-2">
            <svg width="60" height="96" viewBox="0 0 60 96" fill="none">
              <defs>
                <linearGradient id="b-body" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#c0b0a8" stopOpacity="0.9"/>
                  <stop offset="50%" stopColor="#a09080"/>
                  <stop offset="100%" stopColor="#907060" stopOpacity="0.7"/>
                </linearGradient>
              </defs>
              {/* 캡 - 각진 */}
              <polygon points="20,4 40,4 42,14 18,14" fill="#a09080" opacity="0.9"/>
              <polygon points="20,4 25,4 23,14 18,14" fill="white" opacity="0.2"/>
              {/* 넥 */}
              <rect x="25" y="14" width="10" height="5" fill="#a09080" opacity="0.8"/>
              {/* 몸체 - 팔각형 느낌 */}
              <polygon points="16,19 44,19 50,28 50,72 44,80 16,80 10,72 10,28" fill="url(#b-body)"/>
              <polygon points="16,19 22,19 16,28 10,28" fill="white" opacity="0.25"/>
              <polygon points="16,19 22,19 18,25" fill="white" opacity="0.15"/>
              {/* 라벨 */}
              <rect x="18" y="35" width="24" height="28" rx="1" fill="white" opacity="0.1"/>
              {/* 하이라이트 엣지 */}
              <line x1="10" y1="28" x2="10" y2="72" stroke="white" strokeOpacity="0.2" strokeWidth="1.5"/>
              {/* 베이스 */}
              <polygon points="10,80 50,80 48,85 12,85" fill="#a09080" opacity="0.6"/>
            </svg>
            <span className="text-xs text-[#9c8c84]">B · 패싯 크리스탈</span>
          </div>

          {/* C: 라운드 미니멀 */}
          <div className="flex flex-col items-center gap-2">
            <svg width="60" height="96" viewBox="0 0 60 96" fill="none">
              <defs>
                <radialGradient id="c-body" cx="38%" cy="32%" r="65%">
                  <stop offset="0%" stopColor="white" stopOpacity="0.28"/>
                  <stop offset="45%" stopColor="#b09080"/>
                  <stop offset="100%" stopColor="#907060" stopOpacity="0.65"/>
                </radialGradient>
              </defs>
              {/* 캡 돔 */}
              <ellipse cx="30" cy="11" rx="9" ry="8" fill="#b09080" opacity="0.88"/>
              <ellipse cx="27" cy="9" rx="3.5" ry="2" fill="white" opacity="0.22"/>
              {/* 넥 */}
              <rect x="25" y="17" width="10" height="5" rx="1" fill="#b09080" opacity="0.78"/>
              {/* 둥근 몸체 */}
              <ellipse cx="30" cy="54" rx="19" ry="25" fill="url(#c-body)"/>
              {/* 라벨 */}
              <ellipse cx="30" cy="54" rx="12" ry="15" fill="white" opacity="0.1"/>
              {/* 베이스 */}
              <ellipse cx="30" cy="78" rx="15" ry="3.5" fill="#b09080" opacity="0.5"/>
            </svg>
            <span className="text-xs text-[#9c8c84]">C · 라운드 글로우</span>
          </div>

          {/* D: 탈 모던 */}
          <div className="flex flex-col items-center gap-2">
            <svg width="52" height="96" viewBox="0 0 52 96" fill="none">
              <defs>
                <linearGradient id="d-body" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#a09080" stopOpacity="0.5"/>
                  <stop offset="30%" stopColor="#b0a090" stopOpacity="0.95"/>
                  <stop offset="100%" stopColor="#a09080" stopOpacity="0.4"/>
                </linearGradient>
              </defs>
              {/* 캡 - 원통형 */}
              <rect x="19" y="3" width="14" height="13" rx="7" fill="#a09080" opacity="0.9"/>
              <rect x="21" y="4" width="5" height="11" rx="3" fill="white" opacity="0.2"/>
              {/* 몸체 - 길고 얇음 */}
              <rect x="15" y="15" width="22" height="68" rx="11" fill="url(#d-body)"/>
              {/* 사이드 하이라이트 */}
              <rect x="15" y="15" width="7" height="68" rx="11" fill="white" opacity="0.15"/>
              {/* 중앙 라인 */}
              <rect x="23" y="35" width="6" height="28" rx="3" fill="white" opacity="0.08"/>
              {/* 베이스 */}
              <ellipse cx="26" cy="83" rx="13" ry="3" fill="#a09080" opacity="0.55"/>
            </svg>
            <span className="text-xs text-[#9c8c84]">D · 토치 슬림</span>
          </div>

          {/* E: 빈티지 클래식 */}
          <div className="flex flex-col items-center gap-2">
            <svg width="64" height="96" viewBox="0 0 64 96" fill="none">
              <defs>
                <linearGradient id="e-body" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#c4b090" stopOpacity="0.55"/>
                  <stop offset="40%" stopColor="#c4b090"/>
                  <stop offset="100%" stopColor="#a49070" stopOpacity="0.5"/>
                </linearGradient>
              </defs>
              {/* 돔 캡 */}
              <path d="M24,12 Q32,2 40,12 L40,16 L24,16 Z" fill="#c4b090" opacity="0.9"/>
              <path d="M24,12 Q28,4 32,12" stroke="white" strokeOpacity="0.2" strokeWidth="1" fill="none"/>
              {/* 숄더 */}
              <path d="M16,28 Q16,16 24,16 L40,16 Q48,16 48,28" fill="#c4b090" opacity="0.75"/>
              {/* 몸체 */}
              <rect x="16" y="28" width="32" height="50" rx="2" fill="url(#e-body)"/>
              {/* 하이라이트 */}
              <rect x="17" y="28" width="8" height="50" rx="1" fill="white" opacity="0.12"/>
              {/* 라벨 */}
              <rect x="20" y="36" width="24" height="32" rx="2" fill="white" opacity="0.12"/>
              <line x1="20" y1="40" x2="44" y2="40" stroke="white" strokeOpacity="0.15" strokeWidth="0.8"/>
              <line x1="20" y1="64" x2="44" y2="64" stroke="white" strokeOpacity="0.15" strokeWidth="0.8"/>
              {/* 베이스 */}
              <rect x="14" y="77" width="36" height="6" rx="1.5" fill="#c4b090" opacity="0.65"/>
            </svg>
            <span className="text-xs text-[#9c8c84]">E · 빈티지 클래식</span>
          </div>

        </div>
      </section>

      {/* ─── 중앙 버튼 시안 ─── */}
      <section>
        <p className="text-xs tracking-widest text-[#9c8c84] mb-6">중앙 Scentch 버튼</p>
        <div className="flex flex-wrap gap-10 items-end">

          {/* 1: 골드 링 */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full" style={{background:"conic-gradient(from 180deg, #d4b896, #f0d9bc, #c4a878, #d4b896)", padding:"2px"}}>
                <div className="w-full h-full rounded-full flex items-center justify-center" style={{background:"linear-gradient(145deg,#3a2e2a,#1e1614)"}}>
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                    <path d="M13 4 C13 4 8 8 8 14 C8 17.3 10.2 19.8 13 20 C15.8 19.8 18 17.3 18 14 C18 8 13 4 13 4Z" fill="white" fillOpacity="0.85"/>
                    <circle cx="13" cy="14" r="2.5" fill="#3a2e2a"/>
                    <circle cx="18" cy="7" r="1.2" fill="white" fillOpacity="0.6"/>
                    <circle cx="20" cy="10" r="0.8" fill="white" fillOpacity="0.4"/>
                    <circle cx="19" cy="5" r="0.7" fill="white" fillOpacity="0.35"/>
                  </svg>
                </div>
              </div>
            </div>
            <span className="text-[10px] tracking-widest text-[#9c8c84]">SCENTCH</span>
            <span className="text-xs text-[#b0a09a]">① 골드 링</span>
          </div>

          {/* 2: 무광 필 */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{background:"linear-gradient(145deg,#4a3e3a 0%,#2a1e1a 100%)", boxShadow:"0 6px 24px rgba(58,46,42,0.5), inset 0 1px 0 rgba(255,255,255,0.08)"}}>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect x="9" y="15" width="10" height="10" rx="2.5" fill="white" fillOpacity="0.9"/>
                <rect x="11" y="12" width="6" height="4" rx="1" fill="white" fillOpacity="0.7"/>
                <rect x="11" y="9" width="6" height="4" rx="1.5" fill="white" fillOpacity="0.5"/>
                <circle cx="21" cy="10" r="1.3" fill="white" fillOpacity="0.65"/>
                <circle cx="23" cy="13" r="0.9" fill="white" fillOpacity="0.45"/>
                <circle cx="22" cy="7.5" r="0.8" fill="white" fillOpacity="0.4"/>
                <circle cx="19.5" cy="7" r="1" fill="white" fillOpacity="0.5"/>
              </svg>
            </div>
            <span className="text-[10px] tracking-widest text-[#9c8c84]">SCENTCH</span>
            <span className="text-xs text-[#b0a09a]">② 무광 딥브라운</span>
          </div>

          {/* 3: 글로우 그라디언트 */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 rounded-full blur-lg opacity-50" style={{background:"radial-gradient(circle, #d4a898 0%, transparent 70%)", transform:"scale(1.5)"}}/>
              <div className="relative w-16 h-16 rounded-full flex items-center justify-center"
                style={{background:"linear-gradient(135deg,#7a5a50 0%,#3a2018 60%,#2a1810 100%)", boxShadow:"0 8px 28px rgba(80,40,30,0.55), inset 0 1.5px 0 rgba(255,255,255,0.14), inset 0 -1px 0 rgba(0,0,0,0.3)"}}>
                <div className="absolute top-2 left-3.5 w-7 h-2 rounded-full opacity-15" style={{background:"linear-gradient(180deg,white,transparent)"}}/>
                <svg width="27" height="27" viewBox="0 0 27 27" fill="none">
                  <ellipse cx="13" cy="20" rx="5.5" ry="4" fill="white" fillOpacity="0.88"/>
                  <rect x="11" y="14" width="4" height="7" rx="0.5" fill="white" fillOpacity="0.7"/>
                  <rect x="10.5" y="11" width="6" height="4" rx="1" fill="white" fillOpacity="0.6"/>
                  <rect x="11" y="8.5" width="5" height="3.5" rx="1.2" fill="white" fillOpacity="0.45"/>
                  <circle cx="21" cy="9.5" r="1.4" fill="white" fillOpacity="0.7"/>
                  <circle cx="23" cy="13" r="1" fill="white" fillOpacity="0.5"/>
                  <circle cx="22.5" cy="6.5" r="0.85" fill="white" fillOpacity="0.45"/>
                  <circle cx="19" cy="6.5" r="1.1" fill="white" fillOpacity="0.55"/>
                  <circle cx="24" cy="10.5" r="0.65" fill="white" fillOpacity="0.35"/>
                </svg>
              </div>
            </div>
            <span className="text-[10px] tracking-widest text-[#9c8c84]">SCENTCH</span>
            <span className="text-xs text-[#b0a09a]">③ 글로우 그라디언트</span>
          </div>

          {/* 4: 필 + 텍스트 */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center gap-0.5"
              style={{background:"linear-gradient(145deg,#5a4840,#2e1e18)", boxShadow:"0 6px 20px rgba(46,30,24,0.5), inset 0 1px 0 rgba(255,255,255,0.1)"}}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2 C10 2 5.5 6 5.5 11 C5.5 14 7.5 16.5 10 16.5 C12.5 16.5 14.5 14 14.5 11 C14.5 6 10 2 10 2Z" fill="white" fillOpacity="0.85"/>
              </svg>
              <span style={{fontSize:"7px", letterSpacing:"0.15em", color:"rgba(255,255,255,0.7)", fontWeight:500}}>SCT</span>
            </div>
            <span className="text-[10px] tracking-widest text-[#9c8c84]">SCENTCH</span>
            <span className="text-xs text-[#b0a09a]">④ 라운드 스퀘어</span>
          </div>

          {/* 5: 투명 글래스 */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border-2 border-[#3a2e2a]" style={{background:"rgba(250,248,245,0.7)", backdropFilter:"blur(4px)"}}/>
              <div className="absolute inset-0 rounded-full flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M14 3 C14 3 9 8 9 14.5 C9 18.2 11.3 21 14 21.2 C16.7 21 19 18.2 19 14.5 C19 8 14 3 14 3Z" fill="#3a2e2a" fillOpacity="0.75"/>
                  <circle cx="14" cy="14.5" r="2.5" fill="white"/>
                  <circle cx="19.5" cy="8" r="1.2" fill="#3a2e2a" fillOpacity="0.5"/>
                  <circle cx="21" cy="11" r="0.9" fill="#3a2e2a" fillOpacity="0.4"/>
                  <circle cx="21" cy="5.5" r="0.8" fill="#3a2e2a" fillOpacity="0.35"/>
                </svg>
              </div>
            </div>
            <span className="text-[10px] tracking-widest text-[#3a2e2a]">SCENTCH</span>
            <span className="text-xs text-[#b0a09a]">⑤ 글래스모픽</span>
          </div>

        </div>
      </section>
    </main>
  );
}
