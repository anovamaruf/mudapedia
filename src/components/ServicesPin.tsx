"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    title: "Solana & EVM Token Launch",
    desc: "Pembuatan token Web3, smart contract audited, integrasi Raydium/Uniswap, dan setup liquidity awal.",
  },
  {
    title: "Market Making & Liquidity Management",
    desc: "Manajemen alokasi likuiditas, kontrol grafik token, dan strategi pemeliharaan harga pasar terstruktur.",
  },
  {
    title: "Whitepaper & Tokenomics Design",
    desc: "Penyusunan dokumen whitepaper standar internasional, simulasi tokenomik, dan roadmap proyek.",
  },
  {
    title: "Community & Crypto Marketing",
    desc: "Pembangunan basis komunitas Telegram/Twitter (X), kampanye influencer Web3, dan publikasi media.",
  },
];

export default function ServicesPin() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".service-card");
    
    gsap.from(cards, {
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
      },
    });
  }, { scope: containerRef });

  return (
    <section
      id="services"
      ref={containerRef}
      className="py-24 px-6 max-w-7xl mx-auto w-full"
    >
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          SOLUSI <span className="text-[#00d2ff]">UNGGULAN KAMI</span>
        </h2>
        <p className="text-slate-400 mt-4 max-w-xl">
          Rangkaian layanan terintegrasi PT Mudapedia Digital Indonesia untuk pengembangan ekosistem Web3 & Digital.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICES.map((s, idx) => (
          <div
            key={idx}
            className="service-card p-8 rounded-2xl bg-[#121620] border border-white/10 hover:border-[#00d2ff]/50 transition-all duration-300 hover:-translate-y-2"
          >
            <span className="text-[#00d2ff] font-mono text-sm font-bold">0{idx + 1}</span>
            <h3 className="text-xl md:text-2xl font-bold mt-2 text-white">
              {s.title}
            </h3>
            <p className="text-slate-400 mt-3 text-sm md:text-base leading-relaxed">
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}