"use client";

import ShowroomBronze from "./ShowroomBronze";
import ShowroomSilver from "./ShowroomSilver";
import ShowroomGold from "./ShowroomGold";
import ShowroomPlatinum from "./ShowroomPlatinum";
import ShowroomStepped from "./ShowroomStepped";
import UserCustomShowroom from "./UserCustomShowroom";
import type { ShowroomBottle } from "./ShowroomBronze";

const mockBottles: ShowroomBottle[] = [
  { id: "1",  color: "#C2A176", name: "SANTAL 33",        brand: "Le Labo",          family: "Woody"   },
  { id: "2",  color: "#111111", name: "NO. 5",            brand: "Chanel",           family: "Floral"  },
  { id: "3",  color: "#E8E4E0", name: "SAUVAGE",          brand: "Dior",             family: "Fresh"   },
  { id: "4",  color: "#D4AF37", name: "GYPSY WATER",      brand: "Byredo",           family: "Woody"   },
  { id: "5",  color: "#C8B8A8", name: "PHILOSYKOS",       brand: "Diptyque",         family: "Green"   },
  { id: "6",  color: "#c09820", name: "BACCARAT ROUGE 540", brand: "Maison Francis Kurkdjian", family: "Oriental" },
  { id: "7",  color: "#d4c0a0", name: "WOOD SAGE & SEA SALT", brand: "Jo Malone London", family: "Aquatic" },
  { id: "8",  color: "#8a7060", name: "TERRE D'HERMÈS",   brand: "Hermès",           family: "Woody"   },
  { id: "9",  color: "#c8a060", name: "AVENTUS",          brand: "Creed",            family: "Chypre"  },
  { id: "10", color: "#b0c8d0", name: "MOON DUST",        brand: "Byredo",           family: "Woody"   },
  { id: "11", color: "#d0b0c0", name: "LA VIE EST BELLE", brand: "Lancôme",          family: "Floral"  },
  { id: "12", color: "#a09080", name: "BLACK ORCHID",     brand: "Tom Ford",         family: "Oriental"},
];

export default function ShowroomDemoPage() {
  return (
    <div className="min-h-screen bg-[#F9F8F6] py-20 px-4 md:px-10 overflow-x-hidden">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-24 space-y-4">
          <h1 className="text-4xl md:text-5xl font-serif tracking-[0.2em] text-[#111] uppercase leading-tight">
            Digital Flagship
          </h1>
          <div className="w-12 h-[1px] bg-[#C2A176] mx-auto" />
          <p className="text-xs tracking-[0.4em] text-[#C2A176] uppercase">
            Curated Luxury Experience
          </p>
        </header>

        <main className="space-y-32">
          {/* AI 생성 이미지를 활용한 계단식 진열장 */}
          <section className="space-y-8">
            <h2 className="text-[10px] tracking-[0.5em] text-[#111]/30 uppercase text-center italic font-serif">Tier 00 — Acrylic Stepped Stand (Generated)</h2>
            <ShowroomStepped bottles={mockBottles} />
          </section>

          {/* 사용자가 직접 업로드하고 위치를 지정하는 쇼룸 */}
          <section className="space-y-8">
            <h2 className="text-[10px] tracking-[0.5em] text-[#111]/30 uppercase text-center italic font-serif">Tier 00 — Custom Showroom (User Defined)</h2>
            <UserCustomShowroom userImageUrl="https://placehold.co/800x300/F4F4F4/666666?text=Custom+Shelf+Background" bottles={mockBottles} />
          </section>

          {/* 슬라이딩 기능은 추후 사용을 위해 주석 처리 */}
          {/* <section className="space-y-8">
            <ShowroomPlatinum bottles={mockBottles} />
          </section> */}

          <section className="space-y-8">
            <h2 className="text-[10px] tracking-[0.5em] text-[#111]/30 uppercase text-center italic font-serif">Tier 04 — Gold Vault (Security Case)</h2>
            <ShowroomGold bottles={mockBottles} />
          </section>

          <section className="space-y-8">
            <h2 className="text-[10px] tracking-[0.5em] text-[#111]/30 uppercase text-center italic font-serif">Tier 03 — Silver Gallery (Glass & Spotlight)</h2>
            <ShowroomSilver bottles={mockBottles} />
          </section>

          <section className="space-y-8">
            <h2 className="text-[10px] tracking-[0.4em] text-[#111]/30 uppercase text-center italic font-serif">Tier 02 — Bronze Acrylic (AI Generated)</h2>
            <ShowroomBronze bottles={mockBottles} />
          </section>
        </main>
      </div>
    </div>
  );
}