'use client';
import React from 'react';
import FlexCarousel from './FlexCarousel';

const web3Projects = [
  {
    title: 'DeFi Liquidity Protocol',
    subtitle: 'Solana Ecosystem',
    alt: 'A chrome sculpture representing liquidity',
    src: 'https://images.unsplash.com/photo-1737071371043-761e02b1ef95?w=1200&q=80&auto=format&fit=max'
  },
  {
    title: 'NFT Marketplace Engine',
    subtitle: 'Next.js & WebGL',
    alt: 'A digital art sculpture representation',
    src: 'https://images.unsplash.com/photo-1693645325828-62cd35c8da8f?w=1200&q=80&auto=format&fit=max'
  },
  {
    title: 'Crypto Token Launchpad',
    subtitle: 'Smart Contract Suite',
    alt: 'Liquid metal abstract form',
    src: 'https://images.unsplash.com/photo-1739056238917-d89cd05c48d5?w=1200&q=80&auto=format&fit=max'
  },
  {
    title: 'Decentralized Identity',
    subtitle: 'Security Architecture',
    alt: 'Clay study profile representation',
    src: 'https://images.unsplash.com/photo-1747191092806-c7da11881986?w=1200&q=80&auto=format&fit=max'
  }
];

export default function CarouselSection() {
  return (
    <section className="relative w-full py-24 bg-[#0a0c10] text-white overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 mb-12">
        <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#00d2ff] uppercase">
          // INTERACTIVE SHOWCASE
        </span>
        <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight mt-3">
          EKOSISTEM PREVIEW
        </h2>
      </div>

      <div style={{ width: '100%', height: '560px', position: 'relative' }}>
        <FlexCarousel
          items={web3Projects}
          preset="liquid"
          intro="rise"
          cardHeight={0.5}
          gap={16}
          squeeze={0.2}
          focusOnClick={true}
          captions={true}
        />
      </div>
    </section>
  );
}