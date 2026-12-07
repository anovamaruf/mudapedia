"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const ALUMNI_INTRO_DONE_KEY = "mudapedia_alumni_intro_done";

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const [skipIntro, setSkipIntro] = useState<boolean | null>(null);

  useEffect(() => {
    let alreadyDone = false;
    try {
      alreadyDone = window.sessionStorage.getItem(ALUMNI_INTRO_DONE_KEY) === "1";
    } catch {
      alreadyDone = false;
    }

    if (alreadyDone) {
      setSkipIntro(true);
      setHidden(true);
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        onComplete?.();
      });
    } else {
      setSkipIntro(false);
    }
  }, [onComplete]);

  useGSAP(
    () => {
      if (skipIntro !== false || !containerRef.current) return;

      const tl = gsap.timeline({
        onComplete: () => {
          try {
            window.sessionStorage.setItem(ALUMNI_INTRO_DONE_KEY, "1");
          } catch {
            // ignore storage error
          }
          setHidden(true);
          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
            onComplete?.();
          });
        },
      });

      tl.to(".pusher-curtain", {
        width: "100%",
        duration: 1.2,
        ease: "power2.inOut",
      })
        .fromTo(
          ".sub-text",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
          "-=0.2"
        )
        .fromTo(
          ".preloader-ribbon",
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.1 },
          "-=0.8"
        )
        .to(containerRef.current, {
          yPercent: -100,
          duration: 0.7,
          ease: "power4.inOut",
          delay: 0.2,
        });
    },
    { scope: containerRef, dependencies: [skipIntro] }
  );

  if (hidden) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex bg-[#0a0c10] text-white overflow-hidden pointer-events-auto"
    >
      <div className="pusher-curtain relative h-full w-0 overflow-hidden bg-[#efece6] flex items-center justify-center border-r-4 sm:border-r-8 border-[#00d2ff] shadow-[0_0_50px_rgba(0,210,255,0.3)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:24px_24px] sm:bg-[size:32px_32px] pointer-events-none" />

        <div className="w-screen max-w-full flex-shrink-0 flex flex-col items-center justify-center gap-5 sm:gap-8 px-4 z-10 box-border">
          {/* Pita Atas */}
          <div className="preloader-ribbon w-3/4 max-w-sm h-[2px] sm:h-[3px] bg-gradient-to-r from-transparent via-[#00d2ff] to-transparent shadow-[0_0_15px_rgba(0,210,255,0.6)]" />

          {/* Judul Utama */}
          <div className="flex items-center justify-center w-full px-2">
            <h1 className="font-stretched text-[11vw] sm:text-7xl md:text-8xl font-black tracking-tighter text-[#0a0c10] uppercase leading-none text-center select-none">
              MUDA<span className="text-[#00d2ff]">PEDIA</span>
            </h1>
          </div>

          {/* Sub-Teks */}
          <div className="sub-text max-w-full px-2 text-center">
            <p className="font-display text-[10px] sm:text-sm md:text-lg font-bold tracking-[0.18em] sm:tracking-[0.3em] text-[#0a0c10]/80 uppercase bg-white/70 backdrop-blur-md px-4 sm:px-6 py-2 rounded-full border border-black/10">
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