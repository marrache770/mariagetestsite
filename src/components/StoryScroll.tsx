"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    year: "2019",
    title: "La rencontre",
    text: "Un regard croisé lors d\u2019une soirée chez des amis communs à Lyon. La conversation a duré jusqu\u2019à l\u2019aube.",
    image: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=800&q=80",
  },
  {
    year: "2021",
    title: "L\u2019aventure",
    text: "Premier voyage ensemble en Italie. Trois semaines de route entre la Toscane et les Cinque Terre.",
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=800&q=80",
  },
  {
    year: "2024",
    title: "La demande",
    text: "Un matin de décembre, sous la neige, au sommet du Mont Ventoux. Elle a dit oui avant même la question.",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80",
  },
  {
    year: "2027",
    title: "Le grand jour",
    text: "Entourés de ceux que nous aimons, au cœur de la Provence, nous écrirons la suite de notre histoire.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
  },
];

export default function StoryScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const totalScroll = track.scrollWidth - window.innerWidth;

    const tween = gsap.to(track, {
      x: -totalScroll,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        end: () => `+=${totalScroll}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          setActiveIndex(Math.min(milestones.length - 1, Math.floor(p * milestones.length)));
        },
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      id="histoire"
      ref={sectionRef}
      className="relative z-20 overflow-hidden bg-[var(--background)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 10% 5%, rgba(215,184,157,0.35), transparent 58%),
            radial-gradient(ellipse 70% 55% at 80% 30%, rgba(232,206,170,0.4), transparent 60%),
            linear-gradient(175deg, #f9f2e8 0%, #f3e8da 50%, #efe1d0 100%)
          `,
        }}
      />

      <div className="relative z-10 flex h-[100dvh] flex-col">
        {/* Header */}
        <div className="shrink-0 px-5 pt-20 sm:px-8 lg:px-12 lg:pt-24">
          <div className="mx-auto w-full max-w-[1200px]">
            <p className="text-xs uppercase tracking-[0.18em] text-[#8a6547]">Notre histoire</p>
            <h2 className="mt-4 text-balance font-serif text-4xl leading-tight text-[#3f2d21] md:text-5xl lg:text-6xl">
              Du premier regard au grand jour
            </h2>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mx-auto mt-6 w-full max-w-[1200px] shrink-0 px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-5">
            <div className="relative h-px flex-1 overflow-hidden bg-[#d9c7b1]/50">
              <div
                className="absolute inset-y-0 left-0 bg-[#8f5f3d] origin-left transition-transform duration-100"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
            <div className="flex gap-2">
              {milestones.map((m, i) => (
                <span
                  key={m.year}
                  className={`flex size-8 items-center justify-center rounded-full border text-[10px] font-medium tabular-nums transition-all duration-500 ${
                    i <= activeIndex
                      ? "border-[#8f5f3d] bg-[#fbf7f1] text-[#8f5f3d]"
                      : "border-[#d9c7b1] text-[#b09a84]"
                  }`}
                >
                  {m.year.slice(2)}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Horizontal scroll track */}
        <div className="relative mt-6 flex flex-1 items-center overflow-hidden lg:mt-8">
          <div
            ref={trackRef}
            className="flex gap-6 px-5 will-change-transform sm:px-8 lg:px-[calc(max(3rem,(100vw-1200px)/2+3rem))]"
          >
            {milestones.map((m, i) => (
              <article
                key={m.year}
                className="group relative flex w-[82vw] shrink-0 overflow-hidden rounded-[2rem] border border-[#d9c7b1] bg-[#fbf7f1] shadow-[0_20px_55px_rgba(109,85,66,0.1)] sm:w-[70vw] md:w-[52vw] lg:w-[46vw]"
              >
                <div className="relative hidden w-[44%] shrink-0 overflow-hidden md:block">
                  <Image
                    src={m.image}
                    alt={m.title}
                    fill
                    sizes="(max-width: 768px) 0vw, 24vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#fbf7f1]/15" />
                </div>

                <div className="flex flex-1 flex-col justify-center p-7 sm:p-9">
                  <span className="inline-flex w-max rounded-full border border-[#d9c7b1] bg-[#f6f1e9] px-4 py-1.5 font-serif text-lg text-[#8f5f3d]">
                    {m.year}
                  </span>
                  <h3 className="mt-5 font-serif text-3xl leading-tight text-[#3f2d21] md:text-4xl">
                    {m.title}
                  </h3>
                  <p className="mt-4 max-w-[38ch] leading-8 text-[#6d5542]">{m.text}</p>
                  <p className="mt-6 select-none font-serif text-[6rem] leading-none text-[#e5d7c6]/30 md:text-[8rem]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </div>
              </article>
            ))}

            <div className="w-[5vw] shrink-0" />
          </div>
        </div>

        {/* Scroll hint */}
        <div className="shrink-0 pb-6 text-center">
          <p
            className={`text-[11px] uppercase tracking-[0.2em] text-[#b09a84] transition-opacity duration-500 ${
              progress > 0.05 ? "opacity-0" : "opacity-100"
            }`}
          >
            Faites défiler pour découvrir
          </p>
        </div>
      </div>
    </section>
  );
}
