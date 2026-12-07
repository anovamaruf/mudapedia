"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type Platform = "instagram" | "linkedin";

interface SocialLink {
  platform: Platform;
  href: string;
}

interface AlumniProfile {
  id: string;
  name: string;
  role: string;
  batch: string;
  currentRole: string;
  photo?: string;
  socials: SocialLink[];
}

const ALUMNI_DATA: AlumniProfile[] = [
  {
    id: "raka-pratama",
    name: "Raka Pratama",
    role: "Ex-Frontend Developer",
    batch: "Angkatan 2025",
    currentRole: "Sekarang: Product Engineer",
    socials: [
      { platform: "instagram", href: "https://instagram.com/rakapratama" },
      { platform: "linkedin", href: "https://linkedin.com/in/rakapratama" },
    ],
  },
  {
    id: "dimas-saputra",
    name: "Dimas Saputra",
    role: "Ex-UI/UX & Web Intern",
    batch: "Angkatan 2025",
    currentRole: "Sekarang: Frontend Developer",
    socials: [
      { platform: "instagram", href: "https://instagram.com/dimassaputra" },
      { platform: "linkedin", href: "https://linkedin.com/in/dimassaputra" },
    ],
  },
  {
    id: "fajar-nugroho",
    name: "Fajar Nugroho",
    role: "Ex-Backend & QA Intern",
    batch: "Angkatan 2026",
    currentRole: "Sekarang: Junior Backend Engineer",
    socials: [
      { platform: "instagram", href: "https://instagram.com/fajarnugroho" },
      { platform: "linkedin", href: "https://linkedin.com/in/fajarnugroho" },
    ],
  },
  {
    id: "naufal-hakim",
    name: "Naufal Hakim",
    role: "Ex-Ecosystem Support Intern",
    batch: "Angkatan 2026",
    currentRole: "Sekarang: Web3 Operations Specialist",
    socials: [
      { platform: "instagram", href: "https://instagram.com/naufalhakim" },
      { platform: "linkedin", href: "https://linkedin.com/in/naufalhakim" },
    ],
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function SocialIcon({ platform }: { platform: Platform }) {
  if (platform === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.75C8 9.75 8.48 9.24 8.48 8.6C8.48 7.95 8 7.45 7.25 7.45C6.49 7.45 6 7.95 6 8.6C6 9.24 6.48 9.75 7.22 9.75H7.23ZM18 17.34V13.59C18 11.58 16.93 10.64 15.5 10.64C14.35 10.64 13.84 11.27 13.55 11.72V10.67H11.33C11.36 11.15 11.33 17.34 11.33 17.34H13.55V13.62C13.55 13.42 13.57 13.22 13.63 13.08C13.79 12.68 14.15 12.27 14.76 12.27C15.55 12.27 15.87 12.87 15.87 13.75V17.34H18Z" />
    </svg>
  );
}

export default function AlumniPage() {
  const [selectedBatch, setSelectedBatch] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [brokenPhotos, setBrokenPhotos] = useState<Record<string, boolean>>({});

  const batches = useMemo(() => {
    const unique = Array.from(new Set(ALUMNI_DATA.map((item) => item.batch)));
    return ["Semua", ...unique];
  }, []);

  const filteredAlumni = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALUMNI_DATA.filter((item) => {
      const matchBatch = selectedBatch === "Semua" || item.batch === selectedBatch;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.batch.toLowerCase().includes(q) ||
        item.currentRole.toLowerCase().includes(q);
      return matchBatch && matchQuery;
    });
  }, [selectedBatch, searchQuery]);

  const handleBackToTeam = () => {
    try {
      window.sessionStorage.setItem("mudapedia_scroll_target", "team");
    } catch {
      // ignore storage error
    }
  };

  const pageTitle =
    selectedBatch === "Semua"
      ? "Alumni Angkatan..."
      : `Alumni ${selectedBatch}`;

  return (
    <div className="min-h-screen bg-[#0a0c10] text-white py-14 px-6 md:px-16 selection:bg-[#00d2ff] selection:text-black">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/10 pb-6">
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            {pageTitle}
          </h1>

          <Link
            href="/#team"
            onClick={handleBackToTeam}
            className="self-start md:self-auto px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#00d2ff] text-[#0a0c10] hover:bg-white transition-colors"
          >
            ← Kembali ke Halaman Tim
          </Link>
        </div>

        {/* Filter Angkatan & Pencarian */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {batches.map((batch) => {
              const active = selectedBatch === batch;
              return (
                <button
                  key={batch}
                  type="button"
                  onClick={() => setSelectedBatch(batch)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#00d2ff] text-[#0a0c10]"
                      : "bg-[#101622] text-slate-300 border border-white/10 hover:text-white"
                  }`}
                >
                  {batch}
                </button>
              );
            })}
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama, peran, atau angkatan..."
            className="w-full sm:w-72 px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-[#101622] text-white placeholder:text-slate-400 border border-white/10 focus:outline-none focus:border-[#00d2ff]"
          />
        </div>

        {/* Grid Profil Alumni */}
        {filteredAlumni.length === 0 ? (
          <div className="rounded-3xl bg-[#101622] border border-white/10 p-10 text-center text-slate-300 text-sm">
            Data tidak ditemukan.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredAlumni.map((person) => {
              const showPhoto = Boolean(person.photo) && !brokenPhotos[person.id];

              return (
                <article
                  key={person.id}
                  className="rounded-3xl bg-[#101622] border border-white/10 hover:border-[#00d2ff]/50 transition-colors p-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-[#00d2ff]/15 text-[#00d2ff] border border-[#00d2ff]/30">
                      {person.batch}
                    </span>

                    <div className="space-y-1">
                      <h2 className="text-xl font-black text-white">{person.name}</h2>
                      <p className="text-xs font-semibold text-slate-300">{person.role}</p>
                      <p className="text-xs font-semibold text-[#00d2ff]">{person.currentRole}</p>
                    </div>

                    <div className="h-44 w-full rounded-2xl bg-[#090e1a] border border-white/10 flex items-center justify-center overflow-hidden">
                      {showPhoto ? (
                        <img
                          src={person.photo}
                          alt={person.name}
                          onError={() =>
                            setBrokenPhotos((prev) => ({ ...prev, [person.id]: true }))
                          }
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-16 h-16 rounded-2xl bg-[#00d2ff]/15 border border-[#00d2ff]/40 text-[#00d2ff] font-black text-xl flex items-center justify-center">
                            {getInitials(person.name)}
                          </div>
                          <span className="text-xs font-mono text-slate-400">
                            {person.name}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Logo Sosmed */}
                  <div className="flex items-center justify-center gap-3 pt-3 border-t border-white/10">
                    {person.socials.map((soc) => (
                      <a
                        key={soc.platform}
                        href={soc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${person.name} ${soc.platform}`}
                        title={soc.platform === "instagram" ? "Instagram" : "LinkedIn"}
                        className="w-11 h-11 rounded-xl bg-[#090e1a] hover:bg-[#00d2ff] text-slate-200 hover:text-[#0a0c10] border border-white/10 hover:border-[#00d2ff] flex items-center justify-center transition-colors"
                      >
                        <SocialIcon platform={soc.platform} />
                      </a>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}