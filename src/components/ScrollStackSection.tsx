"use client";
import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import FlipCard from "./FlipCard";
import { ShieldCheck, Zap, Lock, Activity, Settings, Headset } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollStackSection() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const [isFlipped, setIsFlipped] = useState(false);

  useGSAP(() => {
    const cards = cardsRef.current.filter(Boolean);

    // Timeline GSAP Pinning dengan Alur Transisi Rapi (3 Fase)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top top",
        end: "+=300%", // Memberikan area scroll yang panjang untuk 3 fase
        pin: true,
        scrub: 1, // Smooth scrub
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          // Total progress 0.0 s/d 1.0 dibagi 3 fase (karena ada 3 animasi di timeline)
          // Fase 1 (FlipCard) terjadi di progress 0.0 s/d 0.33
          // Kita picu flip di titik 0.15 (tengah-tengah Fase 1) agar selesai sebelum Fase 2
          if (self.progress > 0.15) {
            setIsFlipped(true);
          } else {
            setIsFlipped(false);
          }
        },
      },
    });

    // FASE 1: Jeda Waktu untuk Animasi FlipCard (Tidak ada slide dari kanan dulu)
    tl.to(cards[0], { duration: 1 }); // Dummy tween untuk menahan timeline selama Fase 1

    // FASE 2: Kartu 2 (Paket Ekosistem) Meluncur Masuk
    tl.fromTo(
      cards[1],
      { xPercent: 100, opacity: 0, scale: 0.9 },
      { xPercent: 0, opacity: 1, scale: 1, ease: "power2.out", duration: 1 }
    );
    tl.to(
      cards[0], // Kartu 1 mengecil dan redup
      { scale: 0.92, opacity: 0.2, ease: "power2.out", duration: 1 },
      "<"
    );

    // FASE 3: Kartu 3 (Tim Kami) Meluncur Masuk
    tl.fromTo(
      cards[2],
      { xPercent: 100, opacity: 0, scale: 0.9 },
      { xPercent: 0, opacity: 1, scale: 1, ease: "power2.out", duration: 1 }
    );
    tl.to(
      cards[1], // Kartu 2 mengecil dan redup
      { scale: 0.92, opacity: 0.2, ease: "power2.out", duration: 1 },
      "<"
    );

  }, { scope: triggerRef });

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section ref={triggerRef} className="relative w-full h-screen bg-[#0a0c10] text-white overflow-hidden flex items-center justify-center">
      
      {/* Container Responsif untuk Kartu Melayang */}
      <div className="relative w-full max-w-5xl h-[82vh] md:h-[75vh] px-4 flex items-center justify-center">

        {/* KARTU 1: FLIPCARD 3D (Z-INDEX 10) */}
        <div
          ref={addToRefs}
          className="absolute inset-0 w-full h-full flex items-center justify-center z-10"
        >
          <div className="w-full h-full">
            <FlipCard
              flipped={isFlipped}
              axis="y"
              width={1000}
              height={550}
              radius={24}
              background="#121620"
              glare={true}
              glareOpacity={0.2}
              shadow={true}
              shadowColor="#000000"
              className="w-full h-full"
              
              /* SISI DEPAN: TENTANG KAMI */
              front={
                <div className="w-full h-full p-6 md:p-10 flex flex-col justify-between border border-white/10 rounded-3xl bg-[#121620]/95 backdrop-blur-xl overflow-y-auto">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-4">
                      <span className="w-2 h-2 rounded-full bg-[#00d2ff]" />
                      <span className="text-xs font-medium text-slate-300">Profil Perusahaan</span>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#00d2ff]/10 border border-[#00d2ff]/30 flex items-center justify-center text-[#00d2ff]">
                        <ShieldCheck size={24} />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                        TENTANG KAMI
                      </h2>
                    </div>

                    <div className="space-y-4 text-slate-300 max-w-3xl leading-relaxed text-xs md:text-sm">
                      <div>
                        <h3 className="text-[#00d2ff] font-bold text-[11px] uppercase tracking-widest mb-1">• VISI</h3>
                        <p className="text-slate-400">
                          Kami menjadi Perusahaan Digital Agency yang terdepan dalam membantu para pebisnis mengembangkan usahanya.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-[#00d2ff] font-bold text-[11px] uppercase tracking-widest mb-1">• MISI</h3>
                        <p className="text-slate-400">
                          Memahami bahwa era digital telah membuka pintu menuju peluang yang tak terbatas, dan kami hadir sebagai solusi yang cerdas dan terpercaya untuk membantu Anda mengembangkan bisnis dalam dunia yang terus berubah.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-4 border-t border-white/10 mt-4">
                    <span>PT Mudapedia Digital Indonesia</span>
                    <span className="text-[#00d2ff] font-mono animate-pulse">Scroll untuk Flip →</span>
                  </div>
                </div>
              }

              /* SISI BELAKANG: KEUNGGULAN (KENAPA HARUS MUDAPEDIA) */
              back={
                <div className="w-full h-full p-6 md:p-10 flex flex-col justify-between border border-[#00d2ff]/30 rounded-3xl bg-[#151a26]/95 backdrop-blur-xl overflow-y-auto">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00d2ff]/30 bg-[#00d2ff]/10 mb-3">
                      <span className="w-2 h-2 rounded-full bg-[#00d2ff]" />
                      <span className="text-xs font-medium text-[#00d2ff]">Keunggulan Utama</span>
                    </div>

                    <h2 className="text-xl md:text-2xl font-black uppercase text-white mb-4">
                      KENAPA SIH HARUS MEMILIH MUDAPEDIA?
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                        <div className="flex items-center justify-between text-[#00d2ff] mb-1">
                          <Zap size={18} />
                          <span className="text-[10px] font-mono font-bold text-slate-500">01</span>
                        </div>
                        <h4 className="font-bold text-white text-xs">Teknologi Terdepan</h4>
                        <p className="text-[11px] text-slate-400 mt-0.5">Arsitektur Blockchain & Web3 terbaru.</p>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                        <div className="flex items-center justify-between text-[#00d2ff] mb-1">
                          <Lock size={18} />
                          <span className="text-[10px] font-mono font-bold text-slate-500">02</span>
                        </div>
                        <h4 className="font-bold text-white text-xs">Aman & Terpercaya</h4>
                        <p className="text-[11px] text-slate-400 mt-0.5">Sistem keamanan berlapis smart contract.</p>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                        <div className="flex items-center justify-between text-[#00d2ff] mb-1">
                          <Activity size={18} />
                          <span className="text-[10px] font-mono font-bold text-slate-500">03</span>
                        </div>
                        <h4 className="font-bold text-white text-xs">Performa Optimal</h4>
                        <p className="text-[11px] text-slate-400 mt-0.5">Infrastruktur berkecepatan tinggi.</p>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                        <div className="flex items-center justify-between text-[#00d2ff] mb-1">
                          <Settings size={18} />
                          <span className="text-[10px] font-mono font-bold text-slate-500">04</span>
                        </div>
                        <h4 className="font-bold text-white text-xs">Solusi Kustom</h4>
                        <p className="text-[11px] text-slate-400 mt-0.5">Dirancang spesifik mengikuti skala proyek.</p>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 mt-3">
                      <div className="flex items-center justify-between text-[#00d2ff]">
                        <div className="flex items-center gap-2">
                          <Headset size={16} />
                          <h4 className="font-bold text-white text-xs">Support 24/7</h4>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-slate-500">05</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-3 border-t border-white/10 mt-3">
                    <span>• PT Mudapedia Digital Indonesia</span>
                    <span className="text-[#00d2ff] font-mono animate-pulse">Lanjut Scroll →</span>
                  </div>
                </div>
              }
            />
          </div>
        </div>

        {/* KARTU 2: PAKET EKOSISTEM (Z-INDEX 20) */}
        <div
          ref={addToRefs}
          className="absolute inset-0 w-full h-full p-6 md:p-10 rounded-3xl bg-[#161b26]/95 backdrop-blur-xl border border-[#00d2ff]/40 shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex flex-col justify-between z-20"
        >
          <div>
            <span className="text-xs font-mono font-bold tracking-widest text-[#00d2ff] uppercase">
              02 // PACKAGES
            </span>
            <h3 className="text-2xl md:text-4xl font-extrabold text-white mt-2">
              Paket Ekosistem & Token Launch
            </h3>
            <p className="text-slate-400 mt-3 max-w-2xl text-xs md:text-sm">
              Solusi end-to-end terstruktur untuk meluncurkan aset kripto, manajemen koin, serta pemasaran terarah.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-lg font-bold text-[#00d2ff]">Paket Starter Web3</h4>
                <p className="text-xs text-slate-300 mt-2">
                  Pembuatan smart contract token (Solana/EVM), setup pool likuiditas awal, serta landing page profesional.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-lg font-bold text-[#8a2be2]">Paket Enterprise Full-Suite</h4>
                <p className="text-xs text-slate-300 mt-2">
                  Penyusunan Whitepaper teknis, manajemen market making, audit smart contract, dan kampanye media komunitas.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 text-xs text-slate-400">
            • PT Mudapedia Digital Indonesia Web3 Solutions
          </div>
        </div>

        {/* KARTU 3: TIM KAMI (Z-INDEX 30) */}
        <div
          ref={addToRefs}
          className="absolute inset-0 w-full h-full p-6 md:p-10 rounded-3xl bg-[#1a1528]/95 backdrop-blur-xl border border-[#8a2be2]/40 shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex flex-col justify-between z-30"
        >
          <div>
            <span className="text-xs font-mono font-bold tracking-widest text-[#8a2be2] uppercase">
              03 // OUR TEAM
            </span>
            <h3 className="text-2xl md:text-4xl font-extrabold text-white mt-2">
              Tim Pengembang & Strategis
            </h3>
            <p className="text-slate-400 mt-3 max-w-2xl text-xs md:text-sm">
              Diperkuat oleh jajaran teknisi blockchain, smart contract engineer, serta praktisi pemasaran digital berdedikasi tinggi di Banyuwangi, Jawa Timur.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white text-sm">Blockchain Engineer</h4>
                <p className="text-xs text-[#00d2ff] mt-1">Solana & Rust Specialist</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white text-sm">Fullstack Developer</h4>
                <p className="text-xs text-[#00d2ff] mt-1">Next.js & GSAP Expert</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white text-sm">Crypto Marketer</h4>
                <p className="text-xs text-[#8a2be2] mt-1">Community Growth Manager</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 text-xs text-slate-400">
            • PT Mudapedia Digital Indonesia Core Team
          </div>
        </div>

      </div>

    </section>
  );
}