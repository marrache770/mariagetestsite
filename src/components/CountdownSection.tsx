"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Countdown from "@/components/Countdown";

gsap.registerPlugin(ScrollTrigger);

export default function CountdownSection() {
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
          end: "+=120%",
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        "[data-cd-card]",
        { scale: 0.8, opacity: 0, borderRadius: "4rem" },
        { scale: 1, opacity: 1, borderRadius: "2.5rem", duration: 0.4, ease: "power2.out" }
      )
        .fromTo("[data-cd-label]", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, "-=0.1")
        .fromTo("[data-cd-title]", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, "-=0.15")
        .fromTo("[data-cd-desc]", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, "-=0.15")
        .fromTo("[data-cd-numbers]", { y: 30, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.3)" }, "-=0.1");
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 flex min-h-[100dvh] items-center overflow-hidden bg-[var(--background)] px-5 sm:px-8 lg:px-12"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 65% 55% at 50% 50%, rgba(232,206,170,0.35), transparent 60%),
            radial-gradient(ellipse 50% 40% at 10% 20%, rgba(215,184,157,0.2), transparent 50%)
          `,
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-[1200px]">
        <div
          data-cd-card
          className="rounded-[2.5rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_24px_64px_rgba(109,85,66,0.1)] will-change-transform sm:p-12"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p data-cd-label className="text-xs uppercase tracking-[0.18em] text-[#8a6547]">Compte à rebours</p>
              <h2 data-cd-title className="mt-4 text-balance font-serif text-4xl leading-tight text-[#3f2d21] md:text-5xl lg:text-6xl">
                Le jour approche
              </h2>
              <p data-cd-desc className="mt-5 max-w-[45ch] leading-8 text-[#6d5542]">
                Plus que quelques instants avant de célébrer ensemble ce moment inoubliable.
              </p>
            </div>
            <div data-cd-numbers>
              <Countdown targetDate="2027-06-21T16:00:00" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
