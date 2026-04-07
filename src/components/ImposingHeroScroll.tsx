'use client';

import { BlurTextEffect } from '@/components/ui/blur-text-effect';

export default function ImposingHeroScroll() {
  return (
    <section
      id="contenu"
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-gradient-to-b from-[#fbf6ef] via-[#f4ebdf] to-[#efe1d0] text-[#2f2017]"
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
    </section>
  );
}
