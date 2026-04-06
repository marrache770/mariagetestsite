"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const infos = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8f5f3d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.38 3.46 16 2 12 3.46 8 2 3.62 3.46a2 2 0 0 0-1.34 1.89v13.3a2 2 0 0 0 2.26 1.98L8 20l4-1.46L16 20l3.46.63a2 2 0 0 0 2.26-1.98V5.35a2 2 0 0 0-1.34-1.89Z" />
        <path d="M12 2v18.54" />
      </svg>
    ),
    title: "Dress code",
    text: "Tenue de cocktail élégante. Les tons crème, beige, doré et terre sont les bienvenus. On vous laisse interpréter avec style.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8f5f3d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
        <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
        <path d="M12 4v6" />
        <path d="M2 20h20" />
      </svg>
    ),
    title: "Hébergement",
    text: (
      <>
        Un bloc de chambres est réservé à l&apos;Hôtel des Oliviers, à 5 minutes du château.
        Code de réservation&nbsp;: <span className="font-medium text-[#8f5f3d]">EG2027</span>.
      </>
    ),
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8f5f3d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
      </svg>
    ),
    title: "Restrictions",
    text: "Le lieu n'est pas adapté aux enfants de moins de 10 ans. Merci de nous prévenir en cas d'allergies alimentaires via le formulaire RSVP.",
  },
];

export default function InfosSection() {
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
          end: "+=150%",
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo("[data-info-heading]", { y: 50, opacity: 0, filter: "blur(10px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.4 });

      tl.fromTo(
        "[data-info-card]",
        { y: 100, opacity: 0, scale: 0.88, rotateX: 8 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotateX: 0,
          duration: 0.4,
          stagger: 0.12,
          ease: "power3.out",
        },
        "-=0.1"
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="infos"
      ref={sectionRef}
      className="relative z-20 flex min-h-[100dvh] items-center overflow-hidden bg-[var(--background)] px-5 sm:px-8 lg:px-12"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 50% 45% at 50% 10%, rgba(232,206,170,0.3), transparent 55%),
            radial-gradient(ellipse 55% 40% at 80% 90%, rgba(215,184,157,0.2), transparent 50%)
          `,
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-[1200px] py-20">
        <div data-info-heading className="mb-16 max-w-2xl will-change-[transform,filter]">
          <p className="text-xs uppercase tracking-[0.18em] text-[#8a6547]">Informations pratiques</p>
          <h2 className="mt-4 text-balance font-serif text-4xl leading-tight text-[#3f2d21] md:text-5xl lg:text-6xl">
            Tout ce qu&apos;il faut savoir
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3" style={{ perspective: "1200px" }}>
          {infos.map((info) => (
            <article
              key={info.title}
              data-info-card
              className="h-full rounded-[2rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_16px_48px_rgba(109,85,66,0.08)] will-change-transform transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-2 hover:shadow-[0_24px_64px_rgba(109,85,66,0.14)]"
            >
              <div className="mb-5 flex size-12 items-center justify-center rounded-2xl border border-[#e5d7c6] bg-[#f6f1e9]">
                {info.icon}
              </div>
              <h3 className="font-serif text-2xl text-[#3f2d21]">{info.title}</h3>
              <p className="mt-3 leading-7 text-[#6d5542]">{info.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
