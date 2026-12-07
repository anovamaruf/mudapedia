"use client";

import { useEffect } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Marquee from "@/components/Marquee";
import ScrollStackSection from "@/components/ScrollStackSection";
import ServicesSection from "@/components/ServicesSection";
import PaketShowcaseSection from "@/components/PaketShowcaseSection";
import TeamSection from "@/components/TeamSection";
import ActivityGallerySection from "@/components/ActivityGallerySection";
import Footer from "@/components/Footer";
import GhostFibers from "@/components/GhostFibers";

export default function Home() {
  useEffect(() => {
    let targetId: string | null = null;
    try {
      targetId = window.sessionStorage.getItem("mudapedia_scroll_target");
      if (targetId) {
        window.sessionStorage.removeItem("mudapedia_scroll_target");
      }
    } catch {
      targetId = null;
    }

    if (!targetId) {
      const params = new URLSearchParams(window.location.search);
      if (params.get("section") === "team") {
        targetId = "team";
      } else if (window.location.hash === "#team") {
        targetId = "team";
      }
    }

    if (!targetId) return;

    const scrollToTarget = () => {
      const el = document.getElementById(targetId as string);
      if (!el) return;
      el.scrollIntoView({ behavior: "auto", block: "start" });
      window.history.replaceState(null, "", "/");
    };

    const raf = window.requestAnimationFrame(() => {
      scrollToTarget();
      window.setTimeout(scrollToTarget, 120);
    });

    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <SmoothScroll>
      <Preloader />
      <div className="bg-[#0a0c10] min-h-screen text-white relative selection:bg-[#00d2ff] selection:text-black">
        <Navbar />

        <main className="relative min-h-screen bg-[#0a0c10] text-white">
          <div className="fixed inset-0 z-0 opacity-30 pointer-events-none">
            <GhostFibers
              lineColor="#00d2ff"
              glowColor="#3a7bd5"
              speed={0.12}
              scale={1.8}
              layers={3}
              brightness={1.4}
            />
          </div>

          <div className="relative z-10">
            <HeroSection />
            <Marquee />
            <ScrollStackSection />
            <ServicesSection />
            <PaketShowcaseSection />
            <TeamSection />
            <ActivityGallerySection />
            <Footer />
          </div>
        </main>
      </div>
    </SmoothScroll>
  );
}