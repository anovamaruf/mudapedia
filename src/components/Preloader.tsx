"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      gsap.set(".pusher-curtain", { width: "0%" });
      gsap.set(".sub-text", { y: 16, opacity: 0 });
      gsap.set(".preloader-ribbon", { scaleX: 0, opacity: 0 });
      gsap.set(root, { yPercent: 0, opacity: 1 });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          setDone(true);
          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
            onComplete?.();
          });
        },
      });

      tl.to(".pusher-curtain", {
        width: "100%",
        duration: 1.05,
        ease: "power2.inOut",
      })
        .to(
          ".preloader-ribbon",
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
          },
          "-=0.75"
        )
        .to(
          ".sub-text",
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
          },
          "-=0.35"
        )
        .to(root, {
          yPercent: -100,
          duration: 0.65,
          ease: "power4.inOut",
          delay: 0.2,
        });
    },
    { scope: containerRef }
  );

  if (done) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex w-screen h-[100dvh] bg-[#0a0c10] text-white overflow-hidden select-none"
    >
      <div className="pusher-curtain relative h-full w-0 overflow-hidden bg-[#efece6] flex items-center justify-center border-r-4 sm:border-r-8 border-[#00d2ff] shadow-[0_0_50px_rgba(0,210,255,0.3)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:24px_24px] sm:bg-[size:32px_32px] pointer-events-none" />

        <div className="w-full max-w-4xl flex-shrink-0 flex flex-col items-center justify-center gap-5 sm:gap-7 px-4 z-10 box-border">
          {/* Pita Atas */}
          <div className="preloader-ribbon w-3/4 max-w-sm h-[2px] sm:h-[3px] bg-gradient-to-r from-transparent via-[#00d2ff] to-transparent shadow-[0_0_15px_rgba(0,210,255,0.6)]" />

          {/* Judul Utama */}
          <div className="flex items-center justify-center w-full px-2">
            <h1 className="font-stretched text-[10.5vw] sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-[#0a0c10] uppercase leading-none text-center">
              MUDA<span className="text-[#00d2ff]">PEDIA</span>
            </h1>
          </div>

          {/* Sub-Teks */}
          <div className="sub-text max-w-full px-2 text-center">
            <p className="font-display text-[10px] sm:text-sm md:text-base font-bold tracking-[0.14em] sm:tracking-[0.28em] text-[#0a0c10]/85 uppercase bg-white/80 backdrop-blur-md px-4 sm:px-6 py-2 rounded-full border border-black/10">
              DIGITAL AGENCY &amp; WEB3 SOLUTIONS
            </p>
          </div>

          {/* Pita Bawah */}
          <div className="preloader-ribbon w-3/4 max-w-sm h-[2px] sm:h-[3px] bg-gradient-to-r from-transparent via-[#8a2be2] to-transparent shadow-[0_0_15px_rgba(138,43,226,0.6)]" />
        </div>
      </div>
    </div>
  );
}