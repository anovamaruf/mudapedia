"use client";
import React from "react";
import ScrollExpand from "./ScrollExpand";

export default function ServicesSection() {
  return (
    <section id="services" className="relative w-full bg-[#0a0c10]">
      {/* 
        Karena ini diletakkan di dalam halaman scroll panjang, kita gunakan `useWindowScroll={true}`
        agar animasinya terikat langsung dengan scrollbar window/Lenis utama. 
      */}
      <ScrollExpand
        src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2000&auto=format&fit=crop" // Ganti dengan path gambarmu nanti misal "/services-bg.jpg"
        mediaType="image"
        title={
          <span className="flex flex-col items-center gap-2">
            <span className="text-[#00d2ff] text-xl md:text-3xl font-mono tracking-widest uppercase">04 // Services</span>
            <span>LAYANAN KAMI</span>
          </span>
        }
        scrollHint="Scroll Untuk Membuka Layanan ↓"
        useWindowScroll={true}
        startWidth={40}
        startHeight={50}
        mediaZoom={1.5}
        overlayScrim={0.8}
        scrollDistance={1.2}
      >
        {/* Tempat ini nanti akan diisi "Kamus Santai" yang kamu janjikan */}
        <div className="max-w-4xl mx-auto text-center text-white space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00d2ff]/30 bg-[#00d2ff]/10 mb-4 shadow-[0_0_15px_rgba(0,210,255,0.2)]">
            <span className="text-sm font-medium text-[#00d2ff]">Layanan Ekosistem Digital</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white drop-shadow-xl">
            Kamus Santai Web3
          </h2>
          
          <p className="text-slate-300 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            Nanti konten nya belakangan soalnya ini cuma desain biasa belum fix
          </p>
        </div>
      </ScrollExpand>
    </section>
  );
}