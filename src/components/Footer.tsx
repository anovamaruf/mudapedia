"use client";

export default function Footer() {
  return (
    <footer className="w-full bg-[#05070a] border-t border-white/10 text-slate-300 pt-16 pb-8 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10 text-sm">
          
          {/* Kolom 1: Logo & Deskripsi Perusahaan */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-[#00d2ff] font-extrabold text-xl">M</span>
              <h2 className="font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] to-[#8a2be2] text-base uppercase">
                PT MUDAPEDIA DIGITAL INDONESIA
              </h2>
            </div>

            <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-md">
              Pionir infrastruktur Web3 dan pengembangan teknologi desentralisasi berstandar global di Indonesia. Solusi korporat aman, legal, dan profesional.
            </p>

            <p className="text-slate-500 text-xs max-w-md leading-relaxed">
              Perum Gedong Blok. D No.5, Kertosari, Kec. Banyuwangi, Kabupaten Banyuwangi, Jawa Timur 68418
            </p>
          </div>

          {/* Kolom 2: Kontak & Jam Operasional */}
          <div className="md:col-span-4 space-y-2 text-xs md:text-sm">
            <p>
              Telepon:{" "}
              <a href="tel:085119836002" className="text-[#00d2ff] font-medium hover:underline">
                0851-1983-6002
              </a>
            </p>
            <p>
              Email:{" "}
              <a href="mailto:mudapediadigitalindonesia@gmail.com" className="text-[#00d2ff] font-medium hover:underline">
                mudapediadigitalindonesia@gmail.com
              </a>
            </p>
            <p className="text-slate-400 pt-1">
              Jam Operasional: Senin - Jum&apos;at (08.00 - 16.00 WIB)
            </p>
          </div>

          {/* Kolom 3: Social Media Links */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-xs text-slate-400">
              Terhubung dengan platform resmi pengembangan dan kolaborasi kami:
            </p>
            
            <div className="flex gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#121822] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00d2ff] hover:border-[#00d2ff]/50 transition-all font-bold text-xs"
              >
                IN
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#121822] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00d2ff] hover:border-[#00d2ff]/50 transition-all font-bold text-xs"
              >
                IG
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-[#121822] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00d2ff] hover:border-[#00d2ff]/50 transition-all font-bold text-xs"
              >
                GH
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 text-xs text-slate-500">
          © 2026 PT Mudapedia Digital Indonesia. All rights reserved.
        </div>
      </div>
    </footer>
  );
}