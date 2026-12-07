"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import GhostFibers from "./GhostFibers";
import DepthText from "./DepthText";
import SplitFlapText from "./SplitFlapText";
import StatsSection from "./StatsSection";

// Disimpan dulu untuk dipindahkan ke section lain nantinya (belum ditampilkan di HeroSection)
const HERO_DESCRIPTION_DRAFT =
  "Kami adalah perusahaan rintisan di jantung ekosistem desentralisasi—menggabungkan teknologi arsitektur Web3 dan kreativitas strategi untuk mengakselerasi pertumbuhan bisnis Anda.";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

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

  void HERO_DESCRIPTION_DRAFT;

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-center items-center px-4 sm:px-12 md:px-20 overflow-x-clip bg-[#0a0c10] text-white pt-24 pb-20"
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
      <div className="relative z-10 flex flex-col items-center text-center max-w-6xl w-full mx-auto">
        
        {/* Badge Resmi */}
        <div className="hero-anim inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#00d2ff]/30 bg-[#00d2ff]/5 backdrop-blur-md mb-6 shadow-[0_0_25px_rgba(0,210,255,0.15)]">
          <img
            src="/mudapedia-logo.png"
            alt="PT Mudapedia Digital Indonesia"
            className="w-5 h-5 object-contain shrink-0"
          />
          <span className="text-xs sm:text-sm font-semibold tracking-widest text-slate-200 uppercase">
            PT Mudapedia Digital Indonesia
          </span>
        </div>

        {/* Title Utama: Diperbesar dan dipanjangkan agar kakinya memanjang */}
        <div className="hero-anim hero-title-stretched my-1 w-full max-w-full overflow-hidden flex justify-center">
          <DepthText
            text="MUDAPEDIA"
            layers={30}
            depth={2.2}
            faceColor="#ffffff"
            depthColor="#00d2ff"
            tilt={10}
            pointerTracking={false}
            autoOrbit={false}
            fontSize={isMobile ? "clamp(2.35rem, 11vw, 3.6rem)" : "clamp(5.5rem, 16.5vw, 14rem)"}
            fontWeight={900}
            shadow={true}
          />
        </div>

        {/* Area Bawah Title: Didekatkan ke title utama + tanpa kotak + Track Record menyamping */}
        <div className="hero-anim hero-clean-flap mt-4 md:mt-6 flex flex-col items-center w-full max-w-4xl">
          <div className="flex flex-col items-center gap-0 w-full">
            <SplitFlapText
              words={["", "KECEPATAN DALAM INDUSTRI"]}
              loop={false}
              cycleDelay={2400}
              flipDuration={0.06}
              stagger={0.02}
              textColor="#f8fafc"
              tileColor="transparent"
              fontSize="clamp(14px, 1.9vw, 20px)"
              padTo={24}
              tileRadius={0}
              gap={0}
              className="p-0"
            />

            <SplitFlapText
              words={["", "WEB3, BLOCKCHAIN, DAN KRIPTO."]}
              loop={false}
              cycleDelay={2800}
              flipDuration={0.06}
              stagger={0.02}
              textColor="#00d2ff"
              tileColor="transparent"
              fontSize="clamp(14px, 1.9vw, 20px)"
              padTo={28}
              tileRadius={0}
              gap={0}
              className="p-0"
            />
          </div>

          {/* Track Record menyamping (_ _ _) */}
          <div className="hero-stats-row mt-5 w-full flex justify-center">
            <StatsSection />
          </div>
        </div>

        {/* Tombol CTA */}
        <div className="hero-anim mt-12 flex flex-col sm:flex-row gap-4">
          <a
            href="#services"
            className="px-6 py-2.5 rounded-full bg-[#00d2ff] text-[#0a0c10] font-bold transition-all hover:bg-white hover:shadow-[0_0_25px_rgba(0,210,255,0.45)] hover:scale-105 active:scale-95 text-center tracking-wider uppercase text-xs"
          >
            Layanan Web3 Kami
          </a>
          <a
            href="https://wa.me/6285119836002"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white font-medium hover:bg-white/15 transition-all hover:border-white/40 hover:scale-105 active:scale-95 text-center tracking-wider uppercase text-xs"
          >
            Konsultasi WhatsApp
          </a>
        </div>

      </div>

      <style jsx>{`
        .hero-title-stretched :global(> *) {
          transform: ${isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"};
          transform-origin: center center;
        }

        .hero-clean-flap :global(*) {
          background: transparent !important;
          background-color: transparent !important;
          border-color: transparent !important;
          box-shadow: none !important;
          letter-spacing: -0.02em !important;
          line-height: 1.15 !important;
        }

        .hero-clean-flap :global(> div > div) {
          display: inline-flex !important;
          justify-content: center !important;
          gap: 0 !important;
          width: auto !important;
        }

        .hero-stats-row :global(* > div),
        .hero-stats-row :global(ul),
        .hero-stats-row :global(.grid),
        .hero-stats-row :global(.flex) {
          display: flex !important;
          flex-direction: row !important;
          flex-wrap: wrap !important;
          justify-content: center !important;
          align-items: center !important;
          gap: 0.5rem 1.5rem !important;
          grid-template-columns: none !important;
          width: auto !important;
        }
      `}</style>
    </section>
  );
}