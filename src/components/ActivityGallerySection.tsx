'use client';

import React, { useMemo, useState } from 'react';

type ActivityCategory = 'ALL' | 'KEGIATAN' | 'INSTAGRAM';

interface GalleryPost {
  id: string;
  caption: string;
  category: 'KEGIATAN' | 'INSTAGRAM';
  tag: string;
  image: string;
  note: string;
}

const GALLERY_POSTS: GalleryPost[] = [
  {
    id: 'act-1',
    caption: 'Sesi Koordinasi & Arsitektur Proyek Token',
    category: 'KEGIATAN',
    tag: '#MudapediaActivity',
    image: encodeURI('/packages/paket dasar.webp'),
    note: 'Diskusi teknis dan perancangan struktur peluncuran proyek digital bersama tim.',
  },
  {
    id: 'ig-1',
    caption: 'Update Ekosistem Multi-Jaringan di Instagram',
    category: 'INSTAGRAM',
    tag: '@mudapediadigital',
    image: encodeURI('/packages/paket standar.webp'),
    note: 'Sorotan informasi layanan, pembaruan jaringan, dan publikasi resmi di kanal Instagram.',
  },
  {
    id: 'act-2',
    caption: 'Review Sistem, Keamanan & Kesiapan Rilis',
    category: 'KEGIATAN',
    tag: '#TechReview',
    image: encodeURI('/packages/paket lanjutan.webp'),
    note: 'Evaluasi kelengkapan aset proyek, dokumentasi, dan kesiapan operasional sebelum publikasi.',
  },
  {
    id: 'ig-2',
    caption: 'Dokumentasi Program Tim, Magang & Komunitas',
    category: 'INSTAGRAM',
    tag: '#MudapediaTeam',
    image: encodeURI('/packages/paket dasar.webp'),
    note: 'Rangkuman aktivitas pembelajaran, kolaborasi tim/magang, dan agenda kegiatan perusahaan.',
  },
];

export default function ActivityGallerySection() {
  const [category, setCategory] = useState<ActivityCategory>('ALL');
  const [activePost, setActivePost] = useState<GalleryPost | null>(null);

  const posts = useMemo(() => {
    if (category === 'ALL') return GALLERY_POSTS;
    return GALLERY_POSTS.filter((p) => p.category === category);
  }, [category]);

  return (
    <section
      id="gallery"
      className="relative z-10 w-full bg-[#0a0c10] text-white py-20 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              GALERI KEGIATAN MUDAPEDIA
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm md:text-base max-w-2xl">
              Dokumentasi kegiatan internal, kolaborasi proyek, serta sorotan publikasi resmi Instagram Mudapedia.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'ALL', label: 'Semua' },
                { id: 'KEGIATAN', label: 'Kegiatan' },
                { id: 'INSTAGRAM', label: 'Instagram' },
              ] as const
            ).map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#00d2ff] text-[#0a0c10]'
                      : 'bg-[#101622] text-slate-300 border border-white/15 hover:border-[#00d2ff]/50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {posts.map((post) => (
            <article
              key={post.id}
              onClick={() => setActivePost(post)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActivePost(post);
                }
              }}
              className="group rounded-2xl bg-[#101622] border border-white/10 hover:border-[#00d2ff]/50 overflow-hidden transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0b101b]">
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  draggable={false}
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase bg-[#0a0c10]/85 text-[#00d2ff] border border-[#00d2ff]/30">
                  {post.category}
                </span>
              </div>

              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#00d2ff] transition-colors line-clamp-2">
                    {post.caption}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2">
                    {post.note}
                  </p>
                </div>
                <span className="text-[11px] font-mono text-[#00d2ff] pt-2">
                  {post.tag}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal Galeri */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePost(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-[#101622] border border-[#00d2ff]/35 overflow-hidden text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/3] w-full bg-[#0a0c10] overflow-hidden">
              <img
                src={activePost.image}
                alt={activePost.caption}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#00d2ff]">
                <span>{activePost.category} • {activePost.tag}</span>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="px-2.5 py-1 rounded-lg bg-white/10 text-slate-200 hover:text-white cursor-pointer"
                >
                  Tutup
                </button>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {activePost.caption}
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                {activePost.note}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}