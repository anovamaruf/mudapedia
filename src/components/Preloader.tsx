"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      },
    });

    tl.to(".pusher-curtain", {
      width: "100%",
      duration: 1.6,
      ease: "power2.inOut",
    })
    .fromTo(
      ".sub-text",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
      "-=0.3"
    )
    .fromTo(
      ".preloader-ribbon",
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.15 },
      "-=1.0"
    )
    .to(containerRef.current, {
      yPercent: -100,
      duration: 0.8,
      ease: "power4.inOut",
      delay: 0.4,
    });
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex bg-[#0a0c10] text-white overflow-hidden pointer-events-none"
    >
      <div className="pusher-curtain relative h-full w-0 overflow-hidden bg-[#efece6] flex items-center justify-center border-r-8 border-[#00d2ff] shadow-[0_0_50px_rgba(0,210,255,0.3)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        
        <div className="w-screen flex-shrink-0 flex flex-col items-center justify-center gap-8 px-4 z-10">
          
          {/* 1. Animasi Tambahan Pita (Ribbon) di Atas Teks */}
          <div className="preloader-ribbon w-1/2 max-w-sm h-[3px] bg-gradient-to-r from-transparent via-[#00d2ff] to-transparent shadow-[0_0_15px_rgba(0,210,255,0.6)]" />

          {/* Judul Utama */}
          <div className="flex items-center justify-center">
            <h1 className="font-stretched text-[11vw] font-black tracking-tighter text-[#0a0c10] uppercase leading-none whitespace-nowrap select-none">
              MUDA<span className="text-[#00d2ff]">PEDIA</span>
            </h1>
          </div>

          {/* Sub-Teks */}
          <div className="sub-text">
            <p className="font-display text-xs sm:text-base md:text-xl font-bold tracking-[0.35em] text-[#0a0c10]/80 uppercase whitespace-nowrap bg-white/70 backdrop-blur-md px-6 py-2 rounded-full border border-black/10">
              DIGITAL AGENCY & WEB3 SOLUTIONS
            </p>
          </div>

          {/* 2. Animasi Tambahan Pita (Ribbon) di Bawah Teks */}
          <div className="preloader-ribbon w-1/2 max-w-sm h-[3px] bg-gradient-to-r from-transparent via-[#8a2be2] to-transparent shadow-[0_0_15px_rgba(138,43,226,0.6)]" />

        </div>
      </div>
    </div>
  );
}