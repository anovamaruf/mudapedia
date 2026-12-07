"use client";

export default function Footer() {
  return (
    <footer className="w-full bg-[#05070a] border-t border-white/10 text-slate-300 pt-16 pb-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10 text-sm">
          
          {/* Kolom 1: Logo, Tagline & Jam Operasional */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src="/mudapedia-logo.png"
                alt="PT Mudapedia Digital Indonesia"
                className="w-8 h-8 object-contain shrink-0"
              />
              <span className="font-extrabold tracking-wide text-white text-base md:text-lg">
                Mudapedia Digital Indonesia
              </span>
            </div>

            <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-sm">
              Membangun infrastruktur Web3 dan solusi digital yang terukur untuk pertumbuhan bisnis Anda.
            </p>

            <div className="pt-1 text-xs md:text-sm">
              <p className="font-semibold text-white">Senin – Jum&apos;at</p>
              <p className="text-slate-400 mt-0.5">08.00 – 16.00 WIB</p>
            </div>
          </div>

          {/* Kolom 2: Kontak & Alamat */}
          <div className="md:col-span-4 space-y-6 text-xs md:text-sm">
            <div className="space-y-2">
              <p className="text-white font-semibold">Kontak</p>
              <p className="text-slate-400">
                Telepon:{" "}
                <a href="tel:085119836002" className="text-[#00d2ff] font-medium hover:underline">
                  0851-1983-6002
                </a>
              </p>
              <p className="text-slate-400">
                Email:{" "}
                <a href="mailto:mudapediadigitalindonesia@gmail.com" className="text-[#00d2ff] font-medium hover:underline">
                  mudapediadigitalindonesia.com
                </a>
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-white font-semibold">Banyuwangi</p>
              <p className="text-slate-400 leading-relaxed max-w-xs">
                Perum Gedong Blok. D No.5
                <br />
                Kertosari, Kec. Banyuwangi, Kabupaten Banyuwangi, Jawa Timur 68418
              </p>
            </div>
          </div>

          {/* Kolom 3: Navigasi Perusahaan */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-white font-semibold text-sm">Perusahaan</p>
            <ul className="space-y-3 text-xs md:text-sm text-slate-400">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Layanan
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Tim Kami
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/6285119836002"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Kontak
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Sosial Media */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="hidden sm:block w-24" />

          <p className="text-center">
            © 2026 Mudapedia. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-lg bg-[#121822] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00d2ff] hover:border-[#00d2ff]/50 transition-all font-bold text-[11px]"
            >
              in
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-lg bg-[#121822] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00d2ff] hover:border-[#00d2ff]/50 transition-all font-bold text-[11px]"
            >
              IG
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-8 h-8 rounded-lg bg-[#121822] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00d2ff] hover:border-[#00d2ff]/50 transition-all font-bold text-[11px]"
            >
              GH
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}