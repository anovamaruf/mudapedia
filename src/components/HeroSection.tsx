"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import GhostFibers from "./GhostFibers";
import DepthText from "./DepthText";
import SplitFlapText from "./SplitFlapText";
import StatsSection from "./StatsSection";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".hero-anim",
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        delay: 2.0,
      }
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 overflow-hidden bg-[#0a0c10] text-white pt-16 pb-12"
    >
      {/* Background Web3 Canvas Shader */}
      <div className="absolute inset-0 z-0 opacity-35 pointer-events-none">
        <GhostFibers
          lineColor="#00d2ff"
          glowColor="#3a7bd5"
          speed={0.12}
          scale={1.8}
          layers={3}
          brightness={1.4}
        />
      </div>

      {/* Konten Hero */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl">
        
        {/* Badge Resmi */}
        <div className="hero-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00d2ff]/30 bg-[#00d2ff]/5 backdrop-blur-md mb-6 shadow-[0_0_20px_rgba(0,210,255,0.15)]">
          <span className="text-xs md:text-sm font-semibold tracking-wide text-slate-200 uppercase">
            PT Mudapedia Digital Indonesia
          </span>
        </div>

        {/* Title Utama */}
        <div className="hero-anim my-2">
          <DepthText
            text="MUDAPEDIA"
            layers={30}
            depth={2.2}
            faceColor="#ffffff"
            depthColor="#00d2ff"
            tilt={10}
            pointerTracking={true}
            autoOrbit={true}
            fontSize="clamp(3.5rem, 11vw, 8rem)"
            fontWeight={900}
            shadow={true}
          />
        </div>

        {/* Sub-Headline (SplitFlapText) */}
        <div className="hero-anim flex flex-col items-center gap-2 md:gap-3 mt-6 max-w-4xl w-full">
          <SplitFlapText
            words={['', 'KECEPATAN DALAM INDUSTRI']}
            loop={false}
            cycleDelay={2400}
            flipDuration={0.06}
            stagger={0.02}
            textColor="#f8fafc"
            tileColor="#121620"
            fontSize="clamp(12px, 2.2vw, 22px)" 
            padTo={25} 
            tileRadius={4}
            gap={3}
            className="p-1"
          />
          
          <SplitFlapText
            words={['', 'WEB3, BLOCKCHAIN, DAN KRIPTO.']}
            loop={false}
            cycleDelay={2800}
            flipDuration={0.06}
            stagger={0.02}
            textColor="#00d2ff"
            tileColor="#121620"
            fontSize="clamp(12px, 2.2vw, 22px)"
            padTo={29}
            tileRadius={4}
            gap={3}
            className="p-1"
          />
        </div>

       {/* Area Bawah: Deskripsi & Stats berdampingan */}
        <div className="hero-anim flex flex-col md:flex-row items-center justify-between gap-8 mt-10 max-w-4xl w-full">
          
          {/* Teks Deskripsi Rata Kanan dengan ukuran yang diperbesar */}
          <p className="flex-1 text-lg md:text-xl text-slate-200 leading-relaxed font-normal text-right">
            Kami adalah perusahaan rintisan di jantung ekosistem desentralisasi—menggabungkan teknologi arsitektur Web3 dan kreativitas strategi untuk mengakselerasi pertumbuhan bisnis Anda.
          </p>

          {/* Stats Vertikal di sebelah kanan */}
          <div className="w-full md:w-auto shrink-0">
            <StatsSection />
          </div>

        </div>

        {/* Tombol CTA */}
        <div className="hero-anim mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="#services"
            className="px-8 py-4 rounded-full bg-[#00d2ff] text-[#0a0c10] font-bold transition-all hover:bg-[#00b8e6] hover:shadow-[0_0_30px_rgba(0,210,255,0.4)] hover:scale-105 active:scale-95 text-center"
          >
            Layanan Web3 Kami
          </a>
          <a
            href="https://wa.me/6285119836002"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white font-medium hover:bg-white/10 transition-all hover:border-white/40 hover:scale-105 active:scale-95 text-center"
          >
            Konsultasi WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}