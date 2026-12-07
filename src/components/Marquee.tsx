"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface PartnerItem {
  name: string;
  logo: string;
}

const PARTNERS: PartnerItem[] = [
  { name: "Nagapara", logo: "/partners/nagapara.webp" },
  { name: "Gaswin Artha Suar", logo: "/partners/gasvin.webp" },
  { name: "Digital Blockchain Indonesia", logo: "/partners/blockchain.webp" },
  { name: "Official Pavo", logo: "/partners/pavo.webp" },
];

export default function Marquee() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.to(".marquee-track", {
      xPercent: -50,
      repeat: -1,
      duration: 20,
      ease: "none",
    });
  }, { scope: marqueeRef });

  return (
    <div
      ref={marqueeRef}
      className="w-full py-6 bg-[#07090c] border-y border-white/10 overflow-hidden flex whitespace-nowrap"
    >
      <div className="marquee-track flex gap-16 items-center text-white font-semibold text-base md:text-lg">
        {[...PARTNERS, ...PARTNERS, ...PARTNERS].map((partner, i) => (
          <div key={i} className="flex items-center gap-3">
            {/* Logo Perusahaan */}
            <div className="w-9 h-9 rounded-full bg-[#121822] border border-white/10 flex items-center justify-center shadow-sm overflow-hidden shrink-0">
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-full h-full object-contain p-1"
              />
            </div>
            {/* Nama Partner */}
            <span className="tracking-wide text-slate-100 font-bold">{partner.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}