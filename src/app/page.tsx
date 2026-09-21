"use client";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Marquee from "@/components/Marquee";
import ScrollStackSection from "@/components/ScrollStackSection";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";
import GhostFibers from "@/components/GhostFibers";

export default function Home() {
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
              <HeroSection /> {/* StatsSection sudah ada di dalam HeroSection */}
              <Marquee />
              <ScrollStackSection />
              <ServicesSection />
              <Footer />
            </div>
          </main>
        </div>
    </SmoothScroll>
  );
}