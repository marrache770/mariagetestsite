"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LocationMap } from "@/components/ui/expand-map";

gsap.registerPlugin(ScrollTrigger);

const schedule = [
  { time: "16h00", title: "Cérémonie laïque", detail: "Jardin du château, sous les oliviers centenaires" },
  { time: "18h00", title: "Cocktail", detail: "Terrasse sud et cour intérieure" },
  { time: "20h30", title: "Dîner", detail: "Orangerie aux chandelles" },
  { time: "23h30", title: "Soirée dansante", detail: "Pavillon des lumières" },
];

export default function ProgrammeSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: "+=200%",
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo("[data-prog-label]", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 })
        .fromTo("[data-prog-title]", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "<0.1")
        .fromTo(
          "[data-prog-item]",
          { x: -60, opacity: 0, scale: 0.95 },
          { x: 0, opacity: 1, scale: 1, duration: 0.4, stagger: 0.15, ease: "power2.out" },
          "-=0.2"
        )
        .fromTo("[data-lieu-card]", { x: 80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, "-=0.4")
        .fromTo("[data-lieu-map]", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.2)" }, "-=0.2");
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="jour-j"
      ref={sectionRef}
      className="relative z-20 flex min-h-[100dvh] items-center overflow-hidden bg-[var(--background)] px-5 sm:px-8 lg:px-12"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 90% 15%, rgba(232,206,170,0.3), transparent 55%),
            radial-gradient(ellipse 55% 45% at 10% 85%, rgba(215,184,157,0.25), transparent 50%)
          `,
        }}
      />
      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <article className="rounded-[2rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_20px_55px_rgba(109,85,66,0.1)] sm:p-10">
          <p data-prog-label className="text-xs uppercase tracking-[0.18em] text-[#8a6547]">Programme</p>
          <h2 data-prog-title className="mt-4 text-balance font-serif text-4xl leading-tight text-[#3f2d21] md:text-5xl">
            Le déroulé de la journée
          </h2>
          <div className="mt-8 space-y-4">
            {schedule.map((item) => (
              <div
                key={item.time}
                data-prog-item
                className="grid items-start gap-2 rounded-2xl border border-[#e5d7c6] bg-[#f6f1e9] p-4 will-change-transform sm:grid-cols-[88px_1fr]"
              >
                <p className="font-semibold tabular-nums tracking-wide text-[#8f5f3d]">{item.time}</p>
                <div>
                  <p className="font-medium text-[#4f3a2a]">{item.title}</p>
                  <p className="mt-1 text-sm text-[#6d5542]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        <div data-lieu-card className="grid gap-6 will-change-transform">
          <article className="rounded-[2rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_20px_55px_rgba(109,85,66,0.1)]">
            <p className="text-xs uppercase tracking-[0.18em] text-[#8a6547]">Lieu</p>
            <h3 className="mt-4 font-serif text-3xl text-[#3f2d21]">Château de Lumière</h3>
            <p className="mt-3 leading-8 text-[#6d5542]">
              14 route des Oliviers, 84100 Orange
              <br />
              Accès parking invités à l&apos;entrée nord
            </p>
            <a
              href="https://maps.google.com/?q=Chateau+de+Lumiere+Provence"
              target="_blank"
              rel="noreferrer"
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-[#c8ae94] px-5 py-2.5 text-sm tracking-wide text-[#6d5542] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-[#8f5f3d] hover:text-[#8f5f3d] active:scale-[0.98]"
            >
              Ouvrir l&apos;itinéraire
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </article>

          <div data-lieu-map className="flex justify-center will-change-transform sm:justify-start">
            <LocationMap
              location="Château de Lumière"
              coordinates="44.1384° N, 4.8077° E"
              className="scale-90 sm:scale-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
