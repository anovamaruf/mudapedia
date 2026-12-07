"use client";
import React from "react";
import ScrollExpand from "./ScrollExpand";

const CLIENT_SERVICES = [
  {
    code: "01",
    title: "Pengembangan Produk & Web3",
    desc: "Pembuatan aplikasi web, platform digital, dan solusi Web3 yang fungsional sesuai kebutuhan operasional klien.",
  },
  {
    code: "02",
    title: "Integrasi & Smart Contract",
    desc: "Implementasi kontrak pintar, koneksi dompet digital, serta integrasi sistem agar alur transaksi berjalan lancar.",
  },
  {
    code: "03",
    title: "Konsultasi & Pendampingan Proyek",
    desc: "Diskusi teknis, penyusunan alur rilis, dan dukungan lanjutan mulai dari tahap perancangan hingga peluncuran.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative w-full bg-[#0a0c10]">
      {/* 
        Karena ini diletakkan di dalam halaman scroll panjang, kita gunakan `useWindowScroll={true}`
        agar animasinya terikat langsung dengan scrollbar window/Lenis utama. 
      */}
      <ScrollExpand
        src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2000&auto=format&fit=crop"
        mediaType="image"
        title={
          <span className="flex flex-col items-center gap-2">
            <span>LAYANAN KAMI</span>
          </span>
        }
        scrollHint="Scroll Untuk Membuka Layanan ↓"
        useWindowScroll={true}
        startWidth={40}
        startHeight={50}
        mediaZoom={1.5}
        overlayScrim={0.82}
        scrollDistance={1.2}
      >
        <div className="max-w-5xl mx-auto text-center text-white space-y-8 px-4">

          <div className="space-y-3">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white drop-shadow-xl">
              Layanan & Pendampingan
            </h2>
            <p className="text-slate-300 text-sm sm:text-base md:text-lg font-normal max-w-2xl mx-auto leading-relaxed">
              PT Mudapedia Digital Indonesia menyediakan layanan pengembangan, integrasi, dan pendampingan teknis yang disesuaikan dengan tahap proyek Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left pt-2">
            {CLIENT_SERVICES.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl bg-[#0a0c10]/80 backdrop-blur-md border border-white/10 p-6 space-y-2.5"
              >
                <span className="text-xs font-mono font-bold text-[#00d2ff]">{item.code}</span>
                <h3 className="text-base sm:text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </ScrollExpand>
    </section>
  );
}