'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import DepthCarousel, {
  DepthCarouselItemObject,
  DepthCarouselSocial,
} from './DepthCarousel';

type FilterKey = 'SEMUA' | 'TEAM' | 'MAGANG';

interface MemberCardData extends DepthCarouselItemObject {
  id: string;
  group: 'TEAM' | 'MAGANG';
  name: string;
  role: string;
  socials: DepthCarouselSocial[];
}

const TEAM_MEMBERS: MemberCardData[] = [
  {
    id: 'iqbal',
    group: 'TEAM',
    name: 'Iqbal',
    role: 'Backend Developer',
    image: '',
    socials: [
      { platform: 'instagram', href: 'https://instagram.com/iqbal' },
      { platform: 'linkedin', href: 'https://linkedin.com/in/iqbal' },
    ],
  },
  {
    id: 'theo',
    group: 'TEAM',
    name: 'Theo',
    role: 'Frontend Developer',
    image: '',
    socials: [
      { platform: 'instagram', href: 'https://instagram.com/theo' },
      { platform: 'linkedin', href: 'https://linkedin.com/in/theo' },
    ],
  },
];

const MAGANG_MEMBERS: MemberCardData[] = [
  {
    id: 'joko',
    group: 'MAGANG',
    name: 'Joko',
    role: 'Internship',
    image: '',
    socials: [
      { platform: 'instagram', href: 'https://instagram.com/joko' },
      { platform: 'linkedin', href: 'https://linkedin.com/in/joko' },
    ],
  },
  {
    id: 'izza',
    group: 'MAGANG',
    name: 'Izza',
    role: 'Internship',
    image: '',
    socials: [
      { platform: 'instagram', href: 'https://instagram.com/izza' },
      { platform: 'linkedin', href: 'https://linkedin.com/in/izza' },
    ],
  },
  {
    id: 'member-3',
    group: 'MAGANG',
    name: 'Rafi',
    role: 'Internship',
    image: '',
    socials: [
      { platform: 'instagram', href: 'https://instagram.com/rafi' },
      { platform: 'linkedin', href: 'https://linkedin.com/in/rafi' },
    ],
  },
];

const ALL_MEMBERS: MemberCardData[] = [...TEAM_MEMBERS, ...MAGANG_MEMBERS];

const FILTER_OPTIONS: FilterKey[] = ['SEMUA', 'TEAM', 'MAGANG'];

function getInitials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function SocialLogo({ platform }: { platform: 'instagram' | 'linkedin' }) {
  if (platform === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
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
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.75C8 9.75 8.48 9.24 8.48 8.6C8.48 7.95 8 7.45 7.25 7.45C6.49 7.45 6 7.95 6 8.6C6 9.24 6.48 9.75 7.22 9.75H7.23ZM18 17.34V13.59C18 11.58 16.93 10.64 15.5 10.64C14.35 10.64 13.84 11.27 13.55 11.72V10.67H11.33C11.36 11.15 11.33 17.34 11.33 17.34H13.55V13.62C13.55 13.42 13.57 13.22 13.63 13.08C13.79 12.68 14.15 12.27 14.76 12.27C15.55 12.27 15.87 12.87 15.87 13.75V17.34H18Z" />
    </svg>
  );
}

export default function TeamSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterKey>('SEMUA');
  const [brokenPhotos, setBrokenPhotos] = useState<Record<string, boolean>>({});

  const activeItems = useMemo(() => {
    if (selectedFilter === 'TEAM') return TEAM_MEMBERS;
    if (selectedFilter === 'MAGANG') return MAGANG_MEMBERS;
    return ALL_MEMBERS;
  }, [selectedFilter]);

  return (
    <section
      id="team"
      className="relative z-10 w-full bg-[#0a0c10] text-white py-20 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            MEET OUR TEAM
          </h2>

          <Link
            href="/alumni"
            className="self-start sm:self-auto px-4 py-2 rounded-xl text-xs font-bold bg-[#00d2ff] text-[#0a0c10] hover:bg-white transition-colors"
          >
            Halaman Alumni →
          </Link>
        </div>

        {/* Menu Filter: SEMUA | TEAM | MAGANG */}
        <div className="flex flex-col items-center gap-4">
          <div
            role="tablist"
            aria-label="Filter kategori tim"
            className="inline-flex items-center gap-2 p-1.5 rounded-2xl bg-[#101622] border border-white/10"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedFilter(option)}
                  className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#00d2ff] text-[#0a0c10]'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <h3 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white">
            {selectedFilter}
          </h3>

          <div className="h-[460px] w-full relative">
            <DepthCarousel
              key={selectedFilter}
              items={activeItems}
              cardWidth={300}
              cardHeight={380}
              radius={18}
              depth={220}
              spread={90}
              tilt={22}
              tiltDirection="right"
              perspective={1400}
              visibleCards={4}
              falloff={0.2}
              blur={6}
              loop
              showControls
              showIndicators
              renderCard={(rawItem) => {
                const person = rawItem as MemberCardData;
                const showPhoto = Boolean(person.image) && !brokenPhotos[person.id];

                return (
                  <div className="w-full h-full bg-[#101622] border border-white/15 flex flex-col justify-between p-4 text-left">
                    {/* Foto */}
                    <div className="h-44 w-full rounded-xl bg-[#090e1a] border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                      {showPhoto ? (
                        <img
                          src={person.image}
                          alt={person.name}
                          draggable={false}
                          onError={() =>
                            setBrokenPhotos((prev) => ({ ...prev, [person.id]: true }))
                          }
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-2xl bg-[#00d2ff]/15 border border-[#00d2ff]/40 text-[#00d2ff] font-black text-xl flex items-center justify-center">
                          {getInitials(person.name)}
                        </div>
                      )}
                    </div>

                    {/* Nama & Title Kecil di Bawahnya */}
                    <div className="space-y-1 my-auto pt-3">
                      <h4 className="text-xl font-black text-white leading-tight">
                        {person.name}
                      </h4>
                      <p className="text-xs font-semibold text-[#00d2ff]">
                        {person.role}
                      </p>
                    </div>

                    {/* Sosmed */}
                    <div
                      className="flex items-center gap-2.5 pt-3 border-t border-white/10"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {person.socials.map((soc) => (
                        <a
                          key={soc.platform}
                          href={soc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${person.name} ${soc.platform}`}
                          title={soc.platform === 'instagram' ? 'Instagram' : 'LinkedIn'}
                          className="w-9 h-9 rounded-lg bg-[#090e1a] hover:bg-[#00d2ff] text-slate-200 hover:text-[#0a0c10] border border-white/10 hover:border-[#00d2ff] flex items-center justify-center transition-colors"
                        >
                          <SocialLogo platform={soc.platform} />
                        </a>
                      ))}
                    </div>
                  </div>
                );
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}