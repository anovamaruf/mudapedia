"use client";
import React, { useEffect, useState } from "react";
import Dock from "./Dock";

export default function Navbar() {
  const [isLoaded, setIsLoaded] = useState(false);

  // Mencegah navbar muncul sepersekian detik sebelum preloader beres
  useEffect(() => {
    const checkPreloader = setTimeout(() => {
      setIsLoaded(true);
    }, 1800); // Sesuaikan dengan durasi preloader web kamu

    return () => clearTimeout(checkPreloader);
  }, []);

  const navItems = [
    { label: "LAYANAN", onClick: () => window.location.hash = "#services" },
    { label: "TENTANG KAMI", onClick: () => window.location.hash = "#about" },
    { label: "TIM KAMI", onClick: () => window.location.hash = "#about" },
    { label: "KONTAK", onClick: () => window.location.href = "https://wa.me/6285119836002" },
  ];

  // Jika belum selesai load, navbar sama sekali tidak dirender ke DOM agar tidak "nyangkut"
  if (!isLoaded) return null;

  return (
    <header className="fixed top-0 left-0 w-full z-40 flex items-center justify-between px-6 py-4 bg-[#0a0c10]/60 backdrop-blur-md border-b border-white/5 animate-fadeIn">
      
      {/* Logo Brand */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <img
          src="/mudapedia-logo.png"
          alt="PT Mudapedia Digital Indonesia"
          className="w-8 h-8 object-contain shrink-0"
        />
        <span className="font-extrabold tracking-wider text-white text-sm md:text-base">
          MUDAPEDIA
        </span>
      </div>

      {/* Navigasi Dock Kapsul Interaktif */}
      <div className="hidden md:flex items-center">
        <Dock 
          items={navItems}
          magnification={1.25}
          distance={150}
        />
      </div>

      {/* Tombol Aksi Kanan */}
      <div>
        <a
          href="https://wa.me/6285119836002"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-full bg-[#00d2ff] text-[#0a0c10] font-bold text-xs md:text-sm transition-all hover:bg-[#00b8e6] shadow-[0_0_20px_rgba(0,210,255,0.3)]"
        >
          Hubungi Kami
        </a>
      </div>

    </header>
  );
}