"use client";
import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";

export default function StatsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [projCount, setProjCount] = useState(0);
  const [rateCount, setRateCount] = useState(0);
  const [volCount, setVolCount] = useState(0);

  useEffect(() => {
    // Beri sedikit jeda agar pas dengan selesainya Preloader (sekitar 1.8 - 2 detik)
    const timer = setTimeout(() => {
      const tl = gsap.timeline();

      // Total Proyek (0 -> 150)
      tl.to(
        { val: 0 },
        {
          val: 150,
          duration: 2.5,
          ease: "power2.out",
          onUpdate: function () {
            setProjCount(Math.floor(this.targets()[0].val));
          },
        },
        0
      );

      // Rate Kepuasan (0 -> 99)
      tl.to(
        { val: 0 },
        {
          val: 99,
          duration: 2.5,
          ease: "power2.out",
          onUpdate: function () {
            setRateCount(Math.floor(this.targets()[0].val));
          },
        },
        0
      );

      // Volume Transaksi (0 -> 48)
      tl.to(
        { val: 0 },
        {
          val: 48,
          duration: 2.5,
          ease: "power2.out",
          onUpdate: function () {
            setVolCount(Math.floor(this.targets()[0].val));
          },
        },
        0
      );
    }, 1800); // Sinkron dengan durasi preloader

    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col gap-3 text-left">
      
      {/* 1. Total Proyek (Paling Atas) */}
      <div className="flex items-center gap-4 py-2 px-4 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-sm">
        <div className="text-xl md:text-2xl font-black text-[#00d2ff] font-mono tracking-tight min-w-[70px]">
          {projCount}+
        </div>
        <div className="text-[10px] md:text-xs tracking-widest text-slate-400 font-semibold uppercase">
          TOTAL PROYEK
        </div>
      </div>

      {/* 2. Rate Kepuasan (Di Tengah) */}
      <div className="flex items-center gap-4 py-2 px-4 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-sm">
        <div className="text-xl md:text-2xl font-black text-[#00d2ff] font-mono tracking-tight min-w-[70px]">
          {rateCount}%
        </div>
        <div className="text-[10px] md:text-xs tracking-widest text-slate-400 font-semibold uppercase">
          RATE KEPUASAN
        </div>
      </div>

      {/* 3. Volume Transaksi (Paling Bawah) */}
      <div className="flex items-center gap-4 py-2 px-4 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-sm">
        <div className="text-xl md:text-2xl font-black text-[#00d2ff] font-mono tracking-tight min-w-[70px]">
          {volCount}M+
        </div>
        <div className="text-[10px] md:text-xs tracking-widest text-slate-400 font-semibold uppercase">
          VOLUME TRANSAKSI
        </div>
      </div>

    </div>
  );
}