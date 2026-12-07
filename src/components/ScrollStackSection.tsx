"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import FlipCard from "./FlipCard";
import { Zap, Lock, Activity, Settings, Layers, Cpu } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollStackSection() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const [isFlipped, setIsFlipped] = useState(false);

  useGSAP(
    () => {
      const cards = cardsRef.current.filter(Boolean);
      if (!cards.length || !triggerRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=620%",
          pin: true,
          scrub: 1.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setIsFlipped((prev) => {
              if (!prev && self.progress >= 0.24) return true;
              if (prev && self.progress <= 0.15) return false;
              return prev;
            });
          },
        },
      });

      // FASE 1: FlipCard + jeda scroll sebelum kartu 2 masuk
      tl.to(cards[0], { duration: 1.6, ease: "none" });
      tl.to(cards[0], { duration: 1.4, ease: "none" });

      // FASE 2: Kartu 2 meluncur masuk
      if (cards[1]) {
        tl.fromTo(
          cards[1],
          { xPercent: 100, opacity: 0, scale: 0.95 },
          { xPercent: 0, opacity: 1, scale: 1, ease: "power1.inOut", duration: 1.4 }
        );
        tl.to(
          cards[0],
          { scale: 0.94, opacity: 0.2, ease: "power1.inOut", duration: 1.4 },
          "<"
        );
        tl.to(cards[1], { duration: 1.5, ease: "none" });
      }

      // FASE 3: Kartu 3 meluncur masuk
      if (cards[2]) {
        tl.fromTo(
          cards[2],
          { xPercent: 100, opacity: 0, scale: 0.95 },
          { xPercent: 0, opacity: 1, scale: 1, ease: "power1.inOut", duration: 1.4 }
        );
        tl.to(
          cards[1],
          { scale: 0.94, opacity: 0.2, ease: "power1.inOut", duration: 1.4 },
          "<"
        );
        tl.to(cards[2], { duration: 1.6, ease: "none" });
      }
    },
    { scope: triggerRef }
  );

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section
      ref={triggerRef}
      className="relative w-full h-[100dvh] bg-[#0a0c10] text-white overflow-x-clip overflow-y-hidden flex items-center justify-center py-4 sm:py-8"
    >
      <div className="relative w-full max-w-6xl h-[84dvh] sm:h-[82vh] px-3 sm:px-6 flex items-center justify-center">
        {/* KARTU 1: FLIPCARD 3D */}
        <div
          ref={addToRefs}
          className="absolute inset-0 w-full h-full flex items-center justify-center z-10"
        >
          <div className="w-full h-full">
            <FlipCard
              flipped={isFlipped}
              axis="y"
              width={1100}
              height={600}
              radius={24}
              background="#121620"
              glare={false}
              glareOpacity={0}
              shadow={true}
              shadowColor="#000000"
              className="w-full h-full"
              front={
                <div className="w-full h-full p-5 sm:p-10 md:p-14 flex flex-col justify-between border border-white/15 rounded-2xl sm:rounded-3xl bg-[#121620] overflow-y-auto">
                  <div>
                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-4 sm:mb-6">
                      TENTANG KAMI
                    </h2>

                    <div className="space-y-4 sm:space-y-6 text-slate-200 max-w-4xl leading-relaxed text-xs sm:text-base md:text-lg font-light">
                      <div>
                        <h3 className="text-[#00d2ff] font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em] mb-1.5">
                          • VISI UTAMA
                        </h3>
                        <p className="text-slate-300">
                          Kami menjadi Perusahaan Digital Agency yang terdepan dalam membantu para pebisnis mengembangkan usahanya.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-[#00d2ff] font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em] mb-1.5">
                          • MISI STRATEGIS
                        </h3>
                        <p className="text-slate-300">
                          Memahami bahwa era digital telah membuka pintu menuju peluang yang tak terbatas, dan kami hadir sebagai solusi yang cerdas dan terpercaya untuk membantu Anda mengembangkan bisnis dalam dunia yang terus berubah. Sebagai perusahaan inovatif, kami menawarkan rangkaian layanan yang dirancang khusus untuk memenuhi kebutuhan bisnis modern.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[11px] sm:text-xs font-mono text-slate-400 pt-4 border-t border-white/10 mt-4">
                    <span>PT Mudapedia Digital Indonesia</span>
                    <span className="text-[#00d2ff] font-bold">
                      Scroll untuk Membalik Kartu →
                    </span>
                  </div>
                </div>
              }
              back={
                <div className="w-full h-full p-5 sm:p-10 md:p-14 flex flex-col justify-between border border-[#00d2ff]/30 rounded-2xl sm:rounded-3xl bg-[#151a26] overflow-y-auto">
                  <div>
                    <h2 className="text-xl sm:text-3xl md:text-4xl font-black uppercase text-white mb-4 sm:mb-6 leading-tight">
                      KENAPA SIH HARUS MEMILIH MUDAPEDIA?
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between text-[#00d2ff] mb-1.5">
                          <Zap size={20} />
                          <span className="text-[11px] font-mono font-bold text-slate-400">
                            01
                          </span>
                        </div>
                        <h4 className="font-bold text-white text-xs sm:text-base">
                          Teknologi Terdepan
                        </h4>
                        <p className="text-[11px] sm:text-sm text-slate-300 mt-1">
                          Arsitektur Blockchain &amp; Web3 mutakhir.
                        </p>
                      </div>

                      <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between text-[#00d2ff] mb-1.5">
                          <Lock size={20} />
                          <span className="text-[11px] font-mono font-bold text-slate-400">
                            02
                          </span>
                        </div>
                        <h4 className="font-bold text-white text-xs sm:text-base">
                          Aman &amp; Terpercaya
                        </h4>
                        <p className="text-[11px] sm:text-sm text-slate-300 mt-1">
                          Sistem keamanan berlapis smart contract.
                        </p>
                      </div>

                      <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between text-[#00d2ff] mb-1.5">
                          <Activity size={20} />
                          <span className="text-[11px] font-mono font-bold text-slate-400">
                            03
                          </span>
                        </div>
                        <h4 className="font-bold text-white text-xs sm:text-base">
                          Performa Optimal
                        </h4>
                        <p className="text-[11px] sm:text-sm text-slate-300 mt-1">
                          Infrastruktur server berkecepatan tinggi.
                        </p>
                      </div>

                      <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between text-[#00d2ff] mb-1.5">
                          <Settings size={20} />
                          <span className="text-[11px] font-mono font-bold text-slate-400">
                            04
                          </span>
                        </div>
                        <h4 className="font-bold text-white text-xs sm:text-base">
                          Solusi Kustom
                        </h4>
                        <p className="text-[11px] sm:text-sm text-slate-300 mt-1">
                          Disesuaikan dengan skala spesifik proyek.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[11px] sm:text-xs font-mono text-slate-400 pt-3 border-t border-white/10 mt-4">
                    <span>PT Mudapedia Digital Indonesia</span>
                    <span className="text-[#00d2ff] font-bold">
                      Lanjut Scroll ke Kartu Berikutnya ↓
                    </span>
                  </div>
                </div>
              }
            />
          </div>
        </div>

        {/* KARTU 2: PAKET EKOSISTEM & TOKEN LAUNCH */}
        <div
          ref={addToRefs}
          className="absolute inset-0 w-full h-full p-5 sm:p-10 md:p-14 rounded-2xl sm:rounded-3xl bg-[#161b26] border border-[#00d2ff]/40 shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col justify-between z-20 overflow-y-auto"
        >
          <div>
            <h3 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
              Paket Ekosistem &amp; Token Launch
            </h3>
            <p className="text-slate-300 mt-2.5 sm:mt-3 max-w-3xl text-xs sm:text-base font-light leading-relaxed">
              Solusi terstruktur untuk peluncuran token, penyusunan tokenomics, persiapan likuiditas awal, serta pengembangan ekosistem proyek Web3.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-5 sm:mt-6">
              <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
                <h4 className="text-base sm:text-xl font-bold text-[#00d2ff]">
                  Paket Starter Web3
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Cocok untuk peluncuran awal token dan MVP dengan alur deployment yang jelas serta terverifikasi.
                </p>
                <ul className="space-y-1 text-[11px] sm:text-sm text-slate-200 pt-2 border-t border-white/10">
                  <li>• Smart contract token (Solana/EVM) + uji testnet &amp; verifikasi explorer</li>
                  <li>• Setup pool likuiditas awal &amp; struktur dasar tokenomics</li>
                  <li>• Landing page proyek + handover penuh source code &amp; dokumentasi</li>
                </ul>
              </div>

              <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
                <h4 className="text-base sm:text-xl font-bold text-[#9d4edd]">
                  Paket Enterprise Full-Suite
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Untuk proyek berskala penuh yang membutuhkan kesiapan dokumen teknis, keamanan kontrak, dan ekspansi komunitas.
                </p>
                <ul className="space-y-1 text-[11px] sm:text-sm text-slate-200 pt-2 border-t border-white/10">
                  <li>• Penyusunan whitepaper teknis &amp; arsitektur tokenomics/vesting</li>
                  <li>• Koordinasi security review / audit smart contract &amp; kesiapan launch</li>
                  <li>• Kampanye media komunitas global + post-launch technical support</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-3 sm:pt-4 border-t border-white/10 text-[11px] sm:text-xs font-mono text-slate-400 mt-4">
            - PT Mudapedia Digital Indonesia Web3 Solutions
          </div>
        </div>

        {/* KARTU 3: FONDASI TEKNOLOGI & KEAMANAN */}
        <div
          ref={addToRefs}
          className="absolute inset-0 w-full h-full p-5 sm:p-10 md:p-14 rounded-2xl sm:rounded-3xl bg-[#151924] border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col justify-between z-30 overflow-y-auto"
        >
          <div>
            <h3 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
              Fondasi Teknologi &amp; Keamanan
            </h3>
            <p className="text-slate-300 mt-2.5 sm:mt-4 max-w-3xl text-xs sm:text-base font-light leading-relaxed">
              Standar rekayasa inti yang menjadi pijakan PT Mudapedia Digital Indonesia dalam menjaga keandalan, integritas data, dan kesiapan skala sistem.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-5 sm:mt-8">
              <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10">
                <Cpu className="text-[#00d2ff] mb-2 sm:mb-3" size={24} />
                <h4 className="font-bold text-white text-sm sm:text-base">
                  Sistem Terdistribusi
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
                  Arsitektur modular yang dirancang agar tetap stabil saat beban trafik meningkat.
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10">
                <Lock className="text-[#00d2ff] mb-2 sm:mb-3" size={24} />
                <h4 className="font-bold text-white text-sm sm:text-base">
                  Keamanan &amp; Audit
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
                  Evaluasi celah dan pengendalian akses berlapis sebelum sistem digunakan produksi.
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10">
                <Layers className="text-[#00d2ff] mb-2 sm:mb-3" size={24} />
                <h4 className="font-bold text-white text-sm sm:text-base">
                  Kesiapan Skalabilitas
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
                  Struktur siap dikembangkan mengikuti pertumbuhan fitur dan kebutuhan bisnis.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 sm:pt-6 border-t border-white/10 text-[11px] sm:text-xs font-mono text-slate-400 mt-4">
            - PT Mudapedia Digital Indonesia Core Standards
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-28 bg-gradient-to-b from-transparent to-[#0a0c10] z-40" />
    </section>
  );
}