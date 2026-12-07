'use client';

import React, { useEffect, useMemo, useState } from 'react';
import AccordionGallery, { AccordionGalleryItem } from './AccordionGallery';

type NetworkId = 'SOLANA' | 'SUI' | 'ETH' | 'BNB' | 'TRON';

interface PackageTierData {
  id: string;
  tierName: 'Paket Dasar' | 'Paket Standar' | 'Paket Lanjutan';
  shortSummary: string;
  priceText: string;
  image: string;
  features: string[];
}

interface NetworkPackages {
  label: string;
  packages: [PackageTierData, PackageTierData, PackageTierData];
}

const PACKAGE_IMAGES = {
  dasar: encodeURI('/packages/paket dasar.webp'),
  standar: encodeURI('/packages/paket standar.webp'),
  lanjutan: encodeURI('/packages/paket lanjutan.webp'),
};

const NETWORK_DATA: Record<NetworkId, NetworkPackages> = {
  SOLANA: {
    label: 'SOLANA',
    packages: [
      {
        id: 'solana-dasar',
        tierName: 'Paket Dasar',
        shortSummary: 'Pembuatan token Solana (1 juta supply), likuiditas awal, web + domain 1 thn, & listing.',
        priceText: 'Rp. 35.500.000 /proyek',
        image: PACKAGE_IMAGES.dasar,
        features: [
          'Pembuatan token di jaringan SOLANA',
          'Supply Koin 1 Juta',
          'Tambahkan Likuiditas Rp. 900.000',
          'Media Sosial (X/Twitter)',
          'Telegram (5 anggota)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
        ],
      },
      {
        id: 'solana-standar',
        tierName: 'Paket Standar',
        shortSummary: 'Token Solana (5 juta supply), likuiditas lebih besar, web + domain, & 2 postingan promosi.',
        priceText: 'Rp. 70.000.000 /proyek',
        image: PACKAGE_IMAGES.standar,
        features: [
          'Pembuatan token di jaringan SOLANA',
          'Supply Koin 5 Juta',
          'Tambahkan Likuiditas Rp.1.500.000',
          'Media Sosial (X/Twitter)',
          'Telegram (50 anggota)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
          '2 postingan pertama untuk promosi',
        ],
      },
      {
        id: 'solana-lanjutan',
        tierName: 'Paket Lanjutan',
        shortSummary: 'Token Solana (10 juta supply), likuiditas Rp5 jt, 10 promo, & pencatatan eksklusif bursa.',
        priceText: 'RP.120.000.000 /proyek',
        image: PACKAGE_IMAGES.lanjutan,
        features: [
          'Pembuatan token di jaringan SOLANA',
          'Supply Koin 10 Juta',
          'Tambahkan Likuiditas Rp.5.000.000',
          'Media Sosial (X/Twitter, Telegram 100 anggota)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
          '10 postingan pertama untuk promosi',
          'Pencatatan eksklusif di Garuda Exchanger dan Bursa lainnya',
        ],
      },
    ],
  },
  SUI: {
    label: 'SUI',
    packages: [
      {
        id: 'sui-dasar',
        tierName: 'Paket Dasar',
        shortSummary: 'Token SUI (1 juta supply), likuiditas, X/Telegram/IG, web + domain, & buku manual.',
        priceText: 'Rp. 26.000.000 /proyek',
        image: PACKAGE_IMAGES.dasar,
        features: [
          'Pembuatan token di jaringan SUI',
          'Supply Koin 1 Juta',
          'Tambahkan Likuiditas Rp.500.000 USD',
          'Media Sosial (X/Twitter, Telegram, dan Instagram)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Manual',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
        ],
      },
      {
        id: 'sui-standar',
        tierName: 'Paket Standar',
        shortSummary: 'Token SUI (5 juta supply), paket medsos lengkap, web + domain, & 3 postingan promosi.',
        priceText: 'Rp. 35.000.000 /proyek',
        image: PACKAGE_IMAGES.standar,
        features: [
          'Pembuatan token di jaringan SUI',
          'Supply Koin 5 Juta',
          'Tambahkan Likuiditas Rp.1.500.000 USD',
          'Media Sosial (X/Twitter, Telegram, dan Instagram)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Manual',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
          '3 postingan pertama untuk promosi',
        ],
      },
      {
        id: 'sui-lanjutan',
        tierName: 'Paket Lanjutan',
        shortSummary: 'Token SUI (10 juta supply), NusaDex, X terverifikasi, supply khusus, & 50 pemegang dompet.',
        priceText: 'Rp.80.000.000 /proyek',
        image: PACKAGE_IMAGES.lanjutan,
        features: [
          'Pembuatan token di jaringan SUI',
          'Supply Koin 10 Juta',
          'Tambahkan Likuiditas Rp.2.000.000',
          'Media Sosial (X/Twitter, Telegram, dan Instagram)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Manual',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
          '10 postingan pertama untuk promosi',
          'Pencatatan eksklusif di NusaDex dan Bursa lainnya',
          'Media Sosial X Terverifikasi',
          'Permintaan Supply khusus',
          '50 Pemegang Dompet',
        ],
      },
    ],
  },
  ETH: {
    label: 'ETH',
    packages: [
      {
        id: 'eth-dasar',
        tierName: 'Paket Dasar',
        shortSummary: 'Token Ethereum (1 juta supply), likuiditas awal, medsos lengkap, web + domain, & listing.',
        priceText: 'Rp.222.000.000 /proyek',
        image: PACKAGE_IMAGES.dasar,
        features: [
          'Pembuatan token di jaringan ETHEREUM',
          'Supply Koin 1 Juta',
          'Tambahkan Likuiditas Rp.3.000.000',
          'Media Sosial (X/Twitter, Telegram, dan Instagram)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Manual',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
        ],
      },
      {
        id: 'eth-standar',
        tierName: 'Paket Standar',
        shortSummary: 'Token Ethereum (5 juta supply), likuiditas Rp10 jt, medsos lengkap, & 3 postingan promosi.',
        priceText: 'Rp.650.000.000 /proyek',
        image: PACKAGE_IMAGES.standar,
        features: [
          'Pembuatan token di jaringan ETHEREUM',
          'Supply Koin 5 Juta',
          'Tambahkan Likuiditas Rp.10.000.000',
          'Media Sosial (X/Twitter, Telegram, dan Instagram)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Manual',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
          '3 postingan pertama untuk promosi',
        ],
      },
      {
        id: 'eth-lanjutan',
        tierName: 'Paket Lanjutan',
        shortSummary: 'Token Ethereum (10 juta supply), NusaDex, X terverifikasi, supply khusus, & 50 pemegang dompet.',
        priceText: 'Rp.1.300.000.000 /proyek',
        image: PACKAGE_IMAGES.lanjutan,
        features: [
          'Pembuatan token di jaringan ETHEREUM',
          'Supply Koin 10 Juta',
          'Tambahkan Likuiditas Rp.15.000.000 USD',
          'Media Sosial (X/Twitter, Telegram, dan Instagram)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Manual',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
          '10 postingan pertama untuk promosi',
          'Pencatatan eksklusif di NusaDex dan Bursa lainnya',
          'Media Sosial X Terverifikasi',
          'Permintaan Supply khusus',
          '50 Pemegang Dompet',
        ],
      },
    ],
  },
  BNB: {
    label: 'BNB',
    packages: [
      {
        id: 'bnb-dasar',
        tierName: 'Paket Dasar',
        shortSummary: 'Token BNB (1 juta supply), medsos lengkap, web + domain 1 thn, buku manual & putih.',
        priceText: 'Rp.80.000.000 /proyek',
        image: PACKAGE_IMAGES.dasar,
        features: [
          'Pembuatan token di jaringan BNB',
          'Supply Koin 1 Juta',
          'Tambahkan Likuiditas Rp.2.000.000',
          'Media Sosial (X/Twitter, Telegram, dan Instagram)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Manual',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
        ],
      },
      {
        id: 'bnb-standar',
        tierName: 'Paket Standar',
        shortSummary: 'Token BNB (5 juta supply), likuiditas Rp5 jt, web + domain, & 3 postingan promosi.',
        priceText: 'Rp.160.000.000 /proyek',
        image: PACKAGE_IMAGES.standar,
        features: [
          'Pembuatan token di jaringan BNB',
          'Supply Koin 5 Juta',
          'Tambahkan Likuiditas Rp.5.000.000',
          'Media Sosial (X/Twitter, Telegram, dan Instagram)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Manual',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
          '3 postingan pertama untuk promosi',
        ],
      },
      {
        id: 'bnb-lanjutan',
        tierName: 'Paket Lanjutan',
        shortSummary: 'Token BNB (10 juta supply), likuiditas Rp100 jt, NusaDex, X terverifikasi, & 50 holder.',
        priceText: 'Rp.222.000.000 /proyek',
        image: PACKAGE_IMAGES.lanjutan,
        features: [
          'Pembuatan token di jaringan BNB',
          'Supply Koin 10 Juta',
          'Tambahkan Likuiditas Rp.100.000.000',
          'Media Sosial (X/Twitter, Telegram, dan Instagram)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Manual',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
          '10 postingan pertama untuk promosi',
          'Pencatatan eksklusif di NusaDex dan Bursa lainnya',
          'Media Sosial X Terverifikasi',
          'Permintaan Supply khusus',
          '50 Pemegang Dompet',
        ],
      },
    ],
  },
  TRON: {
    label: 'TRON',
    packages: [
      {
        id: 'tron-dasar',
        tierName: 'Paket Dasar',
        shortSummary: 'Token TRON (1 juta supply), likuiditas Rp3 jt, medsos lengkap, web + domain, & listing.',
        priceText: 'Rp.71.000.000 /proyek',
        image: PACKAGE_IMAGES.dasar,
        features: [
          'Pembuatan token di jaringan TRON',
          'Supply Koin 1 Juta',
          'Tambahkan Likuiditas Rp.3.000.000',
          'Media Sosial (X/Twitter, Telegram, dan Instagram)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Manual',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
        ],
      },
      {
        id: 'tron-standar',
        tierName: 'Paket Standar',
        shortSummary: 'Token TRON (5 juta supply), likuiditas Rp5 jt, web + domain, & 3 postingan promosi.',
        priceText: 'Rp.125.000.000 /proyek',
        image: PACKAGE_IMAGES.standar,
        features: [
          'Pembuatan token di jaringan TRON',
          'Supply Koin 5 Juta',
          'Tambahkan Likuiditas Rp.5.000.000',
          'Media Sosial (X/Twitter, Telegram, dan Instagram)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Manual',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
          '3 postingan pertama untuk promosi',
        ],
      },
      {
        id: 'tron-lanjutan',
        tierName: 'Paket Lanjutan',
        shortSummary: 'Token TRON (10 juta supply), likuiditas Rp11 jt, NusaDex, 10 promo, & X terverifikasi.',
        priceText: 'Rp.169.000.000 /proyek',
        image: PACKAGE_IMAGES.lanjutan,
        features: [
          'Pembuatan token di jaringan TRON',
          'Supply Koin 10 Juta',
          'Tambahkan Likuiditas Rp.11.000.000',
          'Media Sosial (X/Twitter, Telegram, dan Instagram)',
          'Situs Web + Domain Gratis 1 Tahun',
          'Buku Manual',
          'Buku Putih & Peta Jalan',
          'Daftar Garuda Exchanger & Bursa Lainnya',
          '10 postingan pertama untuk promosi',
          'Pencatatan eksklusif di NusaDex dan Bursa lainnya',
          'Media Sosial X Terverifikasi',
        ],
      },
    ],
  },
};

