'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { BlurTextEffect } from '@/components/ui/blur-text-effect';

const visualCards = [
  {
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    alt: 'Table de réception élégante',
  },
  {
    src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80',
    alt: 'Détails floraux et lumière dorée',
  },
  {
    src: 'https://images.unsplash.com/photo-1472653431158-6364773b2a56?auto=format&fit=crop&w=1200&q=80',
    alt: 'Architecture du lieu de cérémonie',
  },
  {
    src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=80',
    alt: 'Ambiance de soirée chic',
  },
];

export default function ImposingHeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const firstScale = useTransform(scrollYProgress, [0, 1], [1, 0.84]);
  const firstRotate = useTransform(scrollYProgress, [0, 1], [0, -4]);
  const secondScale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const secondRotate = useTransform(scrollYProgress, [0, 1], [4, 0]);

  return (
    <div id="contenu" ref={containerRef} className="relative h-[210vh] bg-transparent">
      <motion.section
        style={{ scale: firstScale, rotate: firstRotate }}
        className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-[#fbf6ef] via-[#f4ebdf] to-[#efe1d0] text-[#2f2017]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,#ffffff75_0%,transparent_62%)]" />

        <article className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <p className="inline-flex rounded-full border border-[#c7ae92] bg-white/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#6f4f39]">
            21 juin 2027 - Provence
          </p>
          <h1 className="mt-7 max-w-5xl text-balance [font-family:var(--font-script)] text-6xl leading-[0.95] tracking-[0.005em] text-[#322116] sm:text-7xl lg:text-[9rem]">
            <BlurTextEffect>Emma &amp; Gabriel</BlurTextEffect>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-[#684e3c] sm:text-lg">
            Nous avons hâte de célébrer ce jour avec vous.
          </p>
        </article>
      </motion.section>

      <motion.section
        style={{ scale: secondScale, rotate: secondRotate }}
        className="relative h-screen overflow-hidden rounded-t-[2.5rem] bg-[var(--background)] text-[#4f3a2a] shadow-[0_-30px_80px_rgba(109,85,66,0.18)]"
      >
        <article className="relative z-10 mx-auto grid h-full w-full max-w-[1240px] content-center gap-8 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:px-12">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#8a6547]">Direction visuelle</p>
            <h2 className="mt-5 max-w-2xl text-balance font-serif text-4xl leading-tight text-[#3f2d21] sm:text-5xl lg:text-6xl">
              Une ambiance éditoriale, contemporaine et assumée
            </h2>
            <p className="mt-6 max-w-[62ch] leading-8 text-[#6d5542]">
              Chaque espace est composé pour allier élégance et confort : moments forts, circulation
              naturelle, détails soignés, rythme harmonieux du début à la fin.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#d9c7b1] bg-[#fbf7f1]/90 p-4 shadow-[0_12px_32px_rgba(109,85,66,0.08)]">
                <p className="text-3xl font-semibold text-[#3f2d21]">180</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#8a6547]">Invités max</p>
              </div>
              <div className="rounded-2xl border border-[#d9c7b1] bg-[#fbf7f1]/90 p-4 shadow-[0_12px_32px_rgba(109,85,66,0.08)]">
                <p className="text-3xl font-semibold text-[#3f2d21]">14h</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#8a6547]">Expérience</p>
              </div>
              <div className="rounded-2xl border border-[#d9c7b1] bg-[#fbf7f1]/90 p-4 shadow-[0_12px_32px_rgba(109,85,66,0.08)]">
                <p className="text-3xl font-semibold text-[#3f2d21]">3</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#8a6547]">Temps forts</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {visualCards.map((card, index) => (
              <div
                key={card.src}
                className={`relative overflow-hidden rounded-2xl border border-[#d9c7b1] shadow-[0_16px_38px_rgba(109,85,66,0.12)] ${
                  index === 0 || index === 3 ? 'h-[270px] sm:h-[320px]' : 'h-[220px] sm:h-[260px]'
                }`}
              >
                <Image src={card.src} alt={card.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3f2d21]/28 via-[#3f2d21]/6 to-transparent" />
              </div>
            ))}
          </div>
        </article>
      </motion.section>
    </div>
  );
}
