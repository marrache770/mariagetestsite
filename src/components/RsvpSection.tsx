"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RsvpForm from "@/components/RsvpForm";

gsap.registerPlugin(ScrollTrigger);

export default function RsvpSection() {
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

      tl.fromTo(
        "[data-rsvp-left]",
        { x: -120, opacity: 0, scale: 0.92 },
        { x: 0, opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }
      ).fromTo(
        "[data-rsvp-right]",
        { x: 120, opacity: 0, scale: 0.92 },
        { x: 0, opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" },
        "<0.15"
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="rsvp"
      ref={sectionRef}
      className="relative z-20 flex min-h-[100dvh] items-center overflow-hidden bg-[var(--background)] px-5 sm:px-8 lg:px-12"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 20% 20%, rgba(215,184,157,0.3), transparent 55%),
            radial-gradient(ellipse 55% 45% at 85% 80%, rgba(232,206,170,0.35), transparent 55%)
          `,
        }}
      />
      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
        <article data-rsvp-left className="rounded-[2rem] border border-[#d9c7b1] bg-[#fbf7f1] p-8 shadow-[0_20px_55px_rgba(109,85,66,0.1)] will-change-transform sm:p-10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#8a6547]">RSVP</p>
          <h2 className="mt-4 text-balance font-serif text-4xl leading-tight text-[#3f2d21] md:text-5xl">
            Confirmez avant le 20 mai 2027
          </h2>
          <p className="mt-5 max-w-[45ch] leading-8 text-[#6d5542]">
            Merci d&apos;indiquer votre présence, le nombre d&apos;invités et vos éventuelles restrictions alimentaires.
          </p>
          <div className="mt-10 space-y-3 text-sm text-[#7e6652]">
            <p className="font-medium text-[#6d5542]">Contact organisation</p>
            <a className="flex items-center gap-2 transition-colors duration-300 hover:text-[#8f5f3d]" href="mailto:contact@emma-gabriel.fr">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              contact@emma-gabriel.fr
            </a>
            <a className="flex items-center gap-2 transition-colors duration-300 hover:text-[#8f5f3d]" href="tel:+33612345678">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
              </svg>
              +33 6 12 34 56 78
            </a>
          </div>
        </article>

        <div data-rsvp-right className="will-change-transform">
          <RsvpForm />
        </div>
      </div>
    </section>
  );
}
