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

  useGSAP(() => {
    const cards = cardsRef.current.filter(Boolean);

    // Timeline GSAP Pinning dengan Alur Transisi Lebih Santai & Jeda Antar Scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top top",
        end: "+=620%",
        pin: true,
        scrub: 2.2,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (self.progress > 0.2) {
            setIsFlipped(true);
          } else {
            setIsFlipped(false);
          }
        },
      },
    });

    // FASE 1: FlipCard + jeda scroll lebih lega sebelum kartu 2 masuk
    tl.to(cards[0], { duration: 1.6, ease: "none" });
    tl.to(cards[0], { duration: 1.4, ease: "none" }); // Jeda setelah flip

    // FASE 2: Kartu 2 (Paket Ekosistem) Meluncur Masuk Pelan + jeda scroll sebelum Kartu 3
    tl.fromTo(
      cards[1],
      { xPercent: 100, opacity: 0, scale: 0.9 },
      { xPercent: 0, opacity: 1, scale: 1, ease: "power1.inOut", duration: 1.4 }
    );
    tl.to(
      cards[0],
      { scale: 0.92, opacity: 0.2, ease: "power1.inOut", duration: 1.4 },
      "<"
    );
    tl.to(cards[1], { duration: 1.5, ease: "none" }); // Jeda scroll di Kartu 2 sebelum ke Kartu 3

    // FASE 3: Kartu 3 (Solusi Web3 & Smart Contract) Meluncur Masuk Pelan + jeda scroll sebelum ServicesSection
    tl.fromTo(
      cards[2],
      { xPercent: 100, opacity: 0, scale: 0.9 },
      { xPercent: 0, opacity: 1, scale: 1, ease: "power1.inOut", duration: 1.4 }
    );
    tl.to(
      cards[1],
      { scale: 0.92, opacity: 0.2, ease: "power1.inOut", duration: 1.4 },
      "<"
    );
    tl.to(cards[2], { duration: 1.6, ease: "none" }); // Jeda scroll di Kartu 3 sebelum lepas ke ServicesSection

  }, { scope: triggerRef });

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section ref={triggerRef} className="relative w-full h-screen bg-[#0a0c10] text-white overflow-hidden flex items-center justify-center">
      
      {/* Container Responsif untuk Kartu Melayang dengan White Space Luas */}
      <div className="relative w-full max-w-6xl h-[85vh] md:h-[80vh] px-6 flex items-center justify-center">

        {/* KARTU 1: FLIPCARD 3D (TENTANG KAMI & KEUNGGULAN) */}
        <div ref={addToRefs} className="absolute inset-0 w-full h-full flex items-center justify-center z-10">
          <div className="w-full h-full">
            <FlipCard
              flipped={isFlipped}
              axis="y"
              width={1100}
              height={600}
              radius={28}
              background="#121620"
              glare={false}
              glareOpacity={0}
              shadow={true}
              shadowColor="#000000"
              className="w-full h-full"
              
              /* SISI DEPAN */
              front={
                <div className="w-full h-full p-8 md:p-14 flex flex-col justify-between border border-white/15 rounded-3xl bg-[#121620]/95 backdrop-blur-2xl overflow-y-auto">
                  <div>

                    <div className="flex items-center gap-4 mb-6">
                      
                      <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
                        TENTANG KAMI
                      </h2>
                    </div>

                    <div className="space-y-6 text-slate-200 max-w-4xl leading-relaxed text-sm md:text-lg font-light">
                      <div>
                        <h3 className="text-[#00d2ff] font-bold text-xs uppercase tracking-[0.25em] mb-2">• VISI UTAMA</h3>
                        <p className="text-slate-300">
                          Kami menjadi Perusahaan Digital Agency yang terdepan dalam membantu para pebisnis mengembangkan usahanya.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-[#00d2ff] font-bold text-xs uppercase tracking-[0.25em] mb-2">• MISI STRATEGIS</h3>
                        <p className="text-slate-300">
                          Memahami bahwa era digital telah membuka pintu menuju peluang yang tak terbatas, dan kami hadir sebagai solusi yang cerdas dan terpercaya untuk membantu Anda mengembangkan bisnis dalam dunia yang terus berubah. Sebagai perusahaan inovatif, kami menawarkan rangkaian layanan yang dirancang khusus untuk memenuhi kebutuhan bisnis modern.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-6 border-t border-white/10 mt-6">
                    <span>PT Mudapedia Digital Indonesia</span>
                    <span className="text-[#00d2ff] font-bold animate-pulse">Scroll untuk Membalik Kartu →</span>
                  </div>
                </div>
              }

              /* SISI BELAKANG */
              back={
                <div className="w-full h-full p-8 md:p-14 flex flex-col justify-between border border-[#00d2ff]/30 rounded-3xl bg-[#151a26]/95 backdrop-blur-2xl overflow-y-auto">
                  <div>

                    <h2 className="text-2xl md:text-4xl font-black uppercase text-white mb-6">
                      KENAPA SIH HARUS MEMILIH MUDAPEDIA?
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between text-[#00d2ff] mb-2">
                          <Zap size={22} />
                          <span className="text-xs font-mono font-bold text-slate-400">01</span>
                        </div>
                        <h4 className="font-bold text-white text-sm md:text-base">Teknologi Terdepan</h4>
                        <p className="text-xs md:text-sm text-slate-300 mt-1">Arsitektur Blockchain & Web3 mutakhir.</p>
                      </div>

                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between text-[#00d2ff] mb-2">
                          <Lock size={22} />
                          <span className="text-xs font-mono font-bold text-slate-400">02</span>
                        </div>
                        <h4 className="font-bold text-white text-sm md:text-base">Aman & Terpercaya</h4>
                        <p className="text-xs md:text-sm text-slate-300 mt-1">Sistem keamanan berlapis smart contract.</p>
                      </div>

                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between text-[#00d2ff] mb-2">
                          <Activity size={22} />
                          <span className="text-xs font-mono font-bold text-slate-400">03</span>
                        </div>
                        <h4 className="font-bold text-white text-sm md:text-base">Performa Optimal</h4>
                        <p className="text-xs md:text-sm text-slate-300 mt-1">Infrastruktur server berkecepatan tinggi.</p>
                      </div>

                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between text-[#00d2ff] mb-2">
                          <Settings size={22} />
                          <span className="text-xs font-mono font-bold text-slate-400">04</span>
                        </div>
                        <h4 className="font-bold text-white text-sm md:text-base">Solusi Kustom</h4>
                        <p className="text-xs md:text-sm text-slate-300 mt-1">Disesuaikan dengan skala spesifik proyek.</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-4 border-t border-white/10 mt-4">
                    <span> PT Mudapedia Digital Indonesia</span>
                    <span className="text-[#00d2ff] font-bold animate-pulse">Lanjut Scroll ke Kartu Berikutnya ↓</span>
                  </div>
                </div>
              }
            />
          </div>
        </div>

        {/* KARTU 2: PAKET EKOSISTEM */}
        <div ref={addToRefs} className="absolute inset-0 w-full h-full p-8 md:p-14 rounded-3xl bg-[#161b26]/95 backdrop-blur-2xl border border-[#00d2ff]/40 shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col justify-between z-20 overflow-y-auto">
          <div>
            <h3 className="text-3xl md:text-5xl font-extrabold text-white mt-1">
              Paket Ekosistem & Token Launch
            </h3>
            <p className="text-slate-300 mt-3 max-w-3xl text-sm md:text-base font-light leading-relaxed">
              Solusi terstruktur untuk peluncuran token, penyusunan tokenomics, persiapan likuiditas awal, serta pengembangan ekosistem proyek Web3.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="p-5 md:p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <h4 className="text-xl font-bold text-[#00d2ff]">Paket Starter Web3</h4>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                  Cocok untuk peluncuran awal token dan MVP dengan alur deployment yang jelas serta terverifikasi.
                </p>
                <ul className="space-y-1.5 text-xs md:text-sm text-slate-200 pt-2 border-t border-white/10">
                  <li>• Smart contract token (Solana/EVM) + uji testnet & verifikasi explorer</li>
                  <li>• Setup pool likuiditas awal & struktur dasar tokenomics</li>
                  <li>• Landing page proyek + handover penuh source code & dokumentasi</li>
                </ul>
              </div>

              <div className="p-5 md:p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <h4 className="text-xl font-bold text-[#8a2be2]">Paket Enterprise Full-Suite</h4>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                  Untuk proyek berskala penuh yang membutuhkan kesiapan dokumen teknis, keamanan kontrak, dan ekspansi komunitas.
                </p>
                <ul className="space-y-1.5 text-xs md:text-sm text-slate-200 pt-2 border-t border-white/10">
                  <li>• Penyusunan whitepaper teknis & arsitektur tokenomics/vesting</li>
                  <li>• Koordinasi security review / audit smart contract & kesiapan launch</li>
                  <li>• Kampanye media komunitas global + post-launch technical support</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 text-xs font-mono text-slate-400 mt-4">
            - PT Mudapedia Digital Indonesia Web3 Solutions
          </div>
        </div>

        {/* KARTU 3: FONDASI TEKNOLOGI & KEAMANAN */}
        <div ref={addToRefs} className="absolute inset-0 w-full h-full p-8 md:p-14 rounded-3xl bg-[#151924]/95 backdrop-blur-2xl border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col justify-between z-30">
          <div>
            <h3 className="text-3xl md:text-5xl font-extrabold text-white mt-3">
              Fondasi Teknologi & Keamanan
            </h3>
            <p className="text-slate-300 mt-4 max-w-3xl text-sm md:text-base font-light leading-relaxed">
              Standar rekayasa inti yang menjadi pijakan PT Mudapedia Digital Indonesia dalam menjaga keandalan, integritas data, dan kesiapan skala sistem.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <Cpu className="text-[#00d2ff] mb-3" size={28} />
                <h4 className="font-bold text-white text-base">Sistem Terdistribusi</h4>
                <p className="text-xs md:text-sm text-slate-300 mt-2">Arsitektur modular yang dirancang agar tetap stabil saat beban trafik meningkat.</p>
              </div>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <Lock className="text-[#00d2ff] mb-3" size={28} />
                <h4 className="font-bold text-white text-base">Keamanan & Audit</h4>
                <p className="text-xs md:text-sm text-slate-300 mt-2">Evaluasi celah dan pengendalian akses berlapis sebelum sistem digunakan produksi.</p>
              </div>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <Layers className="text-[#00d2ff] mb-3" size={28} />
                <h4 className="font-bold text-white text-base">Kesiapan Skalabilitas</h4>
                <p className="text-xs md:text-sm text-slate-300 mt-2">Struktur siap dikembangkan mengikuti pertumbuhan fitur dan kebutuhan bisnis.</p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-xs font-mono text-slate-400">
            - PT Mudapedia Digital Indonesia Core Standards
          </div>
        </div>

      </div>

      {/* Gradasi bawah halus agar menyatu ke ServicesSection tanpa garis terpotong */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#0a0c10] z-40" />

    </section>
  );
}