const NETWORK_LIST: NetworkId[] = ['SOLANA', 'SUI', 'ETH', 'BNB', 'TRON'];

export default function PaketShowcaseSection() {
  const [selectedNetwork, setSelectedNetwork] = useState<NetworkId>('SOLANA');
  const [isMobile, setIsMobile] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState<{
    network: NetworkId;
    data: PackageTierData;
  } | null>(null);

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const currentNetwork = NETWORK_DATA[selectedNetwork];

  const galleryItems: AccordionGalleryItem[] = useMemo(
    () =>
      currentNetwork.packages.map((pkg) => ({
        id: pkg.id,
        label: `${pkg.tierName} • ${pkg.priceText}`,
        subtitle: pkg.shortSummary,
        image: pkg.image,
        ctaLabel: 'Beli Paket',
      })),
    [currentNetwork]
  );

  const handleSelectGalleryItem = (_item: AccordionGalleryItem, index: number) => {
    const pkgData = currentNetwork.packages[index];
    if (!pkgData) return;
    setSelectedPkg({ network: selectedNetwork, data: pkgData });
  };

  const waHref = selectedPkg
    ? `https://wa.me/6285119836002?text=${encodeURIComponent(
        `Halo PT Mudapedia Digital Indonesia, saya ingin beli ${selectedPkg.data.tierName} (${selectedPkg.network} — ${selectedPkg.data.priceText}).`
      )}`
    : 'https://wa.me/6285119836002';

  return (
    <section
      id="packages"
      className="relative z-10 w-full bg-[#0a0c10] text-white py-14 sm:py-20 px-4 sm:px-6 md:px-16 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-7">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight break-words">
              PAKET LAYANAN MUDAPEDIA
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed">
              Pilih jaringan lalu arahkan atau klik panel untuk melihat ringkasan paket dan tekan Beli Paket untuk detail fitur lengkap.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {NETWORK_LIST.map((net) => {
              const active = selectedNetwork === net;
              return (
                <button
                  key={net}
                  type="button"
                  onClick={() => setSelectedNetwork(net)}
                  className={`px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#00d2ff] text-[#0a0c10]'
                      : 'bg-[#101622] text-slate-300 border border-white/15 hover:border-[#00d2ff]/50'
                  }`}
                >
                  {net}
                </button>
              );
            })}
          </div>
        </div>

        {isMobile ? (
          <div className="space-y-4">
            {currentNetwork.packages.map((pkg) => (
              <div
                key={pkg.id}
                className="relative rounded-2xl bg-[#101622] border border-white/15 overflow-hidden p-5 space-y-3"
              >
                <div
                  className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
                  style={{ backgroundImage: `url("${pkg.image}")` }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0c10]/70 via-[#0a0c10]/85 to-[#0a0c10]/95" />

                <div className="relative z-10 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#00d2ff]">
                      {selectedNetwork}
                    </span>
                    <span className="text-sm font-extrabold text-[#00d2ff]">
                      {pkg.priceText}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-white leading-snug">
                    {pkg.tierName}
                  </h3>

                  <p className="text-sm text-slate-200 leading-relaxed">
                    {pkg.shortSummary}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedPkg({ network: selectedNetwork, data: pkg })
                      }
                      className="w-full py-2.5 px-4 rounded-xl text-sm font-black bg-[#00d2ff] text-[#0a0c10] hover:bg-white transition-colors cursor-pointer"
                    >
                      Beli Paket
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full overflow-hidden rounded-[18px]">
            <AccordionGallery
              key={selectedNetwork}
              items={galleryItems}
              defaultIndex={0}
              accentColor="#00d2ff"
              overlayColor="#0a0c10"
              textColor="#ffffff"
              expandRatio={0.46}
              trigger="hover"
              height={440}
              gap={12}
              radius={18}
              onSelectItem={handleSelectGalleryItem}
            />
          </div>
        )}
      </div>

      {selectedPkg && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPkg(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-[#101622] border border-[#00d2ff]/35 p-5 sm:p-7 text-white space-y-4 sm:space-y-5 shadow-2xl max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#00d2ff]">
                  JARINGAN {selectedPkg.network} • PT MUDAPEDIA DIGITAL INDONESIA
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {selectedPkg.data.tierName}
                </h3>
                <p className="text-base sm:text-lg font-extrabold text-[#00d2ff]">
                  {selectedPkg.data.priceText}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPkg(null)}
                className="text-xs px-2.5 py-1 rounded-lg bg-white/10 text-slate-300 hover:text-white cursor-pointer"
              >
                Tutup
              </button>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-slate-200 border-t border-b border-white/10 py-4">
              {selectedPkg.data.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span className="text-[#00d2ff] font-bold">✓</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedPkg(null)}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-white/10 text-slate-200 hover:bg-white/15 cursor-pointer"
              >
                Kembali
              </button>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg text-xs font-bold bg-[#00d2ff] text-[#0a0c10] hover:bg-white transition-colors"
              >
                Lanjut Beli Paket →
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}