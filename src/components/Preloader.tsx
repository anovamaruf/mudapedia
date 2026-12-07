"use client";

import React, { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let finished = false;

    const hideLoader = () => {
      if (finished) return;
      finished = true;

      gsap.to(".mudapedia-preloader", {
        opacity: 0,
        duration: 0.45,
        ease: "power2.out",
        onComplete: () => {
          setVisible(false);
          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
          });
        },
      });
    };

    const timer = window.setTimeout(hideLoader, 900);
    window.addEventListener("load", hideLoader, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", hideLoader);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Memuat Mudapedia"
      className="mudapedia-preloader fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0a0c10] text-white select-none pointer-events-none"
    >
      <div className="flex flex-col items-center gap-3 px-6 text-center">
        <span className="text-2xl sm:text-3xl font-black tracking-[0.22em] text-white">
          MUDAPEDIA
        </span>
        <div className="w-36 h-1 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-full bg-[#00d2ff] animate-pulse" />
        </div>
      </div>
    </div>
  );
